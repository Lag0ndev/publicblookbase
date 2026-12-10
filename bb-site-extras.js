/**
 * Site extras v9: themes + snow + Leaks + performance + Shorts + Games shell
 * (routing owned by bb-nav-fix)
 */
(function () {
  'use strict';
  if (window.__bbSiteExtrasV9) return;
  window.__bbSiteExtrasV9 = 1;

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
      '@media (prefers-reduced-motion:reduce){.bb-snowflake{display:none!important}}',
      '#view-leaks{width:100%;}',
      '#view-leaks .leaks-wrap{max-width:820px;width:100%;padding:12px 16px 40px;box-sizing:border-box;}',
      '#view-leaks .leaks-section{background:rgba(0,0,0,.22);border:2px solid rgba(255,255,255,.12);border-radius:14px;padding:16px;}',
      '#view-games{width:100%;}',
      '#view-games .games-wrap{max-width:960px;width:100%;}'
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
    try { if (localStorage.getItem('blookbase_no_anim') === '1') { stopSnow(); return; } } catch (e) {}
    var key = null;
    try { key = localStorage.getItem('blookbase_theme'); } catch (e) {}
    if (!key) key = 'winter';
    if (key === 'winter' || key === 'christmas' || key === 'ice') startSnow();
    else stopSnow();
  }

  function ensureLeaksNav() {
    var existing = document.querySelector('[data-view="leaks"]');
    if (existing) {
      existing.classList.add('sidebar-link');
      if (!existing.querySelector('.sidebar-text')) {
        existing.innerHTML = '<span class="sidebar-listIcon"><i class="fas fa-user-secret"></i></span><span class="sidebar-text">Leaks</span>';
      }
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
    if (view && view.getAttribute('data-bb-leaks') === '7') return view;
    if (view) view.remove();
    var anchor = document.getElementById('view-settings') || document.getElementById('view-about') || document.querySelector('.main-content');
    if (!anchor || !anchor.parentNode) return null;
    view = document.createElement('div');
    view.className = 'main-content';
    view.id = 'view-leaks';
    view.setAttribute('data-bb-leaks', '7');
    view.style.display = 'none';
    view.style.flexDirection = 'column';
    view.style.alignItems = 'center';
    view.innerHTML =
      '<h1 class="header-title">Leaks</h1><div class="leaks-wrap">' +
      '<div class="leaks-section"><h3>🐟 Fish Tank Trouble <span class="home-card-badge">Coming Soon</span></h3>' +
      '<p style="font-weight:700;margin:0 0 14px;line-height:1.55;opacity:.95"><b>Leaked gamemode</b> — underwater tank with shop, coins, and <b>Feed Fish</b>.</p>' +
      '<div style="border-radius:12px;overflow:hidden;border:3px solid rgba(255,255,255,.2);background:rgba(0,0,0,.3);margin-bottom:12px">' +
      '<img src="' + FISH_IMG + '" alt="Fish Tank Trouble" style="width:100%;height:auto;display:block" onerror="this.style.display=\'none\'"></div>' +
      '<h3 style="margin-top:18px">Audio assets (leaked)</h3>' + audioHtml() + '</div>' +
      '<div class="leaks-section" style="margin-top:22px"><h3>🛒 Twilight Bazaar exchange</h3>' +
      '<p style="font-weight:700;margin:0 0 12px;line-height:1.55;opacity:.95">Exchange clip — Sandwich, Rainbow Astronaut, Hamsta Claus, Elf Sweater Snowman, Teal Platypus, more.</p>' +
      '<div style="border-radius:12px;overflow:hidden;border:3px solid rgba(255,255,255,.2);background:#000">' +
      '<video controls playsinline preload="metadata" style="width:100%;height:auto;display:block" src="' + BAZAAR_VID + '"></video></div></div></div>';
    anchor.parentNode.insertBefore(view, anchor);
    return view;
  }

  window.__bbEnsureLeaksView = ensureLeaksView;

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

  function applyNoAnim(on) {
    try {
      if (on) {
        document.body.classList.add('bb-no-anim');
        localStorage.setItem('blookbase_no_anim', '1');
        stopSnow();
      } else {
        document.body.classList.remove('bb-no-anim');
        localStorage.setItem('blookbase_no_anim', '0');
        maybeSnow();
      }
    } catch (e) {}
  }

  function injectNoAnimCss() {
    if (document.getElementById('bb-no-anim-css')) return;
    var s = document.createElement('style');
    s.id = 'bb-no-anim-css';
    s.textContent = [
      'body.bb-no-anim *, body.bb-no-anim *::before, body.bb-no-anim *::after{',
      '  animation:none!important; transition:none!important; scroll-behavior:auto!important;',
      '}',
      'body.bb-no-anim .bb-snowflake{display:none!important;}',
      'body.bb-no-anim .bgBlooks{animation:none!important;}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function injectPerformanceSettings() {
    var wrap = document.querySelector('#view-settings .settings-wrap');
    if (!wrap || document.getElementById('bb-perf-section')) return;
    var sec = document.createElement('div');
    sec.className = 'settings-section';
    sec.id = 'bb-perf-section';
    var checked = false;
    try { checked = localStorage.getItem('blookbase_no_anim') === '1'; } catch (e) {}
    sec.innerHTML =
      '<h3>Performance</h3>' +
      '<p class="settings-hint">Turn off motion to make the site feel snappier on slower devices.</p>' +
      '<label class="custom-color-item" style="flex-direction:row;align-items:center;gap:10px;cursor:pointer;">' +
      '<input type="checkbox" id="bb-no-anim-toggle" ' + (checked ? 'checked ' : '') +
      'onchange="window.__bbSetNoAnim(this.checked)" style="width:18px;height:18px;accent-color:#fff;">' +
      '<span>Remove animations</span></label>';
    var themes = document.getElementById('bb-themes-section');
    if (themes && themes.parentNode === wrap) {
      if (themes.nextSibling) wrap.insertBefore(sec, themes.nextSibling);
      else wrap.appendChild(sec);
    } else {
      wrap.insertBefore(sec, wrap.firstChild);
    }
    window.__bbSetNoAnim = function (on) { applyNoAnim(!!on); };
  }

  function isShortVideo(v) {
    if (!v) return false;
    if (v.isShort === true) return true;
    var title = String(v.title || '');
    var desc = String(v.description || v.desc || '');
    if (/#shorts?\b/i.test(title) || /#shorts?\b/i.test(desc)) return true;
    if (v.durationSeconds != null && Number(v.durationSeconds) > 0 && Number(v.durationSeconds) <= 60) return true;
    if (v.duration && typeof v.duration === 'string') {
      var m = v.duration.match(/PT(?:(\d+)M)?(?:(\d+)S)?/i);
      if (m) {
        var sec = (parseInt(m[1] || '0', 10) * 60) + parseInt(m[2] || '0', 10);
        if (sec > 0 && sec <= 60) return true;
      }
    }
    return false;
  }

  function injectShortsFilter() {
    var filters = document.querySelector('.video-filters');
    if (!filters || filters.querySelector('[data-filter="shorts"]')) return;
    var liveBtn = filters.querySelector('[data-filter="live"]');
    var btn = document.createElement('button');
    btn.className = 'video-filter-btn';
    btn.setAttribute('data-filter', 'shorts');
    btn.type = 'button';
    btn.innerHTML = '<i class="fas fa-mobile-screen-button"></i> Shorts';
    btn.onclick = function () { window.setVideoFilter('shorts'); };
    if (liveBtn && liveBtn.nextSibling) filters.insertBefore(btn, liveBtn.nextSibling);
    else if (liveBtn) liveBtn.parentNode.insertBefore(btn, liveBtn.nextSibling);
    else filters.appendChild(btn);
  }

  function parseIsoDuration(iso) {
    if (!iso || typeof iso !== 'string') return null;
    var m = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/i);
    if (!m) return null;
    return (parseInt(m[1] || '0', 10) * 3600) + (parseInt(m[2] || '0', 10) * 60) + parseInt(m[3] || '0', 10);
  }

  function patchVideoEnrichForShorts() {
    if (typeof window.enrichVideosWithApi !== 'function' || window.enrichVideosWithApi.__bbShorts) return;
    var orig = window.enrichVideosWithApi;
    window.enrichVideosWithApi = async function (items) {
      var out = await orig.apply(this, arguments);
      try {
        (out || []).forEach(function (v) {
          if (isShortVideo(v)) v.isShort = true;
        });
        var key = (typeof YOUTUBE_API_KEY !== 'undefined') ? YOUTUBE_API_KEY : null;
        if (key && out && out.length) {
          var need = out.filter(function (v) { return v && v.id && v.isShort !== true; }).map(function (v) { return v.id; });
          need = need.slice(0, 50);
          if (need.length) {
            var url = 'https://www.googleapis.com/youtube/v3/videos?part=contentDetails&id=' +
              encodeURIComponent(need.join(',')) + '&key=' + encodeURIComponent(key);
            var res = await fetch(url);
            if (res.ok) {
              var data = await res.json();
              var map = {};
              (data.items || []).forEach(function (it) {
                map[it.id] = parseIsoDuration((it.contentDetails || {}).duration);
              });
              out.forEach(function (v) {
                if (map[v.id] != null) {
                  v.durationSeconds = map[v.id];
                  if (map[v.id] > 0 && map[v.id] <= 60) v.isShort = true;
                }
              });
            }
          }
        }
        window.__bbVideoCache = out.slice();
      } catch (e) {}
      return out;
    };
    window.enrichVideosWithApi.__bbShorts = 1;
  }

  function renderShortsGrid() {
    var grid = document.getElementById('videos-grid');
    var pager = document.getElementById('video-pagination');
    if (!grid) return;
    var cache = window.__bbVideoCache;
    var list = Array.isArray(cache) ? cache.filter(isShortVideo) : [];
    list.sort(function (a, b) { return (b.published || 0) - (a.published || 0); });

    document.querySelectorAll('.video-filters > .video-filter-btn[data-filter]').forEach(function (btn) {
      btn.classList.toggle('active', btn.getAttribute('data-filter') === 'shorts');
    });

    if (!list.length) {
      grid.innerHTML = '<div class="video-card" style="grid-column:1/-1;padding:22px;text-align:center;">' +
        '<div class="video-title" style="margin-bottom:8px;">No Shorts found yet</div>' +
        '<div class="video-meta">Tap <b>Refresh</b> to pull the latest uploads — Shorts are detected via #shorts tags and video length (≤60s).</div>' +
        '<div style="margin-top:14px;"><a class="video-filter-btn" style="display:inline-block;text-decoration:none;" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/results?search_query=Blooket+%23shorts">Search Blooket Shorts on YouTube →</a></div>' +
        '</div>';
      if (pager) pager.innerHTML = '';
      return;
    }

    var page = window.__bbShortsPage || 1;
    var per = 12;
    var totalPages = Math.max(1, Math.ceil(list.length / per));
    if (page > totalPages) page = totalPages;
    window.__bbShortsPage = page;
    var start = (page - 1) * per;
    var slice = list.slice(start, start + per);
    window._videoPageItems = slice;

    grid.innerHTML = slice.map(function (v, idx) {
      var thumb = 'https://i.ytimg.com/vi/' + v.id + '/hqdefault.jpg';
      var ch = String(v.channel || v.channelTitle || 'YouTube').replace(/</g, '<');
      var title = String(v.title || 'Short').replace(/</g, '<');
      return '<div class="video-card" onclick="openVideoModal(' + idx + ')" role="button" tabindex="0">' +
        '<img class="video-thumb" src="' + thumb + '" alt="" loading="lazy">' +
        '<div class="video-info"><div class="video-title">' + title + '</div>' +
        '<div class="video-meta"><span>' + ch + '</span><span class="likes">Short</span></div></div></div>';
    }).join('');

    if (pager) {
      var html = '';
      for (var i = 1; i <= totalPages && i <= 10; i++) {
        html += '<button type="button" class="page-btn' + (i === page ? ' active' : '') + '" data-bb-shorts-page="' + i + '">' + i + '</button>';
      }
      pager.innerHTML = html;
      pager.querySelectorAll('[data-bb-shorts-page]').forEach(function (b) {
        b.addEventListener('click', function () {
          window.__bbShortsPage = parseInt(b.getAttribute('data-bb-shorts-page'), 10) || 1;
          renderShortsGrid();
        });
      });
    }
  }

  function patchVideoFilters() {
    if (window.setVideoFilter && !window.setVideoFilter.__bbShorts) {
      var origSet = window.setVideoFilter;
      window.setVideoFilter = function (filter) {
        if (filter === 'shorts') {
          window.__bbShortsPage = 1;
          document.querySelectorAll('.video-filters > .video-filter-btn[data-filter]').forEach(function (btn) {
            btn.classList.toggle('active', btn.getAttribute('data-filter') === 'shorts');
          });
          if (typeof window.refreshVideosFromYouTube === 'function' && !window.__bbVideoCache) {
            try { window.refreshVideosFromYouTube(false); } catch (e) {}
          }
          setTimeout(renderShortsGrid, 50);
          setTimeout(renderShortsGrid, 800);
          return;
        }
        return origSet.apply(this, arguments);
      };
      window.setVideoFilter.__bbShorts = 1;
    }
    if (window.renderVideos && !window.renderVideos.__bbShorts) {
      var origRender = window.renderVideos;
      window.renderVideos = function () {
        var shortsBtn = document.querySelector('.video-filter-btn[data-filter="shorts"]');
        if (shortsBtn && shortsBtn.classList.contains('active')) {
          renderShortsGrid();
          return;
        }
        return origRender.apply(this, arguments);
      };
      window.renderVideos.__bbShorts = 1;
    }
    if (window.refreshVideosFromYouTube && !window.refreshVideosFromYouTube.__bbShortsCache) {
      var origRef = window.refreshVideosFromYouTube;
      window.refreshVideosFromYouTube = async function () {
        var r = await origRef.apply(this, arguments);
        var shortsBtn = document.querySelector('.video-filter-btn[data-filter="shorts"]');
        if (shortsBtn && shortsBtn.classList.contains('active')) setTimeout(renderShortsGrid, 30);
        return r;
      };
      window.refreshVideosFromYouTube.__bbShortsCache = 1;
    }
  }

  function ensureGamesNav() {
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

  function gameCard(emoji, title, desc) {
    return (
      '<div class="home-card" style="min-height:160px;display:flex;flex-direction:column;">' +
        '<div class="home-card-top"><span class="home-card-label">Game</span><span class="home-card-badge">Soon</span></div>' +
        '<h3 style="margin:0 0 6px;font-size:20px;">' + emoji + ' ' + title + '</h3>' +
        '<p style="margin:0;flex:1;font-size:14px;line-height:1.45;opacity:.95;">' + desc + '</p>' +
        '<button class="home-card-btn" type="button" disabled style="opacity:.55;cursor:not-allowed;margin-top:12px;">Coming soon</button>' +
      '</div>'
    );
  }

  function ensureGamesView() {
    var view = document.getElementById('view-games');
    if (view && view.getAttribute('data-bb-games') === '1') return view;
    if (view) view.remove();
    var anchor = document.getElementById('view-settings') || document.getElementById('view-about') || document.querySelector('.main-content');
    if (!anchor || !anchor.parentNode) return null;
    view = document.createElement('div');
    view.className = 'main-content';
    view.id = 'view-games';
    view.setAttribute('data-bb-games', '1');
    view.style.display = 'none';
    view.style.flexDirection = 'column';
    view.style.alignItems = 'center';
    view.innerHTML =
      '<h1 class="header-title">Games</h1>' +
      '<div class="games-wrap" style="max-width:960px;width:100%;padding:12px 16px 40px;box-sizing:border-box;">' +
        '<p style="font-weight:800;opacity:.95;line-height:1.5;margin:0 0 16px;text-align:center;">Mini-games are coming soon. Pick a card later — nothing playable yet.</p>' +
        '<div class="games-grid" style="display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:14px;">' +
          gameCard('📦', 'Pack Opener', 'Open packs with real drop rates. Track luck and rare pulls.') +
          gameCard('❄️', 'Ice Elf Hunt', 'How many opens until the 0.05% Chroma? Classic chase mode.') +
          gameCard('🧠', 'Blook Match', 'Memory pairs with Blook art. Fast clears, higher scores.') +
          gameCard('🔍', 'Name That Blook', 'Guess from a silhouette or zoomed crop. Streaks count.') +
          gameCard('📊', 'Odds Quiz', 'Rarity and expected-value questions. Beat your best score.') +
          gameCard('🎯', 'Rarity Sort', 'Sort blooks into the right rarity bins before time runs out.') +
        '</div>' +
      '</div>';
    anchor.parentNode.insertBefore(view, anchor);
    return view;
  }

  window.__bbEnsureGamesView = ensureGamesView;

  function boot() {
    injectBtThemes();
    forceWinterDefault();
    injectCss();
    injectNoAnimCss();
    patchThemeSnow();
    try { if (localStorage.getItem('blookbase_no_anim') === '1') applyNoAnim(true); } catch (e) {}
    maybeSnow();
    injectThemesSettings();
    injectPerformanceSettings();
    ensureLeaksView();
    ensureLeaksNav();
    ensureGamesView();
    ensureGamesNav();
    injectShortsFilter();
    patchVideoEnrichForShorts();
    patchVideoFilters();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  setTimeout(boot, 300);
  setTimeout(boot, 1200);
})();
