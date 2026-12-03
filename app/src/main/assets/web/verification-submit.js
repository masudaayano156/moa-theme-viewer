// Keep the mobile site's own human check ahead of its registration handlers.
(function () {
  'use strict';
  if (window.top !== window || location.origin !== 'https://m.dcinside.com' ||
      window.__moaVerificationSubmit) return;
  window.__moaVerificationSubmit = true;
  var slotSelector = '#dc-turnstile,.dc-ts-slot';
  var notice = null;
  var noticeTimer;

  function isRegistration(form) {
    if (!form || form.tagName !== 'FORM' || form.closest('#textbox,.thum-txtin,[contenteditable="true"]')) return false;
    var formId = form.getAttribute('id');
    if (formId === 'writeForm') return true;
    return /^comment_write(?:_(?:(?:reple|mention|modify)\d*|img[\w-]*))?$/.test(formId) ||
      (form.closest('.comment-write') && /\bcomment_write_ok\s*\(/.test(form.getAttribute('onsubmit') || ''));
  }

  function registrationForClick(target) {
    var button = target.closest && target.closest('button,input[type="submit"],a[onclick]');
    if (!button || button.closest('#textbox,.thum-txtin,[contenteditable="true"]')) return null;
    if (/^\s*(?:return\s+)?write_submit\s*\(\s*\)\s*;?\s*$/.test(button.getAttribute('onclick') || ''))
      return document.getElementById('writeForm');
    // The site's edit-cancel button also defaults to type=submit. Its click must
    // reach the cancel handler. Ordinary form submissions are guarded separately.
    if (button.classList.contains('btn-comment-write')) return button.form || button.closest('form');
    return null;
  }

  function slotFor(form) {
    // Each cloned reply has its own slot. A completed check on the main
    // comment form must not release a different reply.
    var slots = form.querySelectorAll(slotSelector);
    for (var i = 0; i < slots.length; i++) {
      if (!slots[i].closest('#textbox,.thum-txtin,[contenteditable="true"]')) return slots[i];
    }
    if (form.getAttribute('id') !== 'writeForm') return null;
    var box = form.closest('.wrt-box');
    var outer = box && box.querySelector('#dc-turnstile');
    return outer && !outer.closest('form,[contenteditable="true"]') ? outer : null;
  }

  function visibleCheck(form) {
    var slot = slotFor(form);
    var state = window.dcTs;
    if (!slot || !state || state.host !== slot || state.id == null || state.state !== 'interactive') return null;
    // Only guide a tap when there is a rendered control to interact with.
    // The site owns initialization, invisible checks, and all server validation.
    var frames = slot.querySelectorAll('iframe');
    for (var i = 0; i < frames.length; i++) {
      var frame = frames[i];
      var rect = frame.getBoundingClientRect();
      if (rect.width < 16 || rect.height < 16) continue;
      var element = frame;
      while (element && element.nodeType === 1) {
        var style = getComputedStyle(element);
        if (style.opacity === '0' || style.visibility !== 'visible' || style.pointerEvents === 'none' ||
            element.hidden || element.hasAttribute('inert')) break;
        // An iframe keeps its own dimensions inside a collapsed wrapper. There
        // is no manual control to show until that wrapper can display it.
        if (element !== frame && style.display !== 'contents' && style.display !== 'inline' &&
            ((/^(hidden|clip|auto|scroll)$/.test(style.overflowY) && element.clientHeight < 16) ||
             (/^(hidden|clip|auto|scroll)$/.test(style.overflowX) && element.clientWidth < 16))) break;
        element = element.parentElement;
      }
      if (!element) return frame;
    }
    return null;
  }

  function clearNotice() {
    clearTimeout(noticeTimer);
    if (notice) notice.remove();
    notice = null;
  }

  function onRegister(event) {
    var form = event.type === 'submit' ? event.target : registrationForClick(event.target);
    if (!isRegistration(form)) return;
    clearNotice();
    var frame = visibleCheck(form);
    if (!frame) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    notice = document.createElement('p');
    notice.setAttribute('data-moa-verification-notice', '');
    notice.setAttribute('role', 'status');
    notice.style.cssText = 'margin:6px 0;padding:6px 8px;color:var(--moa-ink,inherit);font-size:14px;line-height:1.5';
    notice.textContent = '사람 확인을 마친 뒤 등록을 다시 눌러 주세요.';
    (form.closest('.comment-write') || form).insertAdjacentElement('afterend', notice);
    noticeTimer = setTimeout(clearNotice, 5000);
    frame.scrollIntoView({block:'center'});
  }

  window.addEventListener('click', onRegister, true);
  window.addEventListener('submit', onRegister, true);
})();
