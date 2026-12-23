# Giro 1265 · PO-1492 — «Questa settimana» diventa un riquadro della Home

**Perché.** Il censimento del giro 1246 ha contato la finestra «Questa settimana» circa 14 volte a stagione: un racconto da leggere
col solo «Capito», che copriva la Home e chiedeva un tocco in più prima di andare avanti.

**Cosa cambia.** La settimana senza scelte (evento, riabilitazione, rivale) non apre più una finestra: passa in un riquadro di una
riga in cima alla Home (icona · racconto · freccia · ×), sopra «Da decidere». Un tocco lo apre (racconto intero, variazioni di
morale/forma/fatica, riga del mister); la × lo toglie; sparisce da solo quando passa la settimana. Le settimane CON scelte
(impulsi, spogliatoio) restano finestre. Quali eventi fermano «Vai al prossimo momento» non cambia: durante la corsa la settimana
senza scelte si chiudeva già da sola e non passa nel riquadro.

**Misure** (guardiano `settimana-1265`, banco di scelte-1253 con quattro scelte in sospeso; la pagina ha zoom 1,12):
| taglia | riquadro | «Vivi la settimana» prima → dopo | piega |
|---|---|---|---|
| 360 px, testo 130% | 41 px | 451-536 → 496-580 | 585 |
| 412 px, testo 100% | 40 px | 432-504 → 477-549 | 698 |
Rosso `__CPM_NO_G1265`: torna la finestra, il guardiano cade su entrambe le taglie.

**Controlli girati:** settimana-1265 verde+rosso · scelte-1253 · salta-163 · momento-165 (rosso 1 volta su 2: la stagione del banco
varia, 2 fermate «partita chiave» contro 4; verde sul secondo giro e su main) · scelte-201 · save-compat 15/15 · test:logic 81/81 ·
design-system · griglia-mobile · career-critical.

Foto: giri/giro1265/settimana-prima-dopo.jpg (nei file di progetto).
