# Giro 4066 · PO-4293 · Esultanza: il trenino

**Cosa vede il giocatore.** L'eroe si mette carponi, tre compagni arrivano di corsa e si attaccano in fila con le mani sulle caviglie di chi sta davanti; il treno avanza e il primo tira la corda del fischio. Nessun nome di club nei testi.

**Come è fatto.** `src/12`: `TRENO4066`, `_treno4066`, spettacolo `treno` in `SPETT4063`. Il treno parte quando sono tutti a terra (attesa massima 3 s).

**Misura.** Guardiano `npm run esultanza-trenino-4066`: quattro attaccati per 4,1 s, ginocchia sul prato (scarto massimo 0,09), strada 2,2, braccia fuori dai limiti 0% su 2.346, mani sulle caviglie entro 0,3. Rosso `__CPM_NO_G4066`: 0 fotogrammi.

**Riparato lungo la strada:** `provini-577` (usato da `esultanze-577`) cadeva gia' su main: mancava la funzione `_sterzata570`, come negli altri provini.


Gesti resi piu' naturali su richiesta di Antonio (31/12 21:28): vedi RAPPORTO-giro4063.

## Terza versione (31/12 sera): movimento da una persona vera
- Antonio 31/12 22:15: «Ancora non ci siamo, vanno migliorati gesti e naturalezza. Il trenino deve partire più veloce». Le pose scritte a mano sono tolte.
- Movimento: CMU 133_01 (cammina, si mette carponi, avanza, si rialza), `assets/mocap-cmu/treno.glb` (42 KB, repo privato), preparato da `tools/mocap-4063`.
- A mano restano: mani sulle caviglie, stinchi più bassi di 15 gradi, altezza da terra, distanze. Le braccia le chiude `_mano4063` nei limiti umani.
- Partenza: nessuna attesa. Posti dati in ordine d'arrivo (`_coda4066`), ognuno mezzo passo dopo chi ha davanti; chi è fuori dal quadro viene avvicinato.
- Guardiano `CPM_SOLO=treno`: braccia fuori limite 0%, presa massima 0,28, ginocchio 0,11, scivolata 0,012; rosso 0 fotogrammi. Guardato su tre gol.
- Non misurato: telefono lento, catena completa.

## Prima della consegna (1/1): due difetti del trenino corretti
- **Mano staccata dalla caviglia.** La posa era giusta, ma dopo il calcolo la regola che tiene larghi i corpi (giro 96a, D5) spostava indietro di 35-45 cm il primo compagno DISEGNATO. Chi e' in coda ora non viene scostato. Tolta la spinta si vedeva un altro errore che lei copriva: ogni compagno avanzava con la lunghezza delle proprie gambe e con le gambe piu' lunghe finiva addosso all'eroe; la strada ora e' una sola, quella di chi sta in testa. Distanza fra un bacino e l'altro 0,96-1,02 per tutta la marcia; mani dalla caviglia al massimo 0,15 (prima 0,28).
- **Eroe che marciava da solo.** In certe partite i compagni non venivano disegnati: si disegna chi sta vicino al pallone o ha un gesto montato, e loro non avevano ne' l'uno ne' l'altro. Ora chi balla o fa il treno con l'eroe si disegna sempre.
- Il guardiano non se n'era accorto perche' leggeva i corpi prima dell'ultimo spostamento e anche se spenti: ora giudica solo i corpi visibili, misura lo spostamento finale (`scosta`, massimo 0,03) e la presa massima scende da 0,30 a 0,24.
