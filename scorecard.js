// Teiknar skorkort leiks inn í `box`. Höggleikur m.v. lægstu forgjöf í leiknum (eins og Golf GameBook).
function rcScorecard(box, m, cards, course, colors) {
  const PAR = course.par, SI = course.si;
  const st = (h, i) => Math.floor(h / 18) + (SI[i] <= h % 18 ? 1 : 0);
  const mk = (tag, txt, cls) => { const e = document.createElement(tag); if (txt != null) e.textContent = txt; if (cls) e.className = cls; return e; };
  const sides = [['Reds', [m.reds1, m.reds2].filter(Boolean)], ['Blues', [m.blues1, m.blues2].filter(Boolean)]];
  const players = [];
  for (const [team, names] of sides) for (const n of names) {
    const c = cards.find((c) => c.round === m.round && c.name === n);
    if (c) { let sc = c.scores; if (typeof sc === 'string') { try { sc = JSON.parse(sc); } catch (e) { sc = []; } } players.push({ team, name: n, hcp: Number(c.playhcp), scores: Array.isArray(sc) ? sc : [] }); }
  }
  box.replaceChildren();
  if (players.length < 2) { box.append(mk('p', 'Skorkort vantar fyrir þennan leik.', 'sc-note')); return; }
  const low = Math.min(...players.map((p) => p.hcp));
  for (const p of players) { p.rel = p.hcp - low; p.net = p.scores.map((x, i) => x == null ? null : x - st(p.rel, i)); }
  const best = (team, i) => { const v = players.filter((p) => p.team === team).map((p) => p.net[i]).filter((x) => x != null); return v.length ? Math.min(...v) : null; };
  let up = 0, done = -1;
  const status = [], hw = [];
  for (let i = 0; i < 18; i++) {
    if (done >= 0) { status.push(null); hw.push(null); continue; }
    const r = best('Reds', i), b = best('Blues', i);
    const w = r == null && b == null ? 0 : r == null ? -1 : b == null ? 1 : Math.sign(b - r);
    up += w; hw.push(w);
    status.push(up);
    if (17 - i > 0 && Math.abs(up) > 17 - i) done = i;
  }
  const wrap = mk('div', null, 'sc-wrap');
  const t = mk('table', null, 'sc-table');
  const row = (label, cells, cls) => {
    const tr = t.insertRow(); if (cls) tr.className = cls;
    const th = mk('th', null); if (label instanceof Node) th.append(label); else th.textContent = label; tr.append(th);
    cells.forEach((c) => { const td = mk('td'); if (c instanceof Node) td.append(c); else td.textContent = c == null ? '' : c; tr.append(td); });
    return tr;
  };
  const sum = (a, s, e) => a.slice(s, e).reduce((x, y) => x + (y || 0), 0);
  const holes = [...Array(18).keys()];
  const withTotals = (f, tot) => [...holes.slice(0, 9).map(f), tot ? tot(0, 9) : '', ...holes.slice(9).map(f), tot ? tot(9, 18) : '', tot ? tot(0, 18) : ''];
  row('Hola', withTotals((i) => i + 1, (s, e) => (s === 0 && e === 9 ? 'Út' : s === 9 ? 'Inn' : 'Alls')), 'sc-head');
  row('Par', withTotals((i) => PAR[i], (s, e) => sum(PAR, s, e)), 'sc-sub');
  row('Forgj.', withTotals((i) => SI[i], null), 'sc-sub');
  for (const p of players) {
    const lab = mk('span'); const d = mk('span', null, 'sc-dot'); d.style.background = colors[p.team]; lab.append(d, document.createTextNode(`${p.name.split(' ')[0]} (${p.hcp}${p.rel !== p.hcp ? ', fær ' + p.rel : ''})`));
    const cell = (i) => {
      const x = p.scores[i]; const s = mk('span', x == null ? '–' : x, 'sc-g');
      if (x != null) { const dpar = x - PAR[i]; s.classList.add(dpar <= -2 ? 'sc-eagle' : dpar === -1 ? 'sc-birdie' : dpar === 0 ? 'sc-par' : dpar === 1 ? 'sc-bogey' : 'sc-dbl'); }
      const n = st(p.rel, i); if (n) { const sup = mk('sup', '•'.repeat(n), 'sc-strokes'); s.append(sup); }
      return s;
    };
    const tot = (s, e) => p.scores.slice(s, e).some((x) => x == null) ? '–' : sum(p.scores, s, e);
    row(lab, withTotals(cell, tot));
  }
  const stCell = (i) => {
    const v = status[i]; if (v == null) return '';
    const s = mk('span', v === 0 ? 'AS' : Math.abs(v) + (v > 0 ? 'R' : 'B'), 'sc-st');
    s.classList.add(v > 0 ? 'sc-st-r' : v < 0 ? 'sc-st-b' : 'sc-st-as');
    if (v) { s.style.background = colors[v > 0 ? 'Reds' : 'Blues']; s.style.color = '#fff'; }
    if (hw[i]) s.style.fontWeight = '700';
    return s;
  };
  row('Staða', withTotals(stCell, null), 'sc-status');
  wrap.append(t);
  box.append(wrap);
  const legend = mk('p', `Punktar (•) sýna högg sem leikmaður fær á holu, reiknað frá lægstu forgjöf í leiknum (${low}). Staða: R = Reds yfir, B = Blues yfir; feitletrað þegar hola vannst.`, 'sc-note');
  box.append(legend);
  const fin = status.filter((v) => v != null).pop();
  const calc = fin > 0 ? 'Reds' : fin < 0 ? 'Blues' : 'Jafnt';
  if (m.winner && calc !== m.winner) box.append(mk('p', `Athugið: útreikningur úr skorkortinu gefur ${fin === 0 ? 'jafntefli' : calc + ' ' + Math.abs(fin) + 'UP'}, en skráð úrslit úr appinu eru ${m.winner === 'Jafnt' ? 'jafntefli' : m.winner + ' ' + m.score}. Skráðu úrslitin gilda.`, 'sc-note'));
}
