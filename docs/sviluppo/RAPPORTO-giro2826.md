# Giro 2826 (PO-3053): niente scalette alla cucitura della manica

**Difetto.** Nelle scene da vicino (autografi, infermeria) la fascia gialla finiva sulla spalla con un bordo a scalette.
**Causa.** Nel motivo della maglia ogni bordo e' sfumato di un punto (`COP`), tranne il passaggio busto-manica: un `if` per punto. Vale per fascia, righe larghe, righe sottili e cerchi.
**Correzione** (src/12). Fascia: il taglio del giro manica entra nella stessa sfumatura. Righe e cerchi (`_RIGHE2826`): si calcolano i due disegni, busto e manica, e si mescolano. Stesso shader, nessun programma in piu'. Rosso `__CPM_NO_G2826`.
**Misura.** Punti sulla cucitura che scartano dal disegno ingrandito 8 volte: righe 8,9 → 0,6 %, sottili 6,7 → 2,0 %, cerchi 12,3 → 1,6 %, fascia 4,2 → 0,6 %.
**Guardiano** `npm run scalette-2826` (~1 min, verde e rosso insieme), nella mappa.
**Verdi:** scalette-2826, fascia-2713, banda-2714, fianco-2454, cerchi-2026, maglia-scene-2451, manica-1843, maniche-1799, righe-2109, stemma-righe-2455, stoffa-1741, maglia-puntini-2825, colletto-2088, mappa-unica. tuta-2091 rosso come gia' prima (braccio 2153 cieco).
**Non girati:** gate completo, partita-vera, sentinelle, budget-1631.
**Resta.** Con le braccia avanti la cucitura fa ancora un paio di angoli larghi: seguono i triangoli del modello.
