# Giro 3703 · PO-3930: niente fermi a scena aperta (e giro 3702 rifatto sopra la 808)

Banco: CPU x2, scheda grafica simulata. Telefono vero non misurato.

## 3703 · parata
- Cercati i programmi grafici che nascono dopo l'apertura in 34 scene. Aperte dal nulla ne nascono in parata, pullman, gala (e uno solo in aereo e vacanza). Aperte come nel gioco, gia' preparate: gala, pullman e aereo zero; parata cinque.
- Causa: i bambini fra i tifosi e il fumo sono fuori quadro o spenti all'apertura, quindi la resa di prova non li disegnava. A 7 s entravano e la parata si fermava 0,9 s.
- Correzione (src/16, `_fettina3490`): nel pezzo di prova gli oggetti si disegnano anche fuori quadro; chi e' spento finche' non serve si segna con `userData.prova3703`.
- Dopo: zero programmi nati a parata aperta, fermo 0,9 -> 0,3 s. Tempo di preparazione dietro uguale (25,2 contro 25,6 s; salotto 18,0 contro 17,9 s).
- Rosso `__CPM_NO_G3703`; guardiano `pezzi-3490` (caso F di pronta-3441).

## 3702 · convocazione dal divano
- Il montaggio dietro la Home e la luce fuori dalla stanza li fa gia' il 3669 (808): la mia versione e' tolta, con il guardiano pronta-3702 (RAPPORTO-giro3702.md descrive quella versione).
- Resta una cosa: chi tocca prima che sia pronta apre la scena sotto il velo e l'orologio correva lo stesso, 3,3 s di primo stacco persi. Ora parte quando la scena si scopre (0,00 s). Rosso `__CPM_NO_G3702`, caso O di pronta-3669.
