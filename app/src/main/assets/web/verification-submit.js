// Keep the mobile site's own human check ahead of its registration handlers.
(function () {
  'use strict';
  if (window.top !== window || location.origin !== 'https://m.dcinside.com' ||
      window.__moaVerificationSubmit) return;
  window.__moaVerificationSubmit = true;
  var slotSelector = '#dc-turnstile,.dc-ts-slot';
  var notice = null;

  function isRegistration(form) {
    if (!form || form.tagName !== 'FORM' || form.closest('#textbox,.thum-txtin,[contenteditable="true"]')) return false;
    if (form.id === 'writeForm') return true;
    return /^comment_write(?:_(?:(?:reple|mention|modify)\d*|img[\w-]*))?$/.test(form.id) ||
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
    if (form.id !== 'writeForm') return null;
    var box = form.closest('.wrt-box');
    var outer = box && box.querySelector('#dc-turnstile');
    return outer && !outer.closest('form,[contenteditable="true"]') ? outer : null;
  }

  function ready(slot) {
    var state = window.dcTs;
    if (!state || state.host !== slot || state.id == null ||
        /^(?:interactive|pending|expired|error)$/.test(state.state) || !window.turnstile) return false;
    try { return !!window.turnstile.getResponse(state.id); } catch (_) { return false; }
  }

  function onRegister(event) {
    var form = event.type === 'submit' ? event.target : registrationForClick(event.target);
    if (!isRegistration(form)) return;
    var slot = slotFor(form);
    if (!slot) return;
    if (ready(slot)) {
      if (notice) notice.remove();
      return;
    }
    event.preventDefault();
    event.stopImmediatePropagation();

    // These are the same display helpers the site uses on editor focus.
    // Do not queue submission: the user completes the widget and presses register again.
    try {
      if (typeof window.dcTsLoad === 'function') window.dcTsLoad();
      if (typeof window.dcTsUse === 'function') window.dcTsUse(form);
    } catch (_) { /* A slow or unavailable provider must not release submission. */ }
    if (!notice) {
      notice = document.createElement('p');
      notice.setAttribute('data-moa-verification-notice', '');
      notice.setAttribute('role', 'status');
      notice.style.cssText = 'margin:6px 0;padding:6px 8px;color:var(--moa-ink,inherit);font-size:14px;line-height:1.5';
    }
    // The site clones .comment-write when it opens a reply or edit form.
    // Keep our one status message outside that subtree.
    var anchor = slot.closest('.comment-write') || slot;
    if (anchor.nextElementSibling !== notice) anchor.insertAdjacentElement('afterend', notice);
    notice.textContent = window.dcTs && (window.dcTs.state === 'error' || window.dcTs.err === 'script_error')
      ? '사람 확인을 불러오지 못했어요. 연결 상태를 확인한 뒤 다시 시도해 주세요.'
      : '사람 확인을 마친 뒤 등록을 다시 눌러 주세요.';
    (slot.getBoundingClientRect().height ? slot : notice).scrollIntoView({block:'center'});
  }

  window.addEventListener('click', onRegister, true);
  window.addEventListener('submit', onRegister, true);
})();
