# Giro 2738 · PO-2965 — Capelli a ciocche visti dall'alto («migliora tutti i dettagli 3D»)

**Sintomo.** Sopra la testa i capelli sembravano una calotta a macchie: una rete di linee chiare, uguale su ogni figurina.

**Causa misurata.** Non e' il disegno dei fili (spento, le macchie restano). Nella cottura della testa, dove la chioma e' piena, il colore dei capelli copriva la pelle solo al
90-100 % secondo un rumore da 4 mm: nei punti sotto il 100 % traspariva la pelle chiara.

**Correzione** (`_g2738`, src/16). Dove la chioma e' piena copre tutta; il rumore resta solo sul bordo, dove fa i capelli radi. Le ciocche che la cottura disegnava gia' ora si vedono.
Stessa trama, stesso peso; le teste salvate sul telefono si rifanno da sole. Rosso `__CPM_NO_G2738`.

**Guardiano** `npm run chioma-piena-2738` (~15 s, otto teste di cinque tipi di capelli): scarto verso la pelle, mediana 0,49 volte quello del rosso (soglia 0,7); bordo dei capelli identico.

**Controlli rifatti.** 35 guardiani di volti, capelli, barbe e pelle verdi. `attaccatura-414` rosso di notte come prima (6,8 contro soglia 5, stesso numero), di giorno verde.
Non girati (li fa il treno): gate, partita-vera, sentinelle, spalle-146, pelle-240.

Foto: `giro2738-prima-dopo.jpg`.
