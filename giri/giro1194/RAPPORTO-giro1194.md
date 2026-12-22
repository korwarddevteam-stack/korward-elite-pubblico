# Giro 1194 · PO-1420 — serata-261, «testa davanti alle spalle» (braccio B)

Richiesta (coordinatore 21/12 22:54): serata-261 è rosso già prima del giro 1179 (nuca 0,0051 contro soglia 0,005). Va verificato se lo è ancora e se il difetto è nella scena o nel controllo, senza alzare la soglia solo per farlo passare.

## È ancora rosso?
Sì. `CPM_MISURE=B node serata-261.mjs` sul ramo (main 7.999.515 + giri 1186/1193) dà:
- verde: nuca mediana dell'eroe 0,0056 (campioni 0,0042 · 0,0053 · 0,0061), pro 0,016-0,025, deriva 0,0001. Solo la nuca è oltre la soglia;
- rosso (`__CPM_NO_G261`): nuca 0,0206, pro fino a −0,0023, deriva 0,0134, cioè il difetto del giro 261 si vede ancora tutto.

## Da quando?
Ho rimesso in pagina l'HTML di versioni vecchie (stesso banco e stessi modelli) e misurato solo il braccio verde B:

| Versione | Commit | Nuca |
|---|---|---|
| 7.999.413 | 988597f8 | 0,0053 |
| 7.999.441 | 23f526c7 | 0,0059 |
| 7.999.497 | 8f43edca | 0,0056 |

Il valore sta già sul limite dalla versione più vecchia di questo repo. Nessun giro di questa settimana l'ha spostato, e il 1179 non c'entra.

Il treno del 18/12 l'aveva verde sul runner: lì cadono altri tre momenti.

La storia più vecchia della 413 sta nell'archivio privato, che è un clone superficiale, quindi non l'ho bisecata. Rispetto al giro 261 (verde −0,007, rosso +0,010) entrambi i bracci sono saliti dello stesso +0,011-0,012. È uno spostamento comune a tutto il corpo dell'eroe, non la regola del giro 261, che continua a separare verde e rosso di 0,015.

## Scena o controllo?
Sonda `_p1194.mjs` (non committata): 14 momenti, uno ogni 1,3 s di scena, sullo stesso percorso di spalle-146.
- La nuca **oscilla** fra 0,0035 e 0,0062 con il periodo del respiro della posa (`vita` in src/16: `spine_03` ruota di ±1,2° con `res`). Non deriva: primo e ultimo valore sono 0,0053 e 0,0042, e pro resta fisso a 0,0176 ± 0,0002.
- La media è 0,0049, cioè la postura dell'eroe sta esattamente sulla soglia.
- Il controllo prende la mediana di 3 momenti di quell'onda, quindi è una moneta: verde o rosso a seconda di dove cadono i campioni. spalle-146, con lo stesso metro sulla stessa scena, stanotte ha dato 0,0048 (verde) sulla presentazione.

A schermo (foto di profilo `tests/visual/out/g146/misura261-presentazione-provino1.png`) l'eroe sta dritto. 0,005·H sono circa 9 mm di testa in avanti, mentre la gobba del giro 146 era 0,0146 con le spalle arretrate.

**Conclusione:** non c'è un difetto visibile e la regola del giro 261 funziona. La scena però sta sul confine della soglia del giro 146b per uno spostamento più vecchio della versione 413, e il controllo campiona troppo poco per decidere stabilmente. Non ho toccato né la scena né la soglia.

## Scelta da fare (per Antonio o per il treno, di giorno)
1. **(consigliata)** Riportare la testa dell'eroe in asse nella posa ferma: una piccola correzione del collo nella base della posa (`vita`, src/16), riscritta in assoluto a ogni fotogramma come vuole l'invariante 261, fino a nuca media ≤ 0. Si rifà la foto di profilo e si rigirano spalle-146, serata-261 e presentazione-142.
2. Mettere serata-261 B fra i rossi dichiarati, con questo rapporto come causa.
3. Far misurare al controllo la media su un'onda intera (9-14 momenti) invece della mediana di 3. Da sola non basta: la media è 0,0049, ancora sul confine.

## Cosa non ho girato
Bracci A e C di serata-261 (non toccati da nessuna modifica). spalle-146 completo: verde sulla presentazione, rosso sulla panchina («spalle alte», «nuca 0,009», «linea storta 13°»). Quei rossi sono di un'altra scena e non c'entrano con questa voce.
