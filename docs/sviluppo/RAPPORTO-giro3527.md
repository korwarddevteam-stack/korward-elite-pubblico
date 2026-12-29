# Giro 3527 · PO-3754 · nessuno sparisce mentre aspetta il suo viso

Antonio, 28/12: «Il viso del pacchetto … non deve mai comparire» e «il caricamento è molto lento». Segnalazione del thread della parata: sul pullman si vedevano 3-5 compagni su 17.

## Causa
Fuori dalla partita la regola del 3397 spegne chi aspetta ancora il suo volto. Coi volti già pronti (file `assets/teste470/pronte`, serviti dal sito: controllato, 200) ci sono tutti e 18 dal primo istante. Senza quei file (telefono senza rete, rete lenta, clone senza il deposito dei modelli) ne mancavano 12-15 su 18, e dopo 25 secondi ancora 11.

## Correzione
Come in partita (3470): compagni e tifosi che aspettano prendono in prestito un viso già pronto, con la carnagione più vicina e il meno usato; quando arriva il loro lo restituiscono. Mai eroe, mister, presidente, bambini o chi parla da vicino: quelli li aspetta il velo. Vale per tutte le scene fuori partita.
Al primo disegno tutti insieme (15 corpi, 95 ms in tutto sul banco a processore 2 volte più lento), poi due per disegno.

- src/16 `_presta3527`, chiamata da `_viso3397`. Rosso `__CPM_NO_G3527`.

## Prima e dopo (senza file dei volti pronti)
| | prima | dopo |
|---|---|---|
| Compagni sul pullman all'apertura | 3-6 su 18 | 18 su 18 |
| Visi del pacchetto | 0 | 0 |

Limite: finché il viso vero non arriva, più persone in secondo piano possono avere lo stesso volto.

## Guardiano
`npm run viso-prestito-3527` (verde e rosso insieme, circa 1 minuto e mezzo).

## Anche corretto
I tifosi della parata chiedono il volto prima di entrare in scena: l'elenco del 3397 non si aggiornava e, coi volti in ritardo, per qualche disegno (al massimo 60) si vedevano col viso del pacchetto (11 tifosi, visto una volta a computer carico in `viso-pacchetto-3397c`). Ora l'elenco si rifà anche quando cambia il numero di oggetti della scena.

## Controlli
Verdi: viso-prestito-3527, viso-partita-3470, viso-pacchetto-3397b, viso-pacchetto-3397c, pronta-3441, memoria-scene-3398, career-sim, design-system, test:logic, mappa-unica. `viso-pacchetto-3397` ha avuto un rosso su 23 scene (`primavera0`, volti non arrivati in tempo con due code insieme): rifatta da sola, verde. Al treno: catena pesante.
