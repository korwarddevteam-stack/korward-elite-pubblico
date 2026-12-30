# Giro 3798 · PO-4025 · Il difensore saltato dalla finta resta indietro

**Richiesta (Antonio, 27/12):** «la preparazione dei gesti in generale», «ancora più naturali».

**Difetto.** «Doppio passo e cross», «Dribbling sul fondo e cross», «Sterzata esterna e cross»: finita la finta l'avversario correva attaccato all'eroe fino al cross, come se la finta non fosse servita.

**Causa.** Il copione portava quel difensore dritto verso il fondo, davanti all'eroe che partiva più lento: l'eroe gli finiva addosso.

**Correzione.** `src/12-three-match-view.jsx`, dentro l'esecutore del copione: chi ha abboccato resta sul passo sbagliato finché l'eroe non l'ha passato, poi si gira e insegue 2,6 u dietro, dal lato della porta. Cross murato o intercettato: com'era. Pallone, tempi ed esito non cambiano. Rosso `__CPM_NO_G3798`.

**Misura** (partite vere, distanza mediana eroe-avversario più vicino fra 2,25 e 2,6 s): seme 621 hl 6 da 1,3 a 5,2 u; seme 605 hl 7 da 1,4 a 6,3 u. Guardate anche 605 hl 1 e 607 hl 5.

**Resta.** Nel cross murato o intercettato il difensore è ancora vicino all'eroe. Il secondo difensore in area chiude piano.

**Guardiano.** `npm run saltato-indietro-3798` (~2 min).

**Verdi.** saltato-indietro-3798, cross-libero-3768, cross-corsa-3203, finta-passi-3485, doppio-piede-3349, sterzata-pallone-3633, scatti-2212, saltato-1288, un-nero-3642, porta-cross-2744, cross-vicino-1808, cross-finale-1802, dribbling-perso-3251, cross-camera-1261, compagno-cross-3582, cross-murato-1287, doppio-gesto-148, sfondo-1945, mappa-unica, test:logic. fasce-364: braccio verde passato, braccio rosso non finito (tempo scaduto).

**Dopo l'unione con la 7.999.814.** Verdi: saltato-indietro-3798, arrivo-tiro-1809, cross-libero-3768, raddoppio-compagno-3769, mappa-unica.

**Interrotto.** dribbling-226: si è fermato a metà con un errore del programma. 19 righe verdi, una rossa: gi21 scelta 0 fallita (doppio passo e tiro murato, il pallone resta all'eroe). Non è una scena di cross, quindi questa modifica non la tocca; non confrontata con la versione prima.

**Non girati.** Gate completo, partita-vera, career-critical, cross-area-1281.
