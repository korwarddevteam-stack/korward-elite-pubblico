# Giro 4135 · PO-4362 · Due feste nuove nello spogliatoio: la mischia e il presidente

Richieste di Antonio, 1/1/2027: «Ripetitiva la scena del secchio in testa. Genera nuovi festeggiamenti negli spogliatoi»; «non deve essere una recita, tutti ordinati e composti ma festeggiamenti di squadra. Occhio al movimento degli arti e le mani non devono attraversare gli oggetti»; «dopo un gran vittoria magari il presidente o il direttore sportivo va negli spogliatoi a congratularsi». Sulle braccia della prima stesura: «sono tutte storte, attraversano l'uno il corpo dell'altro». Sulla seconda: «Vanno bene» (19:30 di Roma).

Sostituisce il giro 4134: i balli sono stati bocciati e non ne resta codice (tolta anche `AudioMgr.battuta882`).

**Le feste.** «mischia»: chi ha segnato e due compagni si abbracciano saltando, gli altri intorno cantano coi pugni. «presidente»: entra a stringere la mano a chi ha segnato; solo dopo coppa, derby o 3 gol di scarto. Il secchio resta raro (4133).

**Movimenti.** Registrati da persone vere, archivio CMU. File `assets/mocap-cmu/spogliatoio.glb`, SOLO nel repo privato degli asset (ramo `claude/project-thread-vp2tjs`, commit c2bfebd): i due rami vanno uniti insieme. Se il file manca si fa il «cerchio». Script `tools/mocap-4063/festa.py` e `spog.py`.

**Causa delle braccia storte.** I gomiti delle riprese, portati sui nostri corpi, uscivano dal piano della cerniera, e le mani erano messe a occhio. Ora `braccio35` posa ogni mano dell'abbraccio e della stretta nei limiti umani, `RIS35` rimette i gomiti sulla cerniera, `GIACCA35` tiene le braccia del presidente fuori dalla giacca.

**Guardiano** `npm run feste-nuove-4135`, riga src/16 della MAPPA. Misura la PELLE, non le ossa (`pelle-4135.mjs`). Nessun avambraccio dentro un busto, proprio o altrui, per piu' di un quinto dei fotogrammi; l'abbraccio si misura anche quando segna un compagno; mani del marcatore appoggiate ai compagni per almeno meta' dell'abbraccio; gomiti sulla cerniera; scena fino alla foto; ripiego; rotazione. Rossi `__CPM_NO_BRACCIO35`, `__CPM_NO_GIACCA35`, `__CPM_NO_G4135`.

- Avambraccio sinistro del marcatore nella schiena del compagno: nella posa vista da Antonio 10 fotogrammi su 48 (8 se segna un compagno), fino a 7,3 cm. Gomito un poco piu' alto, mano spostata di 1-3 cm: 0 su 48 in entrambi i casi. Nel confronto coi fotogrammi del video approvato la posa non cambia a occhio. La soglia allargata nel commit 07153e82b e' tornata quella stretta.
- La mano sinistra risulta dentro la spalla del compagno fino a 7,6 cm in tutti i fotogrammi: guardata da vicino, davanti e dietro, e' posata sulla spalla con le dita visibili. La sonda non giudica le mani.
- `__CPM_NO_RIS35` da solo non accende il guardiano: nessun rosso prova quella parte.

**Misure.** 40 vittorie di misura: mischia 13, presidente 0. 40 gran vittorie: 9 e 9.

**Errore trovato e corretto prima della consegna.** Nelle bozze 6429a99a e precedenti una variabile tolta (`po`) fermava con un errore le altre scene dello spogliatoio. Lo ha visto `scene-spogliatoio`; non usare quei commit.

**Prove verdi** sul codice finale: feste-nuove-4135, scene-spogliatoio, secchio-raro-4133, mappa-unica, tema-unico, design-system, test:logic, save-compat, asset-pubblici, spogliatoio-854, uscita-3959. `spogliatoio-879` e `festa-882` rossi con tre prove insieme, poi verdi nel braccio verde rifatto (festa-882 anche sulla partita vera), come la base.

**Non girati:** gate completo, career-critical, partita-vera, prove su un telefono vero.

**Per il treno.** Aggiungere «spogliatoio» alla riga CMU di `docs/governo/CREDITI-fonti.md`. Esce dopo il rilascio di produzione.
