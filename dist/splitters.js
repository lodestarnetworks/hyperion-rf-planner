/* Desktop dividers follow the active viewport. Arrow keys resize the focused
   divider, and a double click restores that pane's default width. */
(() => {
  'use strict';
  const shell = document.getElementById('deskShell');
  const mobile = window.matchMedia('(max-width: 780px)');
  const tree = document.getElementById('treePane');
  const properties = document.getElementById('propertyPane');
  const panes = [
    {element:tree, divider:document.getElementById('treeSplitter'), css:'--tree-width', minimum:130},
    {element:properties, divider:document.getElementById('propertySplitter'), css:'--property-width', minimum:208}
  ];
  const preferred = new Map();
  let drag = null;
  const widthOf = element => element.getBoundingClientRect().width;
  function limits(pane) {
    const other = pane.element===tree ? properties : tree;
    const upper = Math.floor(shell.clientWidth - widthOf(other) - 200 - 18);
    return [pane.minimum, Math.max(pane.minimum, upper)];
  }
  function constrain(pane, width) {
    const [min,max] = limits(pane);
    return Math.round(Math.max(min,Math.min(max,width)));
  }
  function sync() {
    if (mobile.matches) return;
    for (const pane of panes) {
      if (!pane.element.getClientRects().length) continue;
      if (preferred.has(pane)) shell.style.setProperty(pane.css,constrain(pane,preferred.get(pane))+'px');
      const [min,max] = limits(pane);
      const now = Math.round(widthOf(pane.element));
      pane.divider.setAttribute('aria-valuemin',min);
      pane.divider.setAttribute('aria-valuemax',max);
      pane.divider.setAttribute('aria-valuenow',now);
      pane.divider.setAttribute('aria-valuetext',now+' pixels');
    }
  }
  function resize(pane,width) {
    preferred.set(pane,constrain(pane,width));
    sync();
  }
  for (const pane of panes) {
    const bar = pane.divider;
    bar.addEventListener('pointerdown', e => {
      if (mobile.matches || e.button!==0 || drag) return;
      e.preventDefault();
      drag={pane,id:e.pointerId,x:e.clientX,base:widthOf(pane.element)};
      bar.setPointerCapture(e.pointerId);
      bar.focus({preventScroll:true});
      document.body.classList.add('splitting');
      bar.classList.add('is-dragging');
    });
    bar.addEventListener('pointermove', e => {
      if (drag?.pane===pane && drag.id===e.pointerId) resize(pane,drag.base+e.clientX-drag.x);
    });
    const end = e => {
      if (drag?.pane!==pane || drag.id!==e.pointerId) return;
      drag=null;
      bar.classList.remove('is-dragging');
      document.body.classList.remove('splitting');
      if (bar.hasPointerCapture(e.pointerId)) bar.releasePointerCapture(e.pointerId);
    };
    for (const event of ['pointerup','pointercancel','lostpointercapture']) bar.addEventListener(event,end);
    bar.addEventListener('keydown',e=>{
      const [min,max]=limits(pane);
      let wanted;
      switch(e.key) {
        case 'ArrowLeft': wanted=widthOf(pane.element)-(e.shiftKey?40:10); break;
        case 'ArrowRight': wanted=widthOf(pane.element)+(e.shiftKey?40:10); break;
        case 'Home': wanted=min; break;
        case 'End': wanted=max; break;
        default: return;
      }
      e.preventDefault();resize(pane,wanted);
    });
    bar.addEventListener('dblclick',()=>{
      preferred.delete(pane);
      shell.style.removeProperty(pane.css);
      sync();
    });
  }
  const toolbar=document.querySelector('.toolbar');
  new ResizeObserver(()=>{
    document.body.style.setProperty('--toolbar-bottom',Math.ceil(toolbar.getBoundingClientRect().bottom)+'px');
  }).observe(toolbar);
  new ResizeObserver(sync).observe(shell);
  new MutationObserver(sync).observe(shell,{attributes:true,attributeFilter:['class']});
})();
