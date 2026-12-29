# Giro 3704 / PO-3931 — scene gia' aperte: quanto pesano (solo misure, gioco invariato)

Domanda: dopo l'apertura, quali scene fuori partita costano di piu' a ogni immagine, e si puo' togliere lavoro?

## Misura
Banco: CPU x2, scheda grafica simulata, tempo del solo codice per immagine (mediana / 95%). Telefono vero non misurato.

| Scena | ms per immagine | disegni |
|---|---|---|
| parata | 44 / 89 | 303 |
| ritiro | 37 / 72 | 155 |
| presentazione | 20 / 35 | 96 |
| autografi | 20 / 39 | 115 |
| spogliatoio | 17 / 34 | - |
| tutte le altre | 3-14 | - |

## Prove scartate
1. **Ritiro: niente posa per chi e' fuori dal quadro.** Il profilo dava alle spalle il 20-22% del tempo, e si posano fino a 32 persone con 9 disegnate. Saltate 31% (campo), 15% (arrivo), 14% (partitella), 0% (mister) delle pose. Tempo medio con/senza: campo 36-41 / 36-39 ms, corsa 36 / 36, arrivo 47 / 44, mister 34 / 33, partitella 39 / 45 (una sola coppia). Guadagno dentro il rumore: non vale il rischio di una posa vecchia quando la camera stacca.
2. **Parata: togliere un gruppo per volta** (pubblico, tifosi 3D, bandiere e sciarpe, oggetti piccoli), due giri. Le medie vanno da 34 a 68 ms e seguono il numero di disegni inquadrati in quel momento, non il gruppo tolto; la scena senza togliere niente fa 39-42. La camera si muove, quindi la prova esclude solo un colpevole grosso, non un guadagno di pochi ms.

## Non provato
Unire i 7 pezzi di ogni persona in meno disegni: toccherebbe materiali e aspetto di tutti i corpi. Rimandato, fuori dal periodo di sole correzioni.
