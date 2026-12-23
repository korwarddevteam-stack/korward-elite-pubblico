# Giro 1308 · PO-1535 — Nessun avviso sopra le altre scene e cerimonie a tutto schermo

Seguito del giro 1307, che copriva le tre scene con uno stato in CareerApp (impegno, infermeria, autografi). Le altre scene a tutto schermo
della carriera stanno sotto il toast (z 1000-9998 contro 9999) e non hanno uno stato da guardare: spogliatoio della festa e della fascia
(`spogliatoio854`), bordocampo (`bordocampo876`), pullman, aereo, firma.

**Correzione (src/18):** `scenaDom1308()` riconosce il velo di queste scene nel DOM. La coda degli avvisi (`_drainNotif`) aspetta finché
una scena c'è; un controllo ogni 400 ms, attivo solo con un avviso a schermo o in attesa, rimette in coda l'avviso a schermo quando la
scena compare e fa ripartire la coda quando sparisce. Rosso `__CPM_NO_G1308` (con `__CPM_NO_G1307` torna il comportamento di prima).

**Misure** (guardiano `npm run toast-scene-1308`, spogliatoio dal banco `__CPM_APRI854`, 360x740 testo +30% e 412x915):
prima (rosso) un avviso resta sopra lo spogliatoio («🌍 Girone di qualificazione all'Europeo…»); dopo nessun avviso durante la scena e lo
stesso avviso compare a scena chiusa (verde 2/2, due passate).
Il galà dei premi è una schermata intera (`screen seasonAwards`): lì l'avviso non si disegna già senza questo giro (misurato col rosso).

**Controlli girati:** toast-scene-1308 verde ×2 + rosso · toast-scena-1307 verde + rosso (il rosso ora spegne anche 1308, che copre la
stessa scena dal DOM) · avviso-1249 · toast-247 · toast-256 · toast-intervista-247 · avviso-1200d · test:logic 81/81 · design-system · mappa-unica.
