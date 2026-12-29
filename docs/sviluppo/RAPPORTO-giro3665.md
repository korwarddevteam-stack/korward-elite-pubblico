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

Il campo del ritiro dopo il pullman (numero 3666) l'ha corretto nello stesso momento il giro 3656 di un altro thread, che resta: il mio pezzo è tolto. PO-3893 non usato.
