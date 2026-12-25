# Giro 2337 / PO-2564: il disappunto dell'eroe si fa da fermo

**Il difetto, visto in partita vera** (tiro sbagliato; seme 57 hl 2, punizione alta, e seme 59 hl 3):
- dopo il tiro sbagliato l'eroe monta il gesto «miss», con le mani alla testa;
- le gambe del gesto sono ferme (giro 1029) e il corpo non ruota (giro 1050);
- intanto la radice continuava a inseguire il suo punto a 1,0-1,4 u/s, spesso all'indietro, per circa mezzo secondo:
  i piedi strisciavano sul prato;
- finito il gesto scivolava ancora a 0,6 u/s con le gambe del riposo, fino al gesto del fiato (giro 2121).

**La correzione** (src/12, rosso `__CPM_NO_G2337`):
- il ciclo dei corpi segna l'eroe col gesto «miss» (`proc._miss2337`) e la scena in cui l'ha fatto (`proc._mk2337`);
- nel fotogramma dopo, `animOne` (ramo dell'eroe, prima della corsa verso il punto) smaltisce lo slancio in circa
  0,15 s e tiene fermo il corpo;
- finito il gesto il corpo resta fermo se il suo punto è a meno di 1,2 u; se è più lontano riprende la corsa;
- solo in `hl_result` e solo nella stessa scena.

**Guardiano nuovo:** `disappunto-2337` (npm, riga src/12 della MAPPA).
- Gira due partite vere in due bracci.
- Conta i fotogrammi dell'eroe in moto oltre 0,4 u/s durante il gesto, dal quarto fotogramma in poi, e subito dopo,
  con le gambe del riposo.
- **Verde:** 0 su 56. **Rosso:** 23 su 62.

**Altri controlli:**
- `eroe-gambe-1029`: VERDE.
- `fiato-2121`: VERDE.
- `disappunto-1590`: il braccio verde va come atteso (mani alla testa 25, mani sulla mazza 0); il braccio rosso «non si
  vede». Era già così sulla base: lo avevo annotato sulla 691.

**Video:** `giri/giro2337/disappunto-prima-dopo.mp4`, 384×758, seme 57 hl 2, fotogrammi 118-185.

**Visto e lasciato:**
- a fine corsa le gambe si fermano a metà passo per circa 0,1 s e poi passano al riposo in 1-2 fotogrammi: sono i piedi
  piantati del giro 469, una scelta voluta e già segnata come dubbio per il PO;
- durante l'affondo dell'allungo, fra u 0,38 e 0,70, l'eroe si muove ancora a 1-3,8 u/s: è vincolato da allungo-605,
  che aspetta il piede sul pallone.
