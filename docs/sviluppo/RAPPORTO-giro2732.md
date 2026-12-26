# Giro 2732 / PO-2959 — il LED dello stadio che vola

Richiesta (Antonio, 25/12 17:03Z): «Per striscia, intendo il led dello stadio che vola».

**Dove succedeva.** Episodio 1 (`28-12-marco-ep1.mp4`, 10-12 s): esultanza del provino, stadio da 3.000 posti. Il video è girato sulla 7.999.700; dal giro 2341 (su main dalla 709) sotto i 12.000 posti non ci sono più pannelli: basta rigirarlo. Controllati poi 17 tipi di stadio a due capienze (32 casi), da dieci punti fra campo e camere basse, misurando il cielo fra il bordo basso di ogni pannello e il primo pezzo di stadio:
- tabellone di casa con la copertura: 0,8-1,8 u di cielo, 4,2 u nei «quattro spalti» (poggiava sul colmo, 2-5 u sopra la falda, con due montanti sottili);
- tabellone senza copertura: 2,4 u agli angoli, la base del 2341 era più stretta e più arretrata del telaio;
- insegna col nome: 0,1-0,3 u, la riga di cielo fra il LED e la gronda vista dal prato.

**Correzione** (rosso `__CPM_NO_G2732`): `falda2732` (src/11) misura coi raggi la quota vera della falda sotto il pannello; il tabellone ci scende sopra (0,9 u) con una base piena larga quanto il telaio, e se davanti c'è un timpano gli si monta davanti. Base piena anche per lo schermo della curva opposta e per l'insegna.

**Dopo**: cielo 0 in 31 casi su 32, 0,15 u nel peggiore (inglese 51.500, insegna, guardando quasi in verticale). Nessun materiale nuovo.

**Guardiano**: `led-appoggiato-2732` (8 stadi + rosso; `CPM_TUTTI=1` = 32 stadi), controlla anche che niente copra il tabellone e che lo stadio del provino stia sotto i 12.000 posti.

**Verdi**: led-appoggiato-2732 (32 stadi), tabelloni-piccoli-2341, insegna-2262, insegna-piena-2338, schermo-2295, tabellone-2296, jumbotron-anchor, simbolo-stadio-2528, save-compat, test:logic, mappa-unica. **Rosso già prima**: budget-1631 giorno, memoria 210 MB contro 209,3 nella scena 14, identico senza la modifica (sulla base 716); 214 contro 211,6 nella scena 50, non confrontato (la seconda corsa della base non è finita). **Non girati**: budget notte e pioggia, sentinelle, gate completo, telefono vero.

Foto: `foto-giro2732/`.
