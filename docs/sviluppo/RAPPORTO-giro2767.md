# Giro 2767 · PO-2994 — attaccatura senza orlo arancione

**Difetto.** Da vicino, sotto i capelli davanti correva un orlo arancione lungo la fronte.

**Causa.** Nei ritratti la pelle fra le radici dei capelli e' molto piu' arancione sia della pelle sia dei capelli: rosso/blu 2,6-3,4 (figurine 609 e 783), contro 1,5-2,7 dei due. In 3D quella fascia si allargava in un orlo.

**Correzione.** `_g2767()` in `_cuoci470g` (src/16): dove c'e' chioma davanti, la tinta non esce da quella fra capelli e pelle dello stesso ritratto, a parita' di luce. Nessun conto in piu' per fotogramma. Interruttore `window.__CPM_NO_G2767`.

**Misura** (24 teste di otto tagli, texel oltre 1,25 volte la tinta attesa): mediana 17,9 % → 0 %, peggiore 53 % → 0 %.

**Guardiano.** `npm run attaccatura-tinta-2767` (~20 s, due bracci), nella riga di src/16. La soglia del rosso (10 %) e' fissata dopo la prima misura.

**Controllo ritoccato.** `capelli-2230`: il suo braccio rosso ora spegne anche questo giro, perche' giudica la tinta di prima (era sceso a 1,74 contro 1,75 nella presentazione). Soglie e braccio verde invariati.

**Prove verdi.** rasati-uniformi-2766, rasati-2309, fronte-pulita-2504, fronte-liscia-2737, chioma-piena-2738, cucitura-2741, ciocche-2764, raccolti-2765, tondo-2186, ricci-luce-2740, riccioli-1841, fili-2111, fronte-rasati-2312, tempia-curva-2358, visi-493, neutro-2196, viso-intero-2622, barba-2231, pelle-1043, capelli-2230 (cinque scene), teste-470 (verde e bracci 474, 478, 488), teste-568, teste-502, capelli-parata-1029, mappa-unica. ciuffo-nodo-2739: rosso una volta in parallelo (il braccio con la mappa in ritardo non separava), verde da solo.

**Non girate.** Gate completo, partita-vera, sentinelle, spalle-146, pelle-240, attaccatura-414: al treno.

Foto: `giro2767-prima-dopo.jpg`.
