// Walks the HIV guide (EN+TH: grid, list, every guide tab/OI with blocks expanded, monographs, compare, changelog, references).
// Load ui-audit.js first. Usage (in the page): __hivAudit(); then read window.__hivAuditResult
window.__hivAudit = async () => {
  const wait = (ms) => new Promise(r => setTimeout(r, ms));
  const out = {}; const errs = []; const visited = [];
  const audit = (name, root) => { visited.push(name); if (!root) { errs.push(name + ': no root'); return; } try { const r = window.__uiAudit(root); if (r.length) out[name] = r.slice(0, 6); } catch (e) { errs.push(name + ': ' + e.message); } };
  const modal = () => [...document.querySelectorAll('.fixed.inset-0')].pop();
  const closeModal = async () => { const m = modal(); if (!m) return; const b = [...m.querySelectorAll('button')].find(b => b.querySelector('svg') && b.className.includes('rounded-full')); b?.click(); await wait(300); };
  const expandAll = async () => { const m = modal(); const b = m && [...m.querySelectorAll('[data-fold-all] button')][1]; if (b) { b.click(); await wait(300); } };
  const guideBtns = () => [...document.querySelectorAll('[data-guide-tile]')];
  const tile = (k) => document.querySelector('[data-guide-key="' + k + '"]');
  const ensureGuides = async () => { if (!guideBtns().length) { document.querySelector('[data-guides-toggle]').click(); await wait(300); } };
  const root = () => document.getElementById('root');
  for (const lang of ['th', 'en']) {
    const lb = [...document.querySelectorAll('button')].find(b => b.title === 'Switch Language');
    if ((lang === 'en') === (lb.textContent.trim() === 'EN')) { lb.click(); await wait(400); }
    window.scrollTo(0, 0); await wait(200);
    audit(lang + ' main grid', root());
    const vbtns = [...document.querySelectorAll('.sticky [data-view]')]; // [grid, list, table]
    vbtns[1].click(); await wait(300); audit(lang + ' main list', root()); vbtns[2].click(); await wait(300); audit(lang + ' main table', root()); { const k = lang + ' main table'; if (out[k] && out[k].every(x => x.type === 'bleed')) delete out[k]; } /* the table scrolls inside its own box by design */
    vbtns[0].click(); await wait(300);
    await ensureGuides();
    tile('dx').click(); await wait(400); await expandAll(); audit(lang + ' diagnosis guide', modal()); await closeModal(); // Diagnosis guide is the first tile
    tile('reg').click(); await wait(400);
    for (let i = 0; i < 4; i++) { const tabs = [...modal().querySelectorAll('div.flex-wrap.shrink-0 > button')]; tabs[i].click(); await wait(300); audit(lang + ' regimens tab ' + i, modal()); await expandAll(); audit(lang + ' regimens tab ' + i + ' expanded', modal()); }
    await closeModal();
    tile('oi').click(); await wait(400);
    const oiBtns = () => [...modal().querySelectorAll('div.flex-wrap.shrink-0 > button')];
    const n = oiBtns().length;
    for (let i = 0; i < n; i++) { oiBtns()[i].click(); await wait(250); await expandAll(); audit(lang + ' OI ' + i, modal()); }
    await closeModal();
    for (const gk of ['follow', 'inter', 'renal', 'prep', 'pep', 'plan']) { tile(gk).click(); await wait(400); await expandAll(); audit(lang + ' guide ' + gk, modal()); await closeModal(); }
    for (const k of [0, 1, 5]) { const vb = [...document.querySelectorAll('main [data-details]')][k]; vb?.click(); await wait(400); await expandAll(); audit(lang + ' monograph ' + k, modal()); await closeModal(); }
    // compare 2 drugs
    const boxes = [...document.querySelectorAll('main [data-compare-btn]')].filter(b => b.getBoundingClientRect().width > 0);
    boxes[0].click(); boxes[1].click(); await wait(300);
    audit(lang + ' compare bar', document.querySelector('.fixed.bottom-0'));
    [...document.querySelectorAll('.fixed.bottom-0 button')].find(b => !/Clear|ล้าง/.test(b.textContent))?.click(); await wait(400);
    audit(lang + ' compare modal', modal()); await closeModal();
    boxes[0].click(); boxes[1].click(); await wait(300);
    document.querySelector('[data-version-btn]').click(); await wait(400); audit(lang + ' changelog', modal()); await closeModal();
    document.querySelector('[data-refs-link]').click(); await wait(400); audit(lang + ' refs', modal()); await closeModal();
  }
  window.__hivAuditResult = { out, errs, visited: visited.length, overflow: document.documentElement.scrollWidth > innerWidth };
  return 'done';
};
