# Giro 1083 · PO-1313 (numeri provvisori, da confermare dal treno) — tifosi «vecchia maniera» alla serata di presentazione

Richiesta di Antonio (17/12 22:26, foto Stade de la Corniche): «Tifosi vecchia maniera, non sono sagome come in partita». Modello: Opus.

## Causa (stessa del giro 1082, PO-1312)
La serata disegna la folla a sagome della partita (giro 225) e dopo 3 fotogrammi fa una prova di disegno: se lo strato non lascia pixel ripiega
sulla folla DIPINTA del giro 192 (i quadratini colorati della foto). Il giro 192 aveva visto lo stesso sul telefono senza riprodurlo.
Con l'atlante delle sagome svuotato (la tela 2D di sessione che il telefono perde, giro 1082) la prova dà 0 pixel e la serata ripiega:
sul banco, svuotando l'atlante prima della serata, esce esattamente la foto di Antonio (sinistra in `serata-prima-dopo.jpg`).

## Correzione
Nessuna riga nuova nel gioco: basta la correzione del giro 1082 (`_folla129Atlas()` ridisegna l'atlante se la tela è persa o vuota).
Con l'atlante svuotato la serata resta a sagome: 14.614 sagome, prova di disegno 488 pixel (destra nella foto), identica alla serata senza perdita.

## Controlli
- Guardiano nuovo `npm run presentazione-1313`: verde tifo «sagome», prova 488 px, 14.614 sagome, 1 ridisegno; rosso (`__CPM_NO_G1312`) tifo «dipinti», prova 0 px.
  Nella riga src/11|17 della MAPPA.
- Non girati: mappa intera (al treno).

Voce nuova: PO-1313 «tifosi vecchia maniera alla serata di presentazione» (da scrivere nel BACKLOG dal treno).
