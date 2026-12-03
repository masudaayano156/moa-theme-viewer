(function () {
  function siteControl(node) {
    return !node.closest('.thum-txtin,.gall-detail-lst,.all-comment-lst,.moa-entry,.write_div,#comment_box,[contenteditable]');
  }
  var editor = document.getElementById('writeForm');
  if (editor && siteControl(editor)) return 'already-open';
  function enabled(control) {
    return !control.matches(':disabled,[aria-disabled="true"]');
  }
  var source = Array.from(document.querySelectorAll('.gall-lnk-box .btn-write')).find(siteControl);
  // In app layout the theme may hide both the source header and its compose
  // shortcut to make room for the native button. Use the current site action.
  var themed = document.querySelector('html[data-moa-layout="app"] .moa-page-header .moa-compose');
  if (source && enabled(source) && (source.getClientRects().length || themed)) {
    source.click();
    return 'opened';
  }
  var controls = Array.from(document.querySelectorAll('a,button,input[type=button]'));
  var fallback = controls.find(function (control) {
    if (!siteControl(control) || !enabled(control) || !control.getClientRects().length) return false;
    if (!control.closest('.gall-lnk-box,.gall-btns,.btn-justify-area,#view_btn_area,.list_bottom_btnbox,.view_bottom_btnbox') &&
        !control.matches('button#fab.fab')) return false;
    // These source actions can keep their identity while the theme translates their label.
    if (control.matches('#view_btn_area.btn-justify-area > button.write,.gall-btns .btn-write')) return true;
    return [control.innerText, control.value, control.getAttribute('aria-label')].some(function (label) {
      return /^글\s?쓰기$/.test((label || '').trim());
    });
  });
  if (!fallback) return 'missing';
  fallback.click();
  return 'opened';
})()
