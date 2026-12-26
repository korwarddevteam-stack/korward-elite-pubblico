# Rigirare il filmato d'apertura (giro 2995)

Il filmato (`assets/apertura/apertura.mp4`) è montato da scene vere del gioco, riprese a passi di 1/30 di secondo.

1. Copia `ripresa-scena.mjs` in `tests/visual/scena-campagna.mjs` (non si committa lì) e prendi i modelli con `npm run asset-prendi`.
2. Da questa cartella: `VER=<versione> node gira.mjs ricette.json` → `riprese/<versione>/<scena>/`. Circa 4 minuti per ogni azione. Una sola `gira.mjs` alla volta.
3. Guarda i fotogrammi: braccia, mani, volti, compagni davanti all'eroe. I numeri dei tagli sono nella tabella `T` di `monta.py`.
4. `python3 monta.py riprese/<versione>` → `mont/base.mp4`, e stampa i secondi dei tagli.
5. `ffmpeg -i mont/base.mp4 -vf scale=648:1296:flags=lanczos -c:v libx264 -crf 29 -preset slower -profile:v high -movflags +faststart -an apertura.mp4`; le foto di riserva sono fotogrammi dello stesso filmato (`foto-0` = primo fotogramma, `foto-1..5` = tappe, `foto-6` = il rigore).
6. Se cambiano i tagli, aggiorna `DUR2995`, `TAPPE2995` e `SUONI2995` in `src/19-app-root.jsx`.
7. **Cambia anche il nome del file** (e in `_tipo2995`): i telefoni tengono i file di `assets/` in una memoria che non segue la versione, quindi con lo stesso nome chi ha già visto l'apertura terrebbe quella vecchia.

L'eroe si chiama «Korward» sulla maglia apposta: vale per qualunque giocatore creato. Controllo: `npm run apertura-2995`.
