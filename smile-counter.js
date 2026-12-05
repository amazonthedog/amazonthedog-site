/* Million Smile counter, amazonthedog.com (Nov 29, 2026).
   Every smile number on the site comes from ONE file: /smiles.json.
   After a recount, update smiles.json (tools/set_smiles.py writes it from the drive's
   SMILE LEDGER) and every number, meter and photo counter on every page follows.
   The numbers already typed into the HTML are only the fallback for no-JS visitors and search engines.

   Markup it fills:
     data-smiles="total|counted|estimate|goal|online|in_person"  -> text, e.g. 6,150
     (since Dec 5, 2026: total = in_person + online; online = likes, comments, shares and saves
      on her posts, recounted every Sunday from KNOWLEDGE BASE/SMILE LEDGER/ONLINE SMILES)
     data-smiles-meter                           -> style width = total / goal
     data-smiles-label="{total} of 1,000,000"    -> aria-label with {total} filled in
*/
(function () {
  'use strict';
  function fmt(n) { return Number(n).toLocaleString('en-US'); }

  function apply(d) {
    if (!d || !(d.total > 0)) return;
    var goal = d.goal || 1000000;
    var vals = { total: d.total, counted: d.counted, estimate: d.estimate, goal: goal, online: d.online, in_person: d.in_person };
    var i, el, k, els;
    els = document.querySelectorAll('[data-smiles]');
    for (i = 0; i < els.length; i++) {
      el = els[i]; k = el.getAttribute('data-smiles');
      if (vals[k] != null) el.textContent = fmt(vals[k]);
    }
    els = document.querySelectorAll('[data-smiles-meter]');
    for (i = 0; i < els.length; i++) els[i].style.width = 'calc(100% * ' + d.total + ' / ' + goal + ')';
    els = document.querySelectorAll('[data-smiles-label]');
    for (i = 0; i < els.length; i++) {
      els[i].setAttribute('aria-label', els[i].getAttribute('data-smiles-label').replace('{total}', fmt(d.total)));
    }
    window.atdSmiles = d;
  }

  try {
    fetch('/smiles.json', { cache: 'no-cache' })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(apply)
      .catch(function () {});
  } catch (e) {}
})();
