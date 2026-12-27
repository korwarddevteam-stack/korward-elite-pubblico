# Giro 3195 · PO-3422 — il controllo dei bambini all'ingresso li giudica di nuovo tutti

`bambini-294` era rosso: giudicava 16 bambini su 22 e ne pretende 20. Nessun difetto nel gioco.

Causa: nella partita normale l'ingresso si chiude 2 secondi dopo l'ultimo arrivo, cioè quanto l'assestamento che il controllo aspetta prima di
leggere. Le ultime sei coppie non si potevano mai giudicare.

Riparazione: il controllo usa l'ingresso con l'inno (`__CPM_TIPO206 = 'europea'`), dove le squadre restano schierate 7 secondi in più. Arrivo e
fermata dei bambini passano dallo stesso codice. Le soglie non sono cambiate. I due bracci girano insieme: 3 min 47 s invece di 4 min 56 s, con
un'altra prova accesa in parallelo.

| | prima | ora |
|---|---|---|
| bambini giudicati | 16 | 22 |
| letture (verde) | 346 | 3.434 |
| spostamento, rotazione, gambe | 0 | 0 |
| posa calma, verde / rosso | 100% / 63% | 100% / 13% |

Il codice del gioco non è stato toccato. Provato solo `bambini-294`.

Guardati e non toccati, perché non sono difetti:
- mano dell'eroe nel cerchio dello spogliatoio: il salto cade nello stesso fotogramma dello stacco di camera;
- mani dell'autista del pullman: alla distanza dell'inquadratura vera non si nota differenza dal viso.
