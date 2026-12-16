// Sameiginleg yfirlitsstika: fletta á milli mótaraða.
function rcNav(list, current) {
  const nav = document.getElementById('topnav'); if (!nav) return;
  nav.replaceChildren();
  const home = document.createElement('a'); home.href = './'; home.className = 'home'; home.textContent = '⛳ Golfmótaraðir';
  const sp = document.createElement('span'); sp.className = 'spacer';
  const sel = document.createElement('select'); sel.setAttribute('aria-label', 'Velja mótaröð');
  sel.append(new Option('Velja mótaröð…', ''));
  for (const m of list) { const o = new Option(m.title + (m.dates ? ' · ' + m.dates : ''), m.id); if (m.id === current) o.selected = true; sel.append(o); }
  sel.onchange = () => { const m = list.find((x) => x.id === sel.value); if (m) location.href = m.url; };
  nav.append(home, sp, sel);
}
