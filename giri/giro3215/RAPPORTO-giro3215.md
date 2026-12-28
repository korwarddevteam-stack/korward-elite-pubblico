# Giro 3215 · PO-3442 — trame delle gambe dei bimbi mascotte all'ingresso (solo misura)

Voce (coordinatore 27/12 11:23, opzione B, «se resta tempo»): le trame piccole delle gambe dei bimbi mascotte create all'ingresso
in campo, a pixel identici.

## Misura

Ingresso in campo sul banco (telefono 412x915, corpi accesi, processore x4, 45 s), tempo delle chiamate texImage2D per sorgente:

| Braccio | Caricamenti 4x64 | Tempo totale |
|---|---|---|
| tela com'è (CanvasTexture) | 25 | 181 ms |
| tela in memoria del processore (`willReadFrequently`) | 25 | 177 ms |
| DataTexture con gli stessi byte (getImageData) | 23 | 172 ms |

Ogni caricamento costa ~7 ms qualunque sia la sorgente, anche da dati. Lo stesso caricamento da dati 512x512 costa 13 ms, cioè il prezzo
non dipende dai pixel: è il costo fisso della prima creazione di una trama sulla scheda simulata del banco (SwiftShader), in fotogrammi
che durano 783 ms di mediana. Non è attribuibile alla tela né riducibile a pixel identici senza riunire le trame in una (cambierebbe le
coordinate delle gambe: fuori ambito).

## Esito

Nessuna correzione: le due varianti provate sono state tolte. Non confermato sul telefono, dove la scheda è vera.
Blocco 3216-3219 / PO-3443-3446 libero.

Sonda: /mnt/project-files/misure/giro3143/_f3143.mjs (WALK=1 GLT=1 GM=1, R15) + gpumem-hook.js (__UPtop).
