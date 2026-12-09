/**
 * Site extras v3: leaks SPA, default classic theme, GitHub updates + go-back,
 * Fish Tank Trouble + Bazaar media, clean Leaks nav (no New badge).
 */
(function () {
  'use strict';
  if (window.__bbSiteExtrasV3) return;
  window.__bbSiteExtrasV3 = 1;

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

  function forceDefaultTheme() {
    try {
      if (typeof setSiteTheme === 'function') {
        var key = null;
        try { key = localStorage.getItem('blookbase_theme'); } catch (e) {}
        if (!key) setSiteTheme('classic');
        else if (typeof applySiteTheme === 'function' && typeof currentView !== 'undefined' && currentView !== 'countdown') {
          applySiteTheme();
        }
      } else if (typeof applySiteTheme === 'function') {
        applySiteTheme();
      }
    } catch (e) {}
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
    try {
      if (typeof updateCountdown === 'function') updateCountdown();
    } catch (e) {}
  }

  function injectThemesSettings() {
    var wrap = document.querySelector('#view-settings .settings-wrap');
    if (!wrap || document.getElementById('theme-grid')) return;
    var sec = document.createElement('div');
    sec.className = 'settings-section';
    sec.id = 'bb-themes-section';
    sec.innerHTML =
      '<h3>Themes <span class="home-card-badge" style="display:inline-block;margin-left:8px;">New</span></h3>' +
      '<p class="settings-hint">Pick a site color theme. Default is Classic.</p>' +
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
    var existing = document.querySelector('[data-view="leaks"]');
    if (existing) {
      // Normalize UI to match other sidebar links; strip New badge
      existing.classList.add('sidebar-link');
      existing.innerHTML =
        '<span class="sidebar-listIcon"><i class="fas fa-user-secret"></i></span>' +
        '<span class="sidebar-text">Leaks</span>';
      existing.setAttribute('onclick', "switchView('leaks')");
      return;
    }
    var whats = document.querySelector('[data-view="whatsnew"]');
    if (!whats) return;
    var parentLi = whats.closest('li') || whats.parentElement;
    var navParent = parentLi ? parentLi.parentElement : null;
    if (!navParent) return;
    var li = document.createElement('li');
    li.innerHTML =
      '<button class="sidebar-link" data-view="leaks" onclick="switchView(\'leaks\')">' +
      '<span class="sidebar-listIcon"><i class="fas fa-user-secret"></i></span>' +
      '<span class="sidebar-text">Leaks</span>' +
      '</button>';
    if (parentLi.nextSibling) navParent.insertBefore(li, parentLi.nextSibling);
    else navParent.appendChild(li);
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
    if (view && view.getAttribute('data-bb-leaks') === '3') return;
    if (view) view.remove();

    var settings = document.getElementById('view-settings');
    if (!settings || !settings.parentNode) return;

    view = document.createElement('div');
    view.className = 'main-content';
    view.id = 'view-leaks';
    view.setAttribute('data-bb-leaks', '3');
    view.style.display = 'none';
    view.innerHTML =
      '<h1 class="header-title">Leaks</h1>' +
      '<div class="leaks-wrap">' +
        '<div class="leaks-section">' +
          '<h3>🐟 Fish Tank Trouble <span class="home-card-badge">Coming Soon</span></h3>' +
          '<p style="font-weight:700;margin:0 0 14px;line-height:1.55;opacity:0.95;">' +
          '<b>Leaked gamemode</b> — underwater tank with shop items, coins, and <b>Feed Fish</b>. Not released yet.</p>' +
          '<div style="border-radius:12px;overflow:hidden;border:3px solid rgba(255,255,255,0.25);background:rgba(0,0,0,0.2);margin-bottom:12px;">' +
            '<img src="' + FISH_IMG + '" alt="Fish Tank Trouble leaked gamemode" style="width:100%;height:auto;display:block;" loading="lazy">' +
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
    if (window.switchView.__bbLeaksOkV3) return;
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
    window.switchView.__bbLeaksOkV3 = 1;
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
      '<p>Color themes in Settings — Classic is the default.</p>' +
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

  window goBackToCommit(sha) {
    // Exact tree at this commit via jsDelivr (static files as of that SHA)
    var url = 'https://cdn.jsdelivr.net/gh/Lag0ndev/publicblookbase@' + sha + '/index.html';
    window.open(url, '_blank', 'noopener');
  }
  window.bbGoBackToCommit = goBackToCommit;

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
      '<p style="font-weight:700;opacity:0.9;margin:8px 0 0;">Every push to <b>publicblookbase</b>. Use <b>Go back</b> to open the site files exactly as they were at that commit (jsDelivr snapshot).</p>';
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
              '<ul>' +
                '<li><a href="' + url + '" target="_blank" rel="noopener" style="color:#fff;font-weight:800;text-decoration:underline;">View commit on GitHub</a></li>' +
              '</ul>' +
              '<button type="button" class="home-card-btn" style="margin-top:10px;" ' +
                'onclick="bbGoBackToCommit(\'' + sha + '\')">Go back to this version</button>' +
            '</div>'
          );
        }).join('');
      })
      .catch(function () {
        host.innerHTML = '<p style="font-weight:800;">Could not load commits (network).</p>';
      });
  }

  function boot() {
    forceDefaultTheme();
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
  setTimeout(boot, 400);
  setTimeout(boot, 1500);
})();
