/**
 * Winter 2026 — home content + pack data only
 * Does NOT restyle sidebar or global chrome.
 */
(function () {
  'use strict';
  if (window.__bbWinter2026v4) return;
  window.__bbWinter2026v4 = 1;

  var BLIZZARD_PACK_IMG = 'https://ac.blooket.com/blookassets/packs/blizzard.png';
  var GLOW = 'drop-shadow(0 0 14px rgba(140,210,255,0.75)) drop-shadow(0 0 28px rgba(80,170,255,0.45)) drop-shadow(0 12px 20px rgba(0,0,0,0.35))';

  var BLIZZARD_ACTIVE = [
    { name: 'Snow Globe', chance: 14.5, rarity: 'Uncommon' },
    { name: 'Holiday Gift', chance: 14.5, rarity: 'Uncommon' },
    { name: 'Hot Chocolate', chance: 14.5, rarity: 'Uncommon' },
    { name: 'Holiday Wreath', chance: 14.5, rarity: 'Uncommon' },
    { name: 'Stocking', chance: 14.5, rarity: 'Uncommon' },
    { name: 'Gingerbread Man', chance: 5.55, rarity: 'Rare' },
    { name: 'Gingerbread House', chance: 5.55, rarity: 'Rare' },
    { name: 'Reindeer', chance: 5.55, rarity: 'Rare' },
    { name: "Santa's Sleigh", chance: 5.55, rarity: 'Rare' },
    { name: 'Snowman', chance: 4.25, rarity: 'Epic' },
    { name: 'Santa Claus', chance: 1.0, rarity: 'Legendary' },
    { name: 'Ice Elf', chance: 0.05, rarity: 'Chroma' }
  ];

  var BLIZZARD_RETIRED = [
    { name: 'Peppermint Bark', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Chilly Chameleon', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Cozy Baby Penguin', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Holiday Elf', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Red Sweater Snowman', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Blue Sweater Snowman', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Elf Sweater Snowman', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Frost Wreath', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Tropical Globe', chance: null, rarity: 'Chroma', retired: true }
  ];

  var AUTUMN_2026 = [
    { name: 'Black Bear', chance: 15.6, rarity: 'Uncommon' },
    { name: 'Pumpkin Pie', chance: 15.6, rarity: 'Uncommon' },
    { name: 'Chipmunk', chance: 15.6, rarity: 'Uncommon' },
    { name: 'Cornucopia', chance: 15.6, rarity: 'Uncommon' },
    { name: 'Scarecrow', chance: 15.6, rarity: 'Uncommon' },
    { name: 'Autumn Cat', chance: 6.0, rarity: 'Rare' },
    { name: 'Pumpkin Puppy', chance: 6.0, rarity: 'Rare' },
    { name: 'Red Squirrel', chance: 6.0, rarity: 'Rare' },
    { name: 'Autumn Crow', chance: 2.95, rarity: 'Epic' },
    { name: 'Turkey', chance: 1.0, rarity: 'Legendary' },
    { name: 'Pumpkin Spice Latte', chance: 0.05, rarity: 'Chroma' },
    { name: 'Goldfinch', chance: null, rarity: 'Chroma', retired: true }
  ];

  function injectCss() {
    var old = document.getElementById('bb-winter-css');
    if (old) old.remove();
    var s = document.createElement('style');
    s.id = 'bb-winter-css';
    s.textContent = [
      '#view-home .home-wrap{max-width:960px;}',
      '#view-home .home-grid{',
      '  display:grid;',
      '  grid-template-columns:1.35fr 1fr;',
      '  gap:14px;',
      '  margin-bottom:14px;',
      '}',
      '#view-home .home-card.bb-home-hero{grid-column:1 / -1;}',
      '#view-home .home-card.bb-home-tall{',
      '  grid-row:span 2;',
      '  min-height:280px;',
      '  display:flex;',
      '  flex-direction:column;',
      '}',
      '#view-home .home-card.bb-home-wide{grid-column:1 / -1;}',
      '#view-home .home-card.bb-home-half{min-height:140px;}',
      '@media (max-width:700px){',
      '  #view-home .home-grid{grid-template-columns:1fr;}',
      '  #view-home .home-card.bb-home-tall{grid-row:auto;min-height:0;}',
      '}',

      /* Blizzard pack card layout */
      '#view-home .bb-home-tall .bb-pack-3d-wrap{',
      '  perspective:900px;',
      '  width:100%;',
      '  flex:1 1 auto;',
      '  display:flex;',
      '  align-items:center;',
      '  justify-content:center;',
      '  margin:8px 0 10px;',
      '  min-height:160px;',
      '}',
      '#view-home .bb-pack-3d{',
      '  width:min(200px, 78%);',
      '  height:auto;',
      '  max-width:200px;',
      '  transform-style:preserve-3d;',
      '  transition:transform 0.12s ease-out, filter 0.12s ease-out;',
      '  filter:drop-shadow(0 0 14px rgba(140,210,255,0.75)) drop-shadow(0 0 28px rgba(80,170,255,0.45)) drop-shadow(0 12px 20px rgba(0,0,0,0.35));',
      '  will-change:transform;',
      '  cursor:pointer;',
      '  user-select:none;',
      '  -webkit-user-drag:none;',
      '}',
      '#view-home .bb-pack-3d.is-tilting{',
      '  transition:transform 0.05s linear, filter 0.05s linear;',
      '}',
      '#view-home .bb-home-tall h3{margin-bottom:4px;}',
      '#view-home .bb-home-tall p{',
      '  font-size:13px;',
      '  line-height:1.4;',
      '  margin:0 0 10px;',
      '}',
      '@media (max-width:700px){',
      '  #view-home .bb-pack-3d{width:min(160px,70%);max-width:160px;}',
      '  #view-home .bb-home-tall .bb-pack-3d-wrap{min-height:130px;}',
      '}',

      '.pack-blook.is-retired,.pack-blook.is-unobtainable{',
      '  opacity:0.48;filter:grayscale(0.92) brightness(0.92);',
      '  position:relative;cursor:pointer!important;',
      '}',
      '.pack-blook.is-retired:hover,.pack-blook.is-unobtainable:hover{',
      '  opacity:0.85;filter:grayscale(0.35) brightness(1);transform:scale(1.03);',
      '}',
      '.pack-blook.is-retired::after,.pack-blook.is-unobtainable::after{',
      '  content:"Retired";position:absolute;left:50%;bottom:6px;transform:translateX(-50%);',
      '  font-size:9px;font-weight:900;letter-spacing:0.3px;text-transform:uppercase;',
      '  background:rgba(0,0,0,0.72);color:#fff;padding:2px 6px;border-radius:6px;white-space:nowrap;',
      '  pointer-events:none;',
      '}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function patchMarketPacks() {
    if (typeof marketPacks === 'undefined' || !Array.isArray(marketPacks)) return false;
    marketPacks.forEach(function (p) {
      if (!p || !p.name) return;
      if (p.name === 'Blizzard' || p.name === 'Blizzard Pack') {
        p.blooks = BLIZZARD_ACTIVE.concat(BLIZZARD_RETIRED);
        p.about = p.about || 'Seasonal winter pack for Blooket Holidays. Ice Elf is the current Chroma (0.05%). Retired chromas are grayed out — not obtainable from the pack right now.';
        p.year = p.year || '2026';
      }
      if (p.name === 'Autumn' || p.name === 'Autumn Pack') {
        p.blooks = AUTUMN_2026.slice();
        p.about = p.about || 'Seasonal Autumn pack (2026). Pumpkin Spice Latte is the Chroma. Goldfinch is retired.';
        p.year = p.year || '2026';
      }
    });
    return true;
  }

  function markRetiredInModal() {
    var grid = document.querySelector('#pack-modal-body .pack-blooks-grid');
    if (!grid) return;
    grid.querySelectorAll('.pack-blook').forEach(function (el) {
      var title = el.getAttribute('title') || '';
      var chanceEl = el.querySelector('.chance');
      var chanceText = chanceEl ? (chanceEl.textContent || '') : '';
      var oc = el.getAttribute('onclick') || '';
      var isEvent = /Event/i.test(title) || /Event/i.test(chanceText);
      var nullChance = /,\s*null\s*,/.test(oc);
      if (isEvent || nullChance) {
        el.classList.add('is-retired');
        el.classList.add('is-unobtainable');
        if (chanceEl && !/Retired|—|N\/A|Event/i.test(chanceEl.textContent || '')) {
          chanceEl.textContent = 'Retired';
        }
      }
    });
  }

  function patchOpenPackModal() {
    if (typeof window.openPackModal !== 'function') return;
    if (window.openPackModal.__bbWinter) return;
    var orig = window.openPackModal;
    window.openPackModal = function () {
      var r = orig.apply(this, arguments);
      setTimeout(markRetiredInModal, 0);
      setTimeout(markRetiredInModal, 50);
      return r;
    };
    window.openPackModal.__bbWinter = 1;
  }

  function wirePack3d(img) {
    if (!img || img.__bb3d) return;
    img.__bb3d = 1;
    var wrap = img.parentElement;

    function onMove(e) {
      var rect = (wrap || img).getBoundingClientRect();
      var cx = rect.left + rect.width / 2;
      var cy = rect.top + rect.height / 2;
      var clientX = e.touches ? e.touches[0].clientX : e.clientX;
      var clientY = e.touches ? e.touches[0].clientY : e.clientY;
      var dx = (clientX - cx) / (rect.width / 2);
      var dy = (clientY - cy) / (rect.height / 2);
      dx = Math.max(-1, Math.min(1, dx));
      dy = Math.max(-1, Math.min(1, dy));
      var rotY = dx * 18;
      var rotX = -dy * 14;
      img.classList.add('is-tilting');
      img.style.transform =
        'rotateX(' + rotX.toFixed(2) + 'deg) rotateY(' + rotY.toFixed(2) + 'deg) scale(1.08)';
      img.style.filter =
        'drop-shadow(0 0 18px rgba(160,220,255,0.9)) drop-shadow(0 0 36px rgba(90,180,255,0.55)) drop-shadow(' +
        (dx * 10).toFixed(1) + 'px ' + (10 + dy * 6).toFixed(1) + 'px 22px rgba(0,0,0,0.4))';
    }

    function onLeave() {
      img.classList.remove('is-tilting');
      img.style.transform = 'rotateX(0deg) rotateY(0deg) scale(1)';
      img.style.filter = GLOW;
    }

    img.style.filter = GLOW;

    var target = wrap || img;
    target.addEventListener('mousemove', onMove);
    target.addEventListener('mouseleave', onLeave);
    target.addEventListener('touchmove', function (e) {
      if (e.touches && e.touches[0]) onMove(e);
    }, { passive: true });
    target.addEventListener('touchend', onLeave);
  }

  function updateHomeContent() {
    var view = document.getElementById('view-home');
    if (!view) return;

    document.body.classList.remove('bb-winter');

    var title = document.getElementById('home-title');
    if (title) title.textContent = 'Welcome To Blookbase';

    var banner = view.querySelector('.home-banner');
    if (banner && banner.getAttribute('data-bb-winter') !== '2') {
      banner.setAttribute('data-bb-winter', '2');
      var logo = banner.querySelector('.home-banner-logo');
      if (logo) {
        logo.src = 'https://ac.blooket.com/marketassets/blooks/santaclaus.svg';
        logo.alt = 'Blizzard Pack';
        logo.onerror = function () {
          this.onerror = null;
          this.src = 'https://ac.blooket.com/marketassets/blooks/snowman.svg';
        };
      }
      var label = banner.querySelector('.home-banner-label');
      if (label) label.textContent = 'Blooket Holidays · LIVE';
      var h2 = banner.querySelector('h2');
      if (h2) h2.textContent = 'Blizzard Pack is LIVE!';
      var p = banner.querySelector('p');
      if (p) {
        p.textContent = 'Winter is here — Blizzard Pack is in the Market with 12 blooks. Santa Claus at 1%, Ice Elf Chroma at 0.05%.';
      }
      var btn = banner.querySelector('.home-banner-btn');
      if (btn) {
        btn.textContent = 'Open Packs →';
        btn.setAttribute('onclick', "switchView('market')");
      }
    }

    var grid = view.querySelector('.home-grid');
    if (!grid) return;

    if (grid.getAttribute('data-bb-winter-layout') !== '4') {
      grid.setAttribute('data-bb-winter-layout', '4');
      grid.innerHTML =
        '<div class="home-card bb-home-hero">' +
          '<div class="home-card-top">' +
            '<span class="home-card-label">Calculator</span>' +
            '<span class="home-card-badge">Live</span>' +
          '</div>' +
          '<h3>Hunt Ice Elf with the pack calculator</h3>' +
          '<p>Blizzard Pack is unlocked — enter tokens, toggle resell loops, and see expected pulls for Santa Claus (1%) and Ice Elf (0.05%). Autumn is unlocked too.</p>' +
          '<button class="home-card-btn" onclick="switchView(\'packsim\')">Open Calculator →</button>' +
        '</div>' +
        '<div class="home-card bb-home-tall">' +
          '<div class="home-card-top">' +
            '<span class="home-card-label">Packs</span>' +
          '</div>' +
          '<h3>Blizzard drop rates</h3>' +
          '<div class="bb-pack-3d-wrap">' +
            '<img class="bb-pack-3d" src="' + BLIZZARD_PACK_IMG + '" alt="Blizzard Pack" draggable="false" width="200" height="200">' +
          '</div>' +
          '<p>12 obtainable blooks right now. Retired chromas stay listed but grayed — not in the current pool.</p>' +
          '<button class="home-card-btn" onclick="switchView(\'market\')">Browse Packs →</button>' +
        '</div>' +
        '<div class="home-card bb-home-half">' +
          '<div class="home-card-top">' +
            '<span class="home-card-label">Countdown</span>' +
          '</div>' +
          '<h3>Holiday timers</h3>' +
          '<p>See when Blizzard ends and what is next on the season clock.</p>' +
          '<button class="home-card-btn" onclick="switchView(\'countdown\')">Open Countdown →</button>' +
        '</div>' +
        '<div class="home-card bb-home-half">' +
          '<div class="home-card-top">' +
            '<span class="home-card-label">What\'s New</span>' +
          '</div>' +
          '<h3>Winter update</h3>' +
          '<p>Blizzard reveal and notes for Blooket Holidays 2026.</p>' +
          '<button class="home-card-btn" onclick="switchView(\'whatsnew\')">See What\'s New →</button>' +
        '</div>' +
        '<div class="home-card bb-home-wide">' +
          '<div class="home-card-top">' +
            '<span class="home-card-label">Videos</span>' +
          '</div>' +
          '<h3>Blizzard Pack on YouTube</h3>' +
          '<p>Openings, lives, and the pack reveal — including the Winter drop video.</p>' +
          '<button class="home-card-btn" onclick="switchView(\'videos\')">Watch Videos →</button>' +
        '</div>';
    }

    var packImg = grid.querySelector('.bb-pack-3d');
    if (packImg) wirePack3d(packImg);
  }

  function refreshMarketIfOpen() {
    try { if (typeof renderMarket === 'function') renderMarket(); } catch (e) {}
    try { if (typeof renderPacks === 'function') renderPacks(); } catch (e) {}
  }

  function boot() {
    injectCss();
    patchMarketPacks();
    patchOpenPackModal();
    updateHomeContent();
    refreshMarketIfOpen();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  setTimeout(boot, 400);
  setTimeout(function () {
    patchMarketPacks();
    patchOpenPackModal();
    updateHomeContent();
  }, 1500);
})();
