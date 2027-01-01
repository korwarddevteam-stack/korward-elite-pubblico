# Giro 4071 · PO-4298 — Sul cross chi riceve non è più tagliato dal bordo

**Difetto.** Cross vicino (scena 17) giocato dopo un'altra scena: il compagno parte più lontano e, mentre il pallone arriva, sta sul bordo sinistro o fuori (1,01-1,13 del mezzo schermo) per circa 0,2 s, fino al colpo. Visto 4 volte su 4; GitHub lo segnava a 0,89 di presenza nel quadro.

**Correzione** (src/12, rosso `__CPM_NO_G4071`). La regola del 3121, lo sguardo a metà fra pallone e chi riceve, valeva solo oltre il secondo palo. Ora scatta anche sugli altri cross quando chi riceve sta uscendo dal quadro, col pallone a meno di 16 u dal punto di caduta, e resta fino all'arrivo. Nessuno scatto: lo sguardo ci va scorrendo. Misurato: 0,68-0,77. Costo: in quella scena il compagno è alto 0,145 dello schermo invece di 0,17 (limite 0,14).

**Prove**
- cross-vicino-1808: nuovo caso 4071 (verde fino a 0,9, rosso oltre 0,93), e il momento giudicato è il primo arrivo del pallone. Verde 3 volte su 3.
- cross-lungo-2116: ora l'eroe corre da chi ha segnato, quindi anche col rosso la camera torna, ma più tardi. Si giudica l'attesa dopo la rete: verde 1,3 s, rosso 2,1 s.
- deviato-dritto-2956: la deviazione provocata cerca fra sei punti di tiro, perché su GitHub i difensori partono da posti diversi. Il verde vale in tutti i punti provati.
