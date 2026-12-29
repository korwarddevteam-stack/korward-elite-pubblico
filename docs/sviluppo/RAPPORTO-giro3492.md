# Giro 3492 · PO-3719 — Il colloquio col mister è pronto quando si apre

Richiesta di Antonio (28/12): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

## Che cosa succedeva
L'ufficio del mister cominciava a montarsi solo quando il colloquio si apriva: circa 5 secondi di attesa sul banco (processore ×2), fino a 9 con tre pagine insieme.

## Che cosa cambia
Tre colloqui si possono prevedere, e l'ufficio si monta prima, di nascosto (macchina del giro 3441, chiave `ufficio`):
- **verifica trimestrale** (settimane 8, 16, 24, 32), solo se forma e voti portano davvero nell'ufficio: mentre si guarda la Home;
- **mister nuovo dopo un esonero**: mentre si legge la card «Conosci il nuovo mister»;
- **«Vai al prossimo momento»**: mentre si legge la conferma e mentre corrono le settimane, se entro 6 settimane c'è una verifica che va in ufficio, o se forma (< 48) o morale (< 35) rendono probabile che il mister ti cerchi. Una settimana di corsa dura circa mezzo secondo: preparare a corsa partita era troppo tardi (provato, nessun guadagno).

Se il colloquio non arriva la scena si smonta. Il mister si veste a pezzi (`_pezzi1521`, `ufficio`). L'orologio della scena resta a zero finché è nascosta. Il tema del colloquio non rimonta più la stanza.

«Vai al prossimo momento» si metteva in pausa per una tela nascosta: ripresa identica la riga del giro 3438 (ramo aqxl9a).

Rosso: `window.__CPM_NO_G3492`.

## Misure (banco, processore ×2, dall'ufficio che compare alla scena senza velo)
| Caso | Prima | Dopo |
|---|---|---|
| verifica trimestrale | 5,4 s | 0,46 s |
| mister nuovo | 5,1 s | 0,36 s |
| «Vai al prossimo momento» (3 s di conferma letta) | 5,5 s | 0,46 s |

Mentre si prepara, la Home si ferma al massimo 0,7-0,9 s (un pezzo alla volta). Telefono vero non misurato.

## Che cosa resta come prima
- Il mister che ti cerca senza preavviso in una settimana vissuta a mano (sorteggio al momento): si monta all'apertura.
- Toccare «Vivi la Settimana» o la conferma subito, senza leggere: la scena si apre a preparazione cominciata, quindi a metà strada.
- Telefoni sotto 4 GB: nessuna preparazione.

## Unione della 794
Conflitti in `src/12` (calzettoni: 3489 + 3319) e `src/16` (`_fette3441` con 5 argomenti + `_ordina3014(c,s)`).

## Controllo
`npm run pronta-3492` (V verifica, E esonero, C corsa, M forma media; `--solo=`), `CPM_ROSSO=1` deve bocciare i soli tempi. In `ci-runner.mjs`, riga di `src/16`.

## Controlli vicini
Verdi: ufficio-862, abiti-3435, gioca-188, pannelli-1578, stemma-ufficio-3352, ufficio-cornice-3115, viso-ufficio-2507, ufficio-1771, esonero-1014, scelte-201, memoria-scene-3398, pronta-3489 (verde e rosso), pronta-3441, corpi-3491.
- `gesti-sguardi-992`: rosso per 0,51 cm su 0,5 (testa del mister dopo il gesto). E' il respiro del mister, che parte da un punto a caso (0,25 cm sulla corsa dopo; nel conto a tavolino supera 0,5 nel 38 % dei casi). Riparato: qui il respiro e' spento, lo giudica `fluidita-2224`.
- `temi-2696`: rosso su «autografi» e «il rosso resta senza temi», gli stessi gia' rossi sulla 790. Non toccato.
- `ridondanze-2641`: rosso (scritte che ripetono la scena in ufficio, bordo campo e spot, testo della presentazione). E' gia' in `BLOCCO-RILASCI.json`; due delle quattro scene non sono di questo giro. Non toccato, non riprovato sulla base.
Non girati: gate completo, partita-vera, catena.
