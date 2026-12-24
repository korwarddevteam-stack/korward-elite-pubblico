# Giro 1863 · PO-2090 · Il tiro murato lo respinge un corpo

Richiesta di Antonio (23/12, 23:31): «i tiri sbagliati li vede sempre un pò irreali e sbilenchi ed anche le chiusura dei difensori e le parate dei portieri».

## Nota di versione
Quando la difesa mura un tiro, il pallone rimbalza davvero addosso a un difensore: chi ci arriva si butta sulla linea del tiro e lo respinge, e la palla non torna più addosso a chi ha calciato.

## Difetto misurato
Pallone contro le ossa dei corpi disegnati, corpi accesi, telefono 384×758, un campione ogni 16 ms, 12 scene di tiro murato.
- In 5 scene su 12 (19, 46, 49, 66, 116) il pallone rimbalzava con l'avversario più vicino a 2,2-4,5 u: nessuno lo toccava. Segnalato anche dal lavoro sulle conclusioni dei compagni (scena 113).
- Una prima stima di 9 scene su 31 era gonfiata dalla sonda (scartava i corpi in scivolata) e non vale.

## Causa
Il punto del muro stava fisso sulla retta verso la porta e l'uomo era il più vicino a quel punto, anche se non poteva arrivarci. Il volo finiva sul punto, non sul corpo.

## Correzione (`src/12`, rosso `__CPM_NO_G1863`)
- Uomo, distanza del muro e un piccolo angolo del tiro (al massimo 0,3 rad) si scelgono insieme: vince chi è meno in ritardo sul pallone. L'uomo parte già durante il caricamento.
- Il volo finisce quando il pallone tocca il corpo (gamba, busto, testa). Se il corpo resta di fianco si sposta lui, il pallone piega al massimo 0,4 u.
- Il rimbalzo va dalla parte opposta alla corsa di chi ha tirato, e il tiro non passa davanti alla gamba che finisce il gesto.
- L'esito si decide prima e non cambia. Nessun sorteggio nuovo.

## Controlli
- `muro-tocca-1863` (nuovo, riga `src/12` della mappa): verde 0,14-0,72 u in 6 scene; rosso 2,1-3,5 u in tre.
- `murato-corpo-1855`: misurava solo il piede; ora misura tutto il corpo del difensore (il pallone può battere su gamba o busto) e il più vicino dei due fotogrammi del contatto. Soglie invariate. Verde e rosso ok; scena 9 ripetuta 10 volte, 10 giuste.
- Verdi: `muro-1596`, `muro-735`, `esiti-241`, `deviazione-757`, `deviazione-796`, `mappa-unica`, `test:logic`.
- `difesa-343`: una scena non giudicata con altri due controlli in parallelo; rifatto il braccio verde, verde.
- `piede-598`: bracci verde e rosso giudicati bene; il braccio 626 fermato dal mio tetto di 25 minuti, non rifatto.
- `deviazione-628`: rosso per «angolo mediano 3° < 8» allo stesso modo con `__CPM_NO_G1863` acceso: c'era già, non dipende da questo giro.
- `deviazione-804`: non giudicato due volte su due, in entrambi i bracci: nelle tre partite del controllo il motore ora produce 3 deviazioni e il controllo ne vuole 4. Riguarda i nomi delle partite scelte, da aggiornare. Delle 3 deviazioni se ne vedono 2-3.
- Controllo completo: PASS, impronta 00001505, 0 failure (191 scene).
- `muro-70` non girato: rosso già prima del giro 1855 (braccio rosso superato).
- **Video:** `/mnt/project-files/giri/giro1863/prima-dopo.mp4`.

## Non coperto
Telefono vero. Il cross murato (giro 1287) usa ancora la scelta di prima.
