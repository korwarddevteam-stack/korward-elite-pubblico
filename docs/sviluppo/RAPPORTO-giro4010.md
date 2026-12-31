# Giro 4010 · PO-4237 · Ritiro: nessuno cammina attraverso un borsone posato

- Sintomo: `passeggio-3819` parte A rossa, «contro un piede» 3 % (tetto 2 %).
- Causa misurata: difetto del gioco. Nell'arrivo del ritiro chi si è fermato posa il borsone dietro i talloni; il compagno ancora in cammino arriva proprio da lì e ci passava attraverso (polpaccio a 0,3 cm dall'asse della borsa).
- Correzione (src/16, `libero4010`): prima di posare si guarda la strada che resta a chi deve ancora arrivare. Se il posto è sulla strada si prova davanti, dietro, di fianco; se nessuno è libero, il borsone resta in mano. Rosso `__CPM_NO_G4010`.
- Dopo: contatti 0 % su 521 letture, con la correzione spenta 3-4 %.
- Guardiano: `passeggio-3819` ha un braccio rosso in più (`rossoP`). Soglie invariate.
- Verdi: passeggio-3819 (tre rossi che cadono), ritiro-vivi-3751, ritiro-pose-3337.
- `ritiro-1905` a tratti rossa nella partitella (un giocatore tagliato dal bordo del quadro): uguale con e senza questa modifica, 7 e 9 momenti su 40. Preesistente, non toccata.
- Non girati: catena del giro, gate completo, telefono. La modifica vive solo nella scena «arrivo» del ritiro.
