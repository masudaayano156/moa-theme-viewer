// Some mobile article/comment autolinks include the words after a line break in href.
(function () {
  'use strict';
  if (window.top !== window || location.origin !== 'https://m.dcinside.com' ||
      !/^\/(board|mini|person)\/[\w]+\/[1-9]\d*\/?$/.test(location.pathname) ||
      window.__moaReadingLinks) return;
  window.__moaReadingLinks = true;

  function externalUrl(text) {
    if (!/^https?:\/\//i.test(text)) return null;
    try {
      var url = new URL(text);
      if (url.username || url.password || /(^|\.)dcinside\.com$/i.test(url.hostname)) return null;
      return url;
    } catch (_) { return null; }
  }

  function followingLine(link, container, suffix) {
    // Text-node newlines in normal HTML are collapsed spaces. Only a rendered
    // break may corroborate an href suffix, including when inline nodes split a word.
    var text = '', node = link, visited = 0, match;
    var block = /^(?:block|flow-root|list-item|flex|grid|table)$/;
    while (node !== container && visited++ < 32 && text.length < 512) {
      if (!node.nextSibling) {
        node = node.parentElement;
        if (node !== container && block.test(getComputedStyle(node).display)) text += '\n';
        continue;
      }
      node = node.nextSibling;
      if (node.nodeType === 3) {
        var part = node.data.slice(0, 512);
        var whiteSpace = getComputedStyle(node.parentElement).whiteSpace;
        text += /^(normal|nowrap)$/.test(whiteSpace) ? part.replace(/\s+/g, ' ') : part;
      } else if (node.nodeType === 1) {
        var style = getComputedStyle(node);
        if (style.display === 'none' || style.visibility === 'hidden') continue;
        var boundary = block.test(style.display) ? '\n' : '';
        text += node.nodeName === 'BR' ? '\n' : boundary + (node.innerText || '').slice(0, 512) + boundary;
      }
      if (/^[^\S\n]*\S/.test(text)) return '';
      // Stop as soon as the entire suspected suffix and its boundary can be
      // checked, even when more words follow or separate inline nodes split it.
      match = /^\s*\n\s*(\S[^\n]*)(\n|$)/.exec(text.slice(0, 512));
      if (match && (match[1].length > suffix.length || match[2])) return match[1];
    }
    if (visited > 32 || text.length >= 512) return '';
    match = /^\s*\n\s*(\S[^\n]*)/.exec(text);
    return match ? match[1] : '';
  }

  function captionRange(link, address) {
    var walker = document.createTreeWalker(link, NodeFilter.SHOW_TEXT), node, matched = 0;
    var range = document.createRange();
    while ((node = walker.nextNode())) {
      range.selectNodeContents(node);
      if (!range.getClientRects().length || getComputedStyle(node.parentElement).visibility === 'hidden') continue;
      var part = matched ? node.data : node.data.replace(/^\s+/, '');
      var count = Math.min(part.length, address.length - matched);
      if (!address.startsWith(part.slice(0, count), matched)) return null;
      matched += count;
      if (matched === address.length) {
        range.selectNodeContents(link);
        if (count < part.length) range.setStart(node, node.length - part.length + count);
        else {
          while (node.parentNode !== link && !node.nextSibling) node = node.parentNode;
          range.setStartAfter(node);
        }
        return range;
      }
    }
    return null;
  }

  function repairLink(event) {
    var element = event.target;
    var link = element && element.closest && element.closest('a[href]');
    var container = link && link.closest('.thum-txtin, .all-comment-lst li, .comment-add');
    if (!container || link.isContentEditable) return;
    var raw = link.getAttribute('href');
    if (!raw || raw.length > 8192) return;
    var label = (link.innerText || '').trim();
    var lines = /^(https?:\/\/[^\s<>]+)(?:[ \t]*\r?\n\s*(\S[^\n]*)(?:\n[\s\S]*)?)?$/i.exec(label);
    if (!lines) return;
    var clean = externalUrl(lines[1]);
    if (!clean) return;

    var parts = raw.split(/(?:<br\s*\/?\s*>|<\/?(?:p|div)>|[\r\n])+/i);
    var tail;
    if (parts.length > 1) {
      var beforeBreak = externalUrl(parts[0].trim());
      if (!beforeBreak || beforeBreak.href !== clean.href) return;
      tail = parts.slice(1).join(' ');
    } else {
      var destination = externalUrl(raw);
      if (!destination || destination.origin !== clean.origin ||
          destination.href === clean.href || !destination.href.startsWith(clean.href)) return;
      if (!lines[2] && (clean.search || clean.hash || clean.pathname.endsWith('/'))) return;
      tail = destination.href.slice(clean.href.length);
    }
    var suffix;
    try { suffix = decodeURIComponent(tail).trim(); } catch (_) { return; }
    if (!suffix || /[/?#&=]/.test(suffix)) return;
    var prose = lines[2] || followingLine(link, container, suffix);
    if (!prose || !prose.startsWith(suffix) ||
        (prose.length > suffix.length && !/\s/.test(prose[suffix.length]))) return;
    var rest = lines[2] && captionRange(link, lines[1]);
    link.setAttribute('href', clean.href);
    // When the original autolinker swallowed the next line inside its anchor,
    // put the break and prose back beside the link, retaining its click handler.
    if (rest) {
      link.after(rest.extractContents());
      if (event.type === 'click' && event.detail && !link.contains(document.elementFromPoint(event.clientX, event.clientY))) {
        event.preventDefault();
        event.stopPropagation();
      }
    }
  }
  ['pointerover', 'pointerdown', 'focusin', 'contextmenu', 'click'].forEach(function (type) {
    window.addEventListener(type, repairLink, true);
  });
})();
