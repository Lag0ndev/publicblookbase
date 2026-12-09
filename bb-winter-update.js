/**
 * Winter 2026 — home content + pack data only
 * Does NOT restyle sidebar or global chrome.
 * Pack modals: list every blook; gray if not currently obtainable.
 */
(function () {
  'use strict';
  if (window.__bbWinter2026v5) return;
  window.__bbWinter2026v5 = 1;

  var BLIZZARD_PACK_IMG = 'https://ac.blooket.com/blookassets/packs/blizzard.png';
  var GLOW = 'drop-shadow(0 0 14px rgba(140,210,255,0.75)) drop-shadow(0 0 28px rgba(80,170,255,0.45)) drop-shadow(0 12px 20px rgba(0,0,0,0.35))';

  // Currently obtainable from Blizzard Pack (Dec 2026)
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

  // Past Blizzard blooks — still listed, not currently obtainable
  var BLIZZARD_RETIRED = [
    { name: 'Peppermint Bark', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Chilly Chameleon', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Cozy Baby Penguin', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Holiday Elf', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Blue Sweater Snowman', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Red Sweater Snowman', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Elf Sweater Snowman', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Frost Wreath', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Tropical Globe', chance: null, rarity: 'Chroma', retired: true },
    { name: 'London Snow Globe', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Japan Snow Globe', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Egypt Snow Globe', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Paris Snow Globe', chance: null, rarity: 'Chroma', retired: true },
    { name: 'New York Snow Globe', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Santa Claws', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Cookies Combo', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Chilly Flamingo', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Snowy Bush Monster', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Nutcracker Koala', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Hamsta Claus', chance: null, rarity: 'Mystical', retired: true }
  ];

  // Spooky not in market — show all, all grayed
  var SPOOKY_ALL = [
    { name: 'Pumpkin', chance: null, rarity: 'Uncommon', retired: true },
    { name: 'Swamp Monster', chance: null, rarity: 'Uncommon', retired: true },
    { name: 'Frankenstein', chance: null, rarity: 'Uncommon', retired: true },
    { name: 'Vampire', chance: null, rarity: 'Uncommon', retired: true },
    { name: 'Zombie', chance: null, rarity: 'Uncommon', retired: true },
    { name: 'Mummy', chance: null, rarity: 'Rare', retired: true },
    { name: 'Caramel Apple', chance: null, rarity: 'Rare', retired: true },
    { name: 'Candy Corn', chance: null, rarity: 'Rare', retired: true },
    { name: 'Crow', chance: null, rarity: 'Rare', retired: true },
    { name: 'Vampire Bat', chance: null, rarity: 'Rare', retired: true },
    { name: 'Werewolf', chance: null, rarity: 'Epic', retired: true },
    { name: 'Goo Monster', chance: null, rarity: 'Epic', retired: true },
    { name: 'Ghost', chance: null, rarity: 'Legendary', retired: true },
    { name: 'Spooky Moth', chance: null, rarity: 'Chroma', retired: true }
  ];

  // Autumn not in market — show all, all grayed
  var AUTUMN_ALL = [
    { name: 'Black Bear', chance: null, rarity: 'Uncommon', retired: true },
    { name: 'Pumpkin Pie', chance: null, rarity: 'Uncommon', retired: true },
    { name: 'Chipmunk', chance: null, rarity: 'Uncommon', retired: true },
    { name: 'Cornucopia', chance: null, rarity: 'Uncommon', retired: true },
    { name: 'Scarecrow', chance: null, rarity: 'Uncommon', retired: true },
    { name: 'Autumn Cat', chance: null, rarity: 'Rare', retired: true },
    { name: 'Pumpkin Puppy', chance: null, rarity: 'Rare', retired: true },
    { name: 'Red Squirrel', chance: null, rarity: 'Rare', retired: true },
    { name: 'Autumn Crow', chance: null, rarity: 'Epic', retired: true },
    { name: 'Turkey', chance: null, rarity: 'Legendary', retired: true },
    { name: 'Pumpkin Spice Latte', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Goldfinch', chance: null, rarity: 'Chroma', retired: true },
    { name: 'Golden Pumpkin Pie', chance: null, rarity: 'Chroma', retired: true }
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
      '#view-home .bb-home-tall p{font-size:13px;line-height:1.4;margin:0 0 10px;}',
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
      '  content:"Not available";position:absolute;left:50%;bottom:6px;transform:translateX(-50%);',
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
        p.status = 'live';
        p.about = 'Blooket Holidays Blizzard Pack. 12 obtainable now (Ice Elf Chroma 0.05%). Past chromas stay listed but grayed — not in the current pool.';
        p.year = p.year || '2026';
      }
      if (p.name === 'Spooky' || p.name === 'Spooky Pack') {
        p.blooks = SPOOKY_ALL.slice();
        p.status = 'ended';
        p.about = 'Halloween Spooky Pack — not currently in the Market. All blooks shown grayed (not obtainable right now).';
      }
      if (p.name === 'Autumn' || p.name === 'Autumn Pack') {
        p.blooks = AUTUMN_ALL.slice();
        p.status = 'ended';
        p.about = 'Seasonal Autumn pack — not currently in the Market. All blooks shown grayed (not obtainable right now).';
        p.year = p.year || '2026';
      }
    });
    return true;
  }

  function markRetiredInModal() {
    var body = document.getElementById('pack-modal-body');
    if (!body) return;
    var grid = body.querySelector('.pack-blooks-grid');
    if (!grid) return;

    var titleEl = body.querySelector('.bb-shop-title');
    var packTitle = titleEl ? (titleEl.textContent || '') : '';
    var packOffMarket = /Spooky|Autumn/i.test(packTitle);

    grid.querySelectorAll('.pack-blook').forEach(function (el) {
      var title = el.getAttribute('title') || '';
      var chanceEl = el.querySelector('.chance');
      var chanceText = chanceEl ? (chanceEl.textContent || '') : '';
      var oc = el.getAttribute('onclick') || '';
      var isEvent = /Event/i.test(title) || /Event/i.test(chanceText);
      var nullChance = /,\s*null\s*,/.test(oc);
      if (isEvent || nullChance || packOffMarket) {
        el.classList.add('is-retired');
        el.classList.add('is-unobtainable');
        if (chanceEl && !/Not available|Retired|—|N\/A|Event/i.test(chanceEl.textContent || '')) {
          // keep historic % if present; still grayed via class
          if (/Event/i.test(chanceEl.textContent || '') || !chanceEl.textContent) {
            chanceEl.textContent = 'Not available';
          }
        } else if (chanceEl && /Event/i.test(chanceEl.textContent || '')) {
          chanceEl.textContent = 'Not available';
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
          '<p>12 obtainable blooks right now. Past chromas stay listed but grayed — not in the current pool.</p>' +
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
