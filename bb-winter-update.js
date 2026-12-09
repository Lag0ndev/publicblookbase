/**
 * Winter 2026 UI + pack data fix
 * - Home banner: Blizzard / winter theme
 * - Blizzard pack: current 12 blooks + retired chromas grayed (still clickable)
 * - Autumn pack: 2026 rates (Pumpkin Spice Latte, Scarecrow)
 */
(function () {
  'use strict';
  if (window.__bbWinter2026) return;
  window.__bbWinter2026 = 1;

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

  // Retired / not currently obtainable from the pack (still listed, grayed)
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
    if (document.getElementById('bb-winter-css')) return;
    var s = document.createElement('style');
    s.id = 'bb-winter-css';
    s.textContent = [
      /* Winter home theme */
      'body.bb-winter{',
      '  --bg-top:#1a6bb5;--bg-bottom:#0b3d6e;',
      '  background:linear-gradient(180deg,#1a6bb5 0%,#0b3d6e 55%,#062844 100%)!important;',
      '}',
      'body.bb-winter::before{',
      '  content:"";pointer-events:none;position:fixed;inset:0;z-index:0;',
      '  background-image:radial-gradient(2px 2px at 20% 30%,rgba(255,255,255,0.55) 50%,transparent 51%),',
      '  radial-gradient(1.5px 1.5px at 70% 20%,rgba(255,255,255,0.45) 50%,transparent 51%),',
      '  radial-gradient(2px 2px at 40% 80%,rgba(255,255,255,0.4) 50%,transparent 51%),',
      '  radial-gradient(1px 1px at 85% 60%,rgba(255,255,255,0.5) 50%,transparent 51%),',
      '  radial-gradient(1.5px 1.5px at 10% 70%,rgba(255,255,255,0.35) 50%,transparent 51%);',
      '  opacity:0.55;animation:bbSnow 18s linear infinite;',
      '}',
      '@keyframes bbSnow{0%{transform:translateY(0)}100%{transform:translateY(40px)}}',
      'body.bb-winter .main-content,body.bb-winter #sidebar{position:relative;z-index:1;}',
      'body.bb-winter .home-banner{',
      '  background:linear-gradient(135deg,rgba(12,60,110,0.92),rgba(30,110,180,0.88))!important;',
      '  border:3px solid rgba(180,220,255,0.35)!important;',
      '  box-shadow:0 12px 40px rgba(0,40,80,0.35)!important;',
      '}',
      'body.bb-winter .home-banner-label{color:#b8e0ff!important;letter-spacing:0.6px;}',
      'body.bb-winter .home-banner-btn{',
      '  background:linear-gradient(180deg,#7ec8ff,#3a9de0)!important;color:#062844!important;',
      '  border:none!important;font-weight:900!important;',
      '}',
      'body.bb-winter .home-card{',
      '  background:rgba(8,40,75,0.55)!important;border:2px solid rgba(160,210,255,0.22)!important;',
      '  backdrop-filter:blur(8px);',
      '}',
      'body.bb-winter .header-title{text-shadow:0 2px 12px rgba(0,40,90,0.45);}',
      'body.bb-winter #sidebar{',
      '  background:linear-gradient(180deg,rgba(10,50,95,0.97),rgba(6,30,55,0.98))!important;',
      '}',

      /* Retired / unobtainable from current pack — grayed but clickable */
      '.pack-blook.is-retired, .pack-blook.is-unobtainable{',
      '  opacity:0.48;filter:grayscale(0.92) brightness(0.92);',
      '  position:relative;cursor:pointer!important;',
      '}',
      '.pack-blook.is-retired:hover, .pack-blook.is-unobtainable:hover{',
      '  opacity:0.85;filter:grayscale(0.35) brightness(1);',
      '  transform:scale(1.03);',
      '}',
      '.pack-blook.is-retired::after, .pack-blook.is-unobtainable::after{',
      '  content:"Retired";position:absolute;left:50%;bottom:6px;transform:translateX(-50%);',
      '  font-size:9px;font-weight:900;letter-spacing:0.3px;text-transform:uppercase;',
      '  background:rgba(0,0,0,0.72);color:#fff;padding:2px 6px;border-radius:6px;white-space:nowrap;',
      '  pointer-events:none;',
      '}',
      '.pack-blook.is-retired .chance, .pack-blook.is-unobtainable .chance{',
      '  opacity:0.7;',
      '}',
      '.bb-shop-tag.bb-live{background:rgba(80,180,255,0.25)!important;border-color:rgba(140,210,255,0.5)!important;}'
    ].join('\n');
    document.head.appendChild(s);
  }

  function patchMarketPacks() {
    if (typeof marketPacks === 'undefined' || !Array.isArray(marketPacks)) return false;
    var changed = false;
    marketPacks.forEach(function (p) {
      if (!p || !p.name) return;
      if (p.name === 'Blizzard' || p.name === 'Blizzard Pack') {
        p.blooks = BLIZZARD_ACTIVE.concat(BLIZZARD_RETIRED);
        p.about = p.about || 'Seasonal winter pack for Blooket Holidays. Ice Elf is the current Chroma (0.05%). Retired chromas are grayed out — not obtainable from the pack right now.';
        p.year = p.year || '2026';
        changed = true;
      }
      if (p.name === 'Autumn' || p.name === 'Autumn Pack') {
        p.blooks = AUTUMN_2026.slice();
        p.about = p.about || 'Seasonal Autumn pack (2026). Pumpkin Spice Latte is the Chroma. Goldfinch is retired.';
        p.year = p.year || '2026';
        changed = true;
      }
    });
    return changed;
  }

  function markRetiredInModal() {
    var grid = document.querySelector('#pack-modal-body .pack-blooks-grid');
    if (!grid) return;
    grid.querySelectorAll('.pack-blook').forEach(function (el) {
      var title = el.getAttribute('title') || '';
      var chanceEl = el.querySelector('.chance');
      var chanceText = chanceEl ? (chanceEl.textContent || '') : '';
      var isEvent = /Event/i.test(title) || /Event/i.test(chanceText) || title.indexOf('· Event') !== -1;
      // null chance from onclick: openBlookDetail(..., null, ...)
      var oc = el.getAttribute('onclick') || '';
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

  function winterHome() {
    document.body.classList.add('bb-winter');
    var banner = document.querySelector('.home-banner');
    if (!banner) return;
    if (banner.getAttribute('data-bb-winter') === '1') return;
    banner.setAttribute('data-bb-winter', '1');

    var logo = banner.querySelector('.home-banner-logo');
    if (logo) {
      logo.src = 'https://ac.blooket.com/marketassets/blooks/santaclaus.svg';
      logo.alt = 'Blizzard Pack';
      logo.onerror = function () {
        this.src = 'https://ac.blooket.com/marketassets/blooks/snowman.svg';
      };
    }
    var label = banner.querySelector('.home-banner-label');
    if (label) label.textContent = 'Blooket Holidays · LIVE';
    var h2 = banner.querySelector('h2');
    if (h2) h2.textContent = 'Blizzard Pack is LIVE!';
    var p = banner.querySelector('p');
    if (p) {
      p.innerHTML = 'Winter is here — <b>Blizzard Pack</b> is in the Market with 12 blooks, including <b>Santa Claus</b> (1%) and <b>Ice Elf</b> (Chroma 0.05%). Open Countdown for timers.';
    }
    var btn = banner.querySelector('.home-banner-btn');
    if (btn) {
      btn.textContent = 'Open Packs →';
      btn.setAttribute('onclick', "switchView('market')");
    }

    var title = document.getElementById('home-title');
    if (title) title.textContent = 'Welcome To Blookbase · Winter';

    // Featured card → Blizzard / calculator
    var ft = document.getElementById('home-featured-title');
    var fl = document.getElementById('home-featured-label');
    if (fl) fl.textContent = 'Winter';
    if (ft) ft.textContent = 'Hunt Ice Elf & Santa';
    var fp = document.querySelector('#home-featured-card p');
    if (fp) fp.textContent = 'Blizzard Pack odds: Santa Claus at 1%, Ice Elf Chroma at 0.05%. Run the calculator with resell loops.';
    var fb = document.querySelector('#home-featured-card .home-card-btn');
    if (fb) {
      fb.textContent = 'Open Calculator →';
      fb.setAttribute('onclick', "switchView('packsim')");
    }
  }

  function refreshMarketIfOpen() {
    if (typeof renderMarket === 'function') {
      try { renderMarket(); } catch (e) {}
    }
    if (typeof renderPacks === 'function') {
      try { renderPacks(); } catch (e) {}
    }
  }

  function boot() {
    injectCss();
    patchMarketPacks();
    patchOpenPackModal();
    winterHome();
    refreshMarketIfOpen();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  setTimeout(boot, 400);
  setTimeout(function () {
    patchMarketPacks();
    patchOpenPackModal();
    winterHome();
  }, 1500);
})();
