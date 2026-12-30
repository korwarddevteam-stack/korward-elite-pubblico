# Giro 3826 · PO-4053 · Mettere a sedere un corpo non ferma piu' la Home

**Richiesta** (Antonio, 29/12): «ora spingi sul gioco!». Seguito del 3792: il fermo successivo dopo «Continua».

**Difetto misurato** (gioco del sito, salvataggio S12, CPU x4). 11-13 s dopo «Continua», mentre dietro la Home si prepara la riunione, un compito unico.
Profilo allineato: `eroe` -> `siedi` 441-507 ms, di cui `_gambale2012` 207-266 (pantaloncino sulla gamba) e `_maniSu1884` 164-180 (mani sulle cosce).

**Correzione** (`src/16`).
1. Il conto del gambale non crea piu' un oggetto per ogni punto, e l'angolo si calcola solo per la gamba scelta.
2. Gambale e mani sono generatori (`_gambaleG3826`, `_maniG3826`, `_posaManoG3826`); `A.siediG` li percorre a pezzi e le scene da seduti
   (mental coach, colloqui, divano, riunione, momento della partita) chiamano `yield* A.siediG`. Chi chiama ancora `A.siedi` li finisce d'un fiato, come prima.
   `eroe` di una scena puo' ora essere un `function*`.

**Prima e dopo** (dist-web x4, ordine rosso verde verde rosso, 6 aperture per parte, 26 s osservati): il fermo a 10,8-12,6 s
c'era in 6 aperture su 6 (536-612 ms); col nuovo in nessuna. Sul banco il passo piu' lungo scende da 88-116 a 12-18 ms, in 20 passi per corpo.
Pantaloncini, ossa e mani identici numero per numero.

**Resta.** In un'apertura su 6 col nuovo si e' visto un fermo di 1,26 s a 19,8 s; fermi simili (0,88-0,94 s, a 12-15 s) c'erano gia' prima di questo giro, in tutti e due
i bracci del 3792. Quattro aperture col profilo non l'hanno ripetuto: causa non trovata. I fermi stabili che restano sono i volti, 0,36-0,56 s ciascuno (`_veste470`).
I tempi sono del banco, non del telefono.

**Guardiano** `npm run siedi-3826` (P passi, T passo piu' lungo <= meta', I corpo identico); rosso `__CPM_NO_G3826` (`CPM_ROSSO=1`).

**Catena** `giro` (13 guardiani + 17 sentinelle) sopra la 817: 29 verdi su 30. `seduti-2902` e `veste-3791` verdi alla seconda prova.
Rosso `riunione-2789`, un punto solo («A: chiusa, compito letto false»): rifatto a macchina scarica, stesso rosso anche sulla base b71662ae9 senza questo giro
(21 punti verdi e lo stesso rosso in entrambe); da solo (`CPM_SOLO=A`) passa. Cade quando il controllo apre tre pagine insieme: non viene da qui, causa non cercata.
