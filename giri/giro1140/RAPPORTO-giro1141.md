> Numero assegnato dal treno: giro 1141, PO-1367 (nel ramo provvisorio 1140, PO-1366: il 1140 è la rete del centro sportivo).

# Giro 1140 (PO-1366) · scene-spogliatoio rosso sul runner: strumento

Fonte: rosso del treno del giro 1133 (corsa 50747062372, parte 01, job 156595468066).
Unico ✗ del braccio verde: `SELFIE ... pov 2`. Il guardiano chiedeva `pov >= 3`, cioè almeno 3
fotogrammi con la camera sul telefono nella finestra di 1,4 s di scena: sul runner lento i fotogrammi
erano 2. Il numero di fotogrammi dipende dagli fps, non dal gioco. Sul banco: verde da solo e 4 in parallelo,
anche su main 7.999.468.

Correzione (solo misura, nessun cambiamento visibile):
- src/16: il testimone `G.var.povF` conta i fotogrammi della finestra del telefono; `pov` quelli con la
  camera davvero sul telefono. Gancio di prova `__CPM_NO_POV1140` (solo per il rosso) toglie la camera.
- scene-spogliatoio.mjs: SELFIE ora vuole `pov >= 1` e `pov == povF` (camera sul telefono in TUTTI i
  fotogrammi della finestra), qualunque sia il loro numero.

Misure:
- verde da solo: pov 8/8, VERDE; rosso __CPM_NO_GVARIA: ROSSO (come prima) → scene-spogliatoio VERDE.
- 4 copie in parallelo: 6/6, 6/6, 6/6, 7/7, tutte VERDE.
- `CPM_NO_POV1140=1 CPM_SOLO=verde`: pov 0/9 → SELFIE ✗, braccio ROSSO.
