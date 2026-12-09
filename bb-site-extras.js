/**
 * Site extras: countdown rollover, themes UI, leaks (Fish Tank Trouble + audio), home New
 */
(function () {
  'use strict';
  if (window.__bbSiteExtrasV2) return;
  window.__bbSiteExtrasV2 = 1;

  var FISH_IMG = '/assets/fish-tank-trouble.jpg';

  function loadFishImg(cb) {
    fetch('/assets/fish-tank-trouble.b64').then(function(r){return r.text();}).then(function(t){
      if (!t || t.indexOf('PLACEHOLDER') === 0) return;
      FISH_IMG = 'data:image/jpeg;base64,' + t.trim();
      if (cb) cb();
      document.querySelectorAll('img[alt="Fish Tank Trouble leaked gamemode"]').forEach(function(img){ img.src = FISH_IMG; });
    }).catch(function(){});
  }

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

  function fixCountdowns() {
    if (typeof pages === 'undefined' || !Array.isArray(pages)) return;
    var now = new Date();

    pages.forEach(function (p) {
      if (!p || !p.key) return;

      if (p.key === 'spooktober') {
        p.target = new Date('2027-09-30T00:00:00');
        p.doneText = '🎃 SPOOKY PACK IS LIVE! 👻';
        p.title = 'Blooket Spooktober Countdown';
        if (!Array.isArray(p.history)) p.history = [];
        if (p.history.indexOf('2027 — September 30th (est.)') === -1) {
          p.history.push('2027 — September 30th (est.)');
        }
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
        if (!Array.isArray(p.history)) p.history = [];
        if (p.history.indexOf('2026 — December 1st (Blizzard Pack LIVE)') === -1) {
          p.history.push('2026 — December 1st (Blizzard Pack LIVE)');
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
      var liveStart = new Date('2026-12-01T00:00:00');
      var liveEnd = new Date('2027-01-05T00:00:00');
      var xmasIdx = pages.findIndex(function (p) { return p.key === 'christmas'; });
      if (xmasIdx >= 0 && now >= liveStart && now < liveEnd && typeof applyPage === 'function') {
        if (pages[currentPage] && pages[currentPage].key === 'spooktober') applyPage(xmasIdx);
      }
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
      '<p class="settings-hint">Pick a site color theme. Custom lets you set your own colors.</p>' +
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
      var alwaysCb = document.getElementById('sidebar-always');
      if (alwaysCb && typeof sidebarAlways !== 'undefined') alwaysCb.checked = !!sidebarAlways;
    } catch (e) {}
  }

  function ensureLeaksNav() {
    if (document.querySelector('[data-view="leaks"]')) return;
    var whats = document.querySelector('[data-view="whatsnew"]');
    if (!whats) return;
    var parentLi = whats.closest('li') || whats.parentElement;
    var navParent = parentLi ? parentLi.parentElement : null;
    if (!navParent) return;

    var li = document.createElement('li');
    li.innerHTML =
      '<button class="sidebar-link" data-view="leaks" onclick="switchView(\'leaks\')">' +
      '<i class="fas fa-user-secret"></i>' +
      '<span>Leaks</span>' +
      '<span class="home-card-badge" style="margin-left:6px;">New</span>' +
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
    if (document.getElementById('view-leaks')) return;
    var settings = document.getElementById('view-settings');
    if (!settings || !settings.parentNode) return;

    var view = document.createElement('div');
    view.className = 'main-content';
    view.id = 'view-leaks';
    view.style.display = 'none';
    view.innerHTML =
      '<h1 class="header-title">Leaks</h1>' +
      '<div class="leaks-wrap">' +
        '<div class="leaks-section">' +
          '<h3>🐟 Fish Tank Trouble <span class="home-card-badge">Coming Soon</span></h3>' +
          '<p style="font-weight:700;margin:0 0 14px;line-height:1.55;opacity:0.95;">' +
          '<b>Leaked gamemode</b> — underwater tank mode with shop items, coins, and <b>Feed Fish</b>. ' +
          'Not released yet — preview leak only.</p>' +
          '<div style="border-radius:12px;overflow:hidden;border:3px solid rgba(255,255,255,0.25);background:rgba(0,0,0,0.2);margin-bottom:12px;">' +
            '<img src="' + FISH_IMG + '" alt="Fish Tank Trouble leaked gamemode" style="width:100%;height:auto;display:block;" loading="lazy">' +
          '</div>' +
          '<h3 style="margin-top:18px;">Audio assets (leaked)</h3>' +
          '<p style="font-weight:700;opacity:0.9;margin:0 0 8px;">From the solo-games build — play samples below:</p>' +
          audioListHtml() +
        '</div>' +
        '<div class="leaks-section" style="margin-top:22px;">' +
          '<h3>🛒 Twilight Bazaar exchange</h3>' +
          '<p style="font-weight:700;margin:0 0 12px;line-height:1.55;opacity:0.95;">' +
          'Bazaar exchange runs — Half a Sandwich (Chroma), Rainbow Astronaut (Mystical), Hamsta Claus, Elf Sweater Snowman, Teal Platypus, and more.</p>' +
          '<p style="font-size:12px;font-weight:700;opacity:0.85;">Clip covers exchange sequence (sandwich, rainbow astronaut, holiday mysticals, teal platypus).</p>' +
        '</div>' +
      '</div>';

    settings.parentNode.insertBefore(view, settings);
  }

  function patchSwitchViewForLeaks() {
    if (typeof window.switchView !== 'function') return;
    if (window.switchView.__bbLeaksOk) return;
    var orig = window.switchView;
    window.switchView = function (view, skipUrl) {
      if (view === 'leaks') {
        try {
          document.querySelectorAll('.main-content').forEach(function (el) { el.style.display = 'none'; });
          var v = document.getElementById('view-leaks');
          if (v) v.style.display = 'block';
          document.querySelectorAll('.sidebar-link, [data-view]').forEach(function (b) {
            if (b.getAttribute && b.getAttribute('data-view')) {
              b.classList.toggle('active', b.getAttribute('data-view') === 'leaks');
            }
          });
          try { if (!skipUrl) history.pushState({ view: 'leaks' }, '', '/leaks'); } catch (e) {}
          try { if (window.closeSidebar) window.closeSidebar(); } catch (e) {}
          return;
        } catch (err) { console.warn(err); }
      }
      return orig.call(this, view, skipUrl);
    };
    window.switchView.__bbLeaksOk = 1;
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
      '<p>Color themes in Settings — Classic, Midnight, Sunset, Forest, or Custom.</p>' +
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
        '<span class="home-card-badge">New</span>' +
      '</div>' +
      '<h3>Fish Tank Trouble</h3>' +
      '<p>Leaked gamemode coming soon — tank preview + audio assets.</p>' +
      '<button class="home-card-btn" onclick="switchView(\'leaks\')">Open Leaks →</button>';
    grid.appendChild(card);
  }

  function boot() {
    fixCountdowns();
    injectThemesSettings();
    fixSidebarSettings();
    loadFishImg();
    ensureLeaksView();
    ensureLeaksNav();
    patchSwitchViewForLeaks();
    homeThemesCard();
    homeLeaksCard();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  setTimeout(boot, 400);
  setTimeout(boot, 1500);
})();
