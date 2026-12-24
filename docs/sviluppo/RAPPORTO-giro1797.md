# Giro 1797 · PO-2024 — Il pallone di gara anche fuori dalla partita

Richiesta di Antonio (24/12): «migliora tutti i dettagli 3D».

**Prima**: spot, scuola calcio, ritiro, spogliatoio, firma, bordo campo e video iniziale avevano ognuno un pallone bianco a macchie nere sfocate, schiacciate a clessidra verso i poli della sfera (`giro1797-palloni.jpg`, sopra prima, sotto dopo).

**Dopo**: lo stesso pallone della partita, sei pannelli con cuciture nette e accento verde acqua. Il disegno si calcola una volta sola (`_pallaTex1797`, src/11) e la tela è condivisa da tutte le scene. Sfere un po' più tonde per i palloni singoli; nessuna chiamata di disegno in più.

**Controlli**
- nuovo `palloni-1797` (sette scene, circa 35 secondi), verde e rosso (`__CPM_NO_G1797`) come attesi, nella MAPPA
- verdi: spot-1171, mappa-unica, check-src
- scuola-1172 e spogliatoio-1177: rossi al primo giro, poi verdi (1 su 1 e 2 su 2). Sul commit precedente verdi al primo giro. Le righe rosse non riguardano il pallone: velocità della scuola calcio sul filo della soglia (0,835 contro 0,85; prima del giro 0,863) e contrasto della parete dello spogliatoio (1,35 contro 1,4; negli altri giri 1,6)
- guardati a occhio: spot, scuola calcio, ritiro, bordo campo, sacca dello spogliatoio, mensola della firma
- NON girati: gate completo, partita-vera, sentinelle
