# Giro 2785 (PO-3012): sul gol il portiere stacca in tempo

Richiesta di Antonio: «i tiri sbagliati li vede sempre un pò irreali e sbilenchi ed anche le chiusura dei difensori e le parate dei portieri».

## Difetto misurato
Guardate otto scene difensive fallite al banco (gi33, 36, 45, 128, 129, 136, 183, 189). Sul gol subito il nostro portiere partiva circa 0,5 s dopo
che il pallone era passato: alla linea di porta il bacino si era spostato di 0,2-0,4 u e la clip era ancora nella parte in piedi.

## Correzione (src/12)
- Il tempo che manca al piano del portiere si ricava dall'avanzamento dell'arco (il pallone accelera: stimarlo dalla velocita' dava un anticipo in ritardo).
- Il tuffo parte fino a 0,6 s prima del passaggio, in proporzione allo spazio di lato fra portiere e pallone. Sotto 1,6 u non c'e' anticipo.
- Il punto del pallone va verso l'angolo quando cosi' resta piu' spazio di lato.
- La stessa regola vale per il portiere avversario battuto «tardi» sui gol dell'eroe (giro 2027).
- Rosso: `__CPM_NO_G2785`.

## Guardiano `npm run anticipo-tuffo-2785`
Quando il pallone passa la linea, base 7.999.724 unita:
- rosso: gi33 bacino 0,25 u e clip 0,71 s; gi132 0,18 u e 0,75 s;
- verde: almeno 0,6 u e 0,85 s, pallone mai a meno di 0,6 u dal corpo, delusione dopo.

## Controlli
Verdi: anticipo-tuffo-2785, portiere-nostro-2036, tuffo-2405, parata-vicina-2712, mappa-unica, test:logic, check-src.
battuto-2027: il braccio rosso di gi90 non separava (lato -0,08) per errore di misura: la finestra partiva dal passaggio del pallone, a caduta quasi finita. Ora (giro 2786, PO-3013, solo prova) parte dallo stacco: rosso -0,25, tutto verde.

## Aperto
- Gol dell'eroe con il pallone a circa 1 u dal portiere fermo (gi3): nessun anticipo, il tuffo resta circa 0,4 s in ritardo.
- Guardato e scartato: portiere avversario fuori posto prima del tiro. Al banco sta a 2,7 u dal centro (scarto del calcio d'inizio), ma in 2 partite vere
  lo scarto dalla linea pallone-porta e' sotto 1,2 u in 8 tiri, cross o piazzati su 9; l'altro e' un tiro da 5 u quasi di lato.

Gate completo 14/14, impronta 00001505, 0 errori (base 7.999.724).
