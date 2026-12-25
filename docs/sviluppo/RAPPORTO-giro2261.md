# Giro 2261 / PO-2488: il retro dei cartelloni a bordo campo

**Difetto (visto fotografando 15 modelli di stadio).** Dietro le porte, 3 u oltre i cartelloni dei marchi, c'era una seconda fila di pannelli neri staccati, coi buchi in mezzo: dall'alto spuntavano come lastre. Sui lati lunghi ne sporgeva un pezzo oltre l'ultimo cartellone. Dal retro i cartelloni erano fogli senza spessore, con la scritta a rovescio.

**Causa.** Due file sovrapposte: quella vecchia di `buildStadium` (dal giro 1674 tinta di scuro) e quella dei marchi di `src/12`.

**Correzione.** In partita la fila vecchia non si costruisce (24-25 pannelli e 7 righe in meno). Ogni cartellone dei marchi ha dietro cassa scura, bordo d'alluminio e due piedi: 7 mesh, 840 triangoli in tutto. Nel borgo e negli stadi di mattoni la cassa è color legno. Serata e cerimonie invariate. Rosso `__CPM_NO_G2261`.

**Trappola.** Alla prima stesura la faccia della cassa verso il campo si accavallava alla scritta (borgo, profondità a 16 bit): tolta, è sempre coperta.

**Controlli.** `retro-cartelloni-2261` (raggi da davanti e da dietro: 252 su 252 in entrambi i versi, due stadi; braccio rosso visto rosso). Verdi: tunnel-285, cartelloni-1674, leggero-2258, nastro-835, retro-2260, test:logic, mappa-unica, budget-1631 (6 scene; gi50 50.423 / 50.279 / 47.472 triangoli).
- tribune-1672: rosso una volta (93 disegni contro 69, varia con chi è in quadro), poi verde 2 su 2.
- tunnel-245: braccio verde completo; `normale-giorno` non era partito per il carico della macchina, rifatto da solo è verde. I bracci rossi non sono stati rigirati.

**Non girati:** gate completo, sentinelle, telefono vero. Foto: `foto-giro2261/prima-dopo.jpg` (corpi semplici del banco).
