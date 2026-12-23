# Giro 1304 · PO-1531 — Fine partita: nome della squadra intero e tasto per andare avanti sempre a vista

**Ramo:** claude/project-thread-w7welm · **Area:** schermata di fine partita «Zona Mista» (src/15, fase `ended`) + componente in src/11.

## Cosa si vedeva (misurato, provino giocato col pilota automatico, seme 7)
1. A 360 px col testo al 130% il nome di casa/ospite nel tabellone andava a capo a metà parola: «POLISPORTI / VA CENTRO»
   (`overflowWrap: break-word`).
2. Il piede «sempre visibile» (`piede202`, «📋 Risultati provino» / «🏟️ Torna alla Home») non lo era: stava in coda alla pagina
   che scorre dentro `.cpm-scroll`, a 1459-1534 px su 915 (412) e a 1797-1872 px su 740 (360, testo 130%). Per andare avanti
   bisognava scorrere tutto il tabellino.

## Correzione
- `NomeSquadraRighe1304` (src/11, dopo `NomeSquadra182`): stessa scala dei nomi di `candidatiSquadra182` (intero → abbreviato →
  … → sigla), ma su **due righe**: scende di un gradino finché una parola esce dalla colonna o il testo supera le righe concesse.
  Mai una parola spezzata. Usato dai due `post-nome-squadra` del tabellone.
- `piede202` è `position: sticky; bottom: 0` dentro lo scorrimento: il tasto principale resta sul fondo dello schermo.
- Rosso `__CPM_NO_G1304` (torna il vecchio comportamento per entrambe le cose).

## Misure dopo
| taglia | nomi | piede |
|---|---|---|
| 360x740, testo 130% | «SELEZIONE GRANATA» 2 righe · «POL. CENTRO» 2 righe, nessuna parola spezzata | 637-712 su 740 |
| 412x915, testo 100% | entrambi interi su 1 riga | 812-887 su 915 |

Rosso: «Polisportiva» spezzata a 360, piede a 1797 e 1459 px → il guardiano cade.

## Guardiano
`npm run fine-1304` (`tests/visual/fine-1304.mjs`, verde + `--rosso`), nella riga MAPPA di src/15.
`CPM_FOTO=1` scrive le foto in `out/fine-1304/`. Foto prima/dopo: `giri/giro1304/fine-partita-prima-dopo.jpg` (cartella del progetto).

## Controlli girati
- fine-1304 verde 2/2 · rosso CADE.
- partita-v2 (verde + rosso atteso) OK · nomi-248 OK · nomi-251 OK · test:logic 81/81 · design-system OK · mappa-unica OK.
- rassegna-202 ROSSO **uguale anche senza la modifica** (stesso esito sulla base: «scenario fisso FC Koln→FC Moselfurt» e rossi
  ciechi): non dipende da questo giro.
- flussi-115: 7 NO su G184-02 (vuoto nelle schermate pre/post provino, «VAI AL PROVINO 2 →», «⚡ INIZIA IL PROVINO»): sono le
  schermate del provino (src/17), non toccate qui; sulla base il giro di confronto si è interrotto, quindi non posso confermare
  che fossero già rosse.

## Fuori ambito
Contenuto del tabellino, ordine delle sezioni, testi dei tasti, schermate del provino (src/17, thread delle schermate).
