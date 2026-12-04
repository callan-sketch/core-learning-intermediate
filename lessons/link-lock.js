/* ============================================================
   LINK LOCK — editors review one module at a time
   While LINKS_LOCKED is true, every link and button on the lesson
   pages stays visible but does nothing, so someone you share one
   module with can't click through to the dashboard, other modules,
   the quiz, the dev bar, email or Instagram.
   Still working: jumps within the same page (#...), opening the
   module's own diagrams (Assets/Images/...), the Advanced Climbing
   Assessment form, the example report slideshow's arrows (Module 2,
   4.1), the Coach Drill Finder (Module 4), links back to the
   dashboard, and the dashboard's open module cards. This file is also
   loaded by dashboard.html, so its other links are off too.

   TO RESTORE LINKS: change `true` to `false` on the line below.
   (Or delete this file and the <script src="link-lock.js"> line in
   each lessons/module-0N.html; grep "link-lock".)
   ============================================================ */
var LINKS_LOCKED = true;

(function () {
  if (!LINKS_LOCKED) return;
  var MSG = 'Links are switched off while this module is being edited.';

  function allowed(el) {
    if (el.closest && el.closest('.report-deck')) return true;  // example report slideshow controls
    if (el.tagName !== 'A') return false;
    var href = el.getAttribute('href') || '';
    return (href.charAt(0) === '#' && href.length > 1) || href.indexOf('Assets/Images/') !== -1 ||
      href.indexOf('corelearning.co.za/resources/advanced-climbing-assessment') !== -1 ||  // the assessment form
      href.indexOf('instagram.com/p/') !== -1 ||  // source posts cited in the lesson text
      /(^|\/)drill-finder\.html$/.test(href) ||  // the Coach Drill Finder (linked from Module 4, Section 4)
      /(^|\/)dashboard\.html$/.test(href) ||      // back to the dashboard
      /^lessons\/module-0\d\.html$/.test(href);  // dashboard cards the dashboard itself opens (EDITOR_OPEN_MODULES)
  }
  function target(e) {
    var el = e.target && e.target.closest ? e.target.closest('a, button') : null;
    return el && !allowed(el) ? el : null;
  }
  function block(e) {
    if (!target(e)) return;
    e.preventDefault();
    e.stopImmediatePropagation();
  }
  ['click', 'auxclick', 'contextmenu', 'dragstart'].forEach(function (t) {
    document.addEventListener(t, block, true);
  });

  document.documentElement.classList.add('links-locked');
  var css = document.createElement('style');
  css.textContent = '.links-locked a[data-locked], .links-locked button[data-locked]{cursor:not-allowed}';
  document.head.appendChild(css);
  function mark(root) {
    (root.querySelectorAll ? root.querySelectorAll('a, button') : []).forEach(function (el) {
      if (allowed(el) || el.hasAttribute('data-locked')) return;
      el.setAttribute('data-locked', '');
      el.setAttribute('title', MSG);
    });
  }
  function start() {
    mark(document);
    new MutationObserver(function () { mark(document); })
      .observe(document.body, { childList: true, subtree: true });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
