# Giro 1236 · PO-1463 — fermi della pagina oltre 2 s (punto 3 del piano di stabilità)

## Cosa ho cercato
Carriera senza 3D, banco v2 a 412x915, processore rallentato x4 (CDP): sei cambi di scheda e 30 avanzamenti di settimana
(`__CPM_CAREER.step()`, Nazionale simulata). Compiti lunghi raccolti con PerformanceObserver `longtask`.

| azione | compito più lungo |
|---|---|
| cambio scheda (6) | 58-108 ms |
| settimana vissuta | 0-76 ms |
| settimana con partita simulata | 264-524 ms |
| **settimana 18 → 19, stagione 12: prima chiamata del CT** | **2.578 / 2.913 ms** (due misure) |

## Causa misurata (profilo CPU, campionamento 0,5 ms)
`_tryNatCallup` → `ctListView` → `generateTeamRoster(Nazionale)` → `convocati947` → `_candidati947`: 2.757 ms, di cui **2.691 ms in
`maglie600`**. `_candidati947` genera la rosa di ogni club per leggere nomi e ruoli, ma ogni rosa si porta dietro i numeri di maglia,
e il numero di una stagione dipende da quello della stagione prima (`_maglieBase600` risale fino alla stagione 1): ~200 club x 12
stagioni di rose, solo per un dato che i candidati non usano.

## Correzione (src/09)
`generateTeamRoster(club, season, senzaNum1236)`: col terzo argomento `true` la rosa esce senza numeri. Solo `_candidati947` lo
passa (`_g1236()`). Nessun altro chiamante ha un terzo argomento né passa la funzione a `.map` (controllato con grep). Rosso
`__CPM_NO_G1236`.

Resta ~1 s: i numeri della Nazionale convocata hanno la stessa storia stagione per stagione (stagione 11 → candidati della 11 → …).
Lì il numero serve e accorciare la storia cambierebbe i numeri dei salvataggi esistenti: non toccato.

## Misura
Guardiano `npm run convocazione-1236` (CPU x4, due bracci, una misura per braccio):
- verde 1.094 / 983 ms · rosso 2.680 / 2.541 ms;
- Nazionale convocata (nomi, ruoli, numeri) e candidati **identici** nei due bracci.
Regola: verde < 2.000 ms, rosso ≥ 1,6 x verde, impronte identiche, nessun errore di pagina.

Altri: maglie-639, nazionale-155, test:logic, career-critical, save-compat 15/15 verdi. mappa-unica verde (riga src/05|src/09).

## Punto 4 del piano (schermate che scorrono da sole): non riprodotto
Sei schede a 360 e 412 px, testo normale e al 130%: scorrimento a 400 px, 8 s di attesa, pagina congelata 2 s e riattivata
(`Page.setWebLifecycleState`). Posizione sempre identica, elemento al centro spostato meno di 1 px, layout-shift 0 (una volta
0,0076 sulla barra di navigazione). Nessun giro aperto.

Voce nuova: misurare il secondo di `maglie600` della Nazionale sul telefono prima di decidere se vale una cache salvata.
