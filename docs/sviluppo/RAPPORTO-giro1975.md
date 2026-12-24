# Giro 1975 — anche l'intervento fallito si chiude sull'eroe

Voce nuova (PO-2202): highlights dell'eroe «WOW» (Antonio 23/12), solo camera.

**Misura** (20 azioni, riuscite e fallite, a 384x758 = telefono del PO): eroe sempre visibile, ma quando viene saltato o fa fallo la scena
finiva dall'alto o di spalle: eroe 0,14-0,17 dell'immagine, camera a 5-8 u, sotto solo prato.

**Cambio** (src/12, blocco 1800, `_dp9`): stesso finale delle azioni d'attacco fallite (1803): 0,6 s dopo l'esito dichiarato la camera scende
davanti all'eroe. Nessuna attesa aggiunta. Il gol subito resta col suo finale (1708). Rosso `__CPM_NO_G1975`.
Sul fallo l'arbitro inseguiva la camera e restava fuori quadro (`arbitro-2112` rosso, 0,19): ora si mette di fianco all'eroe, un passo dietro (`_arb75`).

**Dopo:** eroe 0,258, camera a 1,9 u, sempre nel quadro, passo massimo 0,92 u in 33 ms.

**Controlli:** `difesa-persa-1975` (verde + rosso), `fallita-1803`, `gol-subito-1708`, `intervento-1800`, `arbitro-2112`, `cartellino`, `test:logic`, `mappa-unica`.
Fluidita' su scheda grafica vera: non misurabile qui.
