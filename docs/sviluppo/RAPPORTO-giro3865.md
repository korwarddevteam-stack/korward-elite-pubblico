# Giro 3865 · PO-4092 — prove del rilascio sulla 819 e carriere col robot nell'interfaccia dei giocatori
Nel gioco non cambia niente: solo prove. Serve la richiesta di Antonio del 29/12 («deve essere veloce, stabile e di qualità il gioco»).

## Prove del rilascio, 819 (corsa 52693414306, 819 + giro 3797)
Verdi: Salerno CPU ×4 tre volte, Nazionale, battito, carriera, partita vera, portiere e schermate, grafica, pagina e salvataggi. Rosso: «scene e Home».
- **tunnel-285**: difetto della prova. Riprodotto in locale (2 giri su 3, stadi diversi). Contava come superficie ferma il calore delle fiamme all'ingresso (giro 3807, nuovo dalla 819):
  due dischi di luce additiva. Rosso solo quando due momenti coglievano la fiamma accesa. Ora la luce additiva non si conta; il nastro sì. Dopo: verde 2 su 2, rosso visto 5 stadi su 5.
- **render-3d-023**: p95 617 ms su un limite di 600. In locale, con altre due prove in corsa: 167 ms. Seconda volta su GitHub: 817 ms su 32 fotogrammi.
  Stesso banco, 3 giri per versione alternati: 817 = 67/67/167 ms, 819 = 167/83/100 ms, 41609 triangoli e 129 disegni in entrambe: la 819 non disegna di più.
  Con 32 fotogrammi il p95 è il secondo peggiore, cioè un singhiozzo solo. Ora la misura dura almeno 100 fotogrammi (tetto 40 s). Limite non toccato. I fotogrammi oltre 400 ms si stampano con ora e fase:
  il singhiozzo c'è sempre (4 su 4) ed è l'ingresso nel primo momento 3D, circa 1,6 s sul banco. Causa: giro 3866.
- Il workflow ora stampa per intero il motivo dei gruppi rossi (prima era tagliato).

## Robot nell'interfaccia dei giocatori (censo-3559, CPM_FILO=1)
14 carriere, 4-8 minuti l'una: prima stagione, Primavera, prestito, rinnovo, mercato aperto, fine stagione, tribuna. Quattro a CPU ×4, due con le partite giocate davvero.
Errori di pagina 0, blocchi 0.
Due difetti del robot corretti: i salvataggi di prova «solo giocatore» e «chiavi del telefono» lo lasciavano sulla schermata d'apertura; all'inizio della stagione non conosceva «Avvia la stagione».
Non misurato: telefono vero.
