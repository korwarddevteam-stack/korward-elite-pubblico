# Giro 2201 · PO-2428 — la passata anti-sfarfallio delle scene fuori partita è più corta, con lo stesso risultato

**Area (coordinatore 25/12, Antonio 25/12 01:44 «realismo, fluidità dei movimenti»).** Scene 3D fuori dalla partita: fotogrammi e scatti
a CPU x4. Banco senza GPU: i valori sono indicativi.

**Misura (costo-scene-1073, CPU x4, corpi accesi, JS per fotogramma).** Parata in pullman 97-105 ms · autografi 58 · spogliatoio 28 ·
firma 18 · presentazione 17. Scatti della parata (sonda per fotogramma, 25 s): dopo il velo 5-6 fotogrammi da 100-150 ms, tutti
dentro `_antiZ1241` (src/16): 8 passate, 0,9 s in tutto (`__CPM_Z1241`). Il resto del costo per fotogramma è lavoro vero (disegno,
matrici di 1.856 nodi visibili, regole di postura `_spalle146`/`_corrPostura23`, che non tocco: pose).

**Correzione.** Dentro la passata le chiavi di testo (piano per triangolo `x,y,z,d`, casella per piano `x,y,z`, `split` a ogni confronto)
sono diventate numeri con le stesse quattro grandezze arrotondate: stessa uguaglianza e stesso ordine di inserimento, quindi stessi
piani, stesse coppie, stessi strati. Rosso `__CPM_NO_G2201` = chiavi di testo.

**Misure (passata forzata, stesso stato della scena).** Parata 97,5 → 42,5 ms (x0,44) · autografi 17,6 → 6,8 ms (x0,39).
Coppie, oggetti spostati e fila degli strati identici in 20 confronti su 20.
Controlli: lampeggi-1241 verde (rosso 61 coppie che lampeggiano), antiz-1344 verde + rosso.

**Guardiano.** `npm run antiz-2201`: A coppie uguali 10/10 per scena; B passata verde ≤ 0,75 × rossa; il braccio rosso
(`CPM_ROSSO2201=1`) deve far cadere solo B. Riga in ci-runner (file + src/16), mappa-unica verde.

**Voci aperte.** Regole di postura per fotogramma nella parata (~14 ms/fot a x4) e matrici dei 1.856 nodi: da toccare solo con pose
identiche bit per bit; spogliatoio e firma restano sotto i 30 ms/fot.
