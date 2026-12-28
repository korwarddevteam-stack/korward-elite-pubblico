# Giro 3464 · PO-3691 — l'arrivo allo stadio parte subito

Antonio 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

**Difetto.** Prima di una trasferta importante il pullman (o l'aereo, nelle coppe europee) cominciava a prepararsi al tocco su «Gioca».

**Ora** la scena si monta di nascosto mentre si legge il pre-partita (macchina del giro 3441), si disegna a fette e resta ferma fino al tocco. Lo spogliatoio della stessa
partita si prepara dopo; i due possono aspettare insieme solo da 6 GB in su. Rosso `__CPM_NO_G3464`.

| dal tocco alla scena che si muove (processore x2, scheda simulata, 20 s di lettura) | prima | ora |
|---|---|---|
| pullman | 4,4-4,9 s | 0,22-0,29 s |
| aereo | 2,7-3,2 s (main 791) | 0,25-0,32 s |

Il pullman è pronto dopo 12-15 s di lettura, l'aereo dopo 4-5 s. Se si tocca prima, la scena si prepara come adesso (aereo: 2,5 s toccando dopo 1 s): nessun guadagno, nessuna perdita.
Mentre si prepara, il pre-partita si ferma al massimo 1,6 s (una volta).

**Difetto trovato e corretto, nato dal 3444 (non online):** con lo spogliatoio in preparazione, la schermata «Si parte» copriva tutto l'arrivo in aereo. L'aereo non ha volti:
ora non mette più il velo, e lo spogliatoio aspetta che l'arrivo sia passato. **3444 e 3464 vanno rilasciati insieme.**

**Prove.** `pronta-3464` verde e rosso su pullman e aereo · `pronta-3444` · `pullman-1020` · `aereo-1348` (il controllo sul testo del codice segue la nuova scrittura) · `pullman-arrivo-2623` ·
`pullman-1029` · `mappa-unica`. `pullman-gente-2535`: rosso una volta su tre (costo in triangoli, +16.530: un corpo in più già caricato al momento della misura), verde le altre due e verde su main 791.

**Tocco veloce:** pullman 3,6 s toccando dopo 5 s (una misura).

**Non misurato:** telefono vero; mappa intera.
