# Giro 2113 · PO-2340 · Le dita dei compagni e dello staff

Richiesta: «migliora tutti i dettagli 3D» (Antonio, 24/12).

**Difetto.** Nei corpi medio e leggero (compagni, avversari, staff) a mano chiusa o semichiusa le dita diventavano schegge a punta, «artigli». L'eroe era a posto.

**Causa misurata.** Le mani dei due corpi erano state alleggerite guardando solo la mano aperta: spariti gli anelli delle nocche, piegando le dita (le clip le piegano di 90-175 gradi) la pelle si accartocciava. In piu' qualche punto era legato al dito vicino.

**Correzione.** Solo nei file dei modelli, nessuna riga del gioco: `tools/mani-2113/rifai.mjs` rifa' le braccia dei corpi medio e leggero da quella dell'eroe, tenendo conto della mano chiusa. Nel corpo medio falangi e polso sono quelli dell'eroe, punto per punto. Repo dei modelli, stesso numero di giro.

**Misure** (`npm run dita-2113`): distanza dalla mano dell'eroe a pugno chiuso, corpo medio 2,31 -> 0,00 mm, corpo leggero 4,65 -> 2,12 mm; punti legati al dito sbagliato 1 per livello -> 0. Il rosso si provoca in pagina.

**Peso.** Per corpo +600 triangoli il medio, +114 il leggero. File: +31 KB lod0, +30 KB lod1, +8 KB lod2. Fluidita' in partita non misurata (budget-1631 lasciato al treno).

**Controlli riparati (non il gioco).**
- `polsino-2022`: col polso fitto i denti non si formano piu' nemmeno col rosso, che ora si provoca col polso rado del corpo leggero. Il verde ha in piu' un tetto suo, 0,14 mm (misurato 0,12).
- `polsini-1105`: era gia' rosso prima (il braccio rosso misurava 0,042 contro 0,06 richiesti). Leggeva solo i triangoli fra avambraccio e polso e scartava quelli del palmo. Ora li legge e conta solo il bordo fra manica e pelle: modelli vecchi 0,043, nuovi 0,042, rosso 0,32. Soglie non toccate.

**Prove.** Verdi: dita-2113, polsino-2022, polsini-1105, polsino-1836, manica-1843, collo-verso-2023, orlo-1793, guanti-1792, guanti-201, mani-parata-1680, mappa-unica. `mani-1876` rosso: il verde passa (3), e' il suo braccio rosso che non separa (7 contro 16); coi modelli vecchi e' uguale (8).

**Non girati:** gate completo, partita-vera, sentinelle, budget-1631, spalle-146.

Foto: `giro2113-prima-dopo.jpg` (sopra lo spogliatoio in festa, sotto il pugno al banco).
