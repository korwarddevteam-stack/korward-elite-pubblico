# Giro 1732 · PO-1959 — Le coreografie le fanno i tifosi

**Richiesta (Antonio, 23/12):** «migliora bandiere, sciarpe, tifosi e coreografie!»

**Prima:** la coreografia dell'ingresso era un telo semitrasparente steso davanti alla curva: copriva i tifosi, scale comprese.
**Ora:** ogni tifoso seduto nella zona del disegno alza il suo cartoncino, di un colore solo. Le scale e i posti vuoti restano vuoti, come allo stadio.
- Le scritte e le sigle stanno tutte in un anello solo: prima la balconata le spezzava.
- «Gira» e «scorre» restano in movimento: ogni tifoso gira il suo cartoncino.
- Finché i cartoncini sono su, sciarpe e bandiere di quella curva stanno giù.
- «Srotola» e «bandieroni» restano teli veri, come devono essere.

**Dove:** `tessere1732` (src/11), `_tess` dentro `_mk244` e `_tick206` (src/12). Interruttore `__CPM_NO_G1732`. Una mesh sola per curva.
**Guardiano:** `npm run cartoncini-1732` (due ingressi veri): verde 714 e 817 cartoncini, un disegno solo per curva, «gira» si muove; `CPM_ROSSO=1` → 0 cartoncini, rosso.
**Strumento:** `coreografie-244.mjs` accetta `CPM_ZOOM=1` (curva da vicino), `CPM_DSF`, `CPM_NO`.
