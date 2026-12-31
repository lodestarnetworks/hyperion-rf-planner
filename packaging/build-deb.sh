#!/bin/sh
# Run from any directory. The optional argument is the output directory.
set -eu
umask 022
root=$(CDPATH='' cd -- "$(dirname -- "$0")/.." && pwd)
out=${1:-"$root/build"}
name=hyperion-rf-planner
app_id=org.hyperionrf.Planner
version=${VERSION:-1.2.4}
dpkg --validate-version "$version"

tmp=$(mktemp -d)
stage="$tmp/package"
trap 'rm -rf "$tmp"' EXIT
trap 'exit 1' HUP INT TERM
share="$stage/usr/share"
app="$share/$name"
install -d "$stage/DEBIAN" "$stage/usr/bin" "$app" "$share/doc/$name"
install -m 755 "$root/planner.py" "$app/planner.py"
ln -s "../share/$name/planner.py" "$stage/usr/bin/$name"
cp -R "$root/dist" "$app/dist"
chmod -R u=rwX,go=rX "$app/dist"
install -Dm 644 "$root/packaging/$app_id.desktop" "$share/applications/$app_id.desktop"
install -Dm 644 "$root/packaging/$app_id.xml" "$share/mime/packages/$app_id.xml"
install -Dm 644 "$root/dist/mark.svg" "$share/icons/hicolor/scalable/apps/$app_id.svg"
cat "$root/LICENSE" > "$share/doc/$name/copyright"
printf '\nData, fonts and third-party software credits and terms follow.\nSee /usr/share/%s/dist/ for the referenced files.\n\n' "$name" >> "$share/doc/$name/copyright"
cat "$root/dist/third-party-notices.txt" >> "$share/doc/$name/copyright"

cat > "$stage/DEBIAN/control" <<EOF
Package: $name
Version: $version
Architecture: all
Section: science
Priority: optional
Maintainer: Lodestar Networks <lodestarnetworks@users.noreply.github.com>
Homepage: https://github.com/lodestarnetworks/hyperion-rf-planner
Depends: python3 (>= 3.9), python3-gi, gir1.2-gtk-3.0, gir1.2-webkit2-4.1 (>= 2.40)
Installed-Size: $(du -sk "$stage/usr" | cut -f1)
Description: Desktop radio coverage planner with offline maps
 Model 2G, 3G, 4G and 5G networks, inspect terrain profiles and
 compare predicted signal levels with field measurements.
EOF

mkdir -p "$out"
dpkg-deb --build --root-owner-group -Zgzip -z6 "$stage" "$out/${name}_${version}_all.deb"
