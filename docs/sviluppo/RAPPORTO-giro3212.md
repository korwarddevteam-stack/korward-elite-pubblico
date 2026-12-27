# Giro 3212 · PO-3439 — L'eroe che entra sul pallone muove le gambe

## Nota di versione
Quando l'eroe chiude, anticipa o va spalla a spalla, ora fa il passo con le gambe invece di scivolare in piedi verso il pallone.

## Misura e causa
`affondo-2335` era rosso: 39 fotogrammi su 66 con il corpo in moto (1,5-3,5 u/s) e le gambe ferme. La regola del giro 2335 (le gambe tornano alla corsa prima e dopo l'affondo) riconosceva solo il gesto `allungo582`. I gesti in piedi nati dopo (`chiusura`, `anticipo`, `spalla`, `corto`: giri 2321 e 2379) hanno la stessa base ferma ma un altro nome, quindi ne restavano fuori.

## Correzione (rosso `__CPM_NO_G3212`, src/12)
- La regola vale anche per i quattro gesti in piedi; l'affondo resta pieno fra 0,38 e 0,66 della clip.
- L'attesa del pallone (giro 605) guardava il peso della clip: con le gambe alla corsa il peso scende a 0,15 e il pallone partiva con l'eroe a 1,5 u. Ora l'attesa vale finché il gesto è in corso. Esiti invariati.

## Risultato
`affondo-2335`: verde 0 fotogrammi, braccio rosso 70. Verdi anche `gesti-difesa-2321`, `allungo-605`, `allungo-629`.

## Prove sistemate, non il gioco
- La rincorsa della punizione (giro 3211) sposta il calcio di 1,1 s: allungate `mischia-2702`, `area-piazzato-2180`, `abbraccio-fianco-2377`, `aereo-2381`, `aereo-fermo-2681`, `festa-2678`, `vita-2677`, `pressing-fermo-2690`, `raso-palo-2932`.
- `aereo-fermo-2681`: esultanza imposta (l'azione campione ora ne sceglie un'altra). `abbraccio-fianco-2377`: chi passa correndo alle spalle dell'eroe non conta come fermo dietro.
- `contrasti-2379`: dopo l'intervento perso l'eroe mostra il disappunto; la prova lo contava come cambio di famiglia del gesto.
- Restano rossi: `pressing-fermo-2690` (nella scena campione il pressing da fermo non capita più, non giudicato), `contrasto-1978` (camera: gi155 eroe coperto 0,30, gi133 il braccio rosso non separa più) e `anticipo-2319` (la partita campione non ha più quell'azione).

## Unione col giro 3202 (PO-3429)
I due giri toccano l'attesa del pallone negli stessi gesti. Insieme: le gambe camminano (3212), l'eroe parte subito e il pallone vinto resta a terra e vicino (3202). Guardati a video chiusura, anticipo e spalla a spalla con entrambi accesi. Verdi sul codice unito: `affondo-2335`, `contrasto-terra-3202`, `gesti-difesa-2321`, `contrasti-2379`, `allungo-605`.
