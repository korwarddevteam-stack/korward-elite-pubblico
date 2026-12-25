# Giro 2752 · PO-2979 — il titolo dopo il provino parla dei club

Dal test critico 7.999.719: dopo un provino con voto 8 il titolo diceva «Prova sufficiente». È voluto dal giro 915 che il
titolo segua la misura delle offerte (i tre provini insieme), ma la parola «prova» lo fa leggere come un giudizio sulla partita
appena giocata. Scelta del coordinatore 25/12 20:53 Roma: il titolo parla dell'interesse dei club; il calcolo delle offerte non cambia.

Titoli per fascia (src/17, solo quando c'è la misura del giro 915): «I club per ora restano alla finestra» · «I club ti stanno
valutando» · «Gli scout ti hanno notato» · «I club più forti ti vogliono». La riga sotto (gol, media, quali club) resta quella.
Rosso `__CPM_NO_G2752` (titoli di prima).

Guardiano `npm run titolo-2752` (riepilogo riaperto a 360x640, un caso per fascia, il caso chiave con ultimo voto 8 in fascia 1):
verde 4/4 titoli sui club; rosso cade sul voto 8 («Prova sufficiente»). `provini-915` aggiornato (accetta il titolo nuovo
della fascia 3) e verde; `salienti-246` riconosce i titoli nuovi (non girato).

Verdi: titolo-2752, provini-915, griglia-mobile, design-system, career-critical, test:logic, save-compat, mappa-unica.
