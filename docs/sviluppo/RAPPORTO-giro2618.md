# Giro 2618 · PO-2845 — Ginocchia dello stesso colore delle braccia

Richiesta di Antonio: «migliora tutti i dettagli 3D».

**Difetto.** In ogni scena vista da vicino (spogliatoio, spot, infermeria, scuola) le ginocchia avevano chiazze scure e rosse, come lividi, accanto a braccia pulite.

**Causa.** Le chiazze sono dipinte nella trama delle gambe del pacchetto: il rosso dei punti di pelle va da 156 a 207 (10 e 90 per cento). La tinta della figurina le moltiplicava e le lasciava tutte.

**Correzione** (`src/16`, `_pelle225`): lo scarto dalla pelle media si riduce del 65 per cento sulle gambe, come il giro 1876 fa per le mani. La rotula resta, la disegna la luce. Nessuna trama in più; il programma grafico delle gambe cambia ma resta uno solo. Vale anche in partita (stessa funzione); lì non l'ho fotografato.

**Misura** (scarto di chiarezza fra 5 e 95 per cento dei punti delle ginocchia a schermo, quattro carnagioni): prima 26,8 · dopo 13,7.

**Interruttore:** `__CPM_NO_G2618`. **Guardiano:** `npm run ginocchia-2618` (verde entro 18, rosso almeno 8 in più).

**Controlli verdi:** ginocchia-2618, calzettoni-2453, infermeria-pelle-2506, scarpini-1745, calze-2112, mappa-unica. `viso-braccia-1879` rosso sul braccio rosso «ritiro@day», come già prima. Non girati: gate completo, partita-vera, sentinelle, spalle-146, pelle-240, budget-1631.
