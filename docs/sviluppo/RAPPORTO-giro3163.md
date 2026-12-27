# Giro 3163 · PO-3390 — Il ginocchio di chi cammina non scatta

**Cosa si vedeva.** Spogliatoio prima della partita: l'eroe si alza e va a piedi al tunnel. A ogni passo, quando il piede si staccava da terra, ginocchio e caviglia
saltavano di 10-15 cm in un fotogramma, e la punta della scarpa entrava nel pavimento. Nella presentazione della squadra restava uno scatto da 3,5-4,2 cm.

**Censimento.** Piedi da fermi in 17 scene: nessuno scatto (negli autografi il salto coincide con uno stacco di camera).

**Cause, separate accendendo e spegnendo una regola per volta.**
1. `_piedi1716` raddrizza il piede che affonda, ma quando il piede e' quasi verticale deve lasciarlo andare: girava di 40 gradi in due fotogrammi e l'appoggio (1718) portava la gamba con se'.
2. Allo stacco lo scarto fra piede mostrato e piede della clip si riassorbiva subito, senza tenere conto della velocita' che aveva.
3. La correzione del ginocchio (2769) aveva un tetto di velocita' ma partiva di colpo.

**Correzione (src/16, solo chi cammina).** `_punta3163`: il piede e' una cerniera sull'asse di lato del corpo, limitata a dove tocca terra anche oltre la verticale ·
`_molla3163`: lo scarto torna a zero come una molla smorzata che parte dalla velocita' dell'appoggio · correzione del ginocchio in rampa. Rosso `__CPM_NO_G3163`.

| spogliatoio, camminata | prima | dopo |
|---|---|---|
| salto del ginocchio | 11,4 cm | 3,4 cm |
| salto della caviglia | 10,6 cm | 4,3 cm |
| piede d'appoggio che striscia (mediana a fotogramma) | 0,28 cm | 0,23 cm |
| osso della punta, quota piu' bassa | -3,7 cm | +3,1 cm |

La clip da sola, senza appoggio, salta di circa 3 cm.

**Guardiano** `npm run passo-ginocchio-3163` (~30 s, verde + rosso), riga src/16 della mappa.
**Guardiani ritoccati** (il gioco non c'entra): `ginocchio-2769`, braccio rosso dello spogliatoio oltre 4,5 cm invece di 7,5 (anche sul main 760 arrivava a 5,2 ed era cieco; il verde ha 0 scatti);
`fluidita-2224`, il braccio rosso dello spogliatoio spegne anche il 3163, che cura da solo lo stesso scatto.

**Prove.** Verdi: passo-ginocchio-3163, ginocchio-2769, fluidita-2224, passi-1718, passo-2013, piedi-a-terra-1716, mappa-unica, check-src.
`spogliatoio-854`: braccio verde rosso una volta sulla pelle di un compagno (13,9 contro 12), verde rifatto da solo (11,9); sul main 760 sta a 12,0: e' una soglia al limite, non legata al passo.
Non girati qui (al treno): presentazione-225 intero, gate, partita-vera, sentinelle.

**Foto.** `/mnt/project-files/giri/giro3163/passo-prima-dopo.jpg` (sopra prima, sotto dopo).
