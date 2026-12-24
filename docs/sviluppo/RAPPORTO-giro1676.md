# Giro 1676 · PO-1903 — Ogni ora ha la sua luce, con l'ombra della tribuna

Richiesta: «spingi tanto sulla grafica soprattutto!» (24/12). Prima giorno, tramonto e notte differivano quasi solo nel cielo: prato, spalti e
muri avevano la stessa luce. Ora si fotografa una volta sola la profondità dello stadio vero vista dal sole (1024², al montaggio) e prato,
spalti, muri e righe si dividono in parte al sole e parte in ombra, con colori propri per giorno, tramonto, notte e cielo coperto
(`ORE1676`, `luce1676` in src/11). Nel secondo tempo la luce gira con lo stadio. Nessuna passata in più per fotogramma.

| Guardiano `luce-1676` | Giorno | Tramonto | Notte |
|---|---|---|---|
| Punti cambiati dall'ombra | 57,4 % | 20,3 % | 25,5 % |

**Interruttore:** `__CPM_NO_G1676`. In qualità ridotta non si accende.
**Costo (corpi accesi, 412 px):** nessun programma grafico in più (68 contro 68 coi giri spenti), disegni e triangoli uguali; `budget-1631` VERDE, 6 scene sotto i
tetti. La prima stesura ne aggiungeva 6: una famiglia di materiali vestita a metà sono due programmi. Ora si veste tutta la famiglia Lambert della scena (anche
panchine e bandierine, al primo fotogramma), le righe del campo usano lo stesso materiale dello stadio e la terra dell'area di porta la stessa codifica degli spalti.
**Limiti:** il bordo dell'ombra al tramonto è un po' a gradini; i calciatori non si scuriscono quando entrano in ombra. Mai visto su un telefono vero.
**Controlli toccati:** `prato-1671` misura il taglio dell'erba con l'ombra spenta nei due bracci (l'ombra tagliava il riquadro). Ultima corsa VERDE; la sua riga «disegni» è
instabile anche coi tre giri spenti (day 258 contro 212): conta i calciatori in quadro. `ombra-1691` è rosso anche coi tre giri spenti
(2 fotogrammi in volo, ne vuole 3): non è di questi giri.
**Memoria (`memoria-275`, partite di fila, corpi accesi):** all'avvio della 2ª partita 525 MB, contro 527 della 7.999.679 senza questi giri e 534 coi tre giri
spenti: la scena della partita precedente resta in memoria (2 scene, 33.898 oggetti contro 15.694) già nella versione online. Difetto non di questi giri,
segnalato al thread «Rendere il gioco più rapido». La prima stesura tratteneva in più una scena di servizio a partita: tolta.
`pelle-240`: visi verdi, il braccio `rosso630` non giudicato (nessun viso oltre la soglia): da rifare a parte.
