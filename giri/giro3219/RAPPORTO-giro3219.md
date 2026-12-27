# Giro 3219 · PO-3446 — Al tetto dei 12 s il campo resta finché la scena 3D si vede

**Difetto** (segnalato dal thread dei volti rifacendo `nero-2756`): sul passaggio dal campo 2D alla scena 3D
dell'highlight (giro 2986, src/15) il campo se ne andava comunque dopo 12 s. Su un telefono carico, a quel
punto la scena 3D aveva disegnato 1-3 fotogrammi e sotto c'erano ancora i suoi stacchi neri.

## Misura

Banco, `nero-3219` (quattro partite dal provino aperte insieme, processore x8, si filmano i 6 s dopo l'uscita
del campo e si sommano i secondi con lo schermo quasi nero):

| braccio | buio nei 6 s | attesa del campo | fotogrammi 3D al passaggio |
|---|---|---|---|
| senza il giro (`__CPM_NO_G3219`) | 0,63 s · 1,25 s | 15,9 · 20,5 s | 3 · 2 |
| col giro | 0 s · 0 s | 18,8 · 11,8 s | 12 · 12 |

Corse precedenti del rosso: 0,6-1,3 s di nero, tetto a 16-20 s con 2 fotogrammi disegnati.

## Causa

Il tetto dei 12 s non guardava la scena 3D. Il nero rimasto dopo una prima correzione (campo via con 2
fotogrammi disegnati: una pagina su due tornava al nero, fino a 1,65 s) erano i **ri-tagli di scena del giro
758**: lo staging arriva tardi sui fotogrammi lenti e ogni ri-taglio chiede uno stacco nero fino a 1,2 s
(misurati 3 di fila, a 3,6 · 4,2 · 5,4 s dall'ingresso).

## Correzione (src/15, accanto al tetto del 2986)

Oltre i 12 s il campo resta finché la scena non si vede davvero: almeno 3 fotogrammi, nessuno stacco in
corso, e così per 600 ms e 8 fotogrammi di fila (la stessa calma che il 2986 chiedeva alla scena pronta;
uno stacco nella finestra la fa ripartire). Tetto vero 25 s. Il pallone può ancora assestarsi: si vede quello.
Testimone `__CPM_P2986` (solo banco) con `vista3219` e lo stato di ciò che si aspetta.

- Rosso: `__CPM_NO_G3219` (torna il tetto di 12 s del 2986).
- Guardiano: `npm run nero-3219` (~8 min), riga `src/15` della mappa. Al tetto finale dei 25 s una pagina si
  giudica come le altre: è ciò che vede chi gioca.

## Costo

Su un telefono carico il campo 2D può restare fino a 25 s invece di 12 (misurato al banco x8: 11,8-25,9 s).
Su un telefono che disegna normalmente 8 fotogrammi in 600 ms arrivano subito: nessun cambio.
Non confermato sul telefono.

## Catena

`ci-runner giro nero-3219` su 7.999.768: **18/18 verdi** (nero-3219 verde al primo colpo).
