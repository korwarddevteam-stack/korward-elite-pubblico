# Giro 3663 · PO-3890: i volti di una scena chiusa si scartano subito

**Difetto.** `memoria-scene-3398` rosso su main 803 e 804: chiusa la parata, la scena restava in memoria. La fila dei volti tiene i corpi per riferimento debole (giro 1222),
ma il volto in lavorazione tiene il suo corpo, quindi la scena, quindi tutti gli altri corpi: la fila continuava coi volti di una scena che non c'era più.

**Misure (banco, primo avvio, volti da preparare).** Chiusa la parata senza aprire altro: 16-17 volti preparati a vuoto, fila ferma lì per oltre 20 s, circa 30 MB tenuti.
Con la correzione: 0 volti, fila vuota in 0,9-1,3 s, scena liberata.
Se si apre subito un'altra scena non cambia niente (12,7 contro 12,8 s): la fila dà già la precedenza a chi è in scena.

**Correzione (src/16).** Quando il disegnatore di una scena si chiude, le sue scene si segnano (`_CHIUSE3663`); un lavoro della fila il cui corpo sta in una scena segnata si salta.
Il volto già in corso finisce. Rosso `__CPM_NO_G3663`, guardiano `npm run fila-chiusa-3663`.

**Controllo corretto.** `memoria-scene-3398` contava 0,9 s dopo la chiusura, col volto in corso ancora in mano alla fila: ora aspetta che la fila sia vuota (al massimo 15 s) e poi conta. Soglia invariata: zero scene.

**Non provato:** mappa intera, telefono.
