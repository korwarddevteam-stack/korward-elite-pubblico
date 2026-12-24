# Giri 1810-1813 (PO-2037-2040): revisione di premiazione e scambio di maglia

Richiesta di Antonio: «migliora tutti i dettagli 3D». Scene guardate fotogramma per fotogramma sulla versione unita: coppa nazionale, Korward Champions Cup (notte), Mondiale, campionato, scambio di maglia.

**Coppa:** sempre in mano, dal capitano alla consegna all'alzata (`coppa-in-mano-1711` verde: da 4 a 5 dita per mano sulla superficie). Nessuna modifica alla presa.

| Giro | Difetto | Correzione | Misura verde / rosso |
|---|---|---|---|
| 1810 | fuochi d'artificio a quadratini | punti tondi e sfumati | centro 249, angolo 0 / nessuna trama |
| 1811 | «KORWARD CHAMPIONS CUP» tagliato a destra sul palco | scritta entro 590 px di tela | 556 / 665 px |
| 1812 | freccia dell'eroe sospesa sopra lo scambio di maglia | spenta nella scena | spenta / accesa |
| 1813 | montagne dietro lo stadio: triangoli grigi piatti | cresta, neve, ombre, foschia; meno alte | tinta unica 0,2% / 18,7% dei pixel |

Interruttori `__CPM_NO_G1810` … `__CPM_NO_G1813`. Tutto in `src/12`. Guardiano `npm run revisione-1810` (riga src/12 della MAPPA). Le montagne sono dipinte una volta sola al montaggio della scena: nessun costo per fotogramma. 1814 / PO-2041 non usato.

**Verdi:** revisione-1810, coppa-in-mano-1711 (al primo giro, in parallelo ad altri, un rosso sull'applauso: palmi a 6,2 cm; verde da solo), alzata-passi-1711, premiazione-1186, stadi-1239, stadi-70, mappa-unica, test:logic, check-src.
**Rosso già prima:** `scambio-1031` (mano a 12,3 u/s, maglia che non pende): stessi valori sul commit 9e846916, da solo il braccio verde.
**Non concluso:** `freccia-1276`: braccio verde a posto, il braccio rosso supera il tempo massimo di una chiamata qui.
**Non girati:** gate completo, partita-vera.

**Resta:** nei primi piani dello scambio l'etichetta copre la punta dei piedi.

Foto: `foto-giro1810-prima-dopo.jpg`, `foto-giro1810-premiazione.jpg` (la prima, col capitano, è precedente alle correzioni).
