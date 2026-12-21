# Giro 1106 (PO-1337) · righe della tuta del mister senza scalini

Mandato (coordinatore 21/12 02:19): «sistema il colletto della tuta del mister», visto nei primi piani del giro 1105 (ufficio, bordocampo).

- Causa: in `_giaccaTex573` (src/12) le righe della tuta (profilo bianco della manica, cerniera, profili sui fianchi) erano soglie secche sulla mappa del busto a 512: bordi a scalini, ben visibili sul colletto e sulle spalle.
- Prima prova: disegnare la tuta a 1024 e ridurla, come la giacca del giro 581 (quota sfumata 0,499). **Scartata**: in partita calcolava la mappa del busto a 1024 (`mister-tuta` M rosso, 2 mappe): più memoria e tempo in panchina. Con la lisciatura del 581 la cerniera si spezzava.
- Correzione: sempre a 512, ogni riga è una distanza dalla sua soglia; la pendenza di quella distanza fra i texel vicini della stessa zona dà la quota di riga del texel (`cop1106`) e il colore si mescola. Nessuna memoria in più, stessa trama, un passaggio a 512.
- Guardiano `npm run tuta-1106` (ufficio, bordocampo): quota dei texel di bordo sfumati, **verde 0,394**, **rosso `__CPM_NO_G1106` 0**; soglie 0,25 / 0,10.
- Rigiocati: `mister-tuta` (con le sue mappe a 1024 a 0), `tuta-876`, `abito-573`: verdi.
- Foto: `tuta-prima-dopo.png` (coppie prima/dopo, ufficio e bordocampo), `tuta-primo-piano-prima-dopo.png`.
