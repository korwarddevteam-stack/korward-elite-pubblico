# Giro 2995 · Il filmato d'apertura (PO-3222)

Parole di Antonio, 26/12 14:29: «Il video intro è rimasto terribile!».

## Cosa vede il giocatore
Dopo aver creato il calciatore parte un filmato verticale di 12,9 secondi, girato dal gioco vero: rovesciata e marchio, firma del
primo contratto, rigore («La giocata la scegli tu»), esultanza davanti allo stadio, parata in pullman, ingresso in campo e
«Adesso tocca a te, <cognome>» col tasto «Comincia dal provino». «Salta» e il tasto muto ci sono dal primo istante.

## Come è fatto
- `src/19`: blocco `…2995`. Il filmato (`assets/apertura/apertura.mp4`, 2,7 MB, H.264, senza audio) si scarica mentre si crea il calciatore.
  Testi e suoni li mette il gioco, quindi seguono la lingua della grafica, il testo grande e il tasto muto.
- Se il filmato non arriva o il telefono non lo legge, passano le foto delle stesse scene (`foto-0..6.jpg`, 0,6 MB, scaricate prima del filmato). Con la rete lenta si aspetta al massimo 2 s sulla prima foto e il filmato non si chiede due volte.
- Ritirata: `window.__CPM_NO_G2995 = 1` riporta il video di prima.
- Per rigirarlo: `tools/apertura-2995/LEGGIMI.md`. Se si cambia il filmato va cambiato anche il nome del file (memoria di `sw.js`).

## Caricamento, misurato sul banco (384x758, prima = c37d91e4)
| | prima | dopo |
|---|---|---|
| home pronta, mediana di 9 aperture | 631 ms | 646 ms (differenza dentro il rumore: 607-747 contro 605-684) |
| dati all'avvio | 0,86 MB | 0,86 MB |
| dati durante la creazione | 16,1 MB | 19,3 MB (filmato 2,7 + foto 0,6) |
| dal tasto alla prima immagine viva | 0,90-0,94 s | 0,13-0,19 s |

## Cosa cambia oltre al filmato
- Le tre righe-guida ai comandi del vecchio video non ci sono più.
- `intro-2202`, `flussi-115` e la sezione 2 di `avvio-233` giudicano il vecchio video: ora lo chiedono con `__CPM_NO_G2995`.

## Visto e non toccato
Durante l'ingresso in campo del gioco vero la freccia trasparente sopra l'eroe resta visibile; nel filmato è stata tolta solo per la ripresa.

## Controlli
Banco, corpi 3D accesi dove servono. Superati: `apertura-2995` (verde e rosso; quattro telefoni, anche senza file e con rete ferma),
`audio-avvio-427` (aggiornato: aspetta il filmato), `musica-avvio-430` (aggiornato: il fischio arriva al rigore), `career-critical`, `intro-2202`, `intro-118`, `intro-spalle-428`,
`primo-avvio-401`, `coerenza-2943`, `griglia-mobile`, `tema-unico`, `design-system`, `mappa-unica`, `web-237`, `sw-cache-120`,
`save-compat`, `test:logic`, `test:vision`, `typing-shortcuts`.
- `flussi-115`: braccio verde superato (54 controlli); il braccio rosso (video di prima) era ancora in corsa alla consegna.
- `avvio-233` è rosso, con le stesse voci e gli stessi numeri anche su c37d91e4 (10,51 MB contro 10,52); è già nei rossi dichiarati.
- Aggiornati ma non girati: `gigante-212`, `scene-178`, `spalle-146-scene` (chiedono l'apertura di prima).
- Non girati: gate completo e `partita-vera` (la partita non è toccata).
