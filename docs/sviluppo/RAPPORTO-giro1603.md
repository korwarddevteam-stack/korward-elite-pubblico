# Giro 1603 (PO-1830) — fatti e testi negli anni da pro

Mandato: «prosegui coi fatti e i testi degli anni successivi: trasferimenti, infortuni, Nazionale, fine carriera».

## Cosa ho giocato (sonda misura-racconti-1480)
- Carriera dalla Primavera (Spagna), 7 stagioni, trasferimento in Liga Ibérica alla S4, Nazionale dall'esordio alle qualificazioni mondiali.
- Veterano di 31 anni, 4 stagioni, infortunio di 12 settimane, ritiro dopo la S4.
- Sonda: ora chiude la festa del titolo (`festeggia251`), che lasciava in coda procuratore ed eventi per due stagioni.

## Letto e trovato giusto
Conto alla rovescia degli infortuni, presentazione al club nuovo, esordio e presenze in Nazionale (con te / senza di te), girone di qualificazione chiuso al 4° posto, «siamo al Mondiale», testi dell'ultima stagione, critiche dopo voti bassi, insulti dei tifosi, compleanno, campagna globale dopo una stagione da 22 gol.

## Corretto (src/03, rosso `__CPM_NO_G1603`)
- `vita_agente_cena` («Succede una volta ogni mai») usciva due volte nella stessa carriera (S4 e S7): ora una sola.
- `vita_30_recupero` diceva «A trent'anni» a un giocatore di 34: dai 32 dice «Dopo i trent'anni».

## Guardiano
`npm run testi-1603`: verde giusto · rosso vede. Rigirati testi-1601, testi-1602, raro-436, test:logic, save-compat, career-critical.

Non giudicato: «La Prima da Grande» (le gare simulate non dicono se l'eroe era titolare).
Voce nuova: nessuna.
