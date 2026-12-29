# Giro 3745 · PO-3972: una scena preparata dietro la Home è muta

**Trovato** controllando il giro 3744. Ogni scena accende il suo ambiente e il suo tema quando si monta. Dal giro 3441 le scene si montano in anticipo dietro la Home, quindi quei suoni partivano prima che la scena si aprisse. L'ambiente di una scena, per come è scritto, spegne intanto il sottofondo della carriera.

**Prova.** Accensioni contate sul gioco vero, dietro la Home: sorteggio «sala»; scelta del preparatore «palestra» e «bonghi». Dopo: nessuna.

**Correzione** (src/09, src/16). Chi monta una scena dietro la Home la dichiara nascosta; i due ganci del suono non accendono niente finché la scena non si apre. Vale per tutte le scene, senza toccarle una per una. Rosso `__CPM_NO_G3745`.

**Regola.** Una scena nuova usa `useAmbiente3494` / `useTema2696` / `useScena3513` e non pensa ad altro. Chi chiama `AudioMgr` a mano dentro una scena deve controllare da sé se è dietro (`_attesa3441`).

**Guardiano** `npm run muta-dietro-3745`: dietro niente suoni, aperta ambiente e tema accesi, chiusa silenzio.

**Verdi:** audio-161, regia-3493, pronta-3492, pronta-3504, pronta-3525, pronta-3506, pronta-3466, pullman-3686, due-scene-3678, sorteggio-pronto-3744, mister-cerca-3743, sala-chiave-3742, design-system, test:logic, mappa-unica. regia-3493 e pronta-3492 erano cadute al primo giro, insieme e col banco carico; rifatte da sole passano.
