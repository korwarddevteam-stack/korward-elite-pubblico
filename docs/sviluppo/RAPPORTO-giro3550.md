# Giro 3550 · PO-3777 — meno conti sulle ossa in ogni fotogramma delle scene 3D

Richiesta di Antonio, 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D».

## Che cosa succedeva
Le regole che correggono la posa a ogni fotogramma (respiro, mani sulle cosce, pollice, sguardo, piedi a terra) ricalcolavano ogni volta la posizione
di TUTTE le ossa del corpo per leggerne una o due. Censimento di 60 scene (banco, processore pieno, lavoro del codice per fotogramma, mediana):
ritiro 36,6 ms · parata 17,1 · giro d'onore 17,1 · Natale 15,2 · scuola 13,5 · festa del club piccolo 13,3.

## Correzione (src/16)
Dentro una regola si gela l'antenato comune (`_gel1958`) e si aggiorna solo la catena che si legge; il corpo intero si aggiorna una volta alla fine.
Toccate: `_respira2224`, `_segueCoscia2442`, `_pollice2775`, `_sguardo891`, i piedi a terra di Natale/giro d'onore e dello spogliatoio.
Rosso: `__CPM_NO_G3550`.

## Misure (stesse scene, stesso orologio finto, verde contro rosso)
| scena | conti per fotogramma | tempo mediano del codice |
|---|---|---|
| Natale | 29.939 → 15.186 | 9,0 → 6,0 ms |
| spogliatoio | 15.861 → 10.061 | 5,8 → 5,1 ms |
| sconfitta | 15.008 → 8.503 | 16,6 → 12,4 ms (computer carico) |
| firma | 9.827 → 4.242 | nel rumore |
| ufficio | 2.600 → 1.507 | nel rumore |
| festa del club piccolo | 10.313 → 9.517 | nel rumore |
| intervista | 3.810 → 3.346 | nel rumore |

Pose: differenza massima fra le ossa dei due bracci 3e-15 (zero macchina). L'intervista non e' giudicabile cosi': anche due bracci uguali
differiscono di 4-5 millimetri (la scena non e' ripetibile), quindi li' l'identita' non e' provata.
Telefono vero: non misurato.

## Guardiano
`npm run conti-ossa-3550` (riga src/16 della mappa, ~1 minuto): Natale e spogliatoio, ossa identiche, conti ≤ 75% del rosso, regole davvero usate.

## Provato e scartato
- Ricordare le matrici gia' calcolate per tutti gli oggetti: salta il 73-79% dei conti ma il tempo non scende.
- Accorciare ancora la preparazione: 3-4 secondi su 5-8 sono la scheda grafica simulata del banco. La chiusura ridà la Home in circa 50 ms.

## Controlli girati
Verdi: conti-ossa-3550, discesa-mani-3488, mani-cosce-1884, fluidita-2224, testa-scatti-3148, mano-coscia-3314, sguardo-891, gelo-1958, design-system,
test:logic, mappa-unica, mani-firma-1882, dita-firma-1883, penna-firma-1819, suola-1794, suola-1072, spogliatoio-879, gesti-sguardi-992.
- naturale-2629: rosso due volte su tre a computer carico (scene troppo brevi per il banco), verde alla terza. Col 3550 spento ha rossi simili: instabile, non riparato qui.
- suola-1415 (partita): rosso «impronte diverse» anche col 3550 spento, tre volte su tre. Gia' cosi' prima di questo giro, causa non cercata.
- spogliatoio-854: rosso sulla pelle (12,1 su 12) gia' prima di questo giro, vedi 3549.
Non girati: gate completo, partita-vera, sentinelle, spalle-146, pelle-240, career-critical (al treno).
