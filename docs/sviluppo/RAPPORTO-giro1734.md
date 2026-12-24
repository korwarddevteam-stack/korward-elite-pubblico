# Giro 1734 · PO-1961 — I tifosi reagiscono alla partita

**Prima:** la curva conosceva tre stati: a riposo, gol fatto (tutti con le braccia su), gol subito (tutti con le mani alla testa, uguali).
**Ora:**
- **Occasione mancata** (palo, parata, tiro fuori): per 2,8 s la sola tifoseria di chi ha tirato si alza con le mani nei capelli, qualcuno protesta.
- **Attesa del rigore** e serie dei rigori: tutti in piedi, a braccetto, con le mani giunte davanti alla bocca o in testa.
- **Ultimi cinque minuti** con al massimo un gol di scarto: in piedi, una parte batte le mani.
- **Gol fatto:** braccia su, pugni che battono, abbracci. **Gol subito:** mani nei capelli, chi si siede, chi protesta.
- La posa «mani in testa» ora arriva davvero sui capelli (prima le mani stavano davanti agli occhi).

**Costo:** quattro numeri per fotogramma (`uR`), nessun disegno in più, nessuna matrice riscritta.
**Dove:** `buildFolla129` (src/11), accanto a `uGs` (src/12). Interruttore `__CPM_NO_G1734`.
**Guardiano:** `npm run reazioni-1734`. Pixel della curva cambiati: occasione 0,33 · rigore 0,23 · finale 0,09 contro 0,04 da ferma; col rosso 0,05 · 0,04 · 0,04. Disegni 62 → 62.
**Nota tunnel-485:** il braccio rosso rimette anche le bandiere di prima (`__CPM_NO_G1730`): il difetto stava lì. Rosso visto 2 su 2, verde 10 su 10.
**Sentinelle:** le gira il treno.
