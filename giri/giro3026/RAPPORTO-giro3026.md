# Giro 3026 · PO-3253 — l'icona dello stadio non sembra più una torta

**Richiesta** (Antonio, 26/12 18:15, foto dell'attesa «Si entra in campo»): «Sembra una torta l'iconcina, cambiala please».

## Causa
L'emoji 🏟️ sopra «Si entra in campo» viene sostituita dal segno disegnato «club» (`ICO2797.club`, src/17). Quel segno era un cilindro
visto di lato con un'asticella in cima: una torta con la candelina. Lo stesso segno serve anche le altre emoji di stadi ed edifici
(🏟 🏛 🏢 🛡 🏦 🏗 …), quindi l'effetto «torta» c'era anche lì.

## Correzione
`ICO2797.club` ora è un campo visto dall'alto: linee esterne, linea di metà campo, cerchio di centrocampo e le due aree. Si legge «calcio»
anche a 16 px. Rosso: `window.__CPM_NO_G3026` rende il disegno di prima (getter su `ICO2797.club`).

## Misura
Sul disegno vero della pagina (`segnoHtml2797('🏟️', 96)`, reso su tela):
- riga più alta con inchiostro, rispetto alla larghezza della figura: **0,90** ora contro **0,08** prima (la candelina);
- larghezza/altezza della figura: **1,33** ora contro **0,97** prima.

Foto prima/ora a 34, 22 e 16 px: `/mnt/project-files/misure/giro3026/icona-3026.png`.

## Guardiano
`npm run icona-3026` (riga src/11|17 della mappa). Verde: punta in cima ≥ 0,5 della larghezza, figura larga/alta ≥ 1,1, 🏟 → «club»,
nessun errore di pagina. Rosso `__CPM_NO_G3026`: punta < 0,25 (deve risultare rossa).

## Fuori ambito
Nessun altro segno toccato; nessuna modifica al motore o alla partita. Catena: `giro icona-3026` (esito sotto).

## Edifici (coordinatore 26/12 18:23)
Il campo solo dove il segno vuol dire stadio o partita: le emoji di edifici che non sono stadi (🏛 🏢 🏦 🏗, `_ALTRI2940` in src/11)
passano al segno «hotel» già esistente (un palazzo). Il guardiano lo controlla (verde). Restano sul segno «club» 🏟, 🛡, 🧱, 🎪, 🛑, 🧯.

## Esito
- Catena `giro icona-3026` sulla 7.999.746: **18/18 verdi** (prima dello spostamento degli edifici).
- Dopo lo spostamento degli edifici: `icona-3026` verde (0,90 contro 0,08), `design-system` verde, `test:logic` verde.
