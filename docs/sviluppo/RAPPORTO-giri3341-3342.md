# Giri 3341-3342 · PO-3568/3569 · conferenza e partenza del pullman dell'apertura in 3D

**Richiesta** (Antonio 28/12): «Intervista in 2D e partenza del pullman per il ritiro, valuta 3d»; sulla prova: «perfetto!» (tutte e due).

**3341 conferenza:** nel passo «Conferenza stampa» il quadro monta la sala stampa 3D del gioco (`SalaStampa1187`). Rosso `__CPM_NO_G3341`.
**3342 pullman:** nel passo «Ritiro» il quadro monta la piazza dell'arrivo (`Pullman1020`, `parte`): quattro compagni col borsone salgono uno alla volta, il mister per ultimo; «Parti per il ritiro» porta la scena a tutto schermo e il pullman parte, «Salta» sempre pronto. Se il telefono e' lento, dopo 9 s chi manca e' dato per salito: mai gente lasciata a terra. Rosso `__CPM_NO_G3342`.

Solo in verticale; sul PC resta il quadro di prima. Il disegno 2D sta sotto finche' la scena non e' pronta. Nessun file nuovo da scaricare.

**Misure (banco, telefono vero non misurato):** sala pronta 0,1-0,3 s (2,3 a processore x4), pullman 1,1-2,8 s; memoria a scena aperta 43-50 MB contro 29 del disegno. La piazza chiusa restava viva attraverso i testimoni `__CPM_*`: ora si spogliano (`_testimoni3341`), scene vive 1 -> 0.

**Guardiano:** `npm run apertura-3d-3341` (verde + rosso 3/3), nella riga `src/16-` della MAPPA.
**Rifatti:** immagini-3088, presidente-3087, autista-3317, prematch-3235, test:logic, design-system, save-compat verdi; mappa-unica verde.
**Da sapere:** `pullman-1020` e' instabile anche su main (QUADRO pretende 10 campioni, il banco ne da' 8-10; bracci alternati MBBMMBBM: 3 rossi su 4 con la modifica, 3 su 4 su main). `sala-1751` rosso su «dettaglio in basso», gia' annotato rosso su main il 27/12. Non girati: sentinelle, memoria-2483, gate completo (li fa il treno).
