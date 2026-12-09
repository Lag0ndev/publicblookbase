/**
 * Injects Blizzard Pack What's New and ensures calculator unlock script runs.
 * Works even if index.html still has Spooky-first content.
 */
(function () {
  'use strict';
  if (window.__bbBlizzardWN) return;
  window.__bbBlizzardWN = 1;

  function injectWhatsNew() {
    var view = document.getElementById('view-whatsnew');
    if (!view) return;
    var wrap = view.querySelector('.leaks-wrap');
    if (!wrap) return;
    if (wrap.querySelector('[data-bb-blizzard]')) return;

    var section = document.createElement('div');
    section.className = 'leaks-section';
    section.setAttribute('data-bb-blizzard', '1');
    section.innerHTML =
      '<h3>❄️ Blizzard Pack is LIVE — Winter / Blooket Holidays 2026</h3>' +
      '<p style="font-weight:700;margin:0 0 14px;line-height:1.55;opacity:0.95;">' +
      '<b>Blizzard Pack</b> is back in the Market (25 tokens) for Blooket Holidays. ' +
      '<b>12 blooks</b> including <b>Santa Claus</b> (Legendary 1%) and the new <b>Ice Elf</b> (Chroma 0.05%). ' +
      'Peppermint Bark & Chilly Chameleon are retired.</p>' +
      '<div style="position:relative;width:100%;aspect-ratio:16/9;border-radius:10px;overflow:hidden;' +
      'border:3px solid rgba(255,255,255,0.25);background:rgba(0,0,0,0.25);margin-bottom:4px;">' +
      '<iframe src="https://www.youtube.com/embed/SmDFce6oMFM?start=10" title="Blizzard Pack / Winter Blooket" ' +
      'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" ' +
      'allowfullscreen style="position:absolute;inset:0;width:100%;height:100%;border:0;"></iframe></div>' +
      '<p style="font-size:12px;font-weight:700;opacity:0.85;margin:8px 0 0;">Blizzard Pack reveal — ' +
      '<a href="https://www.youtube.com/watch?v=SmDFce6oMFM&t=10s" target="_blank" rel="noopener" ' +
      'style="color:#fff;text-decoration:underline;">Watch on YouTube</a></p>';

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
  // Re-run after view switches / late paint
  setTimeout(injectWhatsNew, 500);
  setTimeout(injectWhatsNew, 1500);
})();
