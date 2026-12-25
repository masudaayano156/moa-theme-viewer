// Show an inline result when DC silently drops its comment spinner after an Ajax error.
(function () {
  'use strict';
  if (window.top !== window || location.origin !== 'https://m.dcinside.com' ||
      !/^\/(?:board|mini|person)\/[\w-]+\/\d+\/?$/.test(location.pathname)) return;

  var recentEditor = null;
  var recentTime = 0;

  function rememberEditor(event) {
    var target = event.target;
    var editor = target && target.closest && target.closest('.comment-write');
    if (editor) { recentEditor = editor; recentTime = Date.now(); }
  }

  if (!window.__moaCommentStatusListeners) {
    window.__moaCommentStatusListeners = true;
    ['pointerdown', 'click', 'submit', 'focusin'].forEach(function (type) {
      document.addEventListener(type, rememberEditor, true);
    });
  }

  function attach() {
    if (window.__moaCommentStatus || typeof window.jQuery !== 'function') return;
    var latest = new WeakMap();
    var writes = new Set();
    var mainListVersion = 0;

    function show(attempt, anchor, position, message) {
      if (!anchor || !anchor.isConnected || latest.get(attempt.editor) !== attempt) return;
      if (attempt.notice) attempt.notice.remove();
      var notice = document.createElement('p');
      notice.setAttribute('role', 'status');
      notice.setAttribute('data-moa-comment-status', '');
      notice.style.cssText = 'margin:6px 0;padding:6px 8px;color:var(--moa-ink,inherit);font-size:14px;line-height:1.5';
      anchor.insertAdjacentElement(position, notice);
      notice.textContent = message;
      attempt.notice = notice;
    }

    function sameOriginPath(raw) {
      if (typeof raw !== 'string' || !raw) return '';
      try {
        var parsed = new URL(raw, location.href);
        return parsed.origin === location.origin ? parsed.pathname : '';
      } catch (_) { return ''; }
    }

    window.jQuery(document).on('ajaxSend.moaCommentStatus', function (event, request, settings) {
      if (!settings || String(settings.type || '').toUpperCase() !== 'POST') return;
      var url = sameOriginPath(settings.url);
      if (url === '/ajax/response-comment' || url === '/ajax/img_comment') {
        var mainList = url === '/ajax/response-comment';
        var version = mainList ? ++mainListVersion : 0;
        // DC starts the list request synchronously inside its write-success callback.
        // jQuery has already resolved that write, but its always callbacks run after DC's.
        // A manual refresh or ordinary page change has no matching write in this state.
        writes.forEach(function (write) {
          if (write.state() !== 'resolved') return;
          var attempt = write.attempt;
          var list = mainList ? document.getElementById('comment_box') : attempt.editor.closest('[id^="img_comment_div"]');
          request.fail(function (_, status) {
            if (status === 'abort' || status === 'canceled' || (mainList && version !== mainListVersion)) return;
            // A successful source refresh replaces this list and its message together.
            var nearEditor = list && list.contains(attempt.editor);
            show(attempt, nearEditor ? attempt.editor : list, nearEditor ? 'afterend' : 'beforeend',
              '댓글 목록을 불러오지 못했어요. 댓글 목록을 새로고침해 주세요.');
          });
        });
        return;
      }
      if (url !== '/ajax/comment-write') return;
      var main = document.getElementById('comment_write');
      var editor = document.activeElement && document.activeElement.closest && document.activeElement.closest('.comment-write');
      if (!editor && recentEditor && recentEditor.isConnected && Date.now() - recentTime < 15000) editor = recentEditor;
      if (!editor && main) editor = main.closest('.comment-write');
      if (!editor) return;
      var previous = latest.get(editor);
      if (previous && previous.notice) previous.notice.remove();
      var attempt = {editor:editor};
      latest.set(editor, attempt);
      var write = {attempt:attempt, state:request.state};
      writes.add(write);
      request.always(function () { writes.delete(write); });

      request.fail(function (_, status) {
        // DC already alerts on timeout. Closing the page or cancelling is silent.
        if (status === 'timeout' || status === 'abort' || status === 'canceled') return;
        // Keep this outside the editor that DC clones to open replies.
        show(attempt, editor, 'afterend', '댓글 등록 결과를 확인하지 못했어요. 댓글 목록을 새로고침해 등록 여부를 확인해 주세요.');
      });
    });
    window.__moaCommentStatus = true;
  }

  attach();
  if (!window.__moaCommentStatus) {
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', attach, {once:true});
    window.addEventListener('load', attach, {once:true});
  }
})();
