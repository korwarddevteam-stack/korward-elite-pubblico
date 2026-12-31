# Giro 3890 · PO-4117 · La punizione si batte in modo diverso secondo il tiro

Antonio, 31/12: «le punizioni non sono molto fluide, sembrano ancora costruite male, non sono naturali, non c'è una bella rincorsa, se è destro o sinistro, se il tiro è potente in un modo, se c'è un tiro ad effetto in un altro e così via.»

**Misurato prima.** Lato e piede erano giusti (destro da sinistra, mancino da destra), ma bordata, giro e palla in area avevano la stessa corsa al centimetro: 4,8 u, 2,6 u/s, stesso angolo, stesso calcio.

**Adesso** (rosso `__CPM_NO_G3890`, solo src/12):

| modo | giocate | parte da | velocità a 1 s dal tocco | corpo |
|---|---|---|---|---|
| forza | bordata, tiro potente | 6,6 u | 3,6 u/s | busto sul pallone, la gamba continua |
| giro | giro, palla in area | 5,0 u, largo e curvo | 2,7 u/s | inclinato via dal pallone, piede aperto |
| tocco | rasoterra, morbida, giocata corta | 4,2 u | 1,7 u/s | calcio corto |

- Eroe: fino alla scelta aspetta nel punto comune, poi fa i passi del tiro scelto (due indietro, uno di lato) e parte.
- Compagni: il modo viene dalla distanza e dal nome di chi calcia.
- Avversari: le loro punizioni non hanno una scena 3D.
- Il pallone parte al tocco anche quando la clip va più veloce. Esito, bersaglio e difficoltà non cambiano. I rigori non cambiano.

**Trovato strada facendo.** Chi pensava a lungo prima di scegliere avrebbe visto il corpo saltare sul punto nuovo: il tempo d'attesa contava come strada fatta. Corretto, caso «attesa» nel guardiano.

**Guardiano** `punizione-stile-3890` (verde + rosso, eroe destro e mancino, compagno). In `rincorsa-punizione-3888` il tempo massimo dalla scelta al tocco passa da 2,4 a 3,1 s (da 3,5 a 4,1 se si sceglie subito): i passi del tiro scelto vengono dopo la scelta; il nuovo guardiano misura che nel mezzo non si resti fermi (0,45 s al massimo, misurati 0,3).

## Prove finali
- 47 prove sui calci piazzati sul banco: 44 verdi. Allungata la finestra di barriera-viva-2365 (5 s), mischia-2702 (7 s) e testa-libera-2866 (4,5 s): il calcio arriva 0,5-0,9 s piu' tardi.
- Rosse, con lo stesso risultato sulla 7.999.838 senza il 3890 (misurato): shot-apex (non trova il blocco nel sorgente), setpiece-celebration (rigore senza piano d'esultanza), corpo-tiro-2314 (il braccio rosso non separa).
- Su GitHub rosse rigore-verso-2035 (gia' nel BLOCCO; sul banco il rigore potente non giudicato una volta su tre, verde nelle altre due) e angolo-117 (braccio rosso che non riproduce, calcio d'angolo): non toccate.
