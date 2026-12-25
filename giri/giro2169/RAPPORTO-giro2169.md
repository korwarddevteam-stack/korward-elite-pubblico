# Giro 2169 · PO-2396 — censimento degli scatti negli highlights dopo il giro 2168 (solo rapporto)

Sonda: partita vera senza banco (salvataggio del banco v2, tocchi veri, corpi accesi, processore x2), involucro su requestAnimationFrame
(JS per fotogramma, fase da `__CPM_FASE496`), profilo CPU di 150-200 s di gioco, istantanea della cottura delle teste ogni 10 s. Sonda in
/tmp (non nel repo), base 7.999.699 + giri 2167 e 2168.

## Fotogrammi per fase (JS dentro requestAnimationFrame)

| fase | fotogrammi | JS mediana | p90 | massimo |
|---|---|---|---|---|
| playing (campo 2D) | 4.305 | 4 ms | 5 ms | 103 ms |
| hl_intro | 8 | 46 ms | 289 ms | 289 ms |
| hl_choose | 9 | 38 ms | 76 ms | 76 ms |
| hl_result | 45 | 39 ms | 61 ms | 87 ms |

Dentro gli highlights i fotogrammi sono regolari: nessuno sopra 3 volte la mediana, salvo **il primo fotogramma del primo highlight
(289 ms, poi 1,5 s fino al successivo)**. Il profilo lo divide così:
- disegno con compilazione dei programmi grafici ancora freddi (`getProgramParameter`, caricamento delle uniform): ~146 ms. È la classe
  già misurata nei giri 1467-1469 (attese della scheda grafica simulata), non giudicabile dal banco;
- misura del passo delle clip di corsa nuove (`_passoNaturale7`, `_profilo76`): ~45 ms. Non anticipata: la cache è per clip e il primo corpo
  che la chiede decide il valore, quindi calcolarla prima con un altro corpo cambierebbe di poco il passo (pose e tempi non identici);
- regola delle spalle e del gomito su tutti i corpi alla prima posa (`_spalle146`, `_gomito1875`): ~30 ms.

## Il carico continuo: la cottura delle teste

Non è uno scatto ma pesa su tutti i fotogrammi: la cottura dei volti (`_cuoci470g` in coda, `_msg534`) gira per tutta la partita.
Istantanee: 1 testa cotta a inizio gioco, 16 dopo 140 s, una ogni ~10 s; 30 s di JS di cottura in 140 s di gioco a processore x2 (circa
2 s per testa). Nel profilo, su 19,8 s di cottura: corpo di `_cuoci470g` 5,6 s, `M.cop` 3,4 s, `quanto` 1,6 s, `_ciocche474` 1,4 s,
`_tempia2158` 1,4 s, `_n470` 1,1 s. Negli highlights la fetta è già 8 ms (giro 508), quindi non fa fotogrammi lunghi, ma sul telefono
toglie tempo al disegno finché le teste non sono tutte pronte.

Non toccata: il codice dei volti è in lavoro in questi giorni (giri 2112, 2158-2161) e una cottura più rapida va fatta a volti identici
bit per bit (come il giro 937), coordinandosi con chi la sta cambiando. Proposta al coordinatore.

Non confermato sul telefono.
