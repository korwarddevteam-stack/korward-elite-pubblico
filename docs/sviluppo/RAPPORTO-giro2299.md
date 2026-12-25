# Giro 2299 · PO-2526 — ingresso in campo e premiazione: dove va il fotogramma (solo rapporto)

Area: fluidità delle scene 3D fuori dalla partita (coordinatore 25/12 02:48, Antonio 25/12 01:44). Banco senza scheda
grafica: i millisecondi sono indicativi, contano i rapporti fra le voci. Telefono 412x915, CPU rallentata x4, corpi accesi.

## Misure (JS per fotogramma, x4)

| Scena | JS ms/fot | disegno simulato | corpi | disegni | triangoli |
|---|---|---|---|---|---|
| ingresso in campo (3 s dopo l'avvio) | 153 | 102 | 63 scheletri visibili | 494 | 243 k |
| ingresso in campo (14 s) | ~150 | ~100 | 63 | 494 | 243 k |
| premiazione | 60 | 78 | — | 206 | 82 k |

Ingresso, ripartizione (14 s): disegno di three 37 (di cui `renderObjects` 494 chiamate: caricamento uniformi 9,4 ·
`projectObject` 12, che attraversa 8.293 oggetti visibili, 6.947 dei quali ossa) · matrici della scena (_aggiorna1950) 13,7 ·
`_tieni1108` (bimbi che seguono il pilota) 6,5 · cottura teste in coda (_msg534) ~10, continua anche nel gioco fluido ·
pose (_corrPostura23/_spalle146) 3,5 · mixer ~5 · ricompilazione a firma cambiata (giro 219/1637) 2,1 · _conta196 1,9.

Premiazione: costo sparso, nessuna riga sopra 0,12 ms/fot dentro `loop`; disegno 18,5, pose 4,5, cottura volti 3,9.

## Provato e scartato

- Testimoni `__CPM_SPALLE21`/`__CPM_BRACCIO22` in `_corrPostura23` (girano anche nel gioco vero): fermarli a elenco pieno
  non fa guadagnare niente (0,065 ms per chiamata in entrambi i bracci, 4.000 chiamate) e cambia le matrici in 385 chiamate su
  4.000 (le `getWorldPosition` del testimone rinfrescano matrici lette dopo). Tolto, nessun commit.
- `_tieni1108`: il primo `K.updateMatrixWorld(true)` sembra rifatto dal secondo, ma i conti di mezzo leggono le matrici del
  bimbo appena spostato; il guadagno possibile e' ~2 ms su 150 (1,3%) con un rischio di pose diverse: non toccato.

## Cosa resta (voci nuove, servono decisioni)

1. **Disegni per corpo**: ogni corpo e' 7-9 maglie (gamba sinistra, gamba destra, maglia, pantaloncini, 3 parti), 63 corpi
   = 494 disegni. Unire le parti con lo stesso materiale (le due gambe) toglierebbe ~63 disegni (~13%) in tutte le scene
   con i corpi, partita compresa: cambio di struttura del modello, tocca kit e pelle, va deciso.
2. **Cottura teste in coda** ~10 ms/fot x4 per tutto l'ingresso e oltre: area del thread che cura le teste (Worker e cache
   gia' esclusi da Antonio il 13/12); anticiparla alle formazioni (pagina quasi ferma, 0,9 ms/fot) e' l'unica strada rimasta.
3. `_conta196` (riepilogo «Misura» del giro 1416): una visita completa al secondo in ogni fase 3D, anche nel gioco vero.

Sonde: /tmp/sonde/prem2298.mjs (CPM_SCENA=walk, CPM_ATTESA, CPM_FN righe), info2299.mjs (censimento scena e disegni),
id2299.mjs (confronto bit a bit di `_corrPostura23` dallo stesso ingresso).
