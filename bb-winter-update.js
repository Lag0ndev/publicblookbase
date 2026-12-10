/**
 * Winter 2026 v10 — home cards with 3D tilt art + packs + About team
 * Does NOT restyle sidebar or global chrome. Keeps winter BG/theme.
 */
(function () {
  'use strict';
  if (window.__bbWinter2026v10) return;
  window.__bbWinter2026v10 = 1;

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
      '#view-home section.bb-home-hero{width:100%;max-width:1000px;box-sizing:border-box;text-align:center;padding:8px 20px 0;margin:0 auto 4px;animation:bbHomeFadeUp .8s ease both;}',
      '#view-home .bb-home-title{display:inline-block;margin:8px 0 4px;color:#fff!important;font-family:"Titan One",cursive!important;font-weight:400!important;font-style:normal!important;font-size:clamp(72px,9vw,92px)!important;letter-spacing:normal!important;line-height:1.08!important;text-align:center;-webkit-text-stroke:0!important;text-shadow:3px 3px 0 rgba(0,0,0,.2)!important;filter:none!important;cursor:default;user-select:none;transform-origin:center;animation:bbBlookToolsTitleBob 3.2s ease-in-out infinite;}',
      '#view-home .bb-home-title span{display:inline-block;animation:bbBlookToolsTitleDrop .72s cubic-bezier(.34,1.56,.64,1) backwards;animation-delay:calc(var(--i)*55ms);transition:transform .25s cubic-bezier(.34,1.56,.64,1),color .2s ease;}',
      '#view-home .bb-home-title span:hover{transform:translateY(-8px) rotate(-5deg) scale(1.12);color:#fff6a8;filter:drop-shadow(0 5px 0 rgba(0,0,0,.18));}',
      '@keyframes bbBlookToolsTitleDrop{from{transform:translateY(-42px) scale(.72) rotate(-7deg);opacity:0}to{transform:translateY(0) scale(1) rotate(0);opacity:1}}',
      '@keyframes bbBlookToolsTitleBob{50%{transform:translateY(-5px)}}',
      '@keyframes bbHomeFadeUp{from{opacity:0;transform:translateY(14px)}to{opacity:1;transform:translateY(0)}}',
      '@media (max-width:768px){#view-home .bb-home-title{font-size:clamp(44px,10vw,56px)!important}}',
      '@media (prefers-reduced-motion:reduce){#view-home .bb-home-title,#view-home .bb-home-title span{animation:none!important;transition:none!important}}',
      '#view-home .bb-home-subtitle{color:rgba(255,255,255,.95);font-family:Nunito,sans-serif;font-size:clamp(15px,2vw,19px);font-weight:900;line-height:1.45;margin:6px 0 14px;text-shadow:2px 2px 0 rgba(0,0,0,.25);animation:bbHomeFadeUp .8s .2s ease both;}',
      '#view-home .home-wrap{max-width:960px;}',
      '#view-home .home-grid{display:grid;grid-template-columns:1.35fr 1fr;gap:14px;margin-bottom:14px;}',
      '#view-home .home-card.bb-home-hero{grid-column:1 / -1;}',
      '#view-home .home-card.bb-home-tall{grid-row:span 2;min-height:280px;display:flex;flex-direction:column;}',
      '#view-home .home-card.bb-home-wide{grid-column:1 / -1;}',
      '#view-home .home-card.bb-home-half{min-height:140px;}',
      '@media (max-width:700px){#view-home .home-grid{grid-template-columns:1fr;}#view-home .home-card.bb-home-tall{grid-row:auto;min-height:0;}}',
      '#view-home .bb-tilt-wrap{perspective:900px;width:100%;display:flex;align-items:center;justify-content:center;margin:10px 0 8px;min-height:110px;}',
      '#view-home .bb-home-tall .bb-tilt-wrap{flex:1 1 auto;min-height:160px;margin:8px 0 10px;}',
      '#view-home .bb-home-hero .bb-tilt-wrap{min-height:120px;}',
      '#view-home .bb-home-half .bb-tilt-wrap{min-height:96px;}',
      '#view-home .bb-home-wide .bb-tilt-wrap{min-height:110px;}',
      '#view-home .bb-tilt-3d{width:min(150px,70%);height:auto;max-width:150px;transform-style:preserve-3d;transition:transform 0.12s ease-out,filter 0.12s ease-out;filter:drop-shadow(0 0 14px rgba(140,210,255,0.75)) drop-shadow(0 0 28px rgba(80,170,255,0.45)) drop-shadow(0 12px 20px rgba(0,0,0,0.35));will-change:transform;cursor:pointer;user-select:none;-webkit-user-drag:none;}',
      '#view-home .bb-home-tall .bb-tilt-3d{width:min(200px,78%);max-width:200px;}',
      '#view-home .bb-home-half .bb-tilt-3d{width:min(110px,55%);max-width:110px;}',
      '#view-home .bb-tilt-3d.is-tilting{transition:transform 0.05s linear,filter 0.05s linear;}',
      '#view-home .bb-home-tall h3{margin-bottom:4px;}',
      '@media (max-width:700px){#view-home .bb-tilt-3d{width:min(140px,60%);max-width:140px;}#view-home .bb-home-tall .bb-tilt-3d{width:min(160px,70%);max-width:160px;}#view-home .bb-home-tall .bb-tilt-wrap{min-height:130px;}}',
      '#view-about .about-team{margin-top:14px;}',
      '#view-about .about-team h3{font-family:"Titan One",sans-serif;font-weight:normal;font-size:20px;margin:0 0 10px;color:#fff;text-shadow:2px 2px 0 rgba(0,0,0,.15);}',
      '#view-about .about-member{display:flex;gap:12px;align-items:flex-start;padding:12px 0;border-top:1px solid rgba(255,255,255,.18);}',
      '#view-about .about-member:first-of-type{border-top:none;padding-top:0;}',
      '#view-about .about-role{font-size:11px;font-weight:900;letter-spacing:.6px;text-transform:uppercase;opacity:.9;margin-bottom:2px;}',
      '#view-about .about-name{font-size:17px;font-weight:900;margin:0 0 4px;}',
      '#view-about .about-name a{color:#fff;text-decoration:underline;text-underline-offset:2px;}',
      '#view-about .about-desc{font-size:14px;font-weight:700;line-height:1.45;margin:0;opacity:.95;}',
      '#view-home .bb-home-tall p{font-size:13px;line-height:1.4;margin:0 0 10px;}',
      '.pack-blook.is-retired,.pack-blook.is-unobtainable{opacity:0.48;filter:grayscale(0.92) brightness(0.92);position:relative;cursor:pointer!important;}',
      '.pack-blook.is-retired:hover,.pack-blook.is-unobtainable:hover{opacity:0.85;filter:grayscale(0.35) brightness(1);transform:scale(1.03);}',
      '.pack-blook.is-retired::after,.pack-blook.is-unobtainable::after{content:"Not available";position:absolute;left:50%;bottom:6px;transform:translateX(-50%);font-size:9px;font-weight:900;letter-spacing:0.3px;text-transform:uppercase;background:rgba(0,0,0,0.72);color:#fff;padding:2px 6px;border-radius:6px;white-space:nowrap;pointer-events:none;}'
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
          if (/Event/i.test(chanceEl.textContent || '') || !chanceEl.textContent) chanceEl.textContent = 'Not available';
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
      img.style.transform = 'rotateX(' + rotX.toFixed(2) + 'deg) rotateY(' + rotY.toFixed(2) + 'deg) scale(1.08)';
      img.style.filter = 'drop-shadow(0 0 18px rgba(160,220,255,0.9)) drop-shadow(0 0 36px rgba(90,180,255,0.55)) drop-shadow(' + (dx * 10).toFixed(1) + 'px ' + (10 + dy * 6).toFixed(1) + 'px 22px rgba(0,0,0,0.4))';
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
    target.addEventListener('touchmove', function (e) { if (e.touches && e.touches[0]) onMove(e); }, { passive: true });
    target.addEventListener('touchend', onLeave);
  }

  function ensureHomeTitle(view) {
    view.querySelectorAll('.bb-home-hero-title').forEach(function (el) { el.remove(); });
    var hero = view.querySelector('section.bb-home-hero');
    if (!hero) {
      hero = document.createElement('section');
      hero.className = 'bb-home-hero';
      hero.setAttribute('aria-label', 'Blookbase welcome');
      var wrap = view.querySelector('.home-wrap');
      if (wrap && wrap.parentNode === view) view.insertBefore(hero, wrap);
      else view.insertBefore(hero, view.firstChild);
    }
    var title = document.getElementById('home-title');
    if (!title) {
      title = document.createElement('h1');
      title.id = 'home-title';
      hero.insertBefore(title, hero.firstChild);
    } else if (!hero.contains(title)) {
      hero.insertBefore(title, hero.firstChild);
    }
    title.className = 'bb-home-title';
    title.setAttribute('aria-label', 'Blookbase');
    var spans = title.querySelectorAll('span[style*="--i"]');
    if (spans.length !== 9) {
      title.innerHTML = ['B','l','o','o','k','b','a','s','e'].map(function (ch, i) {
        return '<span aria-hidden="true" style="--i:' + i + '">' + ch + '</span>';
      }).join('');
    }
    var subs = Array.prototype.slice.call(hero.querySelectorAll('.bb-home-subtitle'));
    var sub = subs[0];
    for (var si = 1; si < subs.length; si++) subs[si].remove();
    view.querySelectorAll('.bb-home-subtitle').forEach(function (el) {
      if (!hero.contains(el)) el.remove();
    });
    if (!sub) {
      sub = document.createElement('p');
      sub.className = 'bb-home-subtitle';
      hero.appendChild(sub);
    }
    if (title.nextSibling !== sub) {
      if (title.nextSibling) hero.insertBefore(sub, title.nextSibling);
      else hero.appendChild(sub);
    }
    sub.textContent = 'Your #1 hub for Blooket updates, packs, leaks & more! \uD83C\uDFAE';
    view.querySelectorAll('h1.header-title').forEach(function (h) {
      if (h.id !== 'home-title') h.style.display = 'none';
    });
  }

  function updateHomeContent() {
    var view = document.getElementById('view-home');
    if (!view) return;
    document.body.classList.remove('bb-winter');
    ensureHomeTitle(view);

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
      if (p) p.textContent = 'Winter is here — Blizzard Pack is in the Market with 12 blooks. Santa Claus at 1%, Ice Elf Chroma at 0.05%.';
      var btn = banner.querySelector('.home-banner-btn');
      if (btn) {
        btn.textContent = 'Open Packs →';
        btn.setAttribute('onclick', "switchView('market')");
      }
    }

    var grid = view.querySelector('.home-grid');
    if (!grid) return;

    if (grid.getAttribute('data-bb-winter-layout') !== '8') {
      grid.setAttribute('data-bb-winter-layout', '8');
      var imgIce = 'https://ac.blooket.com/marketassets/blooks/iceelf.svg';
      var imgSanta = 'https://ac.blooket.com/marketassets/blooks/santaclaus.svg';
      var imgGlobe = 'https://ac.blooket.com/marketassets/blooks/snowglobe.svg';
      var imgGift = 'https://ac.blooket.com/marketassets/blooks/holidaygift.svg';
      grid.innerHTML =
        '<div class="home-card bb-home-hero">' +
          '<div class="home-card-top"><span class="home-card-label">Calculator</span><span class="home-card-badge">Live</span></div>' +
          '<h3>Hunt Ice Elf with the pack calculator</h3>' +
          '<div class="bb-tilt-wrap"><img class="bb-tilt-3d" src="' + imgIce + '" alt="Ice Elf" draggable="false"></div>' +
          '<p>Blizzard Pack is unlocked — enter tokens, toggle resell loops, and see expected pulls for Santa Claus (1%) and Ice Elf (0.05%). Autumn is unlocked too.</p>' +
          '<button class="home-card-btn" onclick="switchView(\'packsim\')">Open Calculator →</button>' +
        '</div>' +
        '<div class="home-card bb-home-tall">' +
          '<div class="home-card-top"><span class="home-card-label">Packs</span></div>' +
          '<h3>Blizzard drop rates</h3>' +
          '<div class="bb-tilt-wrap"><img class="bb-tilt-3d" src="' + BLIZZARD_PACK_IMG + '" alt="Blizzard Pack" draggable="false"></div>' +
          '<p>12 obtainable blooks right now. Past chromas stay listed but grayed — not in the current pool.</p>' +
          '<button class="home-card-btn" onclick="switchView(\'market\')">Browse Packs →</button>' +
        '</div>' +
        '<div class="home-card bb-home-half">' +
          '<div class="home-card-top"><span class="home-card-label">Countdown</span></div>' +
          '<h3>Holiday timers</h3>' +
          '<div class="bb-tilt-wrap"><img class="bb-tilt-3d" src="' + imgGlobe + '" alt="Snow Globe" draggable="false"></div>' +
          '<p>See when Blizzard ends and what is next on the season clock.</p>' +
          '<button class="home-card-btn" onclick="switchView(\'countdown\')">Open Countdown →</button>' +
        '</div>' +
        '<div class="home-card bb-home-half">' +
          '<div class="home-card-top"><span class="home-card-label">What\'s New</span></div>' +
          '<h3>Winter update</h3>' +
          '<div class="bb-tilt-wrap"><img class="bb-tilt-3d" src="' + imgSanta + '" alt="Santa Claus" draggable="false"></div>' +
          '<p>Blizzard reveal and notes for Blooket Holidays 2026.</p>' +
          '<button class="home-card-btn" onclick="switchView(\'whatsnew\')">See What\'s New →</button>' +
        '</div>' +
        '<div class="home-card bb-home-wide">' +
          '<div class="home-card-top"><span class="home-card-label">Videos</span></div>' +
          '<h3>Blizzard Pack on YouTube</h3>' +
          '<div class="bb-tilt-wrap"><img class="bb-tilt-3d" src="' + imgGift + '" alt="Holiday Gift" draggable="false"></div>' +
          '<p>Openings, lives, and the pack reveal — including the Winter drop video.</p>' +
          '<button class="home-card-btn" onclick="switchView(\'videos\')">Watch Videos →</button>' +
        '</div>';
    }

    grid.querySelectorAll('.bb-tilt-3d').forEach(function (img) { wirePack3d(img); });
  }

  function updateAboutCredits() {
    var box = document.querySelector('#view-about .about-box');
    if (!box || box.getAttribute('data-bb-team') === '1') return;
    box.setAttribute('data-bb-team', '1');

    var paras = box.querySelectorAll('p');
    paras.forEach(function (p) {
      var t = p.textContent || '';
      if (/Made by/i.test(t) && /Lag0n/i.test(t)) {
        p.innerHTML = 'Made by <b><a href="https://www.youtube.com/@Lag0n4/" target="_blank" rel="noopener noreferrer">Lag0n</a></b> — owner & founder of Blookbase.';
      }
    });

    if (box.querySelector('.about-team')) return;
    var team = document.createElement('div');
    team.className = 'about-team';
    team.innerHTML =
      '<hr>' +
      '<h3>Team</h3>' +
      '<div class="about-member">' +
        '<div>' +
          '<div class="about-role">Owner & Founder</div>' +
          '<div class="about-name"><a href="https://www.youtube.com/@Lag0n4/" target="_blank" rel="noopener noreferrer">Lag0n</a></div>' +
          '<p class="about-desc">Created Blookbase and built the site — features, data, updates, and everything behind the scenes.</p>' +
        '</div>' +
      '</div>' +
      '<div class="about-member">' +
        '<div>' +
          '<div class="about-role">Co-owner</div>' +
          '<div class="about-name">FastyJay</div>' +
          '<p class="about-desc">Co-owner who helps with UI and more across the site.</p>' +
        '</div>' +
      '</div>';

    var insertBefore = null;
    paras.forEach(function (p) {
      if (/Not affiliated/i.test(p.textContent || '')) insertBefore = p;
    });
    if (insertBefore) box.insertBefore(team, insertBefore);
    else box.appendChild(team);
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
    updateAboutCredits();
    refreshMarketIfOpen();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  setTimeout(boot, 400);
  setTimeout(function () {
    patchMarketPacks();
    patchOpenPackModal();
    updateHomeContent();
    updateAboutCredits();
  }, 1500);
})();
