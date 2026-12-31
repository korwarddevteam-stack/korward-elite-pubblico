# Giro 4011 · PO-4238 · Primo file più leggero e prova della memoria (rossi della 833)

## 1. eventi-dopo-3173: primo file 0,95 MB compresso (tetto 0,93)
- Causa: fuori dai frammenti 03, 07, 12, 15, 16, 18 tutto restava nel primo file, anche le funzioni chiamate solo dalla partita o dalla carriera. Ogni versione lo allungava.
- Correzione (tools/build-dist.mjs): si parte da ciò che il primo file esegue da solo e si segue la chiusura dei nomi (anche `window.nome` e i nomi scritti in una stringa). Le 560 dichiarazioni di funzione mai raggiunte passano al secondo file. Solo funzioni: l'ordine dei calcoli non cambia. Ritirata `CPM_NO_G4011=1`.
- Misura: primo file 0,95 → 0,71 MB compresso; secondo 2,41 → 2,66 MB. Tetto invariato.
- Guardiano: `eventi-dopo-3173` ha il controllo C e un secondo braccio rosso (`CPM_ROSSO=4011`).
- Verdi: eventi-dopo-3173 (verde e due rossi), web-237, avvio-diviso-3039, carriera-dopo-3171, pezzo2-muto-3903, un-byte-3082, deploy-326, aggiornamento-3042, avvio-233 (tutte e tre le parti).

## 2. memoria-3091: 191 MB alla 3ª partita, 292 alla 4ª (tetto +10)
- Non è una perdita: sbagliava il controllo. Nella corsa GitHub 52913244503 la 3ª era misurata sulla scheda prepartita (0 maglie in cache, 177 oggetti disegnati), la 4ª a partita montata (23 maglie, 2757 oggetti). I 101 MB sono il campo con i giocatori.
- Verifica se cresce: sei partite di fila, tutte misurate col 3D montato e gli agganci di prova tolti: 252, 261, 288, 274, 289, 280 MB. A fine partita 1-5: 259, 260, 277, 266, 293. Sale nelle prime tre mentre si preparano i volti (27, 40, 48, che è il loro massimo), poi oscilla.
- Dalla 2ª partita resta viva una scena in più: è la sala stampa preparata in anticipo, tenuta apposta sui telefoni con abbastanza memoria e buttata a inizio partita sugli altri (src/15, giro 3658). Sempre una, non cresce.
- Prova corretta: si misura solo a partita montata, altrimenti la sonda si dichiara cieca. Per penultima e ultima vale la lettura più bassa di quattro (un momento 3D aperto pesa fino a 15 MB e poi li rende). Le scene si contano contro la 1ª partita più la sala stampa, anche sulla penultima. Tetto +10 invariato.
- Rosso `__CPM_NO_G2482`: 756 MB e 9 scene alla 3ª partita.
