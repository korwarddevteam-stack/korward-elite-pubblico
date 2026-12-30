# Giro 3891 · PO-4118 — Tasti che scattano al primo tocco

Antonio, 30/12: «molto spesso sulle schermate devo premere due volte per farlo scattare, puoi fare una verifica anche tu».

- **Causa misurata, solo col dito.** La protezione dal doppio tocco (giro 1935, src/19) scartava ogni tocco dato entro 1 s sullo stesso punto se
  il tasto era cambiato, quindi anche quelli voluti. Sonda `tocchi-vuoto-3891.mjs` (384x758, 7.999.820): «Crea il tuo calciatore» → «Avanti» a 632 ms,
  «Firmo l'accordo» → «Vai alla cena» a 520, suono, velocità 1× → 1,5× → 2× fino a 981, «Salienti» ↔ «Torna al campo» fino a 739. In partita 13 tocchi
  persi su 80. Col mouse del PC: 0 su 228 nelle tre prove valide prima della correzione.
- **Correzione.** Conta da quanto il tasto nuovo si vede sotto il dito, non il tempo dal tocco prima: meno di 250 ms (o non ancora disegnato, anche col
  telefono occupato oltre il secondo) = tocco cieco, si scarta; altrimenti vale. Gli interruttori (`aria-pressed`, `aria-expanded`, `data-ripeti3891`) si
  ribattono subito. «Vai al bilancio della stagione» chiede 700 ms (`data-calma3891`): salta i premi, che non tornano. Pre-partita e tasto Salienti
  (`ATTESA2985`): da 700 a 350 ms.
- **Rosso** `__CPM_NO_G3891`. Guardiano `npm run tocchi-3891` (riga MAPPA di src/19).
- **Girati verdi:** tocchi-3891 (verde e rosso), doppio-1935 (verde e rosso), sparito-1938 verde, mappa-unica, test:logic, design-system, save-compat,
  career-critical; tocco-doppio-2985 (verde e rosso) prima dell'ultima taratura 350 → 250 di src/19, che non lo riguarda.
- **Rossi anche su main 820, non toccati:** tocco-213 (stesse 10 voci), sparito-1938 braccio rosso («NON CADE»).
- **Non girati:** gate completo, partita-vera. Telefono vero non misurato.
