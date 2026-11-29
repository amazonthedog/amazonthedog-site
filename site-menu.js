/* Site header behaviour, amazonthedog.com (Nov 29, 2026). Styles: /site-menu.css.
   - "Follow" (button.follow-toggle) opens the channel panel (#follow-panel).
   - "Menu" (button.menu-toggle, phones/tablets) opens the page links (#site-nav).
   Only one is open at a time. Escape, a tap outside, or picking a link closes it.
   Opening either sends menu_open { menu: "follow" | "main" } to Google Analytics
   through window.atdTrack (analytics-events.js), queued if that hasn't loaded yet. */
(function () {
  'use strict';
  var top = document.querySelector('header.top');
  if (!top) return;
  var followBtn = top.querySelector('.follow-toggle');
  var followPanel = document.getElementById('follow-panel');
  var menuBtn = top.querySelector('.menu-toggle');
  var nav = document.getElementById('site-nav');
  var wide = window.matchMedia('(min-width: 960px)');

  function track(menu) {
    var p = { menu: menu };
    if (window.atdTrack) window.atdTrack('menu_open', p);
    else (window.atdQueue = window.atdQueue || []).push(['menu_open', p]);
  }

  function setFollow(open) {
    if (!followBtn || !followPanel) return;
    followBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    followPanel.hidden = !open;
    top.classList.toggle('follow-open', open);
  }
  function setMenu(open) {
    if (!menuBtn || !nav) return;
    menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    nav.classList.toggle('is-open', open);
    top.classList.toggle('menu-open', open);
  }
  function closeAll() { setFollow(false); setMenu(false); }

  if (followBtn && followPanel) {
    followBtn.addEventListener('click', function () {
      var open = followBtn.getAttribute('aria-expanded') !== 'true';
      setMenu(false);
      setFollow(open);
      if (open) { followPanel.scrollTop = 0; track('follow'); }
    });
  }
  if (menuBtn && nav) {
    menuBtn.addEventListener('click', function () {
      var open = menuBtn.getAttribute('aria-expanded') !== 'true';
      setFollow(false);
      setMenu(open);
      if (open) track('main');
    });
  }

  // Close on Escape (focus returns to the button that opened it)
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (followBtn && followBtn.getAttribute('aria-expanded') === 'true') { setFollow(false); followBtn.focus(); }
    if (menuBtn && menuBtn.getAttribute('aria-expanded') === 'true') { setMenu(false); menuBtn.focus(); }
  });
  // Close on a tap outside the header
  document.addEventListener('click', function (e) {
    if (!top.contains(e.target)) closeAll();
  });
  // Close after choosing a link (jump links stay on the same page)
  top.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a');
    if (a && (followPanel && followPanel.contains(a) || nav && nav.contains(a))) {
      setTimeout(closeAll, 0);
    }
  });
  // Going wide closes the phone menu
  var onWide = function () { if (wide.matches) setMenu(false); };
  if (wide.addEventListener) wide.addEventListener('change', onWide); else if (wide.addListener) wide.addListener(onWide);

  // Thin line under the header once the page scrolls
  var stuck = false;
  function onScroll() {
    var s = window.scrollY > 4;
    if (s !== stuck) { stuck = s; top.classList.toggle('is-stuck', s); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();
