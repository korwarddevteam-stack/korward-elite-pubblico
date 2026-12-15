# Rapporto giro 976 — i controlli della pelle confrontano le teste cotte col ritratto?

Ramo `claude/project-thread-mocryo` (unito il ramo del giro 973). GAME_VERSION, src/ e docs/governo non toccati.

## Esito in breve

**Nessun altro guardiano ha l'errore del giro 973**: pelle-240, bordocampo-876 e ufficio-862 usano gia' il ritratto sulle teste cotte; non c'era niente da correggere.

| guardiano | riferimento sulle teste cotte | prova |
|---|---|---|
| pelle-240 | ritratto (`rif630`, giro 630, testimone `rif532: true`); la figurina solo per le teste non cotte; ha gia' il braccio rosso del metro (giro 630) | lettura del codice (righe 51, 91, 159) |
| bordocampo-876 | ritratto se `cotta532`, altrimenti figurina | 2 corse: tipo «ritratto», dE 3,7 (contro la figurina 1,6), soglia 12 |
| ufficio-862 | idem | 2 corse: tipo «ritratto», dE 6,3 (contro la figurina 8,3), soglia 12 |

Gli ultimi due giudicano **un solo corpo** (il mister, una testa sola, gia' cotta alla misura), quindi non hanno il problema di
«quante teste sono cotte a 3 s» ne' la varianza fra passate: i due numeri sono identici in due corse.

## Cosa cambia

Solo diagnostica in `tests/visual/bordocampo-876.mjs` e `ufficio-862.mjs`: il riepilogo della pelle riporta anche `dEfig`
(distanza dalla figurina intera), cosi' un'eventuale deriva fra i due metri si vede subito. Nessun giudizio, soglia o braccio cambiato.

## Non verificato

- Ora del tramonto/notte (`CPM_TOD`) e `pelle-240` girato per intero (lungo, lasciato al treno): per pelle-240 mi fido del codice letto, **non l'ho eseguito**.
- Non ho un braccio rosso sulla pelle in bordocampo-876 e ufficio-862 (c'e' solo in pelle-240 e ritiro-489): se lo vuoi e' una voce a parte.
