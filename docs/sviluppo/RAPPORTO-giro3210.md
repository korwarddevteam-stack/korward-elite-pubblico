# Giro 3210 · PO-3437 · Il rigore si prepara come un rigore vero

Segnalazione di Antonio (27/12, con foto, Italia-Svizzera, 87'): «Rigore con giocatori dentro l'area».

## Nota di versione
Rigori: prima del calcio in area ci sono solo il tiratore e il portiere. Il pallone sta sul dischetto e il tuo giocatore aspetta dietro, pronto alla rincorsa.

## Cause misurate (sonda `misura-3210.mjs`, partita vera, corpi accesi)
- Chi aveva ancora addosso la festa, il «riceve e tira» o la corsa dell'azione prima saltava lo scatto di scena e restava dov'era: ricreando il caso, 6-8 giocatori in area per tutta la scena, come nella foto.
- L'eroe prima della scelta stava SUL pallone (38,5): la rincorsa si preparava solo a scelta fatta.
- Il pallone stava sul punto logico (38,5, fino a 2 u di lato), non sul dischetto disegnato (37,6 e 0).
- I posti al limite cadevano sulla linea: chi ondeggiava la passava di 0,1-0,3 u.

## Correzione (`src/12`, rosso `__CPM_NO_G3210`)
- All'apertura di OGNI scena finiscono festa, «riceve e tira» e corsa a vuoto dell'azione prima (vale anche per punizioni, angoli e azioni).
- Sul rigore, dall'apertura al contatto: ultima parola sui corpi di movimento (fuori da area e lunetta), pallone sul dischetto, eroe gia' alla partenza della rincorsa e rivolto alla porta.
- Punto logico, probabilita' ed esito non cambiano.

## Guardiano
`npm run rigore-area-3210` (~3-4 minuti, partita vera, due bracci). Verde: 0 intrusi, pallone a 0 dal dischetto, eroe 1,5 u dietro. Rosso: 8 intrusi.

## Limiti dichiarati
La partita della Nazionale non e' stata giocata con la sonda: il rigore passa dallo stesso codice 3D del club. I rigori finali hanno gia' le loro regole (`lotteria-191`).
