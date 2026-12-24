# Giro 1885 / PO-2112 — le conclusioni dei compagni

Richiesta di Antonio (24/12 08:14): «Migliora le conclusioni dei compagni, a volte sono sbilenche, non chiare e fanno movimenti strani con le gambe».

## Misura
Sonda `tests/visual/misura-1885.mjs` (copia di film-1700 a passo fisso 33 ms, corpi accesi): per ogni fotogramma dell'esito registra i gesti dei corpi diversi dall'eroe (clip, peso, tempo). Banco gi16, gi25, gi26, gi47, esito riuscito.

Difetto trovato in 4 scene su 4: il compagno che conclude fa la clip del calcio con un piede (`kick~m`, destro) e subito dopo, a pallone già partito, la rimonta con l'altro piede (`kick`, sinistro) per 3 fotogrammi. Causa: la richiesta del gesto (`_mateFx`, 0,55 s) vive più della clip; il rilascio di fine clip lasciava un fotogramma vuoto e quello dopo la richiesta ancora viva la rimontava.

## Correzione
`src/12-three-match-view.jsx`, scelta dei gesti dei corpi: finita la clip chiesta, la richiesta del compagno è spesa (`_mfx.s1885`). Rosso `__CPM_NO_G1885`.

## Esito
- Guardiano `npm run doppio-calcio-1885`: verde 1 calcio in ognuna delle 4 scene; rosso 2 calci in 4 scene su 4.
- Verdi: finalizzatore-415, testa-380 (braccio verde), frozen-mate, gate (vedi commit).
- Non girato: braccio rosso di testa-380 (riguarda __CPM_NO_G380, non toccato).

## Visto e non fatto
- Il tiro del compagno avviene spesso lontano dalla camera, che resta sull'eroe: il compagno è piccolo e la conclusione poco leggibile (regia: area del thread degli highlights WOW).
- gi26: il compagno tira quasi dalla linea di fondo, angolo strettissimo.

# Giro 1886 / PO-2113 — nessuno salta di testa col pallone lontano

## Misura
Con la stessa sonda (che ora registra anche il pallone), banco gi16, gi17, gi46 (cross riusciti e sbagliati): nel fotogramma in cui l'eroe calcia il cross, il difensore più vicino al punto d'atterraggio montava il colpo di testa (reazione di reparto 7.519, coda del giro 343) col pallone a 16-21 u da lui. Restava in posa di stacco per tutto il volo, proprio accanto al compagno che poi conclude: 3 scene su 3, con l'esito riuscito e con quello sbagliato.

## Correzione
`src/12-three-match-view.jsx`: sul cross la reazione va in attesa (`_x1886`) e si esegue solo col pallone entro 3,2 u, la stessa soglia del finalizzatore. Se il cross ha un compagno che lo attacca (`crossRcvMesh`), il pallone è suo e il difensore non salta, perché il canale `_mateFx` è uno solo. Rosso `__CPM_NO_G1886`, testimone `__CPM_X1886`.

## Esito
- Guardiano `npm run testa-vuoto-1886`: verde, nessun colpo di testa partito oltre 5 u (resta solo quello vero del compagno a 0,6 u su gi46). Rosso: 18,5 · 16,2 · 21,4 u.
- Verdi: squad-react (la reazione sul cross c'è ancora dove non c'è il compagno: 0,8 u), reazione-252, difesa-343, gate PASS 00001505.
- Foto: giri/giro1845/testa-vuoto-prima-dopo.jpg (Okoro: prima è fermo in posa di stacco, dopo corre).

# Giro 1887 / PO-2114 — il piede del compagno arriva al pallone

## Misura
Sonda `tests/visual/misura-1887.mjs` (misura-1885 + ossa dei piedi del corpo disegnato, foot/toe/ball, senza le ossa ik). Sono state misurate tutte le 211 azioni d'assist con esito riuscito. La clip del calcio del compagno (`kick`, 0,458 s, piede avanti a metà clip) partiva nel fotogramma in cui partiva il pallone. Al colpo il pallone era già a 3-10 u dal piede: mediana 3,8 u, 138 calci su 164 oltre 1,5 u.

## Correzione
In `src/12-three-match-view.jsx` (`sr.current._p1887`):
- chi chiede il calcio dichiara quanto manca alla partenza del pallone;
- la clip sta sulla sua fase, cioè contatto meno il tempo che manca;
- sul tiro dopo lo stop il calcio parte durante lo stop;
- sui calci col pallone che parte subito (ripiego senza stop, cross del compagno all'apertura, avversario che calcia il pallone in arrivo) la clip comincia dal contatto.

Rosso `__CPM_NO_G1887`.

## Esito
- Sulle 211 azioni la mediana scende a 0,43 u e restano 3 calci su 163 oltre 1,5 u (gi84 e gi87 a 1,7-1,8 u, gi96 a 2,8 u). Sono tutti calci su cross basso, dove il pallone arriva al compagno. Ho provato a farli cominciare dal contatto: gi16 e gi17 peggiorano, quindi la prova è stata tolta.
- Guardiano `npm run piede-pallone-1887`: verde 0,32-0,58 u su 7 scene; rosso 1,7-9,4 u, con 5 scene oltre 2 u.
- Verdi anche doppio-calcio-1885, finalizzatore-415 e frozen-mate.

# Giro 1888 / PO-2115 — il compagno tira da un punto credibile e il tiro va dritto

## Misura
Con la stessa sonda:
- **Punto di tiro.** Il compagno riceveva sul fondo, a x 42-43 e 11-21 u di lato, cioè a 6 u dalla linea di porta. Da lì vedeva la porta sotto 5-14 gradi (gi19, 46, 64, 66, 89, 95, 176). La palla convergeva sulla z del ricevente, che corre dritto avanti.
- **Traiettoria.** Il tiro che segna aveva la x che arrivava subito a 2 u dalla rete (AWAY_GOAL_X-2) e la z che calava piano. Il pallone correva parallelo alla linea di porta e poi entrava, con uno scarto dalla retta fino a 4,4 u.

## Correzione
In `src/12-three-match-view.jsx`, consegna al ricevente: quando il tocco sarà un tiro (incontro a x>=22, non sulla fascia), la palla gli va incontro dentro un cono verso la porta. Il limite è |z| <= 0,75 × la distanza dalla linea, mai sotto 6, e il ricevente la insegue tagliando verso il centro.

Il tiro che segna va verso la linea di porta e verso un punto dentro i pali (un quarto della z di partenza, al massimo 2,2), con lo stesso passo sulle due coordinate. Il tratto in rete usa lo stesso punto. Esito e probabilità non cambiano.

Rosso `__CPM_NO_G1888`.

## Esito
- Guardiano `npm run tiro-compagno-1888` (8 scene): verde, con angolo minimo 10,9 gradi da lontano e 14,3 vicino alla porta e scarto massimo 1,7 u. Il rosso ha 6 scene fuori regola: angoli di 8,2 gradi dal fondo e scarti di 3,5-4,3 u.
- Gate PASS 14/14, fingerprint 00001505, con 1887 e 1888 insieme.
- Non girati: outcome-not-goal e goal-postarc (il tratto in rete cambia solo nella z di arrivo).

## Visto e non fatto
- Il portiere sta a x 41 (7 u fuori dalla porta) sui tiri del compagno e il suo tuffo viene rimontato più volte (gi61, gi69). Il portiere appartiene a un altro thread.
- Dopo il gol il pallone fa un piccolo scatto verso il palo, a z ±3,3 dentro la rete.
