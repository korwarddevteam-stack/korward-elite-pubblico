# Giro 2762 · PO-2989 · Si tira da una distanza vera

**Nota di versione:** i tiri non partono più addosso al portiere: chi conclude calcia da 13-18 metri, con lo spazio per la rincorsa e per vedere il pallone volare.

## Richiesta
Antonio, 25/12: «Molto spesso i tiri sono ravvicinati al portiere e le conclusioni sono veramente poco naturali. La distanza così limitata, il tiro non avviene in maniera naturale e spesso c'è un errore. Dunque ti invito a rivedere un po' le distanze e rendere più naturali le conclusioni.»

## Misura (8 partite intere, 48 azioni)
| Azione | distanza dalla porta | dal portiere |
|---|---|---|
| Conduci palla al piede e tira | 8,4-10,8 | 4,7-6,9 |
| tiro del compagno su lancio | 8,1-9,2 | 4,2-5,2 |
| Controllo e tiro fermo | 8,8 | 8,0 |
| altri tiri di piede | 14-20 | 10-16 |
| colpi di testa | circa 13 | 9-10 |

Tre cause: la costruzione portava chi tira 16-24 metri avanti qualunque fosse la partenza; il compagno lanciato riceveva fino a 5,6 metri dalla linea; le occasioni in area del motore nascevano fino a 2 metri dalla linea.

## Cosa cambia
- `src/11` (`buildHLTimeline`): chi conclude di piede si ferma a 15-18 metri; passaggi e difensori saltati si accorciano nella stessa proporzione.
- `src/12`: il compagno lanciato riceve e tira a 14-15 metri.
- `src/04` (`indietro2762`): le occasioni in area nascono fra 15 e 18 metri.
- `src/15` (`_brainIn82`): l'esito legge ancora il punto del motore. **La percentuale di gol non cambia** (1200 azioni confrontate, differenza 0,000).
- Restano com'erano: colpi di testa, cross rifiniti sotto porta, ribattute, rigori, punizioni.

## Dopo
Stesse partite: tiro dell'eroe 8,4 → 18,0 metri; tiro del compagno 9,2 → 14,6 e 8,1 → 15,2. Sulle funzioni del gioco (400 occasioni, 1000 tiri): mediana 10,6 → 15,7, minimo 4,6 → 13,1.

## Guardiano
`npm run distanza-tiro-2762` (rosso `__CPM_NO_G2762`), circa 30 secondi. Riga della MAPPA di `src/12`.
Video: `giri/giro2762/prima-dopo.mp4`.
