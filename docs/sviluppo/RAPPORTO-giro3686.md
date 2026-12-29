# Giro 3686 · PO-3913 · Dopo la scelta delle vacanze il ritiro si apre pronto

Richiesta: Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

**Difetto (trovato dal robot, inizio della stagione 4).** Dalla seconda stagione la prima cosa da fare è scegliere le vacanze. Finché la scelta era aperta pullman e campo del ritiro non si preparavano. Fatta la scelta si montava la scena delle vacanze: chi toccava subito «Avvia Stagione» aveva quella scena, che si vede solo dopo il ritiro, a tenere occupato il posto, e pullman e campo si aprivano freddi. In più, partito il pullman, la preparazione del campo veniva annullata.

**Correzione (src/16 e src/18).**
- Dove c'è posto per due scene (da 4 GB) la piazza col pullman si prepara già prima della scelta.
- Aperto il foglio del ritiro, la scena delle vacanze torna in fila e il campo ci entra subito. Il campo comincia a montarsi quando il pullman si vede.
- Visto il campo, le vacanze si montano sotto e si aprono dopo il ritiro come prima.

Interruttore del rosso: `window.__CPM_NO_G3686`.

**Misure (banco, processore x2, tocco su «Avvia Stagione» 2,5 s dopo la scelta, 9 s di pullman; telefono vero non misurato).**

| Telefono dichiarato | Pullman | Campo del ritiro |
| --- | --- | --- |
| 4 GB | 5,4 → 0,7 s | 6,1 → 0,3 s |
| 2 GB | 4,7 → 3,8-4,7 s (un posto solo) | 5,6 → 0,4 s |

**Limite.** Con 2-3 GB il pullman resta freddo per chi tocca subito: c'è posto per una scena e in quel momento è delle vacanze.

**Guardiano.** `npm run pullman-3686`: verde a 4 GB, rosso che deve bocciare pullman e campo, verde a 2 GB (giudica il campo e stampa il tempo del pullman).

**Girati:** pullman-3686, pronta-3498, pronta-3501, apertura-stampa-3655, pronta-3442, due-scene-3678, pronta-3489, design-system, test:logic, mappa-unica: verdi. **pullman-3675 (controllo A) al limite:** dal tocco al pullman 0,8-2,6 s contro 1,5; la prova a coppie dà lo stesso con questa correzione spenta (1,65-1,77 contro 1,67-1,95), quindi viene dal giro 3678 e la cura il 3687. **Non girati:** gate, partita-vera, sentinelle, career-critical (li fa il treno).
