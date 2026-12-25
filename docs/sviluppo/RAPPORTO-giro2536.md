# Giro 2536 · PO-2763 · I tifosi hanno un viso, e di giorno il colore del club

**Difetto.** Da vicino le teste della folla erano lisce, coi capelli ridotti a un cappuccetto a punta. Di giorno la luce di troppo sbiancava tutto: maglie granata rosa, pelle di gesso.

**Cosa cambia** (`src/11`, corpi 3D di `buildFolla129`).
- Attaccatura, basette, capelli corti o lunghi, sopracciglia, occhi, naso, bocca e barba si calcolano nel colore, punto per punto (`VISO2536`). La bocca è aperta quando il tifoso canta o esulta. Da lontano i particolari svaniscono da soli.
- Di giorno la luce sopra una soglia si comprime (`LUCE2536`, uniform `uLu36` scritta da `src/12`: 1 giorno, 0,5 tramonto, 0 notte e cerimonie). Di notte la luce è quella di prima: scelta di Antonio (giro 206).

**Costo.** Stessi triangoli (77 per tifoso) e stessi disegni. Budget-1631 dentro i tetti in tutte e sei le scene. Il calcolo in più è per pixel: non misurato su un telefono vero.

**Guardiano.** `npm run viso-2536` (rosso `CPM_ROSSO=1`, `__CPM_NO_G2536`). Misurato: particolari sul viso 33,8 per mille contro 20,9; rosso delle maglie di giorno 125 contro 168; luce di notte 75,2 contro 77,0. Lo stesso calcolo della luce applicato anche di notte scuriva la tribuna del 16-23% (misura con una bandiera che passava nel quadro): per questo lì è spento.

**Controlli.** Verdi: viso-2536 (verde e rosso), folla-1670, folla-499, tifo-1730, reazioni-1734, reazioni-2398, leggero-2258, cartoncini-puliti-2472, luce-1676, ingresso-2471, pullman-tifo-1738, scene-tifo-1737, parata-gente-2534, mappa-unica, test:logic. Budget-1631: braccio verde superato, braccio rosso interrotto dal limite di tempo. Non girati: sentinelle e mappa intera (al treno), telefono vero. Le sagome piatte dei telefoni più lenti restano com'erano.
