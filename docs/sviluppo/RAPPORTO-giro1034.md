# Rapporto giro 1034 (PO-1225) — misura di produzione

Solo misura: nessuna modifica al gioco. Strumenti nuovi: `tests/visual/misura-produzione-1034.mjs` (sonda), `.github/workflows/misura-produzione-1034.yml` e `misura-profilo-1034.yml` (corse su GitHub Actions, ramo `claude/project-thread-qgtelt`, base 86b6530 = 7.999.404). Corse: 49890373351 (A partite · B memoria-938 · C scene), 49900247193 e 49901769771 (D profilo CPU · E ripresa-background).

## Come leggere i numeri (onestà prima di tutto)
- Il runner non ha GPU: grafica software (swiftshader). Sulle partite di fila ho aggiunto CPU 4× (`Emulation.setCPUThrottlingRate`). I **millisecondi per fotogramma assoluti NON sono quelli di un telefono**: valgono le proporzioni fra fasi e fra partite. Un numero vero da telefono resta il taccuino di Antonio / Android vitals (non ancora disponibili).
- Heap e conteggi sono dopo GC forzato (come memoria-275). RSS 2-3 GB è dei processi Chromium software sul runner, non è il consumo di un telefono.
- Le partite di fila di A tengono gli agganci di collaudo `__CPM*`, che da soli trattengono le scene vecchie (heap 270→459→646 MB, Scene 1→2→3): è lo strumento, non il gioco. La memoria "di produzione" a tre partite è la corsa B (agganci tolti).

## 1. Memoria (guardiano memoria-938, corsa B)
PASS: heap dopo GC all'avvio della 3ª partita **327 MB** (budget 400), scena 1, renderer 2. Storico dichiarato 330-341 MB a metà dicembre: stesso livello (−3/−14 MB).
Tappe (heap dopo GC): avvio-1 232 → fine-1 271 → avvio-2 486* → … → avvio-3 senza agganci 327 (*con agganci). Tele: 24,2 Mpx all'avvio-1 → 36,1 Mpx all'avvio-3 pulito; le 83 tele 512×512 valgono 21,8 Mpx (~60%). Due soli punti puliti: **non so se la crescita 24→36 Mpx (teste e figurine in cache) si fermi**: servirebbe una corsa pulita a 5-6 partite.

## 2. Tre partite di fila, 412 px, CPU 4× (corsa A)
Fotogrammi p50 / p99 ms, quota >50 ms, long task:
| partita | playing | hl_intro | hl_result |
|---|---|---|---|
| 1 (321 s) | 117 / 233 · 83% · 67 lt (8,7 s) | 183 / 683 · 100% | 133 / 483 · 99% |
| 2 (489 s) | 117 / 283 · 79% · 75 lt (10,6 s) | 183 / 800 · 100% | 133 / 617 · 99% |
| 3 (608 s) | 117 / 233 · 80% · 33 lt (4,5 s) | 200 / 1100 · 100% | 167 / 533 · 100% |
Letture: (a) nessun degrado fra partita 1 e 3 nelle fasi di gioco (p50 invariato; `playing` migliora alla 3ª: meno long task, teste già cotte); (b) le fasi `hl_*` costano 1,3-1,7× il gioco fluido e l'ingresso nell'highlight (`hl_intro`) ha le code peggiori (p99 0,7-1,1 s contro 0,23-0,28); (c) anche `playing` è sopra 50 ms nell'80% dei fotogrammi: a 4× + software non dice nulla sul telefono, ma i long task di `playing` (5-8% del tempo) sono CPU vera e non grafica.
Pageerror: 0.

## 3. Ripresa dal background
- Banco (A): pagina congelata 5 s e riattivata: primo fotogramma 126 ms, nei 3 s dopo 16 fotogrammi tutti >100 ms (max 600 ms, 13 long task, max 593 ms) = lo stesso regime della partita a 4×; **nessun costo di ripresa distinguibile dal normale**. Limite: è il ciclo di vita congelato, non un processo ucciso dal sistema.
- Guardiano `ripresa-background` (E): VERDE. Rientro direttamente in carriera (nessuna Home), stessa scheda, scorrimento y 262 (salvato 260), dato vecchio (>30 min) non scorre, letture degli slot prima dell'ingresso 1 (rosso: 7).

## 4. Scene nuove (censimento 1029, corsa C, banco software — solo confronto fra scene)
| scena | oggetti | skinned | chiamate | triangoli | tele (Mpx) | texture vive | fps banco |
|---|---|---|---|---|---|---|---|
| parata | 7.203 | 560 | 233 | 318.166 | 28,1 | 437 | 1,7 |
| presentazione | 686 | 28 | 95 | 155.598 | 13,6 | 44 | 3,3 |
| autografi | 855 | 63 | 104 | 111.803 | 22,6 | 130 | 1,3 |
| spogliatoio | 729 | 49 | 61 | 87.686 | 12,3 | 85 | 5,7 |
| infermeria | 292 | 14 | 78 | 25.858 | 4,0 | 44 | 4,3 |
| firma | 338 | 14 | 89 | 25.656 | 3,2 | 45 | 1,7 |
| pullman (arrivo) | 304 | 0 | 112 | 23.010 | 1,7 | 21 | 6,7 |
| gala | 238 | 6 | 46 | 18.582 | 5,0 | 18 | 5,7 |
| ombre/bordocampo | 140 | 7 | 32 | 17.001 | 1,6 | 23 | 4,0 |
(intervista 40k tri, ufficio 12k, impegno 13k, sorteggio 12k.) Scambio di maglia e highlights non sono nel censimento: sono dentro la partita (corse A/D).

## 5. Profilo CPU di una partita vera, 120 s, CPU piena (corse D)
Due corse, stesso codice: idle 50,9% e 66,5% (la corsa varia: si leggono le proporzioni).
- **Cottura delle teste 3D (470)**: `_cuoci470g` 5,8% / 3,6% del totale + `getImageData` dal caricamento immagini (`im.onload`, 3,5 s nella 2ª) + `scatG`, `_ss470`, `_h470`, `_capelli474g`, `_ciocche474`, `_n470`: **≈41% e ≈28% del tempo attivo**; 53 e 49 long task = 20,2 s e 12,0 s su 120 s (17% e 10% del tempo); `cottura` 22,7 s e 13,6 s su 2.599/1.599 fette. Gira sul thread principale a fette (`passo` ← `_msg534`).
- **`difesa520` → `_glVivo520`**: `gl.isTexture` 3,7-4,7 s (3-4% del totale, ~9% del tempo attivo) — controllo di vitalità del contesto grafico dentro il ciclo, per fotogramma.
- **`setSize` dal gestore di ridimensionamento `onR`**: 1,8-3,3 s (1,5-2,8%): ridimensiona il renderer anche quando la misura non cambia?; **`getProgramParameter`** (`getUniforms`) 1,4-2,0 s: compilazione/collegamento di programmi nuovi al primo disegno.

## 6. I primi 3 colli di bottiglia e la correzione proposta (la fa un giro Opus)
1. **Cottura delle teste sul thread principale** (il costo n.1: 28-41% della CPU attiva, 10-17% del tempo in long task, code a 0,5-1 s nell'ingresso highlight). Proposta SENZA toccare le due cose escluse da Antonio il 13/12 (cache 48→28 e Worker): (a) budget per fotogramma ridotto e cottura con priorità solo alle teste che compaiono nella scena che sta per partire (le altre dopo, nei tick di `playing`); (b) togliere `getImageData` dal `im.onload` (lettura pixel una sola volta, riuso del buffer); (c) misura prima/dopo con la sonda `teste-rapide-misura.mjs` a impronte identiche (stesso criterio di 7.999.286).
2. **Costi a ogni fotogramma senza valore visivo**: `_glVivo520` (isTexture) a cadenza lenta (ogni ~1-2 s, o solo su evento `webglcontextlost/restored`), `setSize` solo se larghezza/altezza/DPR cambiano davvero. Rischio basso, effetto stimabile ~10-20% del tempo attivo; un rosso `__CPM_NO_G…` e una sonda con contatore di chiamate ne fanno il guardiano.
3. **Scene pesanti: parata (7.203 oggetti, 560 corpi animati, 318 mila triangoli, 437 texture, 28 Mpx) e autografi (22,6 Mpx, 111 mila triangoli)**, poi presentazione (155 mila). Sono le scene che decidono la memoria GPU del telefono. Proposta: tifosi/figuranti lontani come istanze o sagome con LOD (la parata ha già `tifosi-1029`: ripartire da lì), texture dei figuranti per colore condivise (437→poche decine), tetto sui corpi animati con skeleton aggiornato solo se visibili. Con foto prima/dopo a 412 px coi corpi accesi (regola di Antonio: qualità non scende). Da misurare dopo: il numero fra memoria-938 e tele (36 Mpx pulite alla 3ª).

Da chiarire/non misurato: fps reali su telefono (nessuno strumento qui li dà), una corsa pulita a 5-6 partite per sapere se tele e teste in cache si fermano, uso del processo ucciso in background (non simulabile in headless).

Voce nuova: giro «Teste 3D: cottura per priorità e senza lettura pixel nel caricamento» (Opus) · giro «Costi per fotogramma: isTexture a cadenza lenta e setSize solo su cambio» (Sonnet) · giro «Parata e autografi: LOD dei figuranti e texture condivise» (Opus) · giro «Memoria pulita a 6 partite» (Sonnet, solo misura su Actions).
