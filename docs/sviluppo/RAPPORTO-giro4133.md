# Giro 4133 · PO-4360 · Il secchio in testa diventa raro

Richiesta di Antonio, 1/1/2027: «Ripetitiva la scena del secchio in testa. Genera nuovi festeggiamenti negli spogliatoi».

**Causa.** `scenaVaria` (src/16) fa un giro completo delle feste prima di ripetere: con tre feste il secchio usciva esattamente una volta su tre.

**Cosa cambia.** Il secchio entra nella scelta solo se manca dalle ultime 10 feste viste (e mai nelle prime 10 di un giocatore nuovo). Nel frattempo si alternano cerchio e selfie. Nessun campo nel salvataggio: la storia resta in `cpm-scena-festa`.

**Misura** (funzione vera, 18 storie da 60 feste): prima 20 volte su 60, distanza minima 3; dopo 5 su 60, distanza minima 11.

**Guardiano** `npm run secchio-raro-4133` (verde + rosso `__CPM_NO_G4133`), riga src/16 della MAPPA. `scene-spogliatoio` misura la rotazione su 24 feste invece di 9.

**Resta fuori.** Le feste nuove con movimenti registrati sono un lavoro a parte sullo stesso ramo.
