# Giro 2765 · PO-2992 — i capelli raccolti vanno verso il nodo

Richiesta di Antonio: «Cura tutte le scene 3d».

**Difetto.** Le ciocche del giro 2764 si montavano anche sulle teste coi capelli legati (il rapporto del 2764 le dava per escluse: era sbagliato) e scendevano sulla fronte come una frangia.

**Correzione.** `src/16`, `_ciocche2764`: sulla classe L ogni ciocca punta al nodo, sta più stesa e si ferma lì, col colore di mezzo della chioma. Per tutti i tagli, una ciocca nata sull'attaccatura non prende più il colore della pelle. Nessun disegno in più. Rosso `__CPM_NO_G2765`.

**Guardiano.** `npm run raccolti-2765` (~30 s, due teste): ciocche verso il nodo 100 % (soglia 95), chiare come la pelle 0; col rosso 0-1 %.

**Controlli verdi.** ciocche-2764, teste-470 (braccio verde), ciuffo-nodo-2739, visi-493, teste-568, tondo-2186, fronte-pulita-2504, chioma-piena-2738, viso-intero-2622, fili-2111, capelli-2230 (infermeria, spogliatoio), mappa-unica, budget-1631 di notte.
- capelli-parata-1029: rosso una volta (sul pullman una trama dei capelli ancora a 2048 al momento della lettura, mai salita sulla scheda), poi verde tre volte su tre. Il giro non tocca quelle trame; causa del rosso non cercata.

**Non girati.** Gli altri guardiani dei volti (tempie, barbe, rasati: non toccati da questo giro), gate completo, partita-vera, sentinelle, spalle-146, pelle-240, attaccatura-414.

![prima e dopo](giro2765-prima-dopo.jpg)
