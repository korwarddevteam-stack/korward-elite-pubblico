# Giro 1942 · PO-2169 — i ritocchi del corpo con la maglia non bloccano più il gioco al caricamento

## Causa misurata
Sulla 7.999.684 (banco, CPU x2, cache dei modelli vuota), aperta la scheda partita, il compito più lungo durava 1,7 s
(profilo CPU, /tmp/sonde/tl1942.mjs). Dentro c'era il caricamento dei tre corpi con la maglia (`kit-adapter` lod0/1/2): i cinque
ritocchi della geometria aggiunti oggi dai giri 1586, 1745, 1740 e 1817 (`_segna470`, `_buchi1745`, `_orlo1586`, `_sotto1740`,
`_colletto1817`) giravano nello stesso compito del caricamento. Sul solo corpo lod0: colletto 426 ms, orlo 343 ms, saldature 144 ms.

## Correzione (src/11, `loadGLB`)
Ogni ritocco ha il suo compito (`setTimeout 0`), nello stesso ordine, sulla stessa geometria; il modello esce dalla cache solo
quando tutti hanno finito, quindi chi lo usa lo trova come prima. Un errore in un ritocco salta i successivi, come prima. Disegno e
movimenti dei corpi non cambiano. Rosso `__CPM_NO_G1942` = tutti nel compito del caricamento.

## Misure (banco, CPU x2)
| | rosso (prima) | verde |
|---|---|---|
| compito più lungo durante il caricamento dei 3 corpi | 925 · 944 · 1051 · 1101 · 1271 · 1350 ms | 391 · 455 · 557 · 561 · 601 ms |
| impronta delle geometrie (21 maglie, ordine dei figli escluso) | c1c4207f | c1c4207f |

Quel che resta (~430-600 ms) è un ritocco solo (colletto o orlo del lod0): spezzarlo vorrebbe dire cambiare il ritocco. L'ordine dei
figli nella scena del modello cambia fra due pagine anche senza questa modifica (misurato col rosso due volte): il contenuto no.
Non confermato sul telefono.

## Guardiano
`npm run corpo-1942` (tests/visual/corpo-1942.mjs): verde se il compito più lungo <= 0,75 × quello del rosso sulla stessa macchina e
l'impronta è identica; il rosso deve superare 600 ms. Riga nella MAPPA con src/11 e src/17, e riga del proprio file.

## Catena
`node ci-runner.mjs giro corpo-1942`: 16/18 verdi. Rossi anche sulla base 684 (provati sul worktree 865fff9d, non miei):
tema-unico (sezione S, variabile locale `V2` del giro 1590 a src/12:4881) e schermate-97 (D17 «strisce trovate 1» su quattro viste).
Guardiani dei ritocchi: scarpini-1745 e mani-1747 verdi con il loro rosso. pelle-1740 verde 2 volte su 3 (media 0,001%); 1 volta rossa
con media 0,023% per l'eroe in premiazione (0,339%), e la base 684 aveva lo stesso eroe a 0,213% (media 0,018% contro soglia 0,02%):
il valore dell'eroe in coppa balla fra le pagine. colletto-1817 e orlo-1586: braccio rosso che non riproduce, uguale sulla 684.
test:logic 81/0, mappa-unica verde.

## A margine: peso del primo scaricamento (richiesta del coordinatore, punto 3)
dist-web della 684, rete 1000 KB/s, primo accesso: prima della Home (carriera a 4,1 s) arrivano 2,6 MB, di cui 2,1 MB il codice del gioco
(app-*.js, già senza commenti e compatto). I modelli 3D (giocatore, 22 animazioni, clip, capelli: ~3,2 MB) partono già dopo la Home.
Una minificazione con nomi corti toglierebbe solo il 9% compresso (2.164.762 → 1.973.921 byte) con rischio sugli agganci per nome: non fatta.
L'unico guadagno grosso sarebbe dividere il codice (partita e cerimonie, ~1,7 MB compressi, caricate dopo la Home): ~1,3 s in meno al
primo accesso a 1000 KB/s, niente agli accessi successivi (cache del service worker). È un cambio di architettura: da decidere.

Voce nuova: nessuna.
