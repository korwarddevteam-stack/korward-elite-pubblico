# Giri 1845-1848 (PO-2072-2075) — carriere da veterano, dai 30 anni al ritiro

Mandato del coordinatore (24/12 08:15): carriere lunghe di 5 o più stagioni, dai trent'anni fino al ritiro compreso; correggere testi e fatti che non tornano.

Misura: tre carriere vere con la sonda `misura-racconti-1480` (Italia/FC Felsineo da 30 anni con addio a 35, 6 stagioni; Francia/FC Cremona Lega B da 31 anni con un infortunio lungo, 5 stagioni; Argentina/FC Nottingham → FC Lisboa Norte da 30 anni con addio a 36, 6 stagioni). I diari sono stati letti settimana per settimana contro i fatti.

## Corretti
- **1845 · PO-2072 (src/18, saga «Il contratto»).** Nella stagione d'addio il contratto non si rinnova (giro 1514), ma la saga partiva lo stesso: Felsineo S6 W11 «Il colloquio rinviato», W17 «Il bivio», «Contratto rinnovato! 1 anno», mentre la stessa stagione portava già l'attestato del rivale, il premio alla carriera e la festa d'addio. Ora l'innesco si ferma con `addio1514`. Rosso `__CPM_NO_G1845`.
- **1846 · PO-2073 (src/18, capitolo «L'erede»).** Il club «presentava» come nuovo te un ragazzo che era già il tuo allievo, esordito e aggregato (Felsineo: Michele Giannico, S4 esordio, S5 W1 «L'esordio del tuo erede»; lo stesso a Lisbona con Aurélio Figueiredo). Se è lui, il capitolo diventa «Il nuovo te»: i giornali lo chiamano così, ti contende il posto, con le stesse due scelte. Rosso `__CPM_NO_G1846`.
- **1847 · PO-2074 (src/18).** Due ragazzi da crescere nella stessa stagione: a Lisbona S4 c'erano la serie dell'allievo (Aurélio Figueiredo) e anche la saga «Il ragazzo» (Jasper Griffiths, «Diciassette anni, il tuo stesso ruolo… Lo prendi sotto la tua ala»). Ora «Il ragazzo» non parte con l'allievo in corso o chiuso nella stagione precedente, e la serie dell'allievo non parte con «Il ragazzo» ancora viva. Rosso `__CPM_NO_G1847`.
- **1848 · PO-2075 (src/18, attestati dell'addio).** La card dice che il premio alla carriera e la festa del paese arrivano a fine stagione, ma la riga del diario li dava per fatti a metà campionato (Felsineo e Cremona: W12 «La Lega ti premia… primo nella storia», W15 «Festa in piazza per il tuo addio, con banda e sindaco», con altre 24 giornate da giocare). Ora il diario dice l'annuncio. Rosso `__CPM_NO_G1848`.

## Guardiano
`npm run testi-1845` (fixture save-c177-s5w20, funzioni vere del gioco con tre ganci nuovi di collaudo `sagaTrig1845`, `serialCan1847`, `once1846` in `__CPM_CAREER`). Verde: 0 settimane di rinnovo nell'addio, «Il nuovo te», 0 su 5 inneschi del ragazzo con l'allievo, serie ferma con la saga viva, diario con gli annunci. Rosso: 1 settimana di rinnovo, «L'esordio del tuo erede», 5 su 5, serie partita, «Festa in piazza per il tuo addio».

## Controlli girati (tutti verdi)
testi-1845, saghe-986, saghe-seme-877, testi-190, testi-1483, testi-1514, ritiro-1514, storia-355, testi-1831, save-compat, test:logic.

## Guardati, non difetti
- «Premio alla carriera» anche per una carriera modesta di Lega B: è la regola del 7.433 («l'ultima stagione deve essere indimenticabile»), non toccata.
- Il primo giorno da veterano (Cremona) non porta frasi da giovane: i testi d'età (giro 1603) reggono.
