# Giro 1202b (numero provvisorio, lo assegna il treno) — Ufficio e bordocampo con il modello mancante

## Difetto
Trovato dalla passata `scene-sito-1202`, in rete «manca» (ogni `.glb` risponde 404):
- in **UfficioStage862** e **BordoCampoStage876** la promessa del corpo del mister falliva senza nessuno che la gestisse, e nel registro errori del gioco finiva `ProgressEvent` (promessa non gestita, `cpm-errlog`);
- la scena si disegnava comunque. Il giocatore non vede nulla, ma è un errore vero nel registro.

## Causa
`_pr=loadGLB(...)` senza `.catch` dentro `Promise.all([...]).then(...)` (src/16, righe 10027 e 11888). Le altre scene hanno già la loro gestione.

## Correzione
`loadGLB(...).catch(()=>null)`: con il modello assente il ramo `if(!pkg||!alive)return` già presente lascia la scena senza corpo. Rosso `__CPM_NO_G1202B`.

## Misura
Su build del sito e telefono:
- **verde:** ufficio e bordocampo, rete manca e normale, 0 errori;
- **rosso:** 2 errori `ProgressEvent`.

## Guardiano
`npm run scene-sito-1202b`, riga src/16 della MAPPA: verde in rete «manca», e lo stesso giro col rosso deve cadere.

Ho girato anche mappa-unica (verde) e check-src.
