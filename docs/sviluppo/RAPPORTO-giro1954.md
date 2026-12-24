# Giro 1954 · PO-2181 — oggetti nascosti che non servono mai (solo rapporto)

Thread «Rendere più fluida la partita». Domanda del coordinatore: «gli oggetti che in quella partita non servono mai si possono non
creare affatto? Vale anche per memoria e preparazione prima del fischio». Nessuna modifica al gioco.

## Misura usata
Percorso vero (come `programmi-vera-1634`: pre-partita, formazioni, «Ingresso in campo», highlight risolti), corpi accesi, 412x915,
CPU x2. Ogni 4 fotogrammi disegnati: per ogni figlio della scena, se è visibile e con quale fase. A fine corsa, per ogni gruppo, le
geometrie e le trame che usa SOLO lui (memoria che si libererebbe togliendolo; quelle condivise coi giocatori no). Due corse con 4
highlight, una con 2. Il banco (`apriPartita780`) salta formazioni e ingresso e dava 79 gruppi «mai visti»: sul percorso vero no.

## Risultato
| gruppi | oggetti l'uno | visti in | memoria propria (geometrie + trame) |
|---|---|---|---|
| 22 bimbi dell'ingresso | 85 | walkout | 0,0 + 0,1 MB in tutto |
| 12-16 panchina | 85 | formazioni, walkout | 0,0 + 0,1 MB |
| mister e vice | 85 | formazioni, walkout | (dentro le righe sopra) |
| 14-21 procedurali di riserva | 34 | mai | 1,0 + 1,2 MB |
| 17-21 procedurali di riserva | 13 | mai (o solo walkout) | 0,5-0,9 MB |
| 1+1 piccoli | 35 / 11 | mai | 0,3 + 0,4 MB |

I corpi dei giocatori in campo compaiono tutti, prima o poi, negli highlight (con 2 highlight 14 sembrano «solo ingresso», con 4 molti
meno: non si possono togliere).

## Conclusione
- Dopo il fischio i gruppi nascosti non costano più niente per fotogramma (giro 1950: niente matrici, niente disegno).
- Liberarli dopo l'ingresso renderebbe **circa 3 MB** su ~290-320 MB di partita: i bimbi e la panchina condividono modelli e trame
  coi giocatori. Non vale il rischio (scene dopo la partita, premiazione e festa riusano panchina e mister).
- Non crearli affatto: i procedurali di riserva guidano posizione e logica (rete di sicurezza del 5.46), gli altri servono
  nell'ingresso. Nessun guadagno sulla preparazione da qui.
Voce chiusa senza modifiche.

## Blocchi da 300-550 ms nelle conclusioni (partita intera del giro 1952): erano il banco
Percorso vero, CPU x1, 4 highlight: buchi fra due fotogrammi oltre 150 ms dopo il fischio **5**, il più lungo **183 ms** (hl_move),
gli altri 167 ms (hl_intro, hl_result), con 0 programmi compilati e trame piccole (4-6 caricamenti, ~0 MB). Sul banco senza scheda
grafica un fotogramma degli highlight dura 67-83 ms: sono due fotogrammi, non blocchi. I 550/300 ms della partita del 1952 venivano dal
percorso del banco (`apriPartita780`, corpi ancora in costruzione nel primo highlight). Nessuna correzione.
