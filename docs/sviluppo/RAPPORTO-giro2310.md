# Giro 2310 · PO-2537 — L'ombra in cima ai rasati chiari

Seguito di «migliora tutti i dettagli 3D» (Antonio, 24/12).

**Difetto.** 28 volti rasati hanno in 3D la cima calva. Undici di loro nella figurina non sono calvi: hanno un'ombra di ricrescita fino all'attaccatura (72, 238, 363, 437, 441, 589, 682, 810, 872, 920, 921). In 3D erano calvi davanti, con un cappuccio di ricrescita solo dietro.

**Causa.** Il modello dei capelli del ritratto non riconosce un'ombra poco più scura della pelle: legge «cima calva» e la testa prende la via dei calvi (giro 2112).

**Correzione** (`src/16`, rosso `window.__CPM_NO_G2310`).
- Dal ritratto si misura quanto la cima è più scura della fronte e quanto è più satura: la pelle in ombra si satura, la ricrescita no. Sulle pelli scure lisce le due cose si confondono (67, 434, 753): lì serve uno stacco forte, sotto 0,55.
- Chi ha l'ombra ha la cima coperta, dalla quota dove l'ombra comincia nella figurina, con una linea sola dalla fronte alla tempia.
- Il tono è quello della figurina, portato al grigio-bruno quando l'ombra è leggera (altrimenti pareva pelle arrossata). Il biondo del 920 resta biondo.
- Sotto l'ombra il ritratto cede: lasciava in mezzo alla fronte una chiazza aranciata.

**Guardiano** `npm run ombra-2310` (~1 min, 6 volti con ombra e 6 calvi veri): ombra in cima 0 % → 100 %, calvi veri 0 % in entrambi i bracci, stacco in mezzo alla fronte 1,3 % (16 % senza l'ultima correzione, limite 4).

**Rifatti dopo l'ultimo ritocco, verdi:** ombra-2310, teste-470, teste-568, visi-493, barba-589, basetta-620, pizzetto-667, teste-502, nuca-2087, tempia-2089, ricci-2090, fili-2111, rasati-2112, tempia-2158, guance-2159, mandibola-2160, barba-bordo-2161, tondo-2186, neutro-2196, capelli-2230, barba-2231, rasati-2309, mappa-unica.
**Rosso come già su main:** attaccatura-414 di notte (mister, 6,8 contro 5).
**Non girati:** gate completo, partita-vera, sentinelle, spalle-146, pelle-240.

Foto: `giro2310-prima-dopo.jpg`.
