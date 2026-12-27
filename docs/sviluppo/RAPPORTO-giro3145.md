# Giro 3145 · PO-3372 (primo commit col numero 3132) — In ritiro e sul pullman della parata i capelli hanno il colore della figurina

**Come è venuto fuori.** Censimento di viso, mani e capelli di chi ha una figurina, in venti scene del banco, contro il ritratto. Fuori posto: i capelli di ritiro e parata.

**Difetto.** I castani chiari e i biondi uscivano ramati (un castano 67,47,31 era reso 120,57,36).

**Causa.** Le due scene all'aperto non avevano la taratura della chioma del giro 2230: i capelli prendevano intera la compensazione della pelle, che spinge il rosso.

**Correzione** (`src/16`, solo numeri nella tabella `C2230`, nessun programma grafico nuovo): terne per `ritiro-day`, `ritiro-dusk` e `parata`, per ruolo. Rosso `__CPM_NO_G3145`.

**Misura.** Rossore = rosso/verde reso diviso rosso/verde del ritratto, mediana delle chiome non nere (1 = stessa tinta):

| scena | prima | dopo |
|---|---|---|
| ritiro di giorno | 1,31 | 1,00 |
| ritiro al tramonto | 1,41 | 1,06 |
| pullman della parata | 1,33 | 1,01 |

**Guardiano** `npm run capelli-aperto-3145` (2 min 37 s, verde e rosso insieme, limite 1,18).

**Limiti.** Simone Leone (151,99,70) non cambia con la taratura e resta com'era; i capelli quasi neri restano più scuri del ritratto, come nelle altre scene.

**Controlli vicini:** verdi ritiro-viso-3073, ritiro-489, parata-figurine-2155, capelli-luce-2929, mappa-unica, check-src. Rosso `parata-vicina-2712` (parate del portiere, gi57: mano a 0,95 u contro 0,65): stessi numeri identici su main 760 senza questo lavoro, verde sulla 744, quindi non dipende da questo giro.

**Non girati:** gate, partita-vera, sentinelle, pelle-240, memoria.

Foto: `giro3145/prima-dopo.jpg` (ritiro di giorno, prima e dopo).
