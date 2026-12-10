/* Blookbase nav V21 — query-based SPA routes + Games */
(function () {
  'use strict';
  if (window.__bbNavFixV21) return;
  window.__bbNavFixV21 = 1;

  var ALIAS = {
    download: 'home',
    thumbnail: 'home',
    thumbnails: 'home',
    packs: 'market',
    calculator: 'packsim'
  };

  function forceCloseSidebar() {
    try {
      var sidebar = document.getElementById('sidebar');
      var overlay = document.getElementById('sidebar-overlay');
      if (sidebar) {
        sidebar.classList.remove('open');
        if (!document.body.classList.contains('sb-always')) sidebar.style.transform = '';
      }
      if (overlay) {
        overlay.classList.remove('open');
        overlay.style.display = 'none';
        overlay.style.pointerEvents = 'none';
        overlay.style.opacity = '0';
      }
      document.body.classList.remove('no-scroll');
    } catch (e) {}
  }

  function forceOpenSidebar() {
    try {
      var sidebar = document.getElementById('sidebar');
      var overlay = document.getElementById('sidebar-overlay');
      if (sidebar) sidebar.classList.add('open');
      if (overlay) {
        overlay.classList.add('open');
        overlay.style.display = 'block';
        overlay.style.pointerEvents = 'auto';
        overlay.style.opacity = '1';
        overlay.style.zIndex = '700';
      }
    } catch (e) {}
  }

  function isSidebarOpen() {
    var sidebar = document.getElementById('sidebar');
    return !!(sidebar && sidebar.classList.contains('open'));
  }

  window.closeSidebar = function () { forceCloseSidebar(); };
  window.toggleSidebar = function () {
    var always = document.body.classList.contains('sb-always');
    if (always && window.innerWidth > 900) return;
    if (isSidebarOpen()) forceCloseSidebar();
    else forceOpenSidebar();
  };

  function setActiveSidebar(view) {
    document.querySelectorAll('.sidebar-link[data-view]').forEach(function (b) {
      b.classList.toggle('active', b.getAttribute('data-view') === view);
    });
  }

  function urlForView(view) {
    if (!view || view === 'home') return '/';
    return '/?view=' + encodeURIComponent(view);
  }

  function showLeaksOnly() {
    try {
      if (typeof window.__bbEnsureLeaksView === 'function') window.__bbEnsureLeaksView();
      document.querySelectorAll('.main-content').forEach(function (el) {
        el.style.display = 'none';
      });
      var v = document.getElementById('view-leaks');
      if (v) {
        v.style.display = 'flex';
        v.style.flexDirection = 'column';
        v.style.alignItems = 'center';
      }
      setActiveSidebar('leaks');
      try { document.title = 'Blookbase | Leaks'; } catch (e) {}
      forceCloseSidebar();
    } catch (err) {
      console.warn('[bb-nav] showLeaksOnly', err);
    }
  }

  function showGamesOnly() {
    try {
      if (typeof window.__bbEnsureGamesView === 'function') window.__bbEnsureGamesView();
      document.querySelectorAll('.main-content').forEach(function (el) {
        el.style.display = 'none';
      });
      var v = document.getElementById('view-games');
      if (v) {
        v.style.display = 'flex';
        v.style.flexDirection = 'column';
        v.style.alignItems = 'center';
      }
      setActiveSidebar('games');
      try { document.title = 'Blookbase | Games'; } catch (e) {}
      forceCloseSidebar();
    } catch (err) {
      console.warn('[bb-nav] showGamesOnly', err);
    }
  }

  function pushViewUrl(view) {
    try {
      if (location.protocol === 'file:') return;
      var next = urlForView(view);
      var cur = location.pathname + (location.search || '');
      if (cur !== next && cur !== next.replace(/\/$/, '')) {
        history.pushState({ view: view }, '', next);
      }
    } catch (e) {}
  }

  function ensureSwitchView() {
    if (typeof window.switchView !== 'function') return;
    if (window.switchView.__bbRoutingOk) return;

    var orig = window.switchView;
    window.switchView = function (view, skipUrl) {
      try {
        forceCloseSidebar();

        if (ALIAS[view]) view = ALIAS[view];

        if (view === 'leaks') {
          showLeaksOnly();
          if (!skipUrl) pushViewUrl('leaks');
          return;
        }

        if (view === 'games') {
          showGamesOnly();
          if (!skipUrl) pushViewUrl('games');
          return;
        }

        var vl = document.getElementById('view-leaks');
        if (vl) vl.style.display = 'none';
        var vg = document.getElementById('view-games');
        if (vg) vg.style.display = 'none';

        var result = orig.call(this, view, true);
        if (!skipUrl) pushViewUrl(view);
        setActiveSidebar(view);
        return result;
      } catch (err) {
        console.warn('[bb-nav] switchView', err);
      }
    };
    window.switchView.__bbRoutingOk = 1;
  }

  function removeExtraNav() {
    document.querySelectorAll('[data-view="download"], [data-view="thumbnail"]').forEach(function (btn) {
      var li = btn.closest('li');
      if (li) li.remove(); else btn.remove();
    });
  }

  function ensureLeaksNavEarly() {
    if (document.querySelector('[data-view="leaks"]')) return;
    var whats = document.querySelector('[data-view="whatsnew"]');
    if (!whats) return;
    var parentLi = whats.closest('li') || whats.parentElement;
    var navParent = parentLi ? parentLi.parentElement : null;
    if (!navParent) return;
    var li = document.createElement('li');
    li.innerHTML = '<button type="button" class="sidebar-link" data-view="leaks" onclick="switchView(\'leaks\')"><span class="sidebar-listIcon"><i class="fas fa-user-secret"></i></span><span class="sidebar-text">Leaks</span></button>';
    if (parentLi.nextSibling) navParent.insertBefore(li, parentLi.nextSibling);
    else navParent.appendChild(li);
  }

  function ensureGamesNavEarly() {
    if (document.querySelector('[data-view="games"]')) return;
    var anchor = document.querySelector('[data-view="packsim"]') ||
                 document.querySelector('[data-view="gamemodes"]') ||
                 document.querySelector('[data-view="market"]');
    if (!anchor) return;
    var parentLi = anchor.closest('li') || anchor.parentElement;
    var navParent = parentLi ? parentLi.parentElement : null;
    if (!navParent) return;
    var li = document.createElement('li');
    li.innerHTML = '<button type="button" class="sidebar-link" data-view="games" onclick="switchView(\'games\')"><span class="sidebar-listIcon"><i class="fas fa-gamepad"></i></span><span class="sidebar-text">Games</span></button>';
    if (parentLi.nextSibling) navParent.insertBefore(li, parentLi.nextSibling);
    else navParent.appendChild(li);
  }

  function wireOverlay() {
    var overlay = document.getElementById('sidebar-overlay');
    if (!overlay || overlay.__bbCloseWired) return;
    overlay.__bbCloseWired = 1;
    overlay.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();
      forceCloseSidebar();
    }, true);
  }

  function wireMenuBtn() {
    document.querySelectorAll('.menu-btn').forEach(function (btn) {
      if (btn.__bbMenuWired) return;
      btn.__bbMenuWired = 1;
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        e.stopPropagation();
        window.toggleSidebar();
      }, true);
    });
  }

  function wireEscape() {
    if (window.__bbEscWired) return;
    window.__bbEscWired = 1;
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') forceCloseSidebar();
    });
  }

  function injectCss() {
    if (document.getElementById('bb-sidebar-fix-css')) return;
    var st = document.createElement('style');
    st.id = 'bb-sidebar-fix-css';
    st.textContent = '#sidebar-overlay.open{display:block!important;pointer-events:auto!important;opacity:1!important;z-index:700!important;}#sidebar-overlay:not(.open){pointer-events:none!important;}body:not(.sb-always) #sidebar:not(.open){transform:translateX(-100%)!important;}body:not(.sb-always):not(.sb-right):not(.sb-top):not(.sb-bottom) #sidebar.open{transform:translateX(0)!important;}@media(max-width:900px){body.sb-always #sidebar:not(.open){transform:translateX(-100%)!important;}body.sb-always #sidebar.open{transform:translateX(0)!important;}}.online-counter{position:fixed!important;z-index:80!important;right:14px!important;bottom:14px!important;}.watermark{position:fixed!important;z-index:40!important;right:12px!important;bottom:48px!important;white-space:nowrap!important;}#view-leaks{display:none;flex-direction:column;align-items:center;width:100%;}#view-games{display:none;flex-direction:column;align-items:center;width:100%;}';
    document.head.appendChild(st);
  }

  function loadScript(src, attr) {
    if (document.querySelector('script[' + attr + ']')) return;
    var s = document.createElement('script');
    s.src = src;
    s.defer = true;
    s.setAttribute(attr, '1');
    document.head.appendChild(s);
  }

  function loadFixes() {
    loadScript('/bb-calc-online-fix.js?v=blizzard2026', 'data-bb-calc-online');
    loadScript('/bb-watermark-fix.js?v=1', 'data-bb-wm-fix');
    loadScript('/bb-blizzard-whatsnew.js?v=4', 'data-bb-blizzard-wn');
    loadScript('/bb-winter-update.js?v=12', 'data-bb-winter');
    loadScript('/bb-site-extras.js?v=10', 'data-bb-site-extras');
  }

  function forceWatermark() {
    document.querySelectorAll('.watermark').forEach(function (el) {
      el.textContent = 'Lag0n';
    });
  }

  function resolveViewFromLocation() {
    var view = null;
    try {
      view = sessionStorage.getItem('bb_view');
      if (view) sessionStorage.removeItem('bb_view');
    } catch (e) {}
    if (!view) {
      try {
        var params = new URLSearchParams(location.search || '');
        view = params.get('view');
      } catch (e) {}
    }
    if (!view) {
      var seg = (location.pathname.replace(/\/+$/, '') || '/').split('/').filter(Boolean)[0] || '';
      if (seg && seg !== 'index.html') {
        if (ALIAS[seg]) view = ALIAS[seg];
        else view = seg;
      }
    }
    if (view && ALIAS[view]) view = ALIAS[view];
    return view;
  }

  function applyRouteFromLocation() {
    try {
      ensureSwitchView();
      var view = resolveViewFromLocation();
      if (view && typeof window.switchView === 'function') {
        window.switchView(view, true);
      }
    } catch (e) {}
  }

  function wirePopState() {
    if (window.__bbPopWired) return;
    window.__bbPopWired = 1;
    window.addEventListener('popstate', function () {
      applyRouteFromLocation();
    });
  }

  function boot() {
    injectCss();
    ensureSwitchView();
    wireOverlay();
    wireMenuBtn();
    wireEscape();
    wirePopState();
    removeExtraNav();
    ensureLeaksNavEarly();
    ensureGamesNavEarly();
    loadFixes();
    forceWatermark();
    applyRouteFromLocation();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  setTimeout(boot, 250);
  setTimeout(function () {
    ensureSwitchView();
    ensureLeaksNavEarly();
    ensureGamesNavEarly();
    forceWatermark();
  }, 900);
})();
