# Giro 3149 · PO-3376: amici, padre e preparatore dell'estate col volto già pronto

Seguito di «Nelle scene 3D i volti devono essere già caricati!» (Antonio, 26/12). Montate le scene vere e letti i volti che chiedono, contro la lista
che la Home prepara (`persone3013`). Fuori lista restavano:

| scena | chi mancava |
|---|---|
| vacanza da solo | il compagno di viaggio |
| vacanza e matrimonio col padre | il padre |
| matrimonio | il primo invitato |
| preparazione estiva | il preparatore |
| trainer al secondo livello | l'assistente |

**Causa.** I compagni della storia (`player.teammates`) non sono quelli della formazione, e la lista aveva solo la formazione.
**Rimedio.** `cari3149` (src/16) li aggiunge; a inizio e fine stagione, quando si sceglie l'estate, passano davanti alla rosa. Al massimo sei volti in più,
preparati a turno libero sul disco come gli altri, senza restare in memoria. Rosso `__CPM_NO_G3149`.

**Guardiano.** `npm run volti-estate-3149` (~40 s): cinque scene, verde nessuno fuori lista, rosso cinque; riga src/16 della mappa.
**Limite.** Chi apre la scena pochi secondi dopo essere entrato nella Home può ancora trovare un volto in preparazione sotto il velo.

**Controlli.** Verdi: volti-estate-3149, volti-altri-3116, volti-casa-3013, volti-chiusa-3069, volti-nuova-3017, estate-2950, mappa-unica, check-src.
casa-2356: rosso una volta (punto E, una testa chiesta in più dopo «Simula»: 26 contro 25), verde nelle due ripetizioni; verde anche su main 760. Causa del rosso non accertata.
Non girati, al treno: gate, partita-vera, sentinelle, memoria.
