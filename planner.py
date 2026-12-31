#!/usr/bin/python3
"""Native GTK application for the offline Hyperion RF Planner."""
import json
import mimetypes
import os
from pathlib import Path
import sys
from urllib.parse import unquote, urlsplit

import gi

gi.require_version('Gtk', '3.0')
gi.require_version('WebKit2', '4.1')
from gi.repository import Gio, GLib, Gtk, WebKit2

APP_ID = 'org.hyperionrf.Planner'
TITLE = 'Hyperion RF Planner'
ORIGIN = 'hyperionrf://planner/'
BASE = Path(__file__).resolve().parent
if not (BASE / 'dist').is_dir() and (BASE.parent / 'dist').is_dir():
    BASE = BASE.parent
MAX_PROJECT_BYTES = 36 * 1024 * 1024


class Planner(Gtk.Application):
    def __init__(self, base=BASE):
        super().__init__(application_id=APP_ID, flags=Gio.ApplicationFlags.HANDLES_COMMAND_LINE)
        self.base = Path(base)
        self.data = Path(GLib.get_user_data_dir()) / 'hyperion-rf-planner'
        self.cache = Path(GLib.get_user_cache_dir()) / 'hyperion-rf-planner'
        self.window = None
        self.view = None
        self.ready = False
        self.pending = []
        self.opening = False

    def do_command_line(self, command):
        args = command.get_arguments()[1:]
        for arg in args:
            if arg == '--blank':
                self.pending.append(('blank', None))
            elif arg.startswith('-'):
                print('Usage: hyperion-rf-planner [--blank | FILE.rfplan.json]', file=sys.stderr)
                return 2
            else:
                self.pending.append(('file', command.create_file_for_arg(arg).get_path()))
        self.activate()
        return 0

    def do_activate(self):
        if self.window is None:
            self.build_window()
        self.window.present()
        self.deliver_next()

    def build_window(self):
        self.data.mkdir(mode=0o700, parents=True, exist_ok=True)
        manager = WebKit2.WebsiteDataManager(
            base_data_directory=str(self.data / 'web-storage'),
            base_cache_directory=str(self.cache / 'web-cache'))
        context = WebKit2.WebContext.new_with_website_data_manager(manager)
        security = context.get_security_manager()
        security.register_uri_scheme_as_secure('hyperionrf')
        security.register_uri_scheme_as_cors_enabled('hyperionrf')
        context.register_uri_scheme('hyperionrf', self.asset_request)
        context.connect('download-started', self.download_started)
        bridge = WebKit2.UserContentManager()
        for name, listener in [('hyperionRFReady', self.app_ready),
                               ('hyperionRFResult', self.opened)]:
            bridge.register_script_message_handler(name)
            bridge.connect('script-message-received::' + name, listener)
        self.view = WebKit2.WebView(web_context=context, user_content_manager=bridge)
        self.view.connect('notify::title', self.title_changed)
        self.view.connect('decide-policy', self.navigation)
        self.view.connect('web-process-terminated', self.process_stopped)
        self.window = Gtk.ApplicationWindow(application=self)
        self.window.set_title(TITLE)
        self.window.set_icon_name(APP_ID)
        self.window.set_default_size(1350, 840)
        self.window.add(self.view)
        self.window.show_all()
        self.window.maximize()
        self.view.load_uri(ORIGIN + 'index.html')

    def title_changed(self, view, _):
        self.window.set_title(view.get_title() or TITLE)

    def asset_request(self, request):
        # Only the installed web assets form this origin. Projects and application
        # storage are deliberately outside the served directory.
        uri = urlsplit(request.get_uri())
        try:
            directory = (self.base / 'dist').resolve()
            file = (directory / unquote(uri.path).lstrip('/')).resolve()
            if uri.netloc != 'planner' or not file.is_relative_to(directory) or not file.is_file():
                raise FileNotFoundError()
            stream = Gio.File.new_for_path(str(file)).read(None)
            mime = mimetypes.guess_type(file.name)[0] or 'application/octet-stream'
            request.finish(stream, file.stat().st_size, mime)
        except (OSError, GLib.Error):
            request.finish_error(GLib.Error.new_literal(Gio.io_error_quark(), 'Asset unavailable', Gio.IOErrorEnum.NOT_FOUND))

    def navigation(self, view, decision, kind):
        if kind not in (WebKit2.PolicyDecisionType.NAVIGATION_ACTION, WebKit2.PolicyDecisionType.NEW_WINDOW_ACTION):
            return False
        action = decision.get_navigation_action()
        uri = action.get_request().get_uri()
        if uri.startswith(ORIGIN) or uri.startswith('blob:') or uri == 'about:blank':
            page = unquote(urlsplit(uri).path).lstrip('/')
            local_notice = page in ('geo-sources.txt', 'third-party-notices.txt') or page.startswith('licenses/')
            if kind == WebKit2.PolicyDecisionType.NEW_WINDOW_ACTION and uri.startswith(ORIGIN) and local_notice:
                directory = (self.base / 'dist').resolve()
                target = (directory / page).resolve()
                if target.is_relative_to(directory) and target.is_file():
                    Gtk.show_uri_on_window(self.window, target.as_uri(), Gtk.get_current_event_time())
                decision.ignore()
                return True
            return False
        decision.ignore()
        if uri.startswith(('https://', 'http://')) and action.is_user_gesture():
            Gtk.show_uri_on_window(self.window, uri, Gtk.get_current_event_time())
        return True

    def notice(self, heading, detail):
        dialog = Gtk.MessageDialog(transient_for=self.window, modal=True,
                                   message_type=Gtk.MessageType.WARNING, buttons=Gtk.ButtonsType.CLOSE,
                                   text=heading)
        dialog.format_secondary_text(detail)
        dialog.run()
        dialog.destroy()

    def process_stopped(self, view, _reason):
        self.ready = False
        self.opening = False
        self.notice('The planner window closed unexpectedly.', 'The saved project will reopen.')
        view.load_uri(ORIGIN + 'index.html')

    def app_ready(self, *_):
        self.ready = True
        self.deliver_next()

    def deliver_next(self):
        if not self.ready or self.opening or not self.pending:
            return
        kind, supplied = self.pending.pop(0)
        try:
            if kind == 'blank':
                call = 'window.HyperionRFDesktop.newProject()'
            else:
                file = Path(supplied)
                if not file.is_file() or file.stat().st_size > MAX_PROJECT_BYTES:
                    raise ValueError('Select a local RF project file of up to 36 MiB.')
                # json.dumps of the JSON string makes the single JS argument literal.
                # Parse it in JS so unusual keys and characters retain JSON semantics.
                raw = file.read_text(encoding='utf-8-sig')
                payload = 'JSON.parse(' + json.dumps(raw, ensure_ascii=True) + ')'
                call = 'window.HyperionRFDesktop.openProject(' + payload + ')'
        except (OSError, TypeError, ValueError) as error:
            self.notice('Could not open the study', str(error))
            GLib.idle_add(self.deliver_next)
            return
        self.opening = True
        script = ('void Promise.resolve().then(()=>' + call + ')'
                  '.then(ok=>window.webkit.messageHandlers.hyperionRFResult.postMessage(JSON.stringify({ok:ok!==false})),'
                  'e=>window.webkit.messageHandlers.hyperionRFResult.postMessage(JSON.stringify({error:String(e.message||e)})));')
        self.view.evaluate_javascript(script, -1, None, None, None, self.sent, None)

    def sent(self, view, result, _):
        try:
            view.evaluate_javascript_finish(result)
        except GLib.Error as error:
            self.opening = False
            self.notice('Could not open the study', error.message)
            self.deliver_next()

    def opened(self, _, message):
        self.opening = False
        state = json.loads(message.get_js_value().to_string())
        if state.get('error'):
            self.notice('Could not open the study', state['error'])
        self.deliver_next()

    def download_started(self, _, download):
        download.connect('decide-destination', self.save_destination)

    def save_destination(self, download, filename):
        chooser = Gtk.FileChooserNative.new('Save exported file', self.window,
                                            Gtk.FileChooserAction.SAVE, 'Save', 'Cancel')
        chooser.set_current_name(Path(filename).name)
        chooser.set_do_overwrite_confirmation(True)
        documents = GLib.get_user_special_dir(GLib.UserDirectory.DIRECTORY_DOCUMENTS)
        if documents:
            chooser.set_current_folder(documents)
        accepted = chooser.run() == Gtk.ResponseType.ACCEPT
        destination = chooser.get_uri()
        chooser.destroy()
        if accepted and destination:
            download.set_allow_overwrite(True)
            download.set_destination(destination)
        else:
            download.cancel()
        return True


if __name__ == '__main__':
    GLib.set_application_name(TITLE)
    GLib.set_prgname(APP_ID)
    sys.exit(Planner().run(sys.argv))
