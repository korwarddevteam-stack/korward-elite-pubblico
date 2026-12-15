# Mister seduto al colloquio (Voce nuova: «al colloquio il mister deve stare seduto, non in piedi a camminare sul posto», PO 09/12)

**Cosa vede il giocatore:** nell'ufficio del mister (colloqui panchina, fiducia, rinnovo) il mister ora è seduto
sulla sua sedia dietro la scrivania, con le mani appoggiate sul piano, fermo, e guarda chi gli sta davanti. La camera
sta all'altezza degli occhi di chi è seduto di fronte. Tuta e immobilità mentre parla (7.999.299/301) restano.

**Come (src/16, `UfficioStage862`):**
- posa seduta = primo fotogramma di `sit-to-stand` (la stessa dello spogliatoio 854), ferma; il mixer non gira più:
  a ogni fotogramma tutte le ossa si riscrivono in assoluto dalla posa (invariante 261), poi spalle 146 e sguardo 869;
- bacino inchiodato della clip (giro 366): il corpo scende finché la suola tocca il pavimento; sedile e schienale si
  mettono sotto e dietro il bacino vero (sedile 0,45, bacino 0,52);
- mani sulla scrivania con IK a due ossa (`_maniScrivaniaUff`), palmo in giù; scarto dal bersaglio 0,6 cm;
- pelle: col viso più in basso la luce era meno (metro di pelle-240 12,3 → rosso): `RESA240.ufficio` ritarata
  [2.86,1.73,1.49] → 6,3, come in piedi.
- rosso `window.__CPM_NO_SEDUTO_UFF` = in piedi come prima; `__CPM_NO_MANI_UFF` = seduto con le braccia lungo il corpo.

**Misure:** `npm run ufficio-862` VERDE con il nuovo braccio G (seduto, mani sul piano, testa e mani ferme 0,00 cm
in 3 s) e il quarto braccio rosso (in piedi: il guardiano lo vede); `npm run test:logic` 51/51.
Non girati: gate 14/14, catena completa, partita-vera (nessuna parte del motore o della carriera toccata).
Sonda: `tests/visual/sonda-seduto-uff.mjs` (CPM_ROSSO, CPM_DPR, CPM_FOTO).
