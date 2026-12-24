# Giro 1945 · PO-2172 — app in secondo piano durante la partita: la partita va in pausa

## Misura
Nessun ascolto di `visibilitychange` in LiveMatch fermava la partita: quello che c'era (giro 7.999.55) salva solo l'istantanea di ripresa.
Con l'app nascosta il browser ferma i fotogrammi ma non i timer: il cronometro (un minuto ogni 1,7 s, sopra il tetto di un timer al
secondo delle pagine nascoste) e le attese a tempo degli highlight vanno avanti. Banco (pagina nascosta simulata con
`visibilityState` + evento, come al cambio di app): **5 minuti di partita in 10 s nascosta**, e al ritorno un highlight già aperto.
Sul banco senza simulazione (scheda portata dietro un'altra) 0'→10' e un highlight partito in 20 s: la partita andava avanti da sola.

## Correzione
src/15 `LiveMatch`: se la pagina diventa nascosta durante gioco fluido o highlight (stesse fasi del velo PAUSA), `setPaused(true)`.
Al ritorno c'è il velo PAUSA («Tocca per riprendere»); la pausa ferma anche cronometro, scelta a tempo (giro 229) e, dal giro 1944,
il disegno. Testimone `__CPM_P1945` (pause messe). Rosso `__CPM_NO_G1945`.

## Guardiano
`npm run sfondo-1945`: verde nascosta 0' in 10 s, velo al ritorno, dopo il tocco +4' in 6 s; rosso 5' in 10 s. Righe MAPPA src/15 e la sua.

## Catena
`giro sfondo-1945`: 16/18, rossi solo tema-unico e schermate-97 (base 684, come 1942 e 1944). pausa-417 verde.

Non confermato sul telefono (dove il cambio d'app produce lo stesso evento).

Voce nuova: nessuna.
