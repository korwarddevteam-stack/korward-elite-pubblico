# Giro 2280 · PO-2507 — Il procuratore conosce già la squadra del cuore

Richiesta (Antonio, 26/12): «L'agente deve già conoscere la mia squadra del cuore».

## Causa
Nella creazione esisteva già il «Club dei sogni» (`player.dreamClub`), ma il procuratore leggeva solo `cuoreClub`, un campo che si
riempiva rispondendo a lui. Quindi chiedeva anche a chi l'aveva già scelta.

## Cosa cambia
- `cuore2280(p)` (src/06), funzione pura e unica fonte: 1) quella cambiata dal giocatore, 2) quella scelta alla creazione, 3) il club del
  padre (carriera del figlio), 4) il club dove è cresciuto (prima riga della storia, altrimenti quello di oggi). Nessun campo nuovo nel salvataggio.
- Tolte le domande «per quale squadra tifavi»: confronto periodico, «Chiedi al procuratore», «Tornare a casa». Lui la nomina:
  «So quanto tieni al FC Capitale… Provo a sentirli?».
- Se ci giochi già non la propone. Se la fonte è 3 o 4 non propone da solo un passo indietro (prestigio di 8 o più sotto).
- Si cambia da Tu › Storia e trofei › Squadra del cuore (`cambiaCuore2280`): «no» e pista della squadra di prima decadono.
- Un nome solo ovunque: «Squadra del cuore» al posto di «Club dei sogni» (creazione, profilo, offerta, momento narrativo).

## Prove
Guardiano `npm run cuore-2280` (384x758, interfaccia nuova e di prima; rosso `__CPM_NO_G2280`). Aggiornati alla regola nuova: cuore-2278,
agente-cuore, agente-1007, prestito-2383, bassi-155. Verdi anche: profilo-2810, vita-2384, mercato-2387, panchina-2385, minuti-2501,
coerenza-2943, affari-2796, primo-avvio-401, agente-198, funzioni-2467, griglia-mobile, design-system, test:logic, save-compat,
career-critical, mappa-unica. Non girati: gate 14/14, partita-vera, mappa intera.
Non verificato: il salvataggio di Antonio (non è disponibile qui).
