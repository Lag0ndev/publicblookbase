/**
 * Site extras v5: BlookTools dark winter + snow + Leaks
 */
(function () {
  'use strict';
  if (window.__bbSiteExtrasV5) return;
  window.__bbSiteExtrasV5 = 1;

  var FISH_IMG = '/assets/fish-tank.jpg';
  var BAZAAR_VID = '/assets/twilight-bazaar.mp4';
  var FISH_AUDIO = [
    { name: 'backgroundLoop', url: 'https://ac.blooket.com/solo-games/0969f4fc3b776cf7a68e0dfcb8d3c99c172509b4/_next/static/media/backgroundLoop.fb4d749e.ogg' },
    { name: 'buyFish', url: 'https://ac.blooket.com/solo-games/0969f4fc3b776cf7a68e0dfcb8d3c99c172509b4/_next/static/media/buyFish.01f3a7ac.ogg' },
    { name: 'collectCoin', url: 'https://ac.blooket.com/solo-games/0969f4fc3b776cf7a68e0dfcb8d3c99c172509b4/_next/static/media/collectCoin.ab690830.ogg' },
    { name: 'decreaseFishLevel', url: 'https://ac.blooket.com/solo-games/0969f4fc3b776cf7a68e0dfcb8d3c99c172509b4/_next/static/media/decreaseFishLevel.7e59772a.ogg' },
    { name: 'dropFood', url: 'https://ac.blooket.com/solo-games/0969f4fc3b776cf7a68e0dfcb8d3c99c172509b4/_next/static/media/dropFood.36438a6f.ogg' },
    { name: 'eatFood', url: 'https://ac.blooket.com/solo-games/0969f4fc3b776cf7a68e0dfcb8d3c99c172509b4/_next/static/media/eatFood.582c864f.ogg' },
    { name: 'enemyLoop', url: 'https://ac.blooket.com/solo-games/0969f4fc3b776cf7a68e0dfcb8d3c99c172509b4/_next/static/media/enemyLoop.cef07fc3.ogg' },
    { name: 'spatulaAnchor', url: 'https://ac.blooket.com/solo-games/0969f4fc3b776cf7a68e0dfcb8d3c99c172509b4/_next/static/media/spatulaAnchor.58593ddb.ogg' },
    { name: 'stickHammer', url: 'https://ac.blooket.com/solo-games/0969f4fc3b776cf7a68e0dfcb8d3c99c172509b4/_next/static/media/stickHammer.637d91e6.ogg' }
  ];

  var BT_THEMES = [
    { key: 'winter', name: 'Winter', bgTop: '#0b192c', bgMid: '#1e3e62', bgBottom: '#000000', angle: 180, accent: '#3b82b8', accentDark: '#1e5483' },
    { key: 'dark', name: 'Dark', bgTop: '#14161f', bgMid: '#0d0f14', bgBottom: '#0a0a10', angle: 135, accent: '#7c3aed', accentDark: '#5b21b6' },
    { key: 'christmas', name: 'Christmas', bgTop: '#1b3a1f', bgMid: '#2f5e34', bgBottom: '#0d1a0e', angle: 170, accent: '#C9001C', accentDark: '#1FB34F' },
    { key: 'spring', name: 'Spring', bgTop: '#1b4332', bgMid: '#2d6a4f', bgBottom: '#40916c', angle: 180, accent: '#d9619a', accentDark: '#a53a70' },
    { key: 'autumn', name: 'Autumn', bgTop: '#43281c', bgMid: '#6f1d1b', bgBottom: '#99582a', angle: 180, accent: '#c4571a', accentDark: '#8f3d0f' },
    { key: 'ice', name: 'Ice', bgTop: '#0a1628', bgMid: '#1a3a5c', bgBottom: '#0d2137', angle: 160, accent: '#7dd3fc', accentDark: '#0284c7' },
    { key: 'space', name: 'Space', bgTop: '#0B0C10', bgMid: '#1F2833', bgBottom: '#0a0a14', angle: 150, accent: '#9370DB', accentDark: '#4B0082' }
  ];

  function injectBtThemes() {
    if (typeof siteThemes === 'undefined' || !Array.isArray(siteThemes)) return;
    BT_THEMES.forEach(function (t) {
      var existing = siteThemes.find(function (s) { return s.key === t.key; });
      if (existing) Object.assign(existing, t);
      else {
        var idx = siteThemes.findIndex(function (s) { return s.key === 'custom'; });
        if (idx >= 0) siteThemes.splice(idx, 0, t); else siteThemes.push(t);
      }
    });
  }

  function forceWinterDefault() {
    try {
      var key = null;
      try { key = localStorage.getItem('blookbase_theme'); } catch (e) {}
      if (!key || key === 'classic') {
        try { localStorage.setItem('blookbase_theme', 'winter'); } catch (e) {}
        key = 'winter';
      }
      if (typeof setSiteTheme === 'function') setSiteTheme(key);
      else if (typeof currentThemeKey !== 'undefined') {
        currentThemeKey = key;
        if (typeof applySiteTheme === 'function') applySiteTheme();
      }
    } catch (e) {}
  }

  function injectCss() {
    if (document.getElementById('bb-bt-css')) return;
    var s = document.createElement('style');
    s.id = 'bb-bt-css';
    s.textContent = [
      '.home-card-btn,.home-banner-btn{font-family:Nunito,sans-serif!important;font-weight:900!important;font-size:14px!important;padding:12px 22px!important;border-radius:12px!important;border:1px solid rgba(255,255,255,.25)!important;background:#3ecf4a!important;color:#fff!important;box-shadow:0 6px 16px rgba(0,0,0,.25)!important;cursor:pointer!important;transition:transform .15s ease,filter .15s ease!important;}',
      '.home-card-btn:hover,.home-banner-btn:hover{transform:translateY(-2px) scale(1.02)!important;filter:brightness(1.08)!important;}',
      '.bb-snowflake{position:fixed;top:-10vh;background:#FFF;border-radius:50%;pointer-events:none;z-index:5;box-shadow:0 0 8px rgba(255,255,255,.95);animation:bbFallSnow linear forwards;}',
      '@keyframes bbFallSnow{0%{transform:translateY(0) translateX(0);opacity:.85}100%{transform:translateY(120vh) translateX(var(--snow-drift,30px));opacity:0}}',
      '@media (prefers-reduced-motion:reduce){.bb-snowflake{display:none!important}}'
    ].join('\n');
    document.head.appendChild(s);
  }

  var snowInterval = null;
  function spawnSnowflake() {
    var snow = document.createElement('div');
    snow.className = 'bb-snowflake';
    snow.style.left = (Math.random() * 108 - 4) + 'vw';
    var size = Math.random() * 6 + 2;
    snow.style.width = size + 'px';
    snow.style.height = size + 'px';
    snow.style.opacity = (Math.random() * 0.55 + 0.4).toFixed(2);
    var duration = Math.random() * 3.8 + 2.8;
    snow.style.animationDuration = duration + 's';
    snow.style.setProperty('--snow-drift', (Math.random() * 80 - 40) + 'px');
    document.body.appendChild(snow);
    setTimeout(function () { if (snow.parentNode) snow.remove(); }, duration * 1000 + 50);
  }
  function startSnow() {
    if (snowInterval) return;
    for (var i = 0; i < 70; i++) {
      spawnSnowflake();
      var flakes = document.querySelectorAll('.bb-snowflake');
      var flake = flakes[flakes.length - 1];
      if (flake) {
        flake.style.top = (Math.random() * 100 - 10) + 'vh';
        flake.style.animationDelay = (-Math.random() * 5) + 's';
      }
    }
    snowInterval = setInterval(function () { if (!document.hidden) spawnSnowflake(); }, 42);
  }
  function stopSnow() {
    clearInterval(snowInterval); snowInterval = null;
    document.querySelectorAll('.bb-snowflake').forEach(function (s) { s.remove(); });
  }
  function maybeSnow() {
    var key = null;
    try { key = localStorage.getItem('blookbase_theme'); } catch (e) {}
    if (!key) key = 'winter';
    if (key === 'winter' || key === 'christmas' || key === 'ice') startSnow();
    else stopSnow();
  }

  function loadFishImage() {
    fetch('/assets/fish-tank.b64.txt').then(function (r) { return r.ok ? r.text() : Promise.reject(); }).then(function (t) {
      if (!t || t.indexOf('PLACEHOLDER') === 0) return;
      FISH_IMG = 'data:image/jpeg;base64,' + t.replace(/\s+/g, '');
      document.querySelectorAll('img[alt="Fish Tank Trouble"]').forEach(function (img) { img.src = FISH_IMG; });
    }).catch(function () {});
  }

  function ensureLeaksNav() {
    var existing = document.querySelector('[data-view="leaks"]');
    if (existing) {
      existing.classList.add('sidebar-link');
      existing.innerHTML = '<span class="sidebar-listIcon"><i class="fas fa-user-secret"></i></span><span class="sidebar-text">Leaks</span>';
      existing.setAttribute('onclick', "switchView('leaks')");
      return;
    }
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

  function audioHtml() {
    return FISH_AUDIO.map(function (a) {
      return '<div style="margin:8px 0;padding:10px 12px;border-radius:10px;background:rgba(0,0,0,.25);border:2px solid rgba(255,255,255,.12)"><div style="font-weight:800;margin-bottom:6px">' + a.name + '</div><audio controls preload="none" style="width:100%;max-width:420px"><source src="' + a.url + '" type="audio/ogg"></audio></div>';
    }).join('');
  }

  function ensureLeaksView() {
    var view = document.getElementById('view-leaks');
    if (view && view.getAttribute('data-bb-leaks') === '5') return;
    if (view) view.remove();
    var settings = document.getElementById('view-settings');
    if (!settings || !settings.parentNode) return;
    view = document.createElement('div');
    view.className = 'main-content';
    view.id = 'view-leaks';
    view.setAttribute('data-bb-leaks', '5');
    view.style.display = 'none';
    view.innerHTML =
      '<h1 class="header-title">Leaks</h1><div class="leaks-wrap">' +
      '<div class="leaks-section"><h3>🐟 Fish Tank Trouble <span class="home-card-badge">Coming Soon</span></h3>' +
      '<p style="font-weight:700;margin:0 0 14px;line-height:1.55;opacity:.95"><b>Leaked gamemode</b> — underwater tank with shop, coins, and <b>Feed Fish</b>.</p>' +
      '<div style="border-radius:12px;overflow:hidden;border:3px solid rgba(255,255,255,.2);background:rgba(0,0,0,.3);margin-bottom:12px">' +
      '<img src="' + FISH_IMG + '" alt="Fish Tank Trouble" style="width:100%;height:auto;display:block"></div>' +
      '<h3 style="margin-top:18px">Audio assets (leaked)</h3>' + audioHtml() + '</div>' +
      '<div class="leaks-section" style="margin-top:22px"><h3>🛒 Twilight Bazaar exchange</h3>' +
      '<p style="font-weight:700;margin:0 0 12px;line-height:1.55;opacity:.95">Exchange clip — Sandwich, Rainbow Astronaut, Hamsta Claus, Elf Sweater Snowman, Teal Platypus, more.</p>' +
      '<div style="border-radius:12px;overflow:hidden;border:3px solid rgba(255,255,255,.2);background:#000">' +
      '<video controls playsinline preload="metadata" style="width:100%;height:auto;display:block" src="' + BAZAAR_VID + '"></video></div></div></div>';
    settings.parentNode.insertBefore(view, settings);
    loadFishImage();
  }

  function showLeaksView() {
    document.querySelectorAll('.main-content').forEach(function (el) { el.style.display = 'none'; });
    var v = document.getElementById('view-leaks');
    if (v) v.style.display = 'block';
    document.querySelectorAll('.sidebar-link,[data-view]').forEach(function (b) {
      if (b.getAttribute && b.getAttribute('data-view')) b.classList.toggle('active', b.getAttribute('data-view') === 'leaks');
    });
  }

  function patchSwitchView() {
    if (typeof window.switchView !== 'function' || window.switchView.__bbLeaksOkV5) return;
    var orig = window.switchView;
    window.switchView = function (view, skipUrl) {
      if (view === 'leaks') {
        ensureLeaksView(); showLeaksView();
        try { if (!skipUrl) history.pushState({ view: 'leaks' }, '', '/leaks'); } catch (e) {}
        try { if (window.closeSidebar) window.closeSidebar(); } catch (e) {}
        return;
      }
      setTimeout(maybeSnow, 30);
      return orig.call(this, view, skipUrl);
    };
    window.switchView.__bbLeaksOkV5 = 1;
  }

  function handleDeepLink() {
    try {
      var params = new URLSearchParams(location.search || '');
      var path = (location.pathname || '').replace(/\/+$/, '') || '/';
      var fromSession = null;
      try { fromSession = sessionStorage.getItem('bb_view'); if (fromSession) sessionStorage.removeItem('bb_view'); } catch (e) {}
      if (params.get('view') === 'leaks' || path === '/leaks' || fromSession === 'leaks') {
        ensureLeaksView();
        setTimeout(function () {
          if (typeof window.switchView === 'function') window.switchView('leaks', true);
          else showLeaksView();
        }, 50);
      }
    } catch (e) {}
  }

  function injectThemesSettings() {
    var wrap = document.querySelector('#view-settings .settings-wrap');
    if (!wrap || document.getElementById('theme-grid')) return;
    var sec = document.createElement('div');
    sec.className = 'settings-section';
    sec.id = 'bb-themes-section';
    sec.innerHTML = '<h3>Themes <span class="home-card-badge" style="display:inline-block;margin-left:8px">New</span></h3><p class="settings-hint">BlookTools-style. Winter (dark) is default — snow on Winter / Ice / Christmas.</p><div class="theme-grid" id="theme-grid"></div>';
    wrap.insertBefore(sec, wrap.firstChild);
    try { if (typeof renderSettings === 'function') renderSettings(); } catch (e) {}
  }

  function patchThemeSnow() {
    if (typeof window.setSiteTheme !== 'function' || window.setSiteTheme.__bbSnow) return;
    var orig = window.setSiteTheme;
    window.setSiteTheme = function (key) {
      var r = orig.apply(this, arguments);
      setTimeout(maybeSnow, 20);
      return r;
    };
    window.setSiteTheme.__bbSnow = 1;
  }

  function boot() {
    injectBtThemes();
    forceWinterDefault();
    injectCss();
    patchThemeSnow();
    maybeSnow();
    injectThemesSettings();
    ensureLeaksView();
    ensureLeaksNav();
    patchSwitchView();
    handleDeepLink();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  setTimeout(boot, 300);
  setTimeout(boot, 1200);
})();
