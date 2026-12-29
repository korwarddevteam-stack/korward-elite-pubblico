# Giro 3664 · PO-3891 · La riunione tecnica «lenta un minuto» era il banco

Nessuna modifica al gioco. Solo controlli.

**Sintomo.** Processore 4 volte piu' lento, primo avvio: la riunione tecnica era pronta dietro la Home dopo 44-60 s.

**Causa.** La copia locale dei modelli era precedente al giro 3396 e non aveva `assets/teste470/pronte/` (1000 volti gia' cotti). Ogni richiesta dava 404 e il banco cuoceva i volti sul posto, circa 5 s l'uno, 62 richieste in fila. Il sito quei file li ha.

**Misura dopo `npm run asset-prendi`** (`pronta-3606`, CPU 4 volte piu' lenta): pronta in 6,7-9,9 s, dal tocco alla sala 0,14-0,22 s, fermo piu' lungo 299-777 ms. Telefono vero non misurato.

**Numeri dei giri 3660-3663 da correggere:** le misure sui volti (per esempio «dopo la chiusura della parata 15-17 volti, oltre 20 s») valgono solo per la strada di riserva: senza rete, o col file che non arriva. Coi file pronti la fila si svuota subito anche senza il 3663.

**Controlli.**
- `fila-chiusa-3663` prova ora la strada di riserva (`__CPM_NO_G3396`) in tutti e due i bracci: verde 0, rosso rosso. Coi file pronti il rosso non era rosso.
- `pronta-3606` torna nella MAPPA (riga src/16) col solo braccio verde. Il rosso non si riproduce piu': dalla 805 le giacche si colorano a parte (3635-3639).
- Rifatti coi file veri, verde e rosso: pronta-3661, fila-3662, pullman-pulizia-3660, pronta-3604 (F, S, I, 3607, 3608); verde memoria-scene-3398, mappa-unica.
- Non rifatti: catena del giro, mappa intera.

**Regola.** Prima di misurare i tempi di una scena: `git pull` del deposito dei modelli, `npm run asset-prendi`, e `window.__CPM_G3396.no` deve essere vuoto.
