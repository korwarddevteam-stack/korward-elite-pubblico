# Giro 1753 · PO-1980 — L'infermeria da vicino
Antonio, 24/12 00:28: «migliora tutti i dettagli 3D».

**Difetti visti** nel riquadro vero (384 x 500: la scena occupa il 66% dello schermo): radiografia fatta di due ovali, bilancia in mezzo alla stanza che sembrava un vassoio, soffitto marrone, pavimento nudo, lettino e mobili senza ombra.

**Cosa cambia** (`_inf1753`, src/16, chiamata prima del 1183): lastra di un ginocchio (femore, rotula, tibia, perone) sul pannello acceso; bilancia sotto lo stadiometro; soffitto chiaro; cerchio del club nel pavimento (solo visite mediche: in fisioterapia li' c'e' il tappetino); ombre di mobili e lettino; ante e maniglie al mobiletto; mensola coi flaconi. Vale per visite e fisioterapia.

**Misure**: fotogrammi/s 17,7 contro 18,3; chiamate 89 contro 85; trame 5,05 contro 4,29 Mpx; memoria 47 contro 46 MB. Dettaglio della lastra x1,8, del pavimento x4,2.

**Guardiano** `npm run infermeria-1753`, rosso `__CPM_NO_G1753`. `infermeria-1183` ora giudica solo il suo giro.
**Vicini verdi**: infermeria-1183 (rosso una volta sui fotogrammi, 13,3 contro 15,7, col 1753 spento in entrambi i bracci; verde rifatto da solo), infermeria-1018, infermeria-1029, infermiera-1049, seduto-1710, braccia-sf3, mappa-unica.
