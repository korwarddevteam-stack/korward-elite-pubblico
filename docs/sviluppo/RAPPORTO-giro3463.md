# Giro 3463 · PO-3690 — la partita finita non resta più in memoria

Antonio 28/12: «le prestazioni del gioco devono essere davvero importanti».

**Difetto, già online nella 791 (non nasce dai giri 3441-3444).** Due partite vere giocate dal robot, memoria nella Home:

| | dopo la 1ª | dopo la 2ª | scene vive |
|---|---|---|---|
| ramo coi giri 3441-3444, prima | 326 MB | 432 MB | 2, poi 3 |
| main 791 | 347 MB | non misurata | 4 |
| con la correzione | 163-179 MB | 175-178 MB | 0 e 0 |

**Causa** (istantanea della memoria): la controluce del giro 1705 scriveva lo shader su un materiale del modello condiviso (`_glbCache`, vive per tutta la
sessione) con una funzione nata dentro la scena della partita. Il modello teneva così scena, stadio e disegnatore. Non ho cercato da quale versione succede: alla 727/742 il guardiano era verde.

**Correzione** (src/12, `_vesteLuce3463`): la funzione nasce fuori dalla scena e tiene solo due colori e il materiale; un involucro di prima si sostituisce invece di
impilarsi. Stesso testo dello shader.

**Prove.** `memoria-3463` (due partite vere) verde; rosso `CPM_ROSSO=3463` cade (scena ancora viva dopo 45 s, 229 MB: rimette solo il legame, non tutto il difetto).
`luce-1705` verde + rosso. `pronta-3444` verde. Il guardiano ora è nella riga di src/12: prima stava solo in quella di src/16 e il difetto è passato.

**Strumento.** Lo spogliatoio appena chiuso resta vivo per pochi secondi (7 s, istantanea: già libero): `memoria-2483` aspetta fino a 40 s prima di dire «resta» e stampa il
tempo. `pronta-3444`: l'orologio si legge nell'istante della comparsa (prima dava un falso rosso).

**Non misurato:** telefono vero; più di due partite di fila; parte A di memoria-2483 su questo commit; mappa intera.
