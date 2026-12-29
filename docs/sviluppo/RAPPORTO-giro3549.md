# Giro 3549 · PO-3776 · La Home non si ferma mentre veste i corpi di una scena

Antonio, 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi.»

## Prima: i volti della partita
Il giro doveva portare sul telefono i volti dei ventidue prima di «Gioca vs». Misurato (banco, CPU x4, percorso vero, «Gioca vs» toccato 5 s dopo l'arrivo nella Home): coi volti già pronti del giro 3396
sono 30 su 30 prima dell'ingresso in campo, nessuno cotto, vestiti in circa 1 s; col 3396 spento 2 su 43. Non c'era niente da correggere. La misura da cui partiva la voce era stata fatta senza i file pronti.

## Il difetto
Le scene si preparano dietro la Home, ma alcune vestivano i corpi in un colpo solo e la Home restava ferma: ospedale 1,8 s (eroe in tuta e tre bambini insieme), fisioterapia 1,6 s, festa 0,7 s (il vestito del mister).

## La correzione (src/16)
- Spogliatoio854: la fabbrica dei corpi (`fai`) è un generatore, cede dopo il corpo, dopo la divisa e dopo ogni pezzo del vestito.
- Impegni (ospedale, scuola, spot, beneficenza) e infermeria (visite, fisioterapia): il conto passa da `corpi3549`. Finché la scena è nascosta va a pezzi e non disegna; aperta senza preparazione è tutto d'un fiato, come prima.
- Rosso `__CPM_NO_G3549`.

## Misure (banco, CPU x2, stessa corsa per i due bracci)
| Scena | Fermo più lungo prima | Dopo |
|---|---|---|
| Ospedale | 1695 ms | 620 ms |
| Fisioterapia | 1508 ms | 827 ms (665 in un'altra corsa) |
| Festa, solo vestizione | 650 ms | 101 ms |

La scena arriva pronta nello stesso tempo (8,3 contro 8,2 s · 8,4 contro 7,9 s). Stessi corpi, stessa immagine (ospedale guardato affiancato). Quello che resta è un fotogramma di preparazione dei materiali, in gran parte
scheda grafica simulata del banco. Telefono vero non misurato.

## Guardiano
`npm run corpi-3549` (riga src/16): i due bracci nella stessa corsa, il verde al massimo 0,7 del rosso, stessi corpi.

## Controlli
Verdi: corpi-3549 (O, I, F), pronta-3437, pronta-3525, festa-387, infermeria-1018, impegni-863, saluto-1881, bimbi-1095, fisio-mani-2627, spogliatoio-879, memoria-scene-3398, career-sim, design-system, test:logic, mappa-unica, check-src IDENTICO.
Rosso non di questo giro: spogliatoio-854, punto PELLE del braccio verde, 12,1 contro la soglia 12 (12,4 con questo giro spento). Un compagno appena oltre la soglia, da riparare a parte.
Non girati, lasciati al treno: gate completo, partita-vera, sentinelle.
