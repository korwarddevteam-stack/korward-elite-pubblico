# Giro 2194 · PO-2421 — sette programmi grafici in meno, stessa immagine

**Causa misurata.** A gi14 (highlight in scelta, banco, corpi accesi) il gioco compilava 73 programmi grafici. Nove avevano
una chiave senza `l1705` (`pelle225LA/LAC/LB/LC/LSB/LSC/SMDGO/SMDGOS`, `st1838|g1741mk`) ed erano usati SOLO dai 16 corpi della
panchina (riserve e staff, radici nascoste a z ≈ -38/-36). Le riserve passano da `_lu1705.prepara(visual,false)` (controluce
a forza zero, giro 1705) PRIMA di `_applyCgtraderNativeHair`, che chiama `_pelleFig240` → `_pelle225` (giro 2016): i materiali
nuovi della pelle restavano fuori dalla controluce e prendevano programmi propri, gli stessi shader dei giocatori compilati due volte.

**Correzione (src/12).** `prepara` annota sul corpo `userData.l2194` (eroe o no); `_pelleFig240`, subito dopo `_pelle225`,
chiama `_rip2194`, che ripassa da `prepara(v,false)` i corpi gia' preparati come «non eroe». La controluce a zero somma esattamente
0 al colore. Rosso `__CPM_NO_G2194`.

**Misure (banco, senza GPU: indicative).**
- gi14: programmi 73 → 66 (LA e LAC diventano `l1705|LA`/`l1705|LAC`, gli altri sette si fondono con quelli dei giocatori).
- Immagine: a partita in pausa si disegnano solo i 16 corpi della panchina da due punti di vista; impronta dei pixel identica
  fra le due pagine, diversa dal disegno senza corpi.
- budget-1631 sul ramo: programmi giorno 66 · notte 68 · pioggia 72, tutti nei tetti (sulla 694 erano 73-82, rossi).
  Restano tre sfori di tempo JS (notte gi14 jsMed 79,6/78,7; pioggia gi50 jsMed 56,5/53,2, jsP90 94,4/72,5): stessa classe vista
  anche sulla 694 senza il ramo, il tempo JS del banco balla di ±15 ms fra corse della stessa versione.

**Guardiano.** `npm run programmi-2194` (verde: almeno 5 programmi in meno e stessa impronta; rosso `CPM_ROSSO2194=1`: deve cadere).
Verde 66 contro 73, rosso 73 contro 73. `luce-1705` verde. Mappa: riga src/12-13 e riga del file.
