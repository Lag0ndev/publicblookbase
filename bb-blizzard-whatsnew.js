/**
 * Injects Blizzard Pack What's New with full blook grid (active + retired grayed) + video.
 */
(function () {
  'use strict';
  if (window.__bbBlizzardWNv3) return;
  window.__bbBlizzardWNv3 = 1;

  function blookImg(name) {
    if (typeof getBlookImg === 'function') {
      try { return getBlookImg(name); } catch (e) {}
    }
    var slug = String(name || '')
      .toLowerCase()
      .replace(/'/g, '')
      .replace(/[^a-z0-9]+/g, '');
    return 'https://ac.blooket.com/marketassets/blooks/' + slug + '.svg';
  }

  function blookCard(name, rarity, chance) {
    var safeName = String(name).replace(/'/g, "\\'");
    var chanceAttr = chance == null ? 'null' : String(chance);
    var chanceLabel = chance == null ? 'Not available' : (chance + '%');
    var retiredClass = chance == null ? ' is-retired is-unobtainable' : '';
    return (
      '<div class="pack-blook bb-click' + retiredClass + '" style="cursor:pointer" ' +
      'onclick="openBlookDetail(\'' + safeName + '\', \'' + rarity + '\', ' + chanceAttr + ', \'Blizzard Pack\')">' +
      '<img src="' + blookImg(name) + '" alt="' + name + '" loading="lazy">' +
      '<div class="bn">' + name + '</div>' +
      '<div class="br rarity-' + rarity + '">' + rarity + '</div>' +
      '<div class="chance">' + chanceLabel + '</div>' +
      '</div>'
    );
  }

  function injectWhatsNew() {
    var view = document.getElementById('view-whatsnew');
    if (!view) return;
    var wrap = view.querySelector('.leaks-wrap');
    if (!wrap) return;

    var existing = wrap.querySelector('[data-bb-blizzard]');
    if (existing && existing.getAttribute('data-bb-blizzard') === '3') return;
    if (existing) existing.remove();

    var section = document.createElement('div');
    section.className = 'leaks-section';
    section.setAttribute('data-bb-blizzard', '3');

    var active =
      blookCard('Snow Globe', 'Uncommon', 14.5) +
      blookCard('Holiday Gift', 'Uncommon', 14.5) +
      blookCard('Hot Chocolate', 'Uncommon', 14.5) +
      blookCard('Holiday Wreath', 'Uncommon', 14.5) +
      blookCard('Stocking', 'Uncommon', 14.5) +
      blookCard('Gingerbread Man', 'Rare', 5.55) +
      blookCard('Gingerbread House', 'Rare', 5.55) +
      blookCard('Reindeer', 'Rare', 5.55) +
      blookCard("Santa's Sleigh", 'Rare', 5.55) +
      blookCard('Snowman', 'Epic', 4.25) +
      blookCard('Santa Claus', 'Legendary', 1) +
      blookCard('Ice Elf', 'Chroma', 0.05);

    var retired =
      blookCard('Peppermint Bark', 'Chroma', null) +
      blookCard('Chilly Chameleon', 'Chroma', null) +
      blookCard('Cozy Baby Penguin', 'Chroma', null) +
      blookCard('Holiday Elf', 'Chroma', null) +
      blookCard('Blue Sweater Snowman', 'Chroma', null) +
      blookCard('Red Sweater Snowman', 'Chroma', null) +
      blookCard('Elf Sweater Snowman', 'Chroma', null) +
      blookCard('Frost Wreath', 'Chroma', null) +
      blookCard('Tropical Globe', 'Chroma', null) +
      blookCard('London Snow Globe', 'Chroma', null) +
      blookCard('Japan Snow Globe', 'Chroma', null) +
      blookCard('Egypt Snow Globe', 'Chroma', null) +
      blookCard('Paris Snow Globe', 'Chroma', null) +
      blookCard('New York Snow Globe', 'Chroma', null) +
      blookCard('Santa Claws', 'Chroma', null) +
      blookCard('Cookies Combo', 'Chroma', null) +
      blookCard('Chilly Flamingo', 'Chroma', null) +
      blookCard('Snowy Bush Monster', 'Chroma', null) +
      blookCard('Nutcracker Koala', 'Chroma', null) +
      blookCard('Hamsta Claus', 'Mystical', null);

    section.innerHTML =
      '<h3>❄️ Blizzard Pack is LIVE — Winter / Blooket Holidays 2026</h3>' +
      '<p style="font-weight:700;margin:0 0 14px;line-height:1.55;opacity:0.95;">' +
      '<b>Blizzard Pack</b> is back in the Market (25 tokens) for Blooket Holidays. ' +
      '<b>12 blooks</b> including <b>Santa Claus</b> (Legendary 1%) and the new <b>Ice Elf</b> (Chroma 0.05%). ' +
      'Past chromas stay listed below but grayed — not obtainable from the pack right now.</p>' +
      '<div style="position:relative;width:100%;aspect-ratio:16/9;border-radius:10px;overflow:hidden;' +
      'border:3px solid rgba(255,255,255,0.25);background:rgba(0,0,0,0.25);margin-bottom:4px;">' +
      '<iframe src="https://www.youtube.com/embed/SmDFce6oMFM?start=10" title="Blizzard Pack / Winter Blooket" ' +
      'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" ' +
      'allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0;"></iframe></div>' +
      '<p style="font-size:12px;font-weight:700;opacity:0.85;margin:8px 0 16px;">Blizzard Pack reveal — ' +
      '<a href="https://www.youtube.com/watch?v=SmDFce6oMFM&t=10s" target="_blank" rel="noopener" ' +
      'style="color:#fff;text-decoration:underline;">Watch on YouTube</a></p>' +

      '<h3>Blizzard Pack · 25 tokens</h3>' +
      '<p style="font-weight:700;margin:0 0 12px;line-height:1.55;opacity:0.95;">' +
      'All blooks in this pack. Current drop rates are shown; grayed ones are not obtainable right now:</p>' +
      '<div class="pack-blooks-grid" style="margin-top:4px;">' + active + retired + '</div>';

    wrap.insertBefore(section, wrap.firstChild);
  }

  function ensureCalcScript() {
    if (document.querySelector('script[src*="bb-calc-online-fix"]')) return;
    var s = document.createElement('script');
    s.src = 'bb-calc-online-fix.js?v=blizzard2026';
    s.defer = true;
    document.body.appendChild(s);
  }

  function boot() {
    injectWhatsNew();
    ensureCalcScript();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
  setTimeout(injectWhatsNew, 500);
  setTimeout(injectWhatsNew, 1500);
})();
