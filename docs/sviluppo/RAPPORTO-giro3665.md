# Giro 3665 · PO-3892 — mentre una scena si prepara di nascosto, i corpi non si muovono

Antonio 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento.»

**Causa** (profilo della parata, la scena più pesante). Durante la resa di prova dei materiali, a ogni pezzo si rifacevano clip, postura, spalle e capelli di tutti i corpi: 65 giri interi per 67 pezzi. Nessuno li vede.
**Correzione** (src/16, `_solofette3665`). Si disegna il pezzo e basta; un giro intero ogni sei, così chi entra dopo prende la sua posa. Vale per ogni scena preparata dietro la schermata.

| Parata, banco CPU ×2 | prima | dopo |
|---|---|---|
| giri di conti interi | 65 | 9 |
| pronta, primo avvio | 24,3-24,7 s | 22 s |
| pronta, secondo avvio | 22,1 s | 19 s |

Controllo `pronta-3665` (verde e rosso `__CPM_NO_G3665`): conta i giri, non i secondi.

# Giro 3666 · PO-3893 — il campo del ritiro si prepara mentre si guarda il pullman

**Difetto già online**, trovato rifacendo `pronta-3498`, rosso anche sulla 803. Dal 3559 ogni scena aperta mette in fila le altre finché non si chiude: chi partiva per il ritiro nei primi venti secondi di Home guardava il pullman e poi aspettava il campo da capo.
**Correzione** (src/16, `_segue3666`, `_sotto3666`). Se il pullman era già pronto il campo continua a montarsi, altrimenti riparte appena il pullman si vede.
Pagina aperta senza campo, banco CPU ×2: 5,0-5,7 s prima, 0,4 s ora (anche partendo dopo 4 s di Home).

Controllo: `pronta-3498`, ora anche nella riga di src/16 della mappa (mancava: per questo il difetto era passato), e `pronta-3666:rosso`. In `pronta-3499` il braccio rosso ora deve fallire solo A: dal 3627 il pullman si vede in tempo anche senza quel giro.

**Rifatti e verdi (3665+3666):** mappa-unica, fila-3559, pronta-3498, 3499, 3501, 3441, 3442, 3545, 3665. Col solo 3665: pronta-3466, 3444, 3544, 3561, ombre-sole-3500, corpi-3549. Non girati: gate completo, partita-vera, mappa intera. Telefono vero non provato.
