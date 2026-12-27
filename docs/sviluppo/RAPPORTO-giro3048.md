# Giri 3048-3052 · PO-3275-3279 · voce PO-429: partita su PC a tutto schermo

Richiesta (Antonio, 26/12): «chiudi tutto il backlog entro le 20:00». Voce PO-429: partita su PC a tutto schermo, colonna a destra con cronaca e
pagelle vive, etichette in italiano.

**Prima** (1366x768): scheda 1270x688 con margini attorno; cronaca mai in lista; pagelle sparite durante le azioni, mezza colonna vuota; ENERG., RATING, xG, «mov».

**Adesso** (`_pc3048()` in src/15: solo nel filo, da 1100 px di larghezza e 600 di altezza):
- 3048 scheda a tutta finestra (0,0 → bordo) e barra del punteggio 72 px;
- 3049 `Cronaca3048`: lista viva, la riga nuova in cima, con minuto e scorrimento;
- 3050 pagelle dei 22 anche durante azioni, esito e rigori; sotto i 940 px d'altezza, durante l'azione, un riquadro solo con Cronaca / Pagelle / Statistiche;
  sotto i 700 px e' cosi' sempre, e durante la scelta i numeri dell'eroe lasciano il posto alla cronaca;
- 3051 `Eroe3048`: Voto, Gol, Assist, Energia su una riga; «gol attesi», «mosse»;
- 3052 guardiano `npm run largo-3048` (rosso `__CPM_NO_G3048`): verde 19 su 19 a 1366x768, 1920x1080, 1280x600 e telefono; rosso cade su A, B, C, D.

**Telefono 384x758**: barra, punteggio, striscia, campo e tasti con le stesse misure con e senza l'interruttore. Tablet 1024x768 fuori dalla soglia.

**Controlli** sulla 748 unita: largo-3048, salienti-2987, fischio-2990, partita-v2, coerenza-2943, design-system, mappa-unica verdi; pc-tablet-292 stampato
fino al telefono «identico», esito finale non letto. collaudo-110 rosso su G180-17 e G180-31, con le stesse righe sulla 748 senza queste modifiche.
Visti a occhio: partita intera col gioco automatico, fine partita, premiazione, rigori. NON girati: gate completo, partita-vera, tablet largo a tocco (1366x1024).
