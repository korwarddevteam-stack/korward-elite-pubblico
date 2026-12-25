# Giro 2275 — tiro del compagno parato con respinta lunga: resta lui nel quadro

**Voce nuova (PO-2502).** Sul cross dell'eroe, se il portiere respingeva lontano il tiro del compagno, la camera inseguiva il pallone: per 1,2 s si vedeva il prato vuoto, col riquadro «il portiere gli chiude lo specchio» (partita vera seme 99, quarto saliente).

## Cosa cambia (src/12, blocco 1281, solo camera)
- Dopo la parata lo sguardo segue il pallone, ma non oltre 0,7 di mezzo quadro dal compagno.
- Quando i due non stanno piu' insieme nel quadro (oltre 1,5 volte mezzo quadro) si torna su compagno, portiere e porta, con la mira del giro 2274.
- Esiti, durate e gesti invariati. Nessun disegno in piu'.

## Misure
Guardiano `npm run respinta-lunga-2275` (partita vera): compagno intero nel quadro nel 100% dei 53 fotogrammi dopo la parata; col rosso `__CPM_NO_G2275` 30%.

## Guardiano isolato
`cross-area-1281` chiede il pallone nel quadro nel 90% dei fotogrammi: col 2275 scende all'81%, perche' la sua prima scena ha lo stesso difetto (compagno nel quadro 13 fotogrammi su 38, ora 38 su 38; pallone da 38 a 19). E' una scelta voluta: il guardiano ora gira col 2275 spento e giudica la sola regola 1281. Soglie invariate.

## Controlli
Verdi: respinta-lunga-2275, testa-fuori-2274, cross-area-1281, cross-finale-1802, cross-vicino-1808, cross-lungo-2116, esito-parata-2207, scatto-cross-2133, ritmo-1979, test:logic, mappa-unica, quick-gate. Non girati: gate completo e mappa intera (li fa il treno).
