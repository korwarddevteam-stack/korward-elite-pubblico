# Giro 3625 · PO-3852 — la serata dei premi pronta appena la stagione finisce

A stagione finita il tasto della Home è uno solo, «Chiudi la stagione». La serata aspettava 3,6 s di quiete prima di prepararsi: chi toccava presto la trovava da montare. Ora parte dopo 0,9 s.
Banco CPU x2: pronta in 3,1 s di Home invece di 7,2. Lo stesso per la parata di chi è campione, durante la serata. Rosso `__CPM_NO_G3625`, controllo `pronta-3625`.

**Limite.** La parata chiede circa 9 s di lavoro. Chi salta la serata in pochi secondi la aspetta ancora (11,0 s contro 12,0 sul banco). Provato e tolto un terzo posto d'attesa da 8 GB: nessun guadagno.

**Il robot `censo-3559` misurava l'interfaccia di prima.** Il banco la impone a tutte le prove; ora il robot usa quella dei giocatori (`CPM_FILO=0` per tornare indietro), salta con la freccia,
dice il componente delle scene senza etichetta e quando una scena è pronta. `CPM_SPEGNI=__CPM_NO_G…` confronta con un giro spento.
Non girati: gate completo, partita-vera, mappa intera. Telefono vero non provato.
