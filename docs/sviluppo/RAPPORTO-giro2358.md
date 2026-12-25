# Giro 2358 · PO-2585 — Capelli: via la tacca alla tempia

Seguito di «migliora tutti i dettagli 3D» (Antonio, 24/12).

**Difetto.** Di tre quarti, quasi tutte le teste non rasate avevano un gancio di pelle nei capelli all'angolo della tempia, con uno spigolo appena sotto.

**Cause (misurate).** 1) La quota dell'attaccatura saliva fino a 50-60 gradi e poi cadeva di colpo. 2) La copertura si calcolava sulla posizione della trama, ma la testa disegnata ha la forma ripulita (`_neutro474`), che lì scorre fino a 4-7 mm in avanti sotto la tempia e 4-5 mm indietro sopra: una linea dritta sulla trama usciva spezzata.

**Correzione** (`src/16`, rosso `window.__CPM_NO_G2358`). La linea si liscia (`_curva2358`) e si legge sulla testa disegnata: tabella degli scarti di 1 grado × 1 mm, calcolata una volta per tutte le teste (`_vero2358`, `_dove2358`). Nessuna geometria né programma di disegno in più. I rasati non cambiano.

**Guardiano** `npm run tempia-curva-2358` (14 teste e 3 rasate, 15 s): scendendo lungo la tempia, di quanti gradi l'attaccatura torna indietro. Verde 0 su tutte; rosso mediana 3, peggiore 6. Rasati identici nei due bracci.

**Verdi dopo l'ultimo ritocco:** tempia-curva-2358, fronte-rasati-2312, tempia-rasati-2311, ombra-2310, rasati-2309, rasati-2112, fili-2111, teste-470, teste-568, teste-502, visi-493, barba-589, basetta-620, pizzetto-667, nuca-2087, tempia-2089, ricci-2090, tempia-2158, guance-2159, mandibola-2160, barba-bordo-2161, tondo-2186, neutro-2196, capelli-2230, barba-2231, mappa-unica. Guardate a occhio 48 teste, di fronte e a 45 gradi.
**Non girati:** attaccatura-414 (rosso di notte già su main), gate completo, partita-vera, sentinelle, spalle-146, pelle-240.

Foto: `giro2358-prima-dopo.jpg`.
