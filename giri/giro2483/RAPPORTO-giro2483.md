# Giro 2483 · PO-2710 — guardiano «una scena finita non resta in memoria»

Seguito del giro 2482 (memoria fra le partite). Base: ramo `claude/project-thread-7gfdz0` unito a main 7.999.727.

## Il guardiano: `npm run memoria-2483`

Misura sempre con la raccolta forzata (due `HeapProfiler.collectGarbage`) e conta le `THREE.Scene` vive con
`Runtime.queryObjects`, rilasciando subito il gruppo di oggetti (senza rilascio la console di DevTools tiene vive le
scene contate: trappola trovata nel giro 2482).

- **A · scene fuori campo.** Tutte le famiglie registrate in `SCENE2569` (staff, investimenti, beni, vita, gente,
  tensione: 2 chiavi ciascuna) e la notte prima della finale (`Notte2804`), cioè le scene arrivate con la 726-727,
  si aprono e si chiudono due volte con il salvataggio `fixtures/carriera-2483.json`. Dopo ogni chiusura le scene
  vive devono tornare quelle di prima (la coda dei volti puo' tenere un corpo per qualche secondo: si aspetta fino a
  20 s); il secondo giro non deve aggiungere piu' di 20 MB.
- **B · percorso vero.** Dallo stesso salvataggio un robot gioca 2 partite con tocchi veri, senza `?cpmtest`, a 2x.
  Nella Home dopo ogni partita: lo smontaggio rimandato a passi (giro 219, `__CPM_SMONTA219`) finisce entro 30 s,
  poi 0 scene vive e heap sotto 260 MB.
- **Rosso:** `CPM_ROSSO=1` accende `__CPM_NO_G2482`; il guardiano deve cadere.

## Misure (banco, 7.999.727 + 2482b/c)

| | verde | rosso `__CPM_NO_G2482` |
|---|---|---|
| A · scene vive dopo ogni chiusura | 0 su 26 aperture | 1-2 |
| A · heap, secondo giro | +12 MB (75 → 87) | — |
| B · Home dopo la 1ª partita | 137-138 MB · 0 scene | 563 MB · 5 scene |
| B · Home dopo la 2ª partita | 166 MB · 0 scene | 827 MB · 8 scene |
| B · smontaggio rimandato | finito in 1,8 s | — |

## Correzione trovata dal guardiano (solo sul banco)

Il testimone `window.__CPM_V2298[nome]` del giro 2298 (src/11, solo sotto `?cpmtest`) era l'oggetto `C2298` stesso:
`C2298.s` e `C2298.l` tenevano viva la scena chiusa, con il suo renderer, finche' un'altra scena dello stesso nome non
la sostituiva (dalla «casa al mare» in poi restava 1 scena). Ora il testimone porta una copia dei conti
(`giri`, `rifatti`, `diversi`, `l.length`: quanto legge `colori-2298`). Nel gioco vero quel testimone non c'e':
non cambia nulla per chi gioca. Rosso `__CPM_NO_G2482` = testimone di prima.

Due falsi allarmi chiariti con un'istantanea dell'heap: subito dopo la chiusura di una scena dello staff la scena e'
tenuta dalla coda dei volti (`TESTE470.rit[k].q`) finche' la cottura finisce (pochi secondi); nella Home appena
dopo il fischio la tiene lo smontaggio a passi del giro 219, che finisce in 1,8 s. Il guardiano li aspetta entrambi
e dice quanto.

## Tempi 722 contro 727

Dal thread «Caricare il gioco su Cloudflare Pages» (4+4 giri alternati, stessa macchina): ingresso in partita 131
contro 130,5 s (intera) e 130 contro 129 s (salienti), velo con una punta per versione quando la macchina era lenta.
Nessuna differenza fra le due versioni. Non confermato sul telefono.

## Riga della mappa

`memoria-2483` e' nella riga di `src/16-` di `ci-runner.mjs` (dura ~26 min verde + rosso).

## Catena

`giro memoria-2483 colori-2298` su 7.999.727: 18/19 verdi. Rosso solo colori-2298 B (parata, x0,88 nella catena): rifatto da solo, x0,69 col giro e x0,69 identico sul commit di partenza senza la modifica (soglia 0,6, misurato su 4 fotogrammi): non viene da qui, va guardato a parte.
