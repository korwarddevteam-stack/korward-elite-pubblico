# Giro 1000 · PO-1196 · «club non identificato» nelle offerte (offer-unreadable)

**Esito:** il difetto era della sonda (`tests/codex/career-matrix.mjs`), non del gioco. Il gioco non cambia (nessun file di `src/`, GAME_VERSION intatto).

## Causa misurata (due, sul build 7.999.349)
1. **Maiuscole del CSS.** Il nome del club nel riquadro dell'offerta ha `text-transform:uppercase`; `innerText` rende il testo già trasformato («FC LEONESSA»), la sonda cercava «FC Leonessa» con un confronto sensibile alle maiuscole. Testi veri letti: «FC LEONESSA», «FC MECHELEN», «FC ROTTERDAM SPANGEN».
2. **Riquadro assente perché l'offerta aspetta un'intervista già in coda** (regola del gioco, giro 483: mai due finestre impilate). `forceOffer()` ritorna true, ma il riquadro compare solo dopo l'intervista; la sonda leggeva `""`. L'offerta esiste (`offerta635()` la restituisce): non è un'offerta senza club valido.

Riproduzione prima della correzione: seed 1, 2, 4, 5, 7 con 1 stagione → 2 anomalie ciascuno (W5 e W20), 10 su 8 carriere.

## Cosa cambia
- Nuovo `tests/codex/offerta-1000.mjs`: confronto del nome senza maiuscole (nome più lungo vince), attesa del riquadro fino a 3 s a passi da 100 ms (si attende un evento, non un tempo fisso), e, se il riquadro non c'è, il club si legge dallo stato dell'offerta in coda (`offerta635`).
- `career-matrix.mjs` usa quel modulo. Un'offerta davvero senza club identificabile e senza stato resta un `offer-unreadable`.
- Guardiano `npm run offerte-1000` (node puro, fixture = testi veri): verde, rosso con `CPM_NO_G1000=1` (lettura di prima) → 5 KO, esce ≠0. Riga nella MAPPA di `ci-runner.mjs`; `npm run mappa-unica` verde.

## Controlli
- `offerte-1000`: verde / rosso come atteso.
- `mappa-unica`: verde.
- Matrice, seed 1,2,4,5,7, 1 stagione: **offer-unreadable 10 → 0**. Restano 3 `harness-intervention` (goScreen da clubPresentation), già presenti, fuori ambito.
- Non girati (non serve, nessun file di gioco toccato): gate, catena, partita-vera. I 24 della matrice completa del giro 995 non li ho rifatti: non posso confermare lo zero sull'intera matrice, solo sui 5 seed.

## Cosa NON cambia / aperto
- Il gioco: l'attesa dell'offerta dietro un'intervista è voluta. Se Antonio la vuole diversa è una decisione di prodotto.
- `save-restore ×6` del giro 995 e `harness-intervention` restano da giudicare.
