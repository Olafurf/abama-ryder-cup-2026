# Golfmótaraðir

Forsíða fyrir allar mótaraðir og golfferðir hópsins.

- `index.html` – forsíða, les `motarodir.json` (listi yfir mótaraðir).
- `ryder.html?mot=<id>` – Ryder keppni (liðakeppni í holukeppni), les `mot/<id>/data.json`.
- `nav.js` / `nav.css` – sameiginleg stika til að fletta á milli mótaraða.

## Ný mótaröð
1. Bæta línu í `motarodir.json` (id, title, type, kind, place, dates, status, summary, url).
2. Fyrir Ryder keppni: búa til `mot/<id>/data.json` á sama formi og `mot/abama-ryder-2026/data.json`, og url = `ryder.html?mot=<id>`.
3. Mótaröð með eigin síðu (t.d. Bönkerinn) fær `"external": true` og url á þá síðu.

## Punktakeppni (stableford.html)
`stableford.html?mot=<id>` les `mot/<id>/data.json` með `course` (par, si), `players` (id, name) og `rounds` [{n, label, cards:[{pid, hcp, scores[18] (null = ekkert skor), points}]}]. Nýr hringur = nýtt stak í `rounds`. Punktar reiknast úr skorum með fullri leikforgjöf.
