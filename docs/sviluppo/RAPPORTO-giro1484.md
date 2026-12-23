# Giro 1484 · PO-1714 — il riquadro Seguaci non ripete la stessa riga

## Cosa ho trovato
Sonda `misura-racconti-1480` (tre carriere da quattro stagioni, build 1482). A fine stagione la popolarita'
cambia piu' volte nella stessa settimana (galà, premi, chiusura): `allinea853` (src/07) scriveva una voce
«Se ne parla: la tua popolarita' sale» per ogni cambio. Nel riquadro Seguaci del Profilo (le ultime tre voci)
si leggevano tre-cinque righe uguali di fila, e le partite sparivano (carriere A e C, stagione 1, settimana 39).

## Correzione
`unisci1484` (src/07): voci consecutive della stessa stagione e settimana, stesso testo «Se ne parla…» /
«Periodo opaco…» e stesso segno diventano una sola, coi seguaci sommati. Il totale dei seguaci non cambia.
Rosso `window.__CPM_NO_G1484` = una riga per cambio, come prima.

## Guardiano
`npm run testi-1484`: `allinea853` vero, una vittoria in settimana 38 e quattro rialzi di popolarita' in settimana 39.
- verde: una riga «Se ne parla» (+8.451), la partita ancora fra le ultime tre, seguaci 123.176
- rosso: quattro righe uguali, la partita fuori dalle ultime tre, stessi seguaci

## Controlli
testi-1484 (verde e rosso), seguaci-853, addio-1059, estratti-809, career-critical, test:logic, save-compat: tutti 0.

## Letto e lasciato com'e'
- Premi di fine stagione (Giovane dell'Anno, MVP, Capocannoniere): coerenti coi gol delle tre carriere.
- «Avversario in zona retrocessione» parla dell'avversario, non di noi: giusto.
- Ripetizioni di etichette (forza avversario, girone di qualificazione, sessione riabilitazione): sono intestazioni, non racconti.
