# Giro 1631 — bilancio grafico degli highlights: base misurata e guardiano con i tetti

Richiesta (coordinatore 24/12 notte): Antonio chiede stadi più belli e highlights «WOW»; misurare ora la base su main e dare ai
due thread grafici un guardiano con un tetto. Nessuna modifica al gioco: solo guardiano e base.

## Come si misura (`npm run budget-1631`, ~5 min)
Banco (Chrome 158), telefono 412x915, corpi accesi, processore rallentato x4. Tre condizioni su pagina nuova: giorno sereno,
notte serena, notte con pioggia. Due scene: gi14 punizione dalla fascia, gi50 tiro. Per ogni scena:
- **scelta** (timer della scelta fermo, `__CPM_NO_ESIT2112`), 5 s: disegni e triangoli per fotogramma (somma di tutti i render del
  fotogramma, ombre comprese), JS per fotogramma (mediana e 90°), programmi, trame vive (numero e MB stimati), memoria JS dopo GC;
- **conclusione** con esito riuscito forzato, tutta la fase hl_result: disegni, triangoli, JS;
- MB scaricati in rete dall'apertura.

## Base su main 7.999.667 (massimo di tre misure)

| | gi14 scelta | gi14 conclusione | gi50 scelta | gi50 conclusione |
|---|---|---|---|---|
| disegni per fotogramma | 238-241 | 247-259 | 118-122 | 126-137 |
| triangoli per fotogramma | 156-162 mila | 153-166 mila | 39-48 mila | 60-68 mila |
| JS per fotogramma (mediana) | 47-63 ms | 48-64 ms | 31-43 ms | 41-56 ms |

Trame 367-371 (~123 MB stimati), programmi 49-53 (la pioggia ne aggiunge 4), memoria JS 181-186 MB, scaricati 28,9 MB.
Disegni e triangoli sono stabili fra misure (±2%); il JS balla del 20-30% fra una misura e l'altra.

Tetti (`tests/visual/tetti-1631.json`): base × 1,15 per disegni, triangoli, programmi, trame, memoria; × 1,10 sul peso scaricato;
× 1,30/1,35 sul JS della scelta; × 1,25 disegni e triangoli della conclusione, × 1,35/1,40 il suo JS.

## Prova
- Verde sul codice del ramo: 6 scene sotto i tetti.
- Rosso (`CPM_ROSSO1631=1`): 400 cubi con ombra e una trama 2048 davanti alla camera (un effetto caro dimenticato acceso):
  disegni 238 → 638, JS mediana 51,6 → 96,6 ms, trame +21 MB: bocciato.
- Prima stesura bocciata da me: la scelta si chiudeva da sola a metà misura (disegni di gi50 da 149 a 233 fra due giri). Ora il
  timer è fermo e la conclusione si misura a parte.

## Per i thread grafici
Un effetto nuovo deve stare sotto i tetti. Se ne serve uno più alto, lo si dice con la misura (rifare la base con
`CPM_MISURA1631=1` e scrivere il perché), mai in silenzio. Gli effetti cari passano da `effetto1632('caro')` (giro 1632).
Non confermato sul telefono: il banco disegna con la grafica simulata.
