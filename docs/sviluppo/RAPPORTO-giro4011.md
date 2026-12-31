# Giro 4011 · PO-4238 · Primo file più leggero e prova della memoria (rossi della 833)

## 1. eventi-dopo-3173: primo file 0,95 MB compresso (tetto 0,93)
- Causa: fuori dai frammenti 03, 07, 12, 15, 16, 18 tutto restava nel primo file, anche le funzioni chiamate solo dalla partita o dalla carriera. Ogni versione lo allungava.
- Correzione (tools/build-dist.mjs): si parte da ciò che il primo file esegue da solo e si segue la chiusura dei nomi (anche `window.nome` e i nomi scritti in una stringa). Le 560 dichiarazioni di funzione mai raggiunte passano al secondo file. Solo funzioni: l'ordine dei calcoli non cambia. Ritirata `CPM_NO_G4011=1`.
- Misura: primo file 0,95 → 0,71 MB compresso; secondo 2,41 → 2,66 MB. Tetto invariato.
- Guardiano: `eventi-dopo-3173` ha il controllo C e un secondo braccio rosso (`CPM_ROSSO=4011`).
- Verdi: eventi-dopo-3173 (verde e due rossi), web-237, avvio-diviso-3039, carriera-dopo-3171, pezzo2-muto-3903, un-byte-3082, deploy-326, aggiornamento-3042, avvio-233 (tutte e tre le parti).
