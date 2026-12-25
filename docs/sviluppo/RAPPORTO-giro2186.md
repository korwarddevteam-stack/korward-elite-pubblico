# Giro 2186 · PO-2413 — La testa tonda («migliora tutti i dettagli 3D»)

**Che cosa si vedeva.** Di spalle e di lato la sagoma dei capelli (e delle teste rasate) era un poligono: nelle scene da vicino si contavano gli angoli. Il codino dei capelli raccolti era una pietra sfaccettata grigia.

**Causa misurata.** Sulla calotta la testa media ha lati fino a 36 mm (fino a 2,2 mm fra lato e curva vera), e il cranio del pacchetto ha scalini di 1-2 mm. L'icosfera del codino ha una normale per faccia.

**Correzione** (`src/16`, una volta per livello, al caricamento: 60-85 ms sul banco per la testa media):
- `_liscio2186`: i punti della calotta vanno sulla superficie media della testa fine (minimi quadrati, nessun restringimento), sfumando verso attaccatura e orecchie;
- `_gira2186`: i triangoli quasi senza area che si ribaltavano vengono girati col vicino;
- `_spezza2186`: si spezza solo il lato con freccia oltre soglia (0,3 mm testa media, 0,2 mm testa fine); vicino a orecchie e fessure del file non si tocca nulla;
- codino: normali mediate, colore vicino alla chioma.
Viso, orecchie, atlante e cottura non cambiano: impronte della cottura identiche su 103 figurine. Il tipo di capelli si legge ancora dalla geometria del file (`TESTE470.file2186`): nella prima stesura la figurina 125 passava da riccia a rasata.

| | prima | dopo |
|---|---|---|
| angolo fra facce vicine (99°), testa media | 62° | 15° |
| angolo fra facce vicine (99°), testa fine | 14,4° | 7,0° |
| triangoli testa media | 3.211 | 3.961 |
| triangoli testa fine | 9.084 | 9.378 |
| codino, scarto fra normali | 63° | 0° |

Costo: 750 triangoli in piu' per ogni corpo medio (6 % del corpo). La testa lontana (lod2) e' solo lisciata. Il peso in partita (budget-1631) non e' stato rigirato qui.

**Guardiano** `npm run tondo-2186` (circa 10 s), rosso `__CPM_NO_G2186`.

**Prove verdi:** tondo-2186, teste-470 (tutti i bracci), teste-488 (due bracci), teste-502, teste-568, visi-493 (due bracci), barba-589, basetta-620, pizzetto-667, nuca-2087, tempia-2089, ricci-2090, fili-2111, rasati-2112, tempia-2158, guance-2159, mandibola-2160, barba-bordo-2161, lod-testa-1749, collo-1795, maglia-1749, mappa-unica. volto-478 (due bracci).
**teste-502, prova C:** misura la grana dei riccioli VECCHI (gia' col 2090 spento); spegne anche il 2186, soglie intatte. Coi riccioli veri, di giorno, la grana della figurina 575 (resa/figurina) e' 2,27; senza questo giro, misurata oggi, 2,49.
**Rosso gia' prima:** attaccatura-414 di notte (rigirato sul commit precedente: rosso anche li', 6,8 punti su mister/new 0).
**Non girati:** gate, partita-vera, sentinelle, budget-1631.
