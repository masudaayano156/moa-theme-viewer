// Keep the mobile site's own human check ahead of its registration handlers.
(function () {
  'use strict';
  if (window.top !== window || location.origin !== 'https://m.dcinside.com') return;
  if (window.__moaVerificationSubmit) {
    if (typeof window.__moaVerificationAttach === 'function') window.__moaVerificationAttach();
    return;
  }
  window.__moaVerificationSubmit = true;
  var slotSelector = '#dc-turnstile,.dc-ts-slot';
  var notice = null;
  var noticeTimer;
  var pendingSubmits = new WeakMap();
  var activeAjaxForms = new WeakMap();
  var lastCommentForm = null;

  function isRegistration(form) {
    if (!form || form.tagName !== 'FORM' || form.closest('#textbox,.thum-txtin,[contenteditable="true"]')) return false;
    var formId = form.getAttribute('id');
    if (formId === 'writeForm') return true;
    return /^comment_write(?:_(?:(?:reple|mention|modify)\d*|img[\w-]*))?$/.test(formId) ||
      (form.closest('.comment-write') && /\bcomment_write_ok\s*\(/.test(form.getAttribute('onsubmit') || ''));
  }

  function registrationForClick(target) {
    var button = target && target.closest && target.closest('button,input[type="submit"],a[onclick]');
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
    var formId = form.getAttribute('id');
    if (formId === 'writeForm') {
      var box = form.closest('.wrt-box');
      var outer = box && box.querySelector('#dc-turnstile');
      return outer && !outer.closest('form,[contenteditable="true"]') ? outer : null;
    }
    var commentBox = form.closest('.comment-write');
    if (commentBox) {
      var siblings = commentBox.querySelectorAll(slotSelector);
      for (var j = 0; j < siblings.length; j++) {
        if (!siblings[j].closest('form,[contenteditable="true"]')) return siblings[j];
      }
    }
    return null;
  }

  function isVisibleBox(target) {
    if (!target || !target.isConnected) return false;
    var rect = target.getBoundingClientRect();
    if (rect.width < 16 || rect.height < 16) return false;
    var element = target;
    while (element && element.nodeType === 1) {
      var style = getComputedStyle(element);
      if (style.display === 'none' || style.opacity === '0' || style.visibility !== 'visible' ||
          style.pointerEvents === 'none' || element.hidden || element.hasAttribute('inert')) return false;
      // An iframe or Shadow DOM host keeps its own dimensions inside a collapsed wrapper.
      // There is no manual control to show until that wrapper can display it.
      if (element !== target && style.display !== 'contents' && style.display !== 'inline' &&
          ((/^(hidden|clip|auto|scroll)$/.test(style.overflowY) && element.clientHeight < 16) ||
           (/^(hidden|clip|auto|scroll)$/.test(style.overflowX) && element.clientWidth < 16))) return false;
      element = element.parentElement;
    }
    return true;
  }

  function visibleCheck(form) {
    var slot = slotFor(form);
    var state = window.dcTs;
    if (!slot || !state || state.host !== slot || state.id == null || state.state !== 'interactive') return null;
    // Only guide a tap when there is a rendered control to interact with.
    // The site owns initialization, invisible checks, and all server validation.
    var frames = slot.querySelectorAll('iframe');
    if (frames.length) {
      for (var i = 0; i < frames.length; i++) {
        if (isVisibleBox(frames[i])) return frames[i];
      }
      return null;
    }
    // Real Cloudflare Turnstile mounts its iframe inside a closed ShadowRoot
    // attached to a child container inside the slot. Check rendered child hosts
    // while keeping empty pre-sized slots (0 children) ignored.
    var children = slot.querySelectorAll('*');
    for (var k = 0; k < children.length; k++) {
      var candidate = children[k];
      if (/^(INPUT|SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(candidate.tagName)) continue;
      if (candidate.querySelector(':not(input):not(script):not(style):not(noscript):not(template)')) continue;
      if (isVisibleBox(candidate)) return candidate;
    }
    return null;
  }

  function clearNotice() {
    clearTimeout(noticeTimer);
    if (notice) notice.remove();
    notice = null;
  }

  function showNotice(form, text, target) {
    clearNotice();
    notice = document.createElement('p');
    notice.setAttribute('data-moa-verification-notice', '');
    notice.setAttribute('role', 'status');
    notice.style.cssText = 'margin:6px 0;padding:6px 8px;color:var(--moa-ink,inherit);font-size:14px;line-height:1.5';
    notice.textContent = text;
    (form.closest('.comment-write') || form).insertAdjacentElement('afterend', notice);
    noticeTimer = setTimeout(clearNotice, 5000);
    if (target && typeof target.scrollIntoView === 'function') target.scrollIntoView({block:'center'});
  }

  function stopPending(form) {
    var entry = pendingSubmits.get(form);
    if (!entry) return;
    if (entry.observer) entry.observer.disconnect();
    clearInterval(entry.poll);
    clearTimeout(entry.timeout);
    pendingSubmits.delete(form);
  }

  function isPendingCheckActive(form) {
    var entry = pendingSubmits.get(form);
    if (!entry) return false;
    var slot = slotFor(form);
    var state = window.dcTs;
    if (!slot || !state || state.host !== slot || state.id == null || Date.now() - entry.time > 8000) {
      if (!state || state.state === 'done' || state.state === 'expired' || state.state === 'error') stopPending(form);
      return false;
    }
    if (state.state !== 'pending') {
      if (state.state === 'done' || state.state === 'expired' || state.state === 'error') stopPending(form);
      return false;
    }
    if (!entry.canBlockPending) return false;
    if (entry.pendingDcTs) return state === entry.pendingDcTs && state.id === entry.pendingWidgetId;
    if (state !== entry.beforeObj || entry.beforeState !== 'pending') {
      entry.pendingDcTs = state;
      entry.pendingWidgetId = state.id;
      return true;
    }
    return false;
  }

  function watchAfterSubmit(form, beforeObj, beforeState) {
    stopPending(form);
    var slot = slotFor(form);
    if (!slot) return;
    var entry = {
      time: Date.now(),
      beforeObj: beforeObj,
      beforeState: beforeState,
      canBlockPending: beforeState !== 'interactive' && beforeState !== 'pending',
      pendingDcTs: null,
      pendingWidgetId: null,
      announced: false,
      observer: null,
      poll: null,
      timeout: null
    };
    pendingSubmits.set(form, entry);
    function check() {
      if (pendingSubmits.get(form) !== entry || !form.isConnected) { stopPending(form); return; }
      var state = window.dcTs;
      if (state && state.host === slot && state.id != null) {
        if (entry.canBlockPending && !entry.pendingDcTs && state.state === 'pending' &&
            (state !== entry.beforeObj || entry.beforeState !== 'pending')) {
          entry.pendingDcTs = state;
          entry.pendingWidgetId = state.id;
        }
        if (state.state === 'done' || state.state === 'expired' || state.state === 'error') {
          if (state.state === 'done') clearNotice();
          stopPending(form);
          return;
        }
      }
      var control = visibleCheck(form);
      if (control && !entry.announced) {
        entry.announced = true;
        showNotice(form, '사람 확인을 마친 뒤 등록을 다시 눌러 주세요.', control);
      }
    }
    Promise.resolve().then(check);
    if (typeof MutationObserver === 'function') {
      entry.observer = new MutationObserver(check);
      entry.observer.observe(slot, {subtree:true, childList:true, attributes:true, attributeFilter:['style','class','hidden','inert']});
    }
    entry.poll = setInterval(check, 250);
    entry.timeout = setTimeout(function () { stopPending(form); }, 10000);
  }

  function attachAjaxGuard() {
    if (window.__moaVerificationAjax || typeof window.jQuery !== 'function') return;
    window.__moaVerificationAjax = true;
    window.jQuery(document).on('ajaxSend.moaVerificationSubmit', function (event, request, settings) {
      if (!settings || String(settings.type || '').toUpperCase() !== 'POST' || typeof settings.url !== 'string') return;
      var path;
      try {
        var parsed = new URL(settings.url, location.href);
        if (parsed.origin !== location.origin) return;
        path = parsed.pathname;
      } catch (_) { return; }
      if (path !== '/ajax/comment-write') return;
      var active = document.activeElement && document.activeElement.closest && document.activeElement.closest('form');
      var form = (active && isRegistration(active) ? active : null) ||
        (lastCommentForm && lastCommentForm.isConnected ? lastCommentForm : null) ||
        document.getElementById('comment_write');
      if (!form || !isRegistration(form)) return;
      var count = (activeAjaxForms.get(form) || 0) + 1;
      activeAjaxForms.set(form, count);
      request.always(function () {
        var remaining = (activeAjaxForms.get(form) || 1) - 1;
        if (remaining <= 0) activeAjaxForms.delete(form);
        else activeAjaxForms.set(form, remaining);
      });
    });
  }

  function onRegister(event) {
    var form = event.type === 'submit' ? event.target : registrationForClick(event.target);
    if (!isRegistration(form)) return;
    if (form.getAttribute('id') !== 'writeForm') lastCommentForm = form;
    clearNotice();
    var control = visibleCheck(form);
    if (control) {
      event.preventDefault();
      event.stopImmediatePropagation();
      showNotice(form, '사람 확인을 마친 뒤 등록을 다시 눌러 주세요.', control);
      return;
    }
    if ((activeAjaxForms.get(form) || 0) > 0) {
      event.preventDefault();
      event.stopImmediatePropagation();
      showNotice(form, '댓글을 등록하고 있어요. 잠시만 기다려 주세요.', null);
      return;
    }
    if (event.isTrusted && isPendingCheckActive(form)) {
      event.preventDefault();
      event.stopImmediatePropagation();
      showNotice(form, '사람 확인을 준비하고 있어요. 잠시만 기다려 주세요.', slotFor(form));
      return;
    }
    if (event.isTrusted) {
      var slot = slotFor(form);
      var beforeObj = window.dcTs;
      var beforeState = slot && beforeObj && beforeObj.host === slot ? beforeObj.state : '';
      watchAfterSubmit(form, beforeObj, beforeState);
    }
  }

  window.__moaVerificationAttach = attachAjaxGuard;
  attachAjaxGuard();
  if (!window.__moaVerificationAjax) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', attachAjaxGuard, {once:true});
    window.addEventListener('load', attachAjaxGuard, {once:true});
  }
  window.addEventListener('click', onRegister, true);
  window.addEventListener('submit', onRegister, true);
})();
