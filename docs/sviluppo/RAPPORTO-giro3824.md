# Giro 3824 (PO-4051): davanti al solo portiere nessun difensore mura il tiro

- **Difetto**: in «Solo davanti al portiere!» un tiro sbagliato poteva finire «Murato dalla difesa». Il pallone tornava indietro senza che nessuno lo toccasse.
- **Misura** (tiro murato, partenza fissa): il difensore più vicino è a 8,5 u, il muro nel 3D nasce a 2,2 u dall'eroe. Le altre otto scene che
  il censimento a scene concatenate dava «a vuoto», da sole e con partenza fissa, hanno tutte il tocco sul corpo.
- **Tentativo scartato**: far correre un difensore sulla linea del tiro. Non fa in tempo.
- **Correzione**: nelle scene di uno contro uno il tiro sbagliato dato per murato diventa parato. Resta sbagliato, le probabilità di gol non cambiano.
  Riquadro, cronaca, 3D e motore leggono lo stesso esito. Rosso `__CPM_NO_G3824`.
- **Guardiano**: `npm run solo-portiere-3824`. Verde: gi0 e gi10 parate col pallone a 0,1 u dal portiere, gi141 (tiro da fuori) resta murata. Rosso: gi0 «Murato dalla difesa».
