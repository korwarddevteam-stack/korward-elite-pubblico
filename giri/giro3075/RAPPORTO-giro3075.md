# Giro 3075 · PO-3302 — i tempi dell'ultimo «Si entra in campo» restano sul telefono e si leggono in Opzioni

Coordinatore 26/12 21:01: «aggiungilo come diagnostica: una riga leggibile in fondo a Opzioni, vicino alla versione, con i tempi
dell'ultima partita, salvati solo sul telefono e senza inviare nulla». Prima c'era solo il 📊 Misura (giri 1075/1250), che conta
gli avvii solo se l'interruttore è acceso, mostra la riga in un pannello a parte e non dice quale scheda grafica ha il telefono.
Antonio non deve misurare nulla: la riga serve, se vuole, per una foto.

## Cosa fa
- `src/12` `_w720`: ogni pezzo della preparazione (corpi, panchina, prova del disegno, compilazione, trame, gesti) finisce anche in
  un registro corto (`_R3075`, max 400 voci), sempre, senza interruttore. Alla nascita del renderer si legge il nome della scheda
  grafica (`WEBGL_debug_renderer_info`, altrimenti `RENDERER`, max 70 caratteri).
- `src/15`: quando l'attesa «Si entra in campo» si toglie (`__CPM_ATT703V.tolta`), `_ingresso3075` somma i pezzi caduti fra il
  tocco e la fine, mette il residuo in «resto» (ciò che i pezzi non contano, volti compresi) e salva
  `{v, s, f:{fase:secondi}, gpu, ts}` in `localStorage['cpm-ingresso3075']`. Nessuna rete.
- `src/19`: in Opzioni, sotto «Versione …», la riga (`data-cpm="ingresso3075"`, testo selezionabile, token FS/TH):
  «Ultimo ingresso in campo: 10,8 s (prova del disegno 5,4 · resto 2,2 · panchina 1,2 · corpi 1 · compilazione 0,9 · trame 0,1)
  · scheda grafica ANGLE (…SwiftShader…) · v 7.999.746». Senza una partita giocata la riga non c'è.
- Rosso: `window.__CPM_NO_G3075` = niente registro e niente riga.

## Misura
Percorso vero sul banco (titolo → Nuova carriera → nome → Inizia i provini → Gioca la partita → Ingresso in campo, corpi accesi,
384x758): attesa 10,8 s, registro 10,8 s con la stessa somma (prova del disegno 5,4 · resto 2,2 · panchina 1,2 · corpi 1,0 ·
compilazione 0,9 · trame 0,1), scheda «ANGLE (Google, Vulkan 1.3.0 (SwiftShader Device (Subzero)…». Col rosso: attesa 12 s,
registro vuoto, nessuna riga. Il costo nel gioco è un push per pezzo e una scrittura in localStorage per partita.
Numeri del telefono: non confermati, arriveranno solo se Antonio manda una foto della riga.

## Guardiano
`npm run ingresso-3075` (`tests/visual/ingresso-3075.mjs`, verde + rosso, ~3 min ciascuno), riga `src/15` della MAPPA.
- A: percorso vero coi tocchi (un tocco che cade mentre la schermata si monta si ripete), registro con secondi = attesa ±0,2 s,
  almeno un pezzo fra corpi e prova, nome della scheda, somma dei pezzi ≤ attesa.
- B: carriera di prova con un registro scritto, la riga esatta in Opzioni.
- Rosso: A e B devono cadere entrambi.

Catena `giro ingresso-3075`: **18/18 verdi** (ingresso-3075 + 17 sentinelle, fra cui partita-vera, career-critical, design-system, griglia-mobile, save-compat).
