/**
 * Site extras v4: Blooktools themes (winter default), soft buttons, Leaks nav hard-fix
 */
(function () {
  'use strict';
  if (window.__bbSiteExtrasV4) return;
  window.__bbSiteExtrasV4 = 1;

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

  /* Blooktools-style background themes */
  var BT_THEMES = [
    { key: 'winter', name: 'Winter', bgTop: '#A4F4FF', bgMid: '#8ECFF0', bgBottom: '#75A5C3', angle: 160, accent: '#96CEFE', accentDark: '#6C80BE' },
    { key: 'christmas', name: 'Christmas', bgTop: '#4e9a51', bgMid: '#3d7b42', bgBottom: '#2f5e34', angle: 170, accent: '#C9001C', accentDark: '#1FB34F' },
    { key: 'ice', name: 'Ice', bgTop: '#E0F7FA', bgMid: '#B2EBF2', bgBottom: '#81D4FA', angle: 155, accent: '#A0E9FD', accentDark: '#0288D1' },
    { key: 'space', name: 'Space', bgTop: '#1F2833', bgMid: '#0B0C10', bgBottom: '#0a0a14', angle: 150, accent: '#9370DB', accentDark: '#4B0082' },
    { key: 'autumn', name: 'Autumn', bgTop: '#DFA628', bgMid: '#C16A19', bgBottom: '#AD3B2D', angle: 145, accent: '#D8284D', accentDark: '#8B2500' },
    { key: 'summer', name: 'Summer', bgTop: '#89CDDA', bgMid: '#72D6E4', bgBottom: '#FBDCA5', angle: 160, accent: '#D8A93F', accentDark: '#B8860B' },
    { key: 'peach', name: 'Peach', bgTop: '#FFEACD', bgMid: '#FFDAC1', bgBottom: '#FFADAD', angle: 150, accent: '#FFADAD', accentDark: '#E07A7A' },
    { key: 'coral', name: 'Coral', bgTop: '#FF6B6B', bgMid: '#FF8E72', bgBottom: '#FFA07A', angle: 145, accent: '#FF5252', accentDark: '#C62828' }
  ];

  function injectBtThemes() {
    if (typeof siteThemes === 'undefined' || !Array.isArray(siteThemes)) return;
    BT_THEMES.forEach(function (t) {
      if (!siteThemes.some(function (s) { return s.key === t.key; })) {
        // insert before custom
        var idx = siteThemes.findIndex(function (s) { return s.key === 'custom'; });
        if (idx >= 0) siteThemes.splice(idx, 0, t);
        else siteThemes.push(t);
      }
    });
  }

  function forceWinterDefault() {
    try {
      var key = null;
      try { key = localStorage.getItem('blookbase_theme'); } catch (e) {}
      // First visit or classic -> switch to winter as new default
      if (!key || key === 'classic') {
        try { localStorage.setItem('blookbase_theme', 'winter'); } catch (e) {}
        key = 'winter';
      }
      if (typeof setSiteTheme === 'function') {
        setSiteTheme(key);
      } else if (typeof currentThemeKey !== 'undefined') {
        currentThemeKey = key;
        if (typeof applySiteTheme === 'function') applySiteTheme();
      }
    } catch (e) {}
  }

  function injectButtonCss() {
    if (document.getElementById('bb-bt-btn-css')) return;
    var s = document.createElement('style');
    s.id = 'bb-bt-btn-css';
    s.textContent = [
      '/* Soft Blooket / Blooktools style buttons */',
      '.home-card-btn, .home-banner-btn, #view-home button.home-card-btn, #view-home .home-banner-btn {',
      '  font-family: Nunito, sans-serif !important;',
      '  font-weight: 900 !important;',
      '  font-size: 14px !important;',
      '  padding: 12px 22px !important;',
      '  border-radius: 999px !important;',
      '  border: 3px solid rgba(255,255,255,0.95) !important;',
      '  background: #ffffff !important;',
      '  color: #2b5ea7 !important;',
      '  box-shadow: 0 4px 0 rgba(0,0,0,0.12), 0 8px 18px rgba(0,0,0,0.12) !important;',
      '  cursor: pointer !important;',
      '  transition: transform 0.12s ease, filter 0.12s ease, box-shadow 0.12s ease !important;',
      '  text-shadow: none !important;',
      '}',
      '.home-card-btn:hover, .home-banner-btn:hover {',
      '  transform: translateY(-2px) !important;',
      '  filter: brightness(1.04) !important;',
      '  box-shadow: 0 6px 0 rgba(0,0,0,0.12), 0 12px 22px rgba(0,0,0,0.14) !important;',
      '}',
      '.home-card-btn:active, .home-banner-btn:active {',
      '  transform: translateY(1px) !important;',
      '  box-shadow: 0 2px 0 rgba(0,0,0,0.12), 0 4px 10px rgba(0,0,0,0.1) !important;',
      '}',
      '/* Theme cards in settings */',
      '.theme-card {',
      '  border-radius: 14px !important;',
      '  border: 3px solid rgba(255,255,255,0.35) !important;',
      '  overflow: hidden;',
      '}',
      '.theme-card.active {',
      '  border-color: #fff !important;',
      '  box-shadow: 0 0 0 3px rgba(255,255,255,0.45);',
      '}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function fixCountdowns() {
    if (typeof pages === 'undefined' || !Array.isArray(pages)) return;
    var now = new Date();
    pages.forEach(function (p) {
      if (!p || !p.key) return;
      if (p.key === 'spooktober') {
        p.target = new Date('2027-09-30T00:00:00');
        p.doneText = '🎃 SPOOKY PACK IS LIVE! 👻';
        p.title = 'Blooket Spooktober Countdown';
      }
      if (p.key === 'christmas') {
        var liveStart = new Date('2026-12-01T00:00:00');
        var liveEnd = new Date('2027-01-05T00:00:00');
        if (now >= liveStart && now < liveEnd) {
          p.target = liveStart;
          p.doneText = '❄️ BLIZZARD PACK IS LIVE! 🎄';
          p.title = 'Blooket Holidays / Blizzard Countdown';
        } else {
          p.target = new Date('2027-12-01T00:00:00');
          p.doneText = '🎄 Christmas Update is here! 🎄';
          p.title = 'Blooket Christmas Countdown';
        }
      }
      if (p.key === 'valentines') p.target = new Date('2027-02-14T00:00:00');
      if (p.key === 'stpatricks') p.target = new Date('2027-03-17T00:00:00');
      if (p.key === 'spring') p.target = new Date('2027-04-04T00:00:00');
      if (p.key === 'season9' && p.target && p.target < now) {
        p.target = new Date('2027-09-14T17:00:00-05:00');
      }
    });
    try { if (typeof updateCountdown === 'function') updateCountdown(); } catch (e) {}
  }

  function injectThemesSettings() {
    var wrap = document.querySelector('#view-settings .settings-wrap');
    if (!wrap || document.getElementById('theme-grid')) return;
    var sec = document.createElement('div');
    sec.className = 'settings-section';
    sec.id = 'bb-themes-section';
    sec.innerHTML =
      '<h3>Themes <span class="home-card-badge" style="display:inline-block;margin-left:8px;">New</span></h3>' +
      '<p class="settings-hint">Background themes (Blooktools-style). Default is Winter.</p>' +
      '<div class="theme-grid" id="theme-grid"></div>' +
      '<div id="custom-theme-panel" style="display:none;margin-top:14px;">' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">' +
          '<label class="settings-hint">Top<br><input type="color" id="custom-top" onchange="updateCustomTheme(\'bgTop\', this.value)"></label>' +
          '<label class="settings-hint">Bottom<br><input type="color" id="custom-bottom" onchange="updateCustomTheme(\'bgBottom\', this.value)"></label>' +
          '<label class="settings-hint">Accent<br><input type="color" id="custom-accent" onchange="updateCustomTheme(\'accent\', this.value)"></label>' +
          '<label class="settings-hint">Accent dark<br><input type="color" id="custom-accent-dark" onchange="updateCustomTheme(\'accentDark\', this.value)"></label>' +
        '</div>' +
      '</div>' +
      '<div style="margin-top:14px;">' +
        '<p class="settings-hint">Background blook size</p>' +
        '<input type="range" id="bg-size-slider" min="400" max="2400" step="50" oninput="setBgBlookSize(this.value)">' +
        '<span id="bg-size-value" class="settings-hint" style="margin-left:8px;"></span>' +
      '</div>';
    wrap.insertBefore(sec, wrap.firstChild);
    try { if (typeof renderSettings === 'function') renderSettings(); } catch (e) {}
  }

  function fixSidebarSettings() {
    try {
      if (typeof applySidebarLayout === 'function') applySidebarLayout();
      if (typeof renderSidebarLayoutGrid === 'function') renderSidebarLayoutGrid();
      if (typeof updateSidebarBarSize === 'function') updateSidebarBarSize();
    } catch (e) {}
  }

  function ensureLeaksNav() {
    // Always normalize / recreate Leaks link in the main nav list
    var existing = document.querySelector('[data-view="leaks"]');
    if (existing) {
      existing.classList.add('sidebar-link');
      existing.innerHTML =
        '<span class="sidebar-listIcon"><i class="fas fa-user-secret"></i></span>' +
        '<span class="sidebar-text">Leaks</span>';
      existing.setAttribute('onclick', "switchView('leaks')");
      existing.removeAttribute('title');
      return;
    }

    var whats = document.querySelector('[data-view="whatsnew"]');
    var countdown = document.querySelector('[data-view="countdown"]');
    var anchor = whats || countdown;
    if (!anchor) return;

    var parentLi = anchor.closest('li') || anchor.parentElement;
    var navParent = parentLi ? parentLi.parentElement : null;
    if (!navParent) return;

    var li = document.createElement('li');
    li.innerHTML =
      '<button type="button" class="sidebar-link" data-view="leaks" onclick="switchView(\'leaks\')">' +
      '<span class="sidebar-listIcon"><i class="fas fa-user-secret"></i></span>' +
      '<span class="sidebar-text">Leaks</span>' +
      '</button>';

    if (whats && parentLi) {
      if (parentLi.nextSibling) navParent.insertBefore(li, parentLi.nextSibling);
      else navParent.appendChild(li);
    } else {
      navParent.appendChild(li);
    }
  }

  function audioListHtml() {
    return FISH_AUDIO.map(function (a) {
      return (
        '<div style="margin:8px 0;padding:10px 12px;border-radius:10px;background:rgba(0,0,0,0.18);border:2px solid rgba(255,255,255,0.12);">' +
          '<div style="font-weight:800;margin-bottom:6px;">' + a.name + '</div>' +
          '<audio controls preload="none" style="width:100%;max-width:420px;"><source src="' + a.url + '" type="audio/ogg"></audio>' +
        '</div>'
      );
    }).join('');
  }

  function ensureLeaksView() {
    var view = document.getElementById('view-leaks');
    if (view && view.getAttribute('data-bb-leaks') === '4') return;
    if (view) view.remove();

    var settings = document.getElementById('view-settings');
    if (!settings || !settings.parentNode) return;

    view = document.createElement('div');
    view.className = 'main-content';
    view.id = 'view-leaks';
    view.setAttribute('data-bb-leaks', '4');
    view.style.display = 'none';
    view.innerHTML =
      '<h1 class="header-title">Leaks</h1>' +
      '<div class="leaks-wrap">' +
        '<div class="leaks-section">' +
          '<h3>🐟 Fish Tank Trouble <span class="home-card-badge">Coming Soon</span></h3>' +
          '<p style="font-weight:700;margin:0 0 14px;line-height:1.55;opacity:0.95;">' +
          '<b>Leaked gamemode</b> — underwater tank with shop items, coins, and <b>Feed Fish</b>. Not released yet.</p>' +
          '<div style="border-radius:12px;overflow:hidden;border:3px solid rgba(255,255,255,0.25);background:rgba(0,0,0,0.2);margin-bottom:12px;">' +
            '<img src="' + FISH_IMG + '" alt="Fish Tank Trouble leaked gamemode" style="width:100%;height:auto;display:block;" loading="lazy" ' +
            'onerror="this.style.display=\'none\'">' +
          '</div>' +
          '<h3 style="margin-top:18px;">Audio assets (leaked)</h3>' +
          '<p style="font-weight:700;opacity:0.9;margin:0 0 8px;">From the solo-games build:</p>' +
          audioListHtml() +
        '</div>' +
        '<div class="leaks-section" style="margin-top:22px;">' +
          '<h3>🛒 Twilight Bazaar exchange</h3>' +
          '<p style="font-weight:700;margin:0 0 12px;line-height:1.55;opacity:0.95;">' +
          'Exchange sequence — Half a Sandwich (Chroma), Rainbow Astronaut (Mystical), Hamsta Claus, Elf Sweater Snowman, Teal Platypus, and more.</p>' +
          '<div style="border-radius:12px;overflow:hidden;border:3px solid rgba(255,255,255,0.25);background:#000;margin-bottom:8px;">' +
            '<video controls playsinline preload="metadata" style="width:100%;height:auto;display:block;" src="' + BAZAAR_VID + '"></video>' +
          '</div>' +
        '</div>' +
      '</div>';
    settings.parentNode.insertBefore(view, settings);
  }

  function showLeaksView() {
    document.querySelectorAll('.main-content').forEach(function (el) { el.style.display = 'none'; });
    var v = document.getElementById('view-leaks');
    if (v) v.style.display = 'block';
    document.querySelectorAll('.sidebar-link, [data-view]').forEach(function (b) {
      if (b.getAttribute && b.getAttribute('data-view')) {
        b.classList.toggle('active', b.getAttribute('data-view') === 'leaks');
      }
    });
  }

  function patchSwitchViewForLeaks() {
    if (typeof window.switchView !== 'function') return;
    if (window.switchView.__bbLeaksOkV4) return;
    var orig = window.switchView;
    window.switchView = function (view, skipUrl) {
      if (view === 'leaks') {
        try {
          ensureLeaksView();
          showLeaksView();
          try { if (!skipUrl) history.pushState({ view: 'leaks' }, '', '/leaks'); } catch (e) {}
          try { if (window.closeSidebar) window.closeSidebar(); } catch (e) {}
          return;
        } catch (err) { console.warn(err); }
      }
      return orig.call(this, view, skipUrl);
    };
    window.switchView.__bbLeaksOkV4 = 1;
  }

  function handleLeaksDeepLink() {
    try {
      var params = new URLSearchParams(location.search || '');
      var q = params.get('view');
      var path = (location.pathname || '').replace(/\/+$/, '') || '/';
      var fromSession = null;
      try { fromSession = sessionStorage.getItem('bb_view'); if (fromSession) sessionStorage.removeItem('bb_view'); } catch (e) {}
      if (q === 'leaks' || path === '/leaks' || fromSession === 'leaks') {
        ensureLeaksView();
        setTimeout(function () {
          if (typeof window.switchView === 'function') window.switchView('leaks', true);
          else showLeaksView();
        }, 50);
      }
    } catch (e) {}
  }

  function homeThemesCard() {
    var grid = document.querySelector('#view-home .home-grid');
    if (!grid || grid.querySelector('[data-bb-themes-card]')) return;
    var card = document.createElement('div');
    card.className = 'home-card';
    card.setAttribute('data-bb-themes-card', '1');
    card.innerHTML =
      '<div class="home-card-top">' +
        '<span class="home-card-label">Settings</span>' +
        '<span class="home-card-badge">New</span>' +
      '</div>' +
      '<h3>Themes</h3>' +
      '<p>Blooktools-style backgrounds — Winter is the default.</p>' +
      '<button class="home-card-btn" onclick="switchView(\'settings\')">Open Themes →</button>';
    grid.appendChild(card);
  }

  function homeLeaksCard() {
    var grid = document.querySelector('#view-home .home-grid');
    if (!grid || grid.querySelector('[data-bb-leaks-card]')) return;
    var card = document.createElement('div');
    card.className = 'home-card';
    card.setAttribute('data-bb-leaks-card', '1');
    card.innerHTML =
      '<div class="home-card-top">' +
        '<span class="home-card-label">Leaks</span>' +
      '</div>' +
      '<h3>Fish Tank Trouble</h3>' +
      '<p>Leaked gamemode + Twilight Bazaar exchange clip.</p>' +
      '<button class="home-card-btn" onclick="switchView(\'leaks\')">Open Leaks →</button>';
    grid.appendChild(card);
  }

  function formatCommitDate(iso) {
    try {
      var d = new Date(iso);
      return d.toLocaleDateString(undefined, { year: 'numeric', month: 'short', day: 'numeric' }) +
        ' · ' + d.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' });
    } catch (e) { return iso; }
  }

  window.bbGoBackToCommit = function (sha) {
    var url = 'https://cdn.jsdelivr.net/gh/Lag0ndev/publicblookbase@' + sha + '/index.html';
    window.open(url, '_blank', 'noopener');
  };

  function renderGitHubUpdates() {
    var list = document.getElementById('updates-list');
    if (!list) return;
    if (list.getAttribute('data-bb-gh') === '1') return;
    list.setAttribute('data-bb-gh', '1');

    var note = document.createElement('div');
    note.className = 'updates-section';
    note.innerHTML =
      '<div class="updates-header"><span class="updates-version">GitHub</span><span class="updates-date">Live</span></div>' +
      '<div class="updates-title">Repository history</div>' +
      '<p style="font-weight:700;opacity:0.9;margin:8px 0 0;">Every push to <b>publicblookbase</b>. <b>Go back</b> opens that commit snapshot.</p>';
    list.insertBefore(note, list.firstChild);

    var host = document.createElement('div');
    host.id = 'bb-gh-updates';
    host.innerHTML = '<p style="font-weight:800;opacity:0.85;padding:8px 0;">Loading commits…</p>';
    list.insertBefore(host, note.nextSibling);

    fetch('https://api.github.com/repos/Lag0ndev/publicblookbase/commits?per_page=50')
      .then(function (r) { return r.json(); })
      .then(function (commits) {
        if (!Array.isArray(commits)) {
          host.innerHTML = '<p style="font-weight:800;">Could not load commits.</p>';
          return;
        }
        host.innerHTML = commits.map(function (c) {
          var sha = c.sha;
          var short = sha.slice(0, 7);
          var msg = (c.commit && c.commit.message ? c.commit.message : '').split('\n')[0];
          var date = c.commit && c.commit.author ? c.commit.author.date : '';
          var url = c.html_url || ('https://github.com/Lag0ndev/publicblookbase/commit/' + sha);
          return (
            '<div class="updates-section" data-commit="' + sha + '">' +
              '<div class="updates-header">' +
                '<span class="updates-version">' + short + '</span>' +
                '<span class="updates-date">' + formatCommitDate(date) + '</span>' +
              '</div>' +
              '<div class="updates-title">' + msg.replace(/</g, '&lt;') + '</div>' +
              '<ul><li><a href="' + url + '" target="_blank" rel="noopener" style="color:#fff;font-weight:800;text-decoration:underline;">View commit on GitHub</a></li></ul>' +
              '<button type="button" class="home-card-btn" style="margin-top:10px;" onclick="bbGoBackToCommit(\'' + sha + '\')">Go back to this version</button>' +
            '</div>'
          );
        }).join('');
      })
      .catch(function () {
        host.innerHTML = '<p style="font-weight:800;">Could not load commits (network).</p>';
      });
  }

  function boot() {
    injectBtThemes();
    forceWinterDefault();
    injectButtonCss();
    fixCountdowns();
    injectThemesSettings();
    fixSidebarSettings();
    ensureLeaksView();
    ensureLeaksNav();
    patchSwitchViewForLeaks();
    handleLeaksDeepLink();
    homeThemesCard();
    homeLeaksCard();
    renderGitHubUpdates();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  setTimeout(boot, 300);
  setTimeout(boot, 1000);
  setTimeout(boot, 2500);
})();
