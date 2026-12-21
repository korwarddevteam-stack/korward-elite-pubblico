# Giro 1113 · PO-1344 (provvisorio) · rossi noti del runner non riprodotti sul banco

Nessuna correzione (No Blind Fix): sul banco questi guardiani sono verdi, e il riepilogo del treno non porta abbastanza per capire il runner.

## ellisse-334
- Runner: «gi44: non giudicato (solo 0 corpi in attesa attiva, minimo 4) / gi60: … 1 corpo».
- Banco: ✅ VERDE (verde 0% sotto 0,5 u/s su 9678 campioni, rosso 20,9%). Con CPU ×3 (`CPM_CPU_LENTO=3`): gi44 9 corpi, gi60 11 corpi in
  attesa, 67-76 fotogrammi in 8 s, 0% fermi. Lo zero del runner non è un effetto della lentezza della CPU: forse i corpi non sono
  pronti (GLB) quando si apre la finestra. Serve la riga intera del runner (corpi pronti, fase) per andare avanti.

## walkout-fermi-197
- Runner: «CIECO — copertura 1, corpi 23, fotogrammi 199 (verde) · 201 (rosso)», minimo 200 fotogrammi (giro 331).
- Il tempo di scena per fotogramma ha un tetto di 0,1 s: su una macchina lenta ogni fotogramma tocca il tetto e l'ingresso, tolti gli
  stacchi di montaggio, dà ~200 fotogrammi, il minimo stesso. È un limite dello strumento sul runner, non del gioco. NON abbassato
  (regola sulle soglie): da decidere col treno se il minimo deve dipendere dal tetto del passo (fotogrammi ≥ tempo guardato / 0,1 × 0,9)
  oppure se il guardiano deve usare il passo alterno del giro 503 (`__CPM_DTALT503`), che rende il conto uguale su ogni macchina.
