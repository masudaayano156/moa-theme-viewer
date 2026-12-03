/* Hide verified service advertising and unrelated footer discovery modules.
 * This local presentation preference does not fetch pages, click ads, intercept
 * requests, or rewrite user content. It also applies in the original view.
 */
(function () {
  'use strict';
  if (window.top !== window) return;
  if (window.MoaPageCleanup && window.MoaPageCleanup.version === '1.0.8') {
    window.MoaPageCleanup.apply();
    return;
  }
  if (window.MoaPageCleanup && typeof window.MoaPageCleanup.disable === 'function') {
    window.MoaPageCleanup.disable();
  }

  var marker = 'data-moa-cleanup-hidden';
  var rootMarker = 'data-moa-cleanup-active';
  var verificationAreas = ['#dc-turnstile', '.dc-ts-slot'];
  var protectedAreas = [
    '.thum-txt', '.thum-txtin', '.all-comment-lst', '.gall-detail-lnktb',
    '.moa-entry', '.gallview-tit-box', '#auto_picture_area', '#textbox',
    '[contenteditable]', 'form', '.capcha-code-box', '.upload-wrap',
    '.upload-img-lst', '.voice-player', '.video-player', 'audio', 'video'
  ].concat(verificationAreas);
  var protectedSelector = protectedAreas.join(',');
  // Exact service classes and slot IDs, including IDs that survive the site's
  // own fallback from a power link to a banner. adv-groupno is deliberately not
  // an ad selector: the source also uses it for an author's automatic picture.
  var adSelectors = [
    '.adv-group', '.adv-groupin', '.adv-grouptop',
    '.gall-detail-lst > li.adv-inner', '.gall-thum-lst > li.adv-inner',
    '#ads_list_top', '#ads_list_bottom', '#adv_group_pwlink',
    '#view_middle_area', '#list_top', '#view_top', '#pwlink_a',
    '#bottom_pwlink_a', '#content_middle_pwlink_a', '#pwlink_view_bottom',
    '#footer_bottom_overlay', '#kakao_backup_slot_viewtop',
    '#kakao_backup_slot_viewbottom', '#kakao_backup_slot_bottom',
    '#kakao_backup_slot_anchor', '#kakao_backup_slot_contentmiddle',
    '#kakao_backup_slot_mid'
    ,'.search-wrapping #topNaverAD', '.search-wrapping #pwlink_foot',
    '.search-wrapping #view_title.power-tit'
  ];
  var adSelector = adSelectors.join(',');
  // The source switches the article-bottom slot between AdFit and AdSense.
  // Both insert dedicated INS units inside the protected article wrapper.
  // Hide the verified unit itself, never the article parent or arbitrary media.
  var embeddedAdSelector = 'ins.kakao_ad_area[data-ad-unit],' +
    'ins.adsbygoogle[data-ad-client][data-ad-slot]';
  var editorSelector = '#textbox,[contenteditable],form,.capcha-code-box,' +
    '.upload-wrap,.upload-img-lst,' + verificationAreas.join(',');
  var powerPlaceSelector = '.gall-thum-btm .thum-txt > .thum-txtin > div.adv-groupin > div#ppSlot';
  var placeCardSelector = 'div.ppl[role="region"][aria-label="파워플레이스 광고"]';
  var extraSelectors = ['.outside-search-box'];
  var hidden = new Map();
  var style = null;
  var observer = null;
  var active = false;
  var scheduled = false;
  var timer = null;
  var listening = false;

  function supported() {
    return location.protocol === 'https:' && location.hostname === 'm.dcinside.com' &&
      (!location.port || location.port === '443') && !location.username && !location.password &&
      (/^\/(?:board|mini|person)\/[a-zA-Z0-9_]+(?:\/\d+)?\/?$/.test(location.pathname) ||
       /^\/(?:(?:mini|person)\/)?(?:write|modify)\/[a-zA-Z0-9_]+(?:\/(?:modify\/)?\d+)?\/?$/.test(location.pathname) ||
       /^\/search(?:\/(?:search_main|gall_name|gall_content|movie))?\/?$/.test(location.pathname));
  }

  function safe(node) {
    return node && node.nodeType === 1 && node.ownerDocument === document &&
      node.isConnected && !node.closest(protectedSelector) &&
      !node.querySelector(protectedSelector);
  }

  function embeddedAd(node) {
    if (!node || node.nodeType !== 1 || node.ownerDocument !== document ||
        !node.isConnected || !node.matches(embeddedAdSelector) ||
        node.closest(editorSelector) || node.querySelector(editorSelector)) return false;
    return (node.matches('ins.kakao_ad_area') &&
      /^DAN-[a-zA-Z0-9_-]+$/.test(node.getAttribute('data-ad-unit') || '')) ||
      (node.matches('ins.adsbygoogle') &&
       /^ca-pub-[0-9]{6,20}$/.test(node.getAttribute('data-ad-client') || '') &&
       /^[0-9]{1,20}$/.test(node.getAttribute('data-ad-slot') || ''));
  }

  function commentPromotion(node) {
    // Public common.js reple_dori() inserts this dedicated row between real
    // comment_cnt_* rows. The comment list itself remains a protected region.
    if (!node || node.nodeType !== 1 || node.ownerDocument !== document ||
        !node.isConnected || !node.matches('#comment_box .all-comment-lst > li.comment') || node.id ||
        node.closest(editorSelector + ',.thum-txt,.thum-txtin,.gallview-tit-box,' +
          '#auto_picture_area,.gall-detail-lnktb,.moa-entry') ||
        node.querySelector(editorSelector + ',.all-comment-lst')) return false;
    var list = node.parentElement;
    if (list.parentElement.closest('.all-comment-lst')) return false;
    var nick = node.querySelector(':scope > a.nick');
    var box = node.querySelector(':scope > div.dori-box');
    if (!nick || !box || !/^reple_dori_txt_[0-9]+$/.test(box.id) ||
        nick.getAttribute('href') !== 'javascript:;' ||
        !nick.querySelector(':scope > .sp-icon.dori-icon') ||
        !nick.querySelector(':scope > .dori-icon-txt') ||
        nick.querySelector(':scope > .dori-icon-txt').textContent.trim() !== '댓글돌이') return false;
    // Refuse mixed rows if the source later adds actual comment content here.
    return Array.prototype.every.call(node.childNodes, function (child) {
      return inert(child) || child === nick || child === box;
    });
  }

  // This placement lives inside article content. Confine the exception to
  // the mobile template's exact slot and its initial, rendered and fallback states.
  function powerPlacePosition(slot) {
    return slot && slot.isConnected && slot.matches(powerPlaceSelector) &&
      !slot.closest(editorSelector + ',#auto_picture_area,.all-comment-lst,.moa-entry');
  }

  function powerPlaceSlot(slot) {
    if (!powerPlacePosition(slot) || slot.querySelector(protectedSelector)) return false;
    return Array.prototype.every.call(slot.childNodes, function (child) {
      return inert(child) || (child.nodeType === 1 &&
        (child.matches(placeCardSelector) || embeddedAd(child)));
    });
  }

  function serviceSlot(node) {
    if (!safe(node)) return false;
    if (node.matches(adSelector)) return true;
    // AdPost drops its list ID after rendering; AdFit removes the old wrapper
    // class when it inserts a replacement unit. Retain only an identifiable ad.
    if (node.matches('ul.power-lst') && node.querySelector(':scope > li > a.power-tittxt')) return true;
    var hasAd = false;
    return Array.prototype.every.call(node.childNodes, function (child) {
      if (inert(child)) return true;
      if (child.nodeType !== 1 || !(child.matches(adSelector) ||
          child.matches('ins.kakao_ad_area,ins.adsbygoogle') ||
          (child.matches('ul.power-lst') && child.querySelector(':scope > li > a.power-tittxt')))) return false;
      hasAd = true;
      return true;
    }) && hasAd;
  }

  function powerPlaceWrapper(node) {
    var slot = node.querySelector(':scope > div#ppSlot');
    return powerPlaceSlot(slot) && Array.prototype.every.call(node.childNodes, function (child) {
      return child === slot || inert(child);
    });
  }

  function discoveryModule(node) {
    if (!node || node.nodeType !== 1 || node.ownerDocument !== document ||
        !node.isConnected || !node.matches('.view-btm-con') ||
        node.closest(protectedSelector)) return false;
    var tabs = node.querySelector(':scope > .tab-basic');
    var content = node.querySelector(':scope > #bottom_contentbox');
    if (!tabs || !content || ![1, 2, 6, 8].every(function (id) {
      return tabs.querySelector('#bottom_box_tab' + id);
    })) return false;
    // The service media/issue cards themselves use .thum-txt. Once their
    // delayed response arrives, that shared class must not make this verified
    // footer look like the article. Real input/search/comment/article regions
    // remain protected, as does any copy inside authored content.
    var forbidden = editorSelector + ',.thum-txtin,.gallview-tit-box,' +
      '.all-comment-lst,#comment_box,.gall-detail-lst,.con-search-box,' +
      '#pagination_div,#auto_picture_area';
    if (node.querySelector(forbidden)) return false;
    return Array.prototype.every.call(node.childNodes, function (child) {
      return inert(child) || child === tabs || child === content;
    });
  }

  function discoverySection(section) {
    if (!section || section.nodeType !== 1 || section.ownerDocument !== document ||
        !section.isConnected || !section.matches('section.grid') ||
        section.closest(protectedSelector)) return false;
    var found = false;
    var onlyModules = Array.prototype.every.call(section.childNodes, function (child) {
      if (inert(child)) return true;
      if (!discoveryModule(child)) return false;
      found = true;
      return true;
    });
    return found && onlyModules;
  }

  function valid(node, kind) {
    return kind === 'external' ? externalSection(node) :
      kind === 'discovery' ? discoveryModule(node) :
      kind === 'discovery-wrapper' ? discoverySection(node) :
      kind === 'power-place' ? powerPlaceSlot(node) :
      kind === 'power-place-wrapper' ? powerPlaceWrapper(node) :
      kind === 'power-place-card' ? node.matches(placeCardSelector) && powerPlacePosition(node.parentElement) &&
        !node.matches(protectedSelector) && !node.querySelector(protectedSelector) :
      kind === 'comment-promotion' ? commentPromotion(node) :
      kind === 'notice-ad' ? safe(node) && node.matches('#notice_list.detail-top-lst > li') && !!node.querySelector('.detail-top-lnk > a > .ntc-line-ad') :
      kind === 'embedded-ad' ? embeddedAd(node) :
      kind === 'wrapper' ? safe(node) && node.matches('section.grid') : serviceSlot(node);
  }

  function css() {
    // Install at document start. The marker rule works on older WebViews too;
    // the structural rules avoid a first paint of known slots on current ones.
    var exclusions = protectedAreas.map(function (selector) {
      return ':not(' + selector + '):not(' + selector + ' *)';
    }).join('') + ':not(:has(' + protectedSelector + '))';
    var selectors = adSelectors.concat(extraSelectors).map(function (selector) {
      return 'html[' + rootMarker + '="1"] ' + selector + exclusions;
    });
    return 'html[' + rootMarker + '="1"] [' + marker + '="1"]{' +
      'display:none!important;min-height:0!important;height:0!important;' +
      'margin:0!important;padding:0!important;border:0!important;}' +
      selectors.join(',') + '{display:none!important;}' +
      'html[' + rootMarker + '="1"] :is(.comment-write,#comment_write,#comment_write_reple,#comment_write_mention,#writeForm) .btm-wrt-btns :is(#submit_voice,.sp-write-form-icon.add-voice){display:none!important;}';
  }

  function installStyle() {
    if (!document.documentElement) return;
    // The site's Swiper observes ancestor attributes. Even writing the same
    // value triggers it, then its class updates would trigger our observer.
    if (document.documentElement.getAttribute(rootMarker) !== '1') {
      document.documentElement.setAttribute(rootMarker, '1');
    }
    if (!style || !style.isConnected) {
      style = document.createElement('style');
      style.setAttribute('data-moa-page-cleanup', 'true');
      style.textContent = css();
      (document.head || document.documentElement).appendChild(style);
    }
  }

  function restore(node, record) {
    if (node.style.getPropertyValue('display') === 'none' &&
        node.style.getPropertyPriority('display') === 'important') {
      if (record.display) node.style.setProperty('display', record.display, record.priority);
      else node.style.removeProperty('display');
    }
    if (node.getAttribute(marker) === '1') {
      if (record.marker === null) node.removeAttribute(marker);
      else node.setAttribute(marker, record.marker);
    }
    hidden.delete(node);
  }

  function hide(node, kind) {
    if (!valid(node, kind)) return;
    var record = hidden.get(node);
    var display = node.style.getPropertyValue('display');
    var priority = node.style.getPropertyPriority('display');
    if (!record) {
      record = { display: display, priority: priority, marker: node.getAttribute(marker), kind: kind };
      hidden.set(node, record);
    } else if (display !== 'none' || priority !== 'important') {
      // Remember a legitimate source update so disable never rolls it back.
      record.display = display;
      record.priority = priority;
    }
    if (node.getAttribute(marker) !== '1') node.setAttribute(marker, '1');
    if (display !== 'none' || priority !== 'important') node.style.setProperty('display', 'none', 'important');
  }

  function inert(node) {
    return node.nodeType === 8 || (node.nodeType === 3 && !node.data.trim()) ||
      (node.nodeType === 1 && /^(SCRIPT|STYLE|NOSCRIPT|TEMPLATE)$/.test(node.tagName));
  }

  function collapseSection(node) {
    var parent = node.parentElement;
    if (!parent || !parent.matches('section.grid') || !safe(parent)) return;
    var children = Array.prototype.slice.call(parent.childNodes);
    if (children.every(function (child) {
      return inert(child) || child === node || (child.nodeType === 1 && hidden.has(child));
    })) hide(parent, 'wrapper');
  }

  function scan() {
    if (timer !== null) clearTimeout(timer);
    timer = null;
    scheduled = false;
    if (!active) return;
    if (!supported()) { disable(); return; }
    if (observer) observer.disconnect();
    try {
      installStyle();
      // If the source moves a previously recognized slot into authored content,
      // stop styling it. Disconnected nodes are released rather than retained.
      hidden.forEach(function (record, node) {
        var keep = valid(node, record.kind);
        if (keep && record.kind === 'wrapper') {
          keep = Array.prototype.every.call(node.childNodes, function (child) {
            var childRecord = hidden.get(child);
            return inert(child) || (childRecord && valid(child, childRecord.kind));
          });
        }
        if (!keep) restore(node, record);
        else hide(node, record.kind);
      });
      document.querySelectorAll(adSelector).forEach(function (node) {
        hide(node);
        if (hidden.has(node)) collapseSection(node);
      });
      document.querySelectorAll(embeddedAdSelector).forEach(function (node) {
        hide(node, 'embedded-ad');
      });
      document.querySelectorAll(powerPlaceSelector).forEach(function (slot) {
        hide(slot, 'power-place');
        if (hidden.has(slot)) hide(slot.parentElement, 'power-place-wrapper');
        else slot.querySelectorAll(':scope > ' + placeCardSelector).forEach(function (card) {
          hide(card, 'power-place-card');
        });
      });
      document.querySelectorAll('#comment_box .all-comment-lst > li.comment').forEach(function (node) {
        hide(node, 'comment-promotion');
      });
      document.querySelectorAll('#notice_list.detail-top-lst > li').forEach(function (row) {
        hide(row, 'notice-ad');
      });
      document.querySelectorAll('.view-btm-con').forEach(function (node) {
        if (!discoveryModule(node)) return;
        hide(node, 'discovery');
        if (discoverySection(node.parentElement)) hide(node.parentElement, 'discovery-wrapper');
      });
      document.querySelectorAll('.outside-search-box').forEach(function (node) {
        // The external search has its own source form, unlike an ad slot.
        // Do not treat the community search (.con-search-box) as an extra.
        var section = node.parentElement;
        if (externalSection(section)) hide(section, 'external');
      });
    } finally {
      if (active && observer) observe();
    }
  }

  function externalSection(section) {
    if (!section || !section.isConnected || !section.matches('section.grid') ||
        section.closest(protectedSelector)) return false;
    var node = section.querySelector(':scope > .outside-search-box');
    var title = section.querySelector(':scope > .md-tit-box');
    if (!node || !title || !title.querySelector('.daumtxt') || !node.querySelector('.sp-daum-search')) return false;
    // The verified external-search form is intentionally removable; a login,
    // upload, editor, or community-search form in that section is not.
    var forbidden = '.con-search-box,#writeForm,#comment_write,input[type="password"],' +
      'input[type="file"],textarea,[contenteditable],.capcha-code-box,.thum-txt,.all-comment-lst,' + verificationAreas.join(',');
    if (section.querySelector(forbidden)) return false;
    // Use an exact wrapper with only the source heading and external search.
    return Array.prototype.every.call(section.childNodes, function (child) {
      return inert(child) || child === title || child === node;
    });
  }

  function queue() {
    if (!active || scheduled) return;
    scheduled = true;
    // Yield to input and rendering even if a source script keeps refreshing
    // an advertising slot; never form an unbounded microtask chain.
    timer = setTimeout(scan, 0);
  }

  function observe() {
    // Recognition also depends on the promotion label/destination and on
    // editor/login protections. Attribute-only source updates must release
    // previously hidden nodes as promptly as newly inserted form controls.
    observer.observe(document, { childList: true, subtree: true, characterData: true, attributes: true,
      attributeFilter: ['class', 'id', 'style', 'href', 'role', 'aria-label', 'contenteditable', 'type', marker, 'data-ad-unit', 'data-ad-client', 'data-ad-slot'] });
  }

  function apply() {
    if (!supported()) { disable(); return false; }
    active = true;
    if (!observer) {
      observer = new MutationObserver(queue);
    }
    if (!listening) {
      window.addEventListener('popstate', apply);
      window.addEventListener('hashchange', apply);
      listening = true;
    }
    scan();
    return true;
  }

  function disable() {
    active = false;
    if (timer !== null) clearTimeout(timer);
    timer = null;
    scheduled = false;
    if (observer) observer.disconnect();
    observer = null;
    if (listening) {
      window.removeEventListener('popstate', apply);
      window.removeEventListener('hashchange', apply);
      listening = false;
    }
    hidden.forEach(function (record, node) { restore(node, record); });
    if (style) style.remove();
    style = null;
    if (document.documentElement) document.documentElement.removeAttribute(rootMarker);
  }

  window.MoaPageCleanup = Object.freeze({ version: '1.0.8', apply: apply, disable: disable });
  apply();
})();
