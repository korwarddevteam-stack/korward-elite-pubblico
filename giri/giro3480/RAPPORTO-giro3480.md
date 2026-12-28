# Giro 3480 · PO-3707 — le mani della panchina si posano con un quarto del lavoro

**Richiesta.** Antonio 28/12: il caricamento delle scene 3D è lento. Coordinatore 18:24 UTC: mani della panchina «vai pure, purché si vedano uguali».

**Causa misurata.** Profilo dell'attesa «Si entra in campo» (percorso vero, CPU x8, dopo il giro 3320): `_maniSu1884 → _posaMano1882` 1,7 s.
`_posaMano1882` chiama `_pelleMano1882` fino a 16 volte per mano (8 passi della posa + 2 per dito in `_polpastrelli3314`), e ogni chiamata
scorreva tutti i vertici del corpo (5-28 mila) per tenere solo quelli legati per almeno il 60% alle ossa della mano.

**Correzione (src/16).** Quali vertici passano dipende solo da pesi e nomi delle ossa: `_lista3480` li elenca una volta per maglia e gruppo
d'ossa (si rifà se cambiano gli attributi), e `_pelleMano1882` scorre solo quelli con gli stessi conti nello stesso ordine. Si calcolano
solo le matrici delle ossa usate. Rosso `window.__CPM_NO_G3480`, testimone `window.__CPM_W3480 {c,v,s}`.

**Misure.**
- Guardiano `npm run mani-3480` (8 corpi, 2 mani, mano intera + 6 pezzi, piano e coscia, 224 risultati): 0 diversi, costo 0,26 di prima; rosso 0,96 → bocciato.
- Percorso vero, «Gioca vs» toccato subito, CPU x4, bracci alternati A B B A: tempo dentro `_pelleMano1882` A 409 / 380 ms, B 796 / 597 ms
  (222 chiamate in ogni braccio; vertici scorsi 38.762 invece di 1,13 milioni). L'attesa intera resta nel rumore del banco.
- Controlli delle mani ripassati: mani-cosce-1884, mani-2354, mani-firma-1882 verdi.
- Catena `giro mani-3480`: vedi sotto.

**Non toccato.** Pose, disegno, `_tiene3227`, testi di `_tondo2186/_liscio2186`. Telefono vero non misurato.

## Strade per l'attesa della partita (giro 3479, solo misura)
- Strada 1, preparare dalla Home: scartata. La preparazione parte già sul pre-partita (giro 1251). Il thread delle scene misura una partita tenuta viva a 90-100 MB,
  e il posto nella Home lo usano riunione, conferenza e pullman.
- Strada 2, campo 2D subito (prototipo `__CPM_SI_G3479`, non committato): CPU x4, giocatore istantaneo con Salta. Campo a 0,3 s ma fermo a 0' per 58 s, prima scelta a 79 s,
  contro attesa 22 s, minuto 1 a 28 s e prima scelta a 37 s di oggi: la trattenuta del fischio d'inizio (giri 196/233, decisione PO 14/11) aspetta i corpi.
  Decisione chiesta ad Antonio con una scheda.

**Catena.** `node ci-runner.mjs giro mani-3480` su 7.999.786: 18/18 verdi. Ripassati da soli anche braccia-vita-2570 (verde e rosso), mani-cosce-1884,
mani-2354, mani-firma-1882 (verdi). fisio-tocca-3387 non esiste su questo ramo (è del thread delle braccia, non ancora su main).
