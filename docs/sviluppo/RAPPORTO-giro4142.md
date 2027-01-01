# Giro 4142 · PO-4369 — l'azione continua dopo la respinta del portiere

STATO: **sospeso, non da rilasciare**. Si riprende dopo la produzione (Antonio, 1/1/2027: «da stanotte solo collaudo, stabilizzazione, ottimizzazione e correzione bug»).

Richiesta: «valutiamo post produzione anche che l'azione può continuare dopo la respinta del portiere e quindi aprire un nuovo scenario, un gol in ribattuta, un intervento del difensore ecc, non deve mai dare la sensazione di un'azione mozzata».
Scelta di Antonio (scheda, 1/1/2027): «Niente, punteggio invariato». Le ribattute mostrano in modo diverso un gol già deciso dalla partita; nessuna probabilità cambia.

Parere di Antonio sui due video (1/1/2027, 22:22 di Roma): «Belle le respinte / ribattute».

## Cosa c'è (interruttore `__CPM_NO_G4142` = gioco di prima)
- **Il difensore spazza** (src/12, `_rib4142`): su tiro dell'eroe respinto, il raccoglitore già scelto corre sul pallone e lo calcia via, lontano dalla porta. Il finale parte subito, con pallone e punto del calcio nel quadro.
- **Gol sulla ribattuta** (src/12 `_rg4142`, src/15 `_rib4142`): un gol già deciso su tiro a terra, da 72 a 90 di avanzamento e senza assist, in circa un caso su otto si vede come parata in tuffo, rimbalzo e secondo tiro dell'eroe. Scelta seminata su nome, stagione, settimana e minuto. Il portiere resta a terra; chi rientra gira attorno a chi è fermo (`_sep4142`).

## Misure sul banco
- Spazzata: scattata sulle 2 scene con pallone respinto fra 9 parate forzate (gi2, gi3); nelle altre 7 il pallone resta al portiere o lì vicino, comportamento di prima.
- Gol in ribattuta: scattato su gi2, gi3, gi8 (gancio solo banco `__CPM_RIB4142`); pallone a 0,75-0,89 u dal piede nell'istante del tiro.
- Dopo il gol un difensore passava dentro un compagno (0,04 u); ora la distanza minima misurata è 0,49-0,53 u.
- `test:logic` verde.

## Da fare alla ripresa
- Guardiano `respinta-4142` (verde e rosso) e sua riga nella MAPPA: **non scritto**.
- **Non girati**: gate, sentinelle e guardiani vicini (respinta-1686, raccolta-1496, pallone-libero-2660, finale-1801, parata-quadro-3731, parata-porta-2206, rialzata-2726).
- La quota di ribattute (un gol su otto) è quella cercata dalla formula, non contata su partite vere.
- Altri seguiti proposti: il portiere che blocca in due tempi, il compagno che calcia sulla ribattuta ed è murato.
- Misurare i fotogrammi al secondo su un telefono lento.
