# Giro 1953 · PO-2180 — niente compilazioni con la scena 3D a schermo

Thread «Rendere più fluida la partita». Ramo `claude/project-thread-f035q9`.

## Misura usata
Programmi grafici compilati (linkProgram) per fase, sul **percorso vero** (sonda `programmi-vera-1634`: pre-partita, «Gioca la
partita», formazioni, «Ingresso in campo»), corpi accesi, 412x915, 3 highlight risolti con esito riuscito. Per ogni programma il nome
dello shader (SHADER_NAME e define principali). Banco senza scheda grafica: il numero di programmi vale anche per il telefono, i
millisecondi no (sul telefono una compilazione costa di solito di più).

## Cosa avevo visto e cosa era vero
- La partita intera del giro 1952 mostrava in conclusione uno scatto di compilazione (183 ms) e, con una sonda per oggetto, un
  fotogramma da 1 s che compilava 16 programmi dei corpi. **Era il banco**: `apriPartita780` porta la partita dentro il primo
  highlight mentre i corpi sono ancora in costruzione (978 oggetti nascono dopo l'avvio), cioè salta le formazioni.
- Sul percorso vero: 82 programmi, **7 dopo il fischio**: 5 nel gioco fluido (teste cotte, ricompilate a firma dal giro 1637 mentre
  il campo è in 2D: voluto) e **2 con la scena 3D a schermo**: uno `SpriteMaterial` all'avvio di un highlight (nomi sopra i giocatori
  e fumogeni) e lo `ShaderMaterial` dei flash dei telefoni in tribuna (`lampi1702`, creato in `accendi()` al gol, in conclusione).

## Correzione
In src/12, accanto a `_bo1702`: un gruppo nascosto `caldo1953` con due sprite (trama lineare e sRGB) e un punto con lo stesso shader
dei flash (`_VS1953`/`_FS1953`, ora usati anche da `accendi()`). `renderer.compile` visita anche gli oggetti nascosti (three r128:
luci con `traverseVisible`, materiali con `traverse`), quindi i programmi nascono nella preparazione e i materiali veri li trovano
nella cache di three. Nascosti non si disegnano e (giro 1950) non ricalcolano le matrici. Rosso `__CPM_NO_G1953`.

## Numeri (percorso vero, CPU x1)
| | programmi | dopo il fischio | in 3D |
|---|---|---|---|
| rosso | 82 | playing 4 · hl_intro 1 · hl_result 1 | 2 |
| verde | 82 | playing 3-4 | 0 |

## Guardiano
`npm run caldo-1953` (riga della MAPPA di src/12-13): A nessun SpriteMaterial/ShaderMaterial compilato nelle fasi hl_* dopo il
fischio · B i flash veri sono stati creati (altrimenti non giudicato) · C testimone `__CPM_C1953`. Verde PASS; rosso
(`CPM_ROSSO1953=1`) bocciato su A con i due programmi.

## Resta
- I blocchi da 300-550 ms senza JS del gioco nelle conclusioni (partita intera 1952): da rimisurare sul percorso vero, che ora so
  essere diverso dal banco.
- Sonde del banco che usano `apriPartita780` e giudicano la prima scena: misurano la costruzione dei corpi, non il gioco.

## Prova scartata: le superfici grandi per ultime (idea del giro 1898, fuori dal campo -22%)
Fotogramma fermo (gi50 in scelta, notte, corpi accesi), le stesse regole di `_ordine1898` applicate alla scena della partita (55
superfici: cartelloni, tribune, tetti; il prato no, ha già renderOrder -0,5 dal giro 1744). Disegno con attesa della scheda grafica,
4 blocchi da 8 per braccio, alternati: così com'è 46,1-46,6 ms · riordinato 46,4-46,9 ms; immagine identica (0% di pixel diversi).
In partita la superficie che costa è il prato, che si disegna già per primo e che nessuno copre se non i corpi: nessun guadagno.
Non applicata. Sonda di prova non tenuta (scratch).
