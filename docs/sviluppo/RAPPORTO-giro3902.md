# Giro 3902 · PO-4129 — avvio-233: il corpo scaldato dal menu è voluto

Solo controllo, il gioco non cambia. La parte 3 di `avvio-233` era rossa («1 modello chiesto restando sul menu»), con e senza il giro 3869.
Causa: dal giro 3627, con una carriera salvata, il menu scarica apposta `cgtrader-review-lod1-kit-adapter.glb` (3,7 MB) per aprire prima la prima scena (`scaldaModello3627`, src/17). Il controllo non lo sapeva.
Ora ammette quel solo file, una volta. Ogni altro modello, o lo stesso chiesto due volte, resta rosso. Senza salvataggi (parte 1) i modelli ammessi restano zero.

Provato in locale: parte 3 verde su telefono e PC; col braccio rosso (`__CPM_NO_G233`) la parte 3 vede 10 file di troppo sul menu ed è rossa.

**Resta rossa la parte 1:** 3,66 MB sul filo contro 3,50. È codice: app2 2,37 MB, app1 0,93, librerie 0,22, caratteri, icona e copertina 0,2. Nessun file inutile trovato; la compressione di Babel (`minified`) toglie circa 15 KB. app2 arriva dopo il menu. Soglia non toccata: serve una decisione.
