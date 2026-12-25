# Giro 2359 · PO-2586 — La basetta sta accanto all'orecchio

Seguito di «migliora tutti i dettagli 3D» (Antonio, 24/12).

**Difetto.** Sui giocatori con la barba la basetta era una colonna staccata: bordo davanti verticale, un filo chiaro attorno, pelle fra barba, orecchio e punta dei capelli.

**Causa.** La basetta si apriva fra 62 e 76 gradi e si chiudeva da 86, mentre l'orecchio della testa disegnata comincia a 91 (misurato sul lod0). Il filo chiaro veniva dal passaggio fra due quote del bordo del ritratto: in mezzo si leggevano quote più chiare.

**Correzione** (`src/16`, `_basetta2359`, rosso `window.__CPM_NO_G2359`). Il bordo davanti è una curva sfumata che dalla linea della barba sale stretta fino ai capelli; dietro arriva all'orecchio; i colori si mescolano direttamente. Verso i capelli la basetta torna più fitta. Vale per i 291 giocatori con barba sulla mandibola; chi non ce l'ha non cambia.

**Guardiano** `npm run basetta-2359` (14 con barba, 3 senza, ~15 s): scuro accanto all'orecchio meno scuro davanti. Limiti: verde mediana ≥ 12 e peggiore > 0, rosso mediana ≤ 0; senza barba identici.

**Vecchi controlli.** `misura-589` (usata da barba-589 e basetta-620) guardava la basetta 12-30 mm davanti all'orecchio, cioè dove cadeva la vecchia colonna. Le zone sono spostate accanto all'orecchio (4-20 mm); **le soglie non sono cambiate** e i bracci rossi 589 e 620 cadono ancora. Con la basetta di prima, sulle zone nuove, barba-589 è rosso (striscia di pelle 33 mm contro 22,5 di adesso, limite 25).

**Verdi dopo l'ultimo ritocco:** basetta-2359, barba-589, basetta-620, tempia-curva-2358, fronte-rasati-2312, tempia-rasati-2311, ombra-2310, rasati-2309, rasati-2112, fili-2111, teste-470, teste-568, teste-502, visi-493, pizzetto-667, nuca-2087, tempia-2089, ricci-2090, tempia-2158, guance-2159, mandibola-2160, barba-bordo-2161, tondo-2186, neutro-2196, capelli-2230, barba-2231, mappa-unica. Guardate a occhio circa 30 teste.
**Non girati:** misura-685 (sonda), attaccatura-414 (rosso di notte già su main), gate completo, partita-vera, sentinelle, spalle-146, pelle-240.

Foto: `giro2359-prima-dopo.jpg`.
