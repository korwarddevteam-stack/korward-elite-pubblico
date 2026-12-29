# Giro 3675 · PO-3902 · Il pullman del ritiro e' pronto anche sui telefoni con poca memoria

Richiesta: Antonio 28/12 «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

**Difetto.** Il pullman del ritiro si preparava dietro la Home solo da 6 GB dichiarati in su: sotto, le due scene (pullman e campo) non potevano aspettare insieme e si preparava solo il campo. Il pullman si apriva freddo.

**Correzione (src/18, src/16 non toccato).** Da 2 a 5 GB si prepara il pullman; il campo entra in fila come suo seguito e si monta mentre il pullman si guarda (regola del 3656). Finche' il pullman aspetta, il campo resta in fila (la voce si rinnova ogni 20 s: la fila la scarterebbe a 60). Da 6 GB e sui computer resta come prima. Interruttore del rosso: `window.__CPM_NO_G3675`.

**Misura (banco, processore x2, telefono finto con la memoria dichiarata; telefono vero non misurato).**

| | prima | dopo |
|---|---|---|
| 4 GB: dal tocco al pullman | 4,0 s (6,1 s col banco piu' carico) | 0,5 s |
| 4 GB: pagina del ritiro senza campo | 0,4 s | 0,4 s |
| 2 GB: dal tocco al pullman | non misurato | 0,5 s |
| scene vive in Home | 1 | 1 |

**Guardiano.** `npm run pullman-3675` (rosso a 4 GB, verde a 4 GB, verde a 2 GB): A tocco -> pullman, B pagina senza campo, C una sola scena viva in Home, D nessuna copia alla fine.

**Girati sul build:** pullman-3675, pronta-3498, seguito-3659, pronta-3501, fila-3559, apertura-3d-3341, design-system, test:logic, mappa-unica verdi. pronta-3499: verde due volte su tre; la volta rossa (pullman a 3,1 s su un tetto di 3) girava insieme a un altro controllo, da solo sta a 1,8-1,9 s. Il suo braccio rosso lo ha gia' corretto il giro 3665 (altro ramo).
**Non girati:** gate, partita-vera, sentinelle, career-critical (li fa il treno).
