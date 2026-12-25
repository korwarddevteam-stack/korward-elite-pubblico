# Giro 2493 (PO-2720) - Tiro e testa da vicino: niente mezzo schermo di prato, eroe mai tagliato dopo il tiro

Voce nuova (PO-2720): colpo di testa e tiro da vicino, l'eroe resta al centro del quadro; dopo il tiro sbagliato non finisce tagliato sul bordo.

## 1. Eroe in cima al quadro
- Visto: partita vera seme 122, quarto highlight (colpo di testa in corsa, murato). Per circa 0,8 s eroe e porta in cima allo schermo e sotto solo prato.
- Causa (src/12, blocco 1703/1804): con la camera bassa la porta non sta nel riquadro, l'ottica si apre fino a 1,4 volte e il limite del 15% di spalti inclina il quadro in giu'.
- Correzione: quando l'ottica si apre, la testa dell'eroe resta sotto 0,35 (prima fino a 0,8). Si entra in rampa sul primo 10% di apertura.
- Misura: seme 122, testa da 0,65-0,73 a 0,34. Banco gi39 terza azione: da 0,60 a 0,34.

## 2. Eroe tagliato dopo il tiro sbagliato
- Visto rifacendo corpo-tiro-2205: gi2, 5 fotogrammi (0,17 s) col corpo fino a 1,17 del bordo, gia' prima di questo giro.
- Causa: mentre la correzione del tiro si scioglie il finale gira gia' attorno all'eroe.
- Correzione: finito il volo del pallone, se l'eroe intero (0,8 u di lato) uscirebbe dal quadro la camera ruota quanto basta. gi2: 0 fotogrammi tagliati, massimo 0,94, in due corse su due; il passo laterale massimo per fotogramma non cambia (0,16).

Rosso unico: `__CPM_NO_G2493`. Guardiano: `npm run testa-prato-2493` (verde sotto 0,42, rosso sopra 0,52). La seconda parte e' tenuta da `corpo-tiro-2205`.
Il braccio rosso di `tiro-lontano-2492` spegne anche il 2493 (altrimenti la testa resta bassa lo stesso); soglie invariate.

Costo: qualche conto per fotogramma, solo dopo il tiro. Nessun disegno in piu'.
Verdi: testa-prato-2493, corpo-tiro-2205, quadro-tiro-1804, tiro-largo-1805, arrivo-tiro-1809, scatto-1860, fallita-1803, tiro-lontano-2492, volo-1703, mappa-unica. Gate completo non girato: lo fa il treno.

`volo-1703` era rosso sul caso «tiro da vicino» nel braccio rosso, dove questo giro non agisce (il blocco 1703 e' spento): il giro 2253 aveva cambiato la scena del seme 2. Ora il 2253 e' spento nei due bracci e il caso torna a separare (13 fotogrammi fuori contro 0). Soglie invariate.
