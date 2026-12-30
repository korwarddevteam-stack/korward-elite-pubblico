# Giro 3836 (PO-4063) · La sala della riunione tecnica si monta a pezzi

**Causa (misurata).** Dopo «Continua» la Home prepara da sola la riunione tecnica. Vestiti e corpi erano gia' a pezzi, la sala no: contesto grafico, pareti, tavoli, sedie e unione dei pezzi in un colpo solo (profilo a CPU x4: 430 e 557 ms attribuiti al montaggio della scena).

**Correzione (src/16).** `StaffStage2576` da' a `_useScena3474` un montaggio `function*`: si ferma dopo il contesto, prima dell'ambiente, fra un gruppo di arredi e l'altro (`AMB2576.riunione` generatore), prima e dopo l'unione, dopo le ombre. Aperta dal tocco si monta in un colpo come prima. Interruttore `__CPM_NO_G3836`, testimone `__CPM_M3836` (durata di ogni passo).

**Misure.**
- Banco: 21 passi invece di 1; passo piu' lungo 30-47 ms contro 107-141 (il primo passo e' il contesto grafico, che non si divide). 25 oggetti fermi identici per nome, posto, forma e colore.
- Sito costruito, CPU x4, 6 aperture per parte, con altri controlli in corso sulla macchina: fra 4,0 e 5,0 s da «Continua» il fermo c'era in 4 aperture su 6 (204-345 ms); adesso al massimo 180 ms. Fuori da quella finestra i due bracci non si distinguono dal rumore.
- Non misurato su un telefono.

**Guardiano.** `npm run sala-3836` (passi, passo piu' lungo, stessi oggetti); `CPM_ROSSO=1` fa cadere passi e durata.

**Catena dei giri 3827-3829 e 3836 (sopra la 819): 41 su 41 verdi**, `riunione-2789` al secondo tentativo (misure in corso sulla stessa macchina; da sola la parte N e' verde 3 volte su 3).
