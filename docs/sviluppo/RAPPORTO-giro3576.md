# Giro 3576 · PO-3803 · Una scena pronta dietro la Home non blocca quella che hai scelto

Antonio, 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi.»

## Il difetto (già nella 798)
Dalla 791 in poi molte scene si montano di nascosto dietro la Home. Chi chiedeva «c'è già una scena aperta?» cercava il suo riquadro nella pagina (`SCENE1308`) e trovava anche la copia nascosta. Con il pullman del ritiro
pronto dietro (inizio stagione), il tocco su «Il giorno più bello» cambiava la carriera ma la scena non si apriva: aspettava 40 s che «si chiudesse» il pullman e poi si perdeva. Trovato perché `pronta-3437` è uscito rosso sul matrimonio, anche col giro 3575 spento.
Dalla lettura del codice la stessa domanda fermava ogni altra scelta, impegno e infermeria, teneva in coda gli avvisi e poteva mettere in pausa «Vai al prossimo momento» con autografi, firma o una scelta pronti dietro; misurato solo il matrimonio.

Secondo difetto, visto nel profilo dell'apertura: una scena scartata mentre si preparava usciva subito dall'elenco e si smontava un attimo dopo. Nel fotogramma in mezzo si credeva aperta e si disegnava intera: 1,9-2,3 s fermi proprio mentre si apriva l'altra.

## La correzione
- `davanti3576(sel)` (src/16): il riquadro conta solo se non sta dentro una scena in attesa. Usata nei sette punti di src/18 che facevano la domanda.
- `_VIA3576` (src/16): una scena scartata resta «in attesa» finché non è smontata davvero, quindi non si disegna.
- Rosso unico `__CPM_NO_G3576`.

## Misure (banco, CPU x2, scheda grafica simulata; telefono vero non misurato)
| Matrimonio, dal tocco alla scena | Prima | Dopo |
|---|---|---|
| Pullman già pronto dietro | mai (45 s, poi persa) | 3,6 · 3,9 s |
| Matrimonio già preparato (pronta-3437) | mai | 0,69 · 0,87 · 1,32 s |
| Come sopra, solo con la prima correzione | mai | 0,7 · 2,9 · 3,1 · 3,3 · 3,4 s |

## Guardiani
- `npm run scena-davanti-3576` (riga src/16), verde e rosso: matrimonio col pullman pronto dietro, nessuna scena nascosta risulta davanti, la scena scartata non si disegna.
- `pronta-3437`, parte D: dopo «Salta» ora ammette dietro la Home anche il pullman del ritiro (giro 3499), oltre al campo che ammetteva già. Le soglie non cambiano.

## Provati
Verdi: scena-davanti-3576, pronta-3437 (tutte le scene, matrimonio compreso), pronta-3499, pronta-3489, pronta-3441, attesa-3467, pronta-3524, toast-scena-1307, pausa-1242, mercato-2120, fila-3559, regia-2593, bilancio-2521, salto-attese-3456, design-system, test:logic, mappa-unica, check-src.
Rosso anche col giro spento (3 volte su 3, `__CPM_NO_G3576`), quindi non portato da qui: `toast-scene-1308`, un avviso della Nazionale resta visibile mentre lo spogliatoio è aperto.
Non girati, lasciati al treno: gate, partita-vera, sentinelle, career-critical.
