# Giro 2231 · PO-2458 — la barba con la tinta dei capelli, non rossiccia

**Difetto.** Fuori dalla partita (infermeria, firma, ospedale, beneficenza e le altre scene del giro 2230) la barba, i baffi e le
sopracciglia castane o nere uscivano rossicce, mentre nella figurina sono castane o nere.

**Causa.** Nel ritratto cotto sulla testa la barba sta sulla pelle: prendeva la compensazione di luce della PELLE, che scalda il colore.
Il giro 2230 aveva corretto solo i capelli.

**Correzione** (`_materiale470`, src/16). Dove il ritratto e' molto piu' scuro della pelle (peso 0 sotto 0,32 e pieno a 0,60) la tinta
diventa quella dei capelli; la chiarezza resta quella del viso. In partita il valore coincide con quello di prima: immagine uguale.
Niente variante nuova del programma, niente nuova cottura. Rosso `window.__CPM_NO_G2231`.

**Misura** (`npm run barba-2231`, stessa sonda di capelli-2230 sui punti scuri del viso; 1 = tinta della figurina, oltre = rossiccia).

| scena | prima | dopo |
|---|---|---|
| infermeria | 1,29 | 0,96 |
| firma | 1,03 | 0,83 |
| ospedale | 1,12 | 0,80 |
| beneficenza | 1,09 | 0,75 |

Sotto 1 la barba e' un po' piu' fredda del ritratto. Il guardiano chiede il verde entro 0,6-1,05 e il rosso almeno 1,15 volte piu' rosso.

**Prove verdi:** barba-2231, capelli-2230 (infermeria e firma), teste-470, teste-502, teste-568, visi-493, barba-589, basetta-620,
pizzetto-667, nuca-2087, tempia-2089, ricci-2090, fili-2111, rasati-2112, tempia-2158, guance-2159, mandibola-2160, barba-bordo-2161,
tondo-2186, infermeria-1018, spogliatoio-854, firma-1029, mappa-unica.
**Rosso gia' prima:** attaccatura-414 di notte (mister 6,8 contro 5, uguale su main).
**Non girati:** gate, partita-vera, sentinelle, spalle-146, pelle-240 (al treno).

Foto: `giro2231-prima-dopo.jpg` (sopra prima, sotto dopo).
