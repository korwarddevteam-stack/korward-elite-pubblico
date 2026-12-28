# Giro 3452 · PO-3679 — la forma del calzettone si calcola una volta, non a ogni scena

**Richiesta** (Antonio, 28/12): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

## Causa misurata
Profilo dell'apertura di 67 scene partendo dalla Home: 60 ridisegnano i calzettoni (`_socksTex061`, 6,3 s in tutto a velocità di computer). Le memorie di `kitCG489` nascono con la scena e muoiono con lei, quindi ogni scena rifaceva la mappa della gamba (`_calza1745`) e rileggeva dalla scheda grafica il disegno di partenza.

## Correzione (src/12)
- Fra una scena e l'altra resta il disegno di partenza già sistemato e l'elenco dei soli punti del calzettone. Per un colore nuovo si scorrono quei punti, con gli stessi conti.
- Al massimo due gambe, circa 2 MB l'una; col gioco in secondo piano si buttano.
- Il conteggio dei pixel d'oro, che serve ai controlli, gira solo con `?cpmtest=1`.
- Rosso `__CPM_NO_G3452`, testimone `__CPM_G3452` {mappe, riprese, kb}.
- Provato prima e scartato: tenere la tela finita per colore. I club cambiano da una scena all'altra e quasi nessuna tela veniva ripresa.

## Prima e dopo (CPU x3, una corsa per braccio, lavoro dei calzettoni)
| scena | prima | oggi |
|---|---|---|
| infermeria | 552 ms | 35 ms |
| spogliatoio | 243 | 26 |
| ospedale | 329 | 24 |
| scuola | 223 | 4 |
| primavera2 | 175 | 2 |
| festapiccolo | 231 | 51 |
| autografi | 506 | 81 |
| ufficio | 209 | 23 |

Media delle otto: 308 → 31 ms. La prima scena della sessione (firma) calcola ancora la mappa: 416 → 337 ms.
**Limite**: è un guadagno di circa 0,3 s su scene che sul banco rallentato durano da 3 a 10 s. Sul tempo totale di apertura sta dentro il rumore fra una corsa e l'altra (di solito 0,1-0,7 s in meno; ufficio una volta 1,8 s in più, la volta dopo 0,5 in meno). `sala` è fuori dalla tabella: in entrambi i bracci la sonda a volte legge troppo presto. Sono tempi del banco, non di un telefono vero.

## Controlli
- Nuovo `calze-svelte-3452` (circa 40 s, verde e rosso nella stessa corsa): 4 scene, 1 calcolo contro 4, trame identiche pixel per pixel, 2157 KB tenuti da parte, 0 dopo il secondo piano.
- Verdi: memoria-scene-3398, scarpini-1745, peso-403, kit-061, mappa-unica.
- `calze-2112` riparato: era rosso quando il sorteggio dava un avversario coi calzettoni gialli (#facc15), 19373 pixel contati come oro sia col giro 3452 sia col giro spento. Quelle trame ora si dichiarano e non si giudicano; soglia invariata (40). Riprovato: verde, verde con avversario giallo forzato, rosso col suo braccio rosso.
- Non girati: gate completo, partita-vera, catena.
