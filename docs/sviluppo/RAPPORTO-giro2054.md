# Giro 2054 · PO-2281 — Seconda passata fuori dal campo

Scene riguardate in verticale (384 × 758), da vicino e in più istanti. Interruttore unico `__CPM_NO_G2054`, tutto in `src/16`.

| Scena | Prima | Ora |
|---|---|---|
| Presentazione in Primavera | «Campo di paese · 500 spettatori» sulla scheda, ma stadio pieno (5.150 persone), fiamme, fasci di luce, fuochi, bandierone | l'impianto vero del club e il suo pubblico (904 persone nella prova), poche bandiere, terra attorno e il paese di sera dietro la tribunetta; niente fiamme, fasci, fuochi, bandierone |
| Presentazione grande | fiammate a pani gialli; un fascio di luce passava sulla camera e velava di rosa mezzo schermo; striscia nera fra prato e muretto; erba uniforme | lingue arancio col cuore stretto; il fascio si spegne vicino alla camera; terra scura al bordo; seconda scala della trama |
| Aereo | disco bianco al posto della ventola, parabrezza a trattini, nome del club piatto che si staccava dalla fusoliera | ventola in fondo alla presa, parabrezza a sei vetri, nome sulla curva |
| Ritiro, pullman | abeti a cono liscio | sette palchi di rami staccati, 118 triangoli contro 110 |

Causa del difetto in Primavera: `buildStadium` legge l'impianto da `tpl` e la gente da `crowd`; la serata non passava nessuno dei due. Ora li passa solo ai campi fino a 5.000 posti; gli stadi grandi restano com'erano.

Galà, spot, pullman, sorteggio: riguardati, a posto. Il galà «tagliato» era un battito che nel gioco non esiste.

## Costo
Un disegno, bracci V-R-R-V (ms, ora / prima): Primavera 55-61 / 96-102; presentazione 92-106 / 93-94; aereo 33-35 / 33-35; ritiro 139-140 / 149-153; pullman 40-42 / 41-44. La presentazione grande stava al limite di presentazione-1179 (0,847 contro 0,85): filtro della trama da 4 a 2, poi 14,0 contro 14,7 fotogrammi, verde.

## Prove
Guardiano `npm run dettagli-2054` (quattro scene, verde e rosso; riga di `src/16`). Verdi dopo l'unione con la 7.999.698: presentazione-1179, presentazione-1758, presentazione-1313, serata-314, serata-535, scene-tifo-1737, viaggi-1900, aereo-1348, pullman-1362, ritiro-1774, dettagli-2053, bacino-2183, mappa-unica. Prima dell'unione anche viaggi-1759, aereo-1181, ritiro-489, ritiro-1905, ritiro-1911.
- serata-314: il suo salvataggio è in Primavera e giudica lo stadio pieno, quindi spegne il 2054 in entrambi i bracci. Soglie uguali.
- GIÀ ROSSI sulla 7.999.698, rifatti lì con gli stessi numeri: serata-261 (gradino del braccio nel saluto 4,3° contro 4°, thread delle braccia) e ritmo-2051 (infermeria 5,9 s, attesi 6-7).
- Non girati: presentazione-142, presentazione-225, presentazione-550, presentazione-522, serata-492, pelle-240, catena completa.

## Unione
Contiene il 2053 (fdca6dea) e main 7.999.698. Conflitto in `calzoncini863` (src/16): tenute la vita della tuta del 2183 e la variante `k3` dei calzoncini del 2053.
