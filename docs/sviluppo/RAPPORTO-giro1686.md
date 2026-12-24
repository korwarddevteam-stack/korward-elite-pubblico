# Giro 1686 (PO-1913): sulla respinta del portiere il difensore va subito sul pallone

Antonio, 23/12: «le parate dei portieri» irreali e sbilenche. Seconda parte: le uscite e cosa succede dopo la parata.

## Misura
14 scene filmate da vicino e larghe (uno contro uno, cross alto, tiri e colpi di testa parati). Prese e uscite: nessun difetto visto. Sulle 8
respinte, 7 volte il pallone restava fermo a terra 0,4-2,1 s, anche con un difensore a un metro.

## Causa
Chi va a raccogliere il pallone era gia' scelto 0,5 s dopo la parata, ma partiva solo a gesto dell'avversario finito. La regola e' nata per il
difensore che si rialza dalla scivolata; qui il gesto e' il tuffo del portiere, che dura fino a quando si e' rialzato.

## Correzione (src/12, rosso `__CPM_NO_G1686`)
Se il gesto vivo e' del portiere, il pallone e' gia' stato respinto e non e' una presa, il difensore scelto parte subito. Esiti e probabilita' non cambiano.

## Risultato
Secondi dalla respinta al pallone al piede del difensore, stesse scene, ora / prima: gi3 1,87 / 3,43 · gi53 1,75 / 3,35 · gi90 0,67 / 2,53 · gi53 (altro
nome) 1,23 / 2,68.

## Guardiano
`npm run respinta-1686` (~2 min e mezzo): verde ogni respinta <= 2,1 s; rosso la stessa scena almeno 0,8 s in piu'. Meno di 3 coppie giudicate = rosso.

## Non verificato
Telefono vero.
