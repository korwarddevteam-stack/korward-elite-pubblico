# Giro 2342 / PO-2569 — I fotografi dietro la porta non sono più cloni

Guardati tre stadi (giorno, tramonto, notte) coi corpi 3D e le telecamere vere degli highlights, tre azioni ciascuno. Gradinate, prato, porte e cartelloni
reggono. Il difetto più visibile stava nel primo piano del gol: dietro chi esulta, una fila di fotografi nella stessa identica posa, col teleobiettivo nero al posto della faccia.

**Cosa cambia** (`bordo1679`, src/11): tre pose (scatta · guarda sopra la macchina · piegato in avanti), obiettivo più stretto e di lato all'occhio, capelli che non
coprono più gli occhi, maniche di cinque colori, busti e piedi girati in modo diverso, borse più basse. Stesso materiale, stessa mesh (triangoli 9.312 → circa 9.800
su tutta la gente a bordo campo in una prova). Interruttore `__CPM_NO_G2342`. Foto: `foto-giro2342/prima-dopo.jpg`.

**Controlli.** Nuovo `fotografi-2342`: raggi dal campo, pelle visibile sul viso 15 contro 9, colori di maniche 8 contro 4. Verdi leggero-2258, mappa-unica, test:logic,
budget-1631 di giorno e con la pioggia.
`porta-1679` riparato: dava 1,01-1,28 (minimo 1,12) sulla stessa versione, 1,10 anche su main, perché nella misura della rete entravano i calciatori. Ora li nasconde e
misura solo un fotogramma valido; una misura mancante è rossa (prima un NaN passava per verde). Quattro corse di fila verdi (1,18-1,38), soglia invariata.
tunnel-245 e tunnel-485: bracci verdi tutti a posto, bracci rossi non conclusi (il browser del banco si è chiuso).
Non girati: sentinelle, gate completo, telefono vero.
