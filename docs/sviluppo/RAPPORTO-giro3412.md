# Giro 3412 (PO-3639) — ultime frasi inglesi e scritte 3D
**Parte da:** main e7b2f81a (859) + Sudamerica e504af64. Nessun file in `src/` cambiato da questo giro.
- **Frasi nuove** (`tools/lingua/diz/zz-torneo-3412.json`): battute di Nadia e Corrado su Mondiale, Europeo, Coppa del Sudamerica e Coppa delle Nazioni con 74 nazioni (106 frasi provate sul codice vero, tutte intere in inglese); diario, settimana di coppa, «mi fermo alla sett.»; «in {0}» non mette piu' «the» («in the season 3» → «in season 3»); «Mister X» → «Manager X»; «Nazionale ed europee» → «National and European».
- **Scritte 3D in italiano nel gioco inglese:** dal giro 3981 le tele create dal codice sono OffscreenCanvas e il motore della lingua traduceva solo le tele della pagina. Visto sul palco della premiazione («COPPA NAZIONALE»). Ora `tools/lingua/motore.js` passa da tutte e due; rifatta la scena: «NATIONAL CUP».
- **Guardiano:** `npm run lingua-avvio-3411` controlla anche le tele (verde 6 casi, rosso atteso); `lingua-3410` verde e rosso; `mappa-unica` verde; `check-src` allineato.
- **Non provato:** tutte le altre scritte 3D in inglese una per una (striscioni, maxischermo).
- `assets/lingua/en.js` e' generato: in caso di conflitto `node tools/lingua-build.mjs`.
