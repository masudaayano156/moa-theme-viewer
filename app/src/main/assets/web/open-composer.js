(function () {
  if (document.querySelector('#writeForm')) return 'already-open';
  function enabled(control) {
    return !control.matches(':disabled,[aria-disabled="true"]');
  }
  var source = document.querySelector('.gall-lnk-box .btn-write');
  // In app layout the theme may hide both the source header and its compose
  // shortcut to make room for the native button. Use the current site action.
  var themed = document.querySelector('html[data-moa-layout="app"] .moa-page-header .moa-compose');
  if (source && enabled(source) && (source.getClientRects().length || themed)) {
    source.click();
    return 'opened';
  }
  var controls = Array.from(document.querySelectorAll('a,button,input[type=button]'));
  var fallback = controls.find(function (control) {
    if (!enabled(control) || !control.getClientRects().length) return false;
    return [control.innerText, control.value, control.getAttribute('aria-label')].some(function (label) {
      return /^글\s?쓰기$/.test((label || '').trim());
    });
  });
  if (!fallback) return 'missing';
  fallback.click();
  return 'opened';
})()
