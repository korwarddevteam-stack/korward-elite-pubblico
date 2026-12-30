# Giro 3791 · PO-4018 · la scena aperta subito si veste a pezzi

Richiesta: Antonio, 29/12, «ora spingi sul gioco!» (velocità delle schermate).

**Difetto.** Una scena della settimana toccata prima che fosse preparata vestiva tutte le persone in un colpo solo sotto il caricamento: pagina immobile, i tocchi (anche «Salta») aspettavano. Dal giro 3549 i pezzi valevano solo per le scene preparate dietro la Home.

**Correzione** (src/16, `corpi3549`): i pezzi, da 100 ms, valgono anche quando la scena è aperta e coperta dal caricamento. Finché ci si veste la scena non disegna e il caricamento resta su; i volti da preparare aspettano (`_VESTE3791`), altrimenti si infilavano fra un pezzo e l'altro. Stessi corpi, stesso ordine. Rosso `__CPM_NO_G3791`.

**Misure** (dist-web, CPU x4, stessa scena nei due bracci, ordine rosso verde verde rosso). Blocco del vestire = secondo blocco più lungo; il primo è il primo disegno con la scheda grafica simulata, che non cambia.

| scena | blocco prima | dopo | si vede prima | dopo |
|---|---|---|---|---|
| accademia2 (prima scena della pagina) | 3452 · 3243 ms | 891 · 765 ms | 15,6 · 11,0 s | 10,2 · 10,6 s |
| piano-tattica | 724 · 684 | 426 · 410 | 21,3 · 21,3 | 21,2 · 21,0 |
| trainer2 | 424 · 500 | 480 · 393 | 6,1 · 6,2 | 6,2 · 6,2 |
| prep2 (corse separate) | 2989 · 3003 · 3143 | 941 · 901 | 21,8-22,0 | 20,9-22,1 |

Il tempo di apertura non cambia. Il pezzo più lungo resta di 0,8-0,9 s la prima volta: è un passo solo, non ancora diviso. In una corsa piano-tattica si era vista dopo 5,0 s contro 3,0: rimisurata coi tempi di ogni passo, 3,1/3,1 e 2,9/2,9.

Il guardiano sul banco (CPU x2) ha dato 12,5 s contro 10,6 in una coppia e, col giro spento in entrambi i bracci, 10,2 e 11,7: quello scarto è dentro il rumore del banco, i tempi di apertura si giudicano su dist-web. Telefono vero non misurato.

**Guardiano** `npm run veste-3791`: P pezzo più lungo ≤ 60% del vestire tutto insieme · I stesse persone · V mai scena scoperta mentre ci si veste · S chiusa a metà non lascia attese aperte. Col rosso al posto del verde cadono P e V.

Sonde: `/mnt/project-files/misure/giro3791/` (da copiare in tests/visual).
