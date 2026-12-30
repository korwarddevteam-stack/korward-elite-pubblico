# Teste, capelli e pieghe dei bambini (giro 3462)

Generano i file di `assets/bimbi/`, letti da `_prendi3462` in `src/16-scene-3d-cerimonie.jsx`. Nel gioco non gira niente di questa cartella.

- Forme: dati di MakeHuman (`mpfb2`, licenza CC0 1.0), presi dal pacchetto Python `anny` 0.6.2 (cartella `anny/data/mpfb2`). Il codice di anny (Apache 2.0) non e' usato ne' copiato.
- Visi: i ritratti dei bambini gia' nel gioco, generati: nessuna persona vera. `corr.npz` tiene la corrispondenza fra ritratto e testa.
- Capelli, stoffa e pieghe: calcolati dagli script, nessuna foto.

Ordine (`fai.sh`): `volti.py` (pelle), `esporta2.py` (teste per eta' + capelli di `capelli.py`), `snellisci.mjs` (triangoli: 4600 da vicino, 600 da lontano), `impacca.py` (forme.bin), `pieghe.py`.
I percorsi sono quelli del banco (`/tmp/lab`, `/tmp/mh`): cambiarli prima di rigirare. Python con numpy, scipy e opencv.
Dopo: `node tools/build-src.mjs`, `npm run asset-pubblici`, `cd tests/visual && npm run bimbi-3462`, e guardare `bimbi-lab.mjs` di fronte e di profilo.
