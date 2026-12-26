# Giro 2766 · PO-2993 — teste rasate uniformi

**Difetto.** Visti da vicino, i giocatori rasati avevano strisce color pelle dalla fronte alla nuca. Nei ritratti la rasatura e' corta e uniforme.

**Causa.** In `_cuoci470g` (src/16) la ricrescita dei rasati (classe R) era dipinta coi fili dei capelli lunghi (`_fili474`, luce a strisce) e, dove il ritratto ha due toni, con le striature «sale e pepe» allungate lungo il verso dei capelli.

**Correzione.** `_g2766()`: sui rasati stessi colori, ma con grana fine senza verso; i due toni si mescolano nella stessa proporzione. Niente geometria, trame o programmi nuovi. Interruttore `window.__CPM_NO_G2766` (vale solo con 2112, 2309 e 2738 accesi).

**Misura** (cima e nuca, 21 teste, scarto fra 10° e 90° percentile della luce): mediana 14,9 % → 2,3 %, peggiore 20,9 % → 3,7 %.

**Guardiano.** `npm run rasati-uniformi-2766` (~20 s, due bracci), nella riga della mappa di src/16. Le soglie (5 % / 7 % / 10 %) sono fissate dopo la prima misura.

**Prove verdi.** rasati-2112, rasati-2309, ombra-2310, tempia-rasati-2311, fronte-rasati-2312, fronte-pulita-2504, chioma-piena-2738, ciocche-2764, raccolti-2765, cucitura-2741, visi-493, neutro-2196, tondo-2186, teste-568, teste-470 (verde e quattro bracci), fili-2111, viso-intero-2622, nuca-2087, tempia-2089, tempia-2158, pelle-1043, capelli-2230 (cinque scene), mappa-unica; teste-502, barba-2231, barba-bordo-2161, capelli-parata-1029.

**Non girate.** Gate completo, partita-vera, sentinelle, spalle-146, pelle-240, attaccatura-414: al treno.

**Resta.** La tinta della ricrescita su alcuni castani (999) tende un poco al malva sotto la luce dello spot: non toccata.

Foto: `giro2766-prima-dopo.jpg`.
