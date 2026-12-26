# Giro 2920 · PO-3147 — gli oggetti nascosti si provano dopo il velo

**Richiesta (coordinatore, 26/12 05:23):** il velo dell'ingresso è quasi tutto compilazione dei 67 programmi grafici: censirli, unire
quelli che possono diventare uguali senza cambiare un pixel, rimandare quelli che non servono alla prima inquadratura senza scatti in
partita; se il guadagno sul banco è sotto 2 s, fermarsi e scrivere il censimento.

## Censimento dei 67 programmi (banco, sito dist-web 7.999.733, percorso vero con `__CPM_COMEVERO703`, tocco subito)

Letti dal renderer della partita (`renderer.info.programs`, sorgenti degli shader con `getShaderSource`). **Nessun doppione**: 67 sorgenti
diverse. Cosa li distingue:

| materiale | programmi | differenze |
|---|---|---|
| MeshLambert | 14 | mappa, due facce, istanze, colori di vertice, codice aggiunto (prato 1671, dettagli 1672, ringhiera 1672, folla 499) |
| MeshBasic | 16 | mappa, due facce, nebbia, istanze, tonalità spenta, faccia rovescia, codice aggiunto (tessere 1732, stoffe 2538, nastrini 1186) |
| MeshStandard | 22 | i corpi quasi solo per il codice aggiunto agli shader (pelle 225 in cinque varianti, maglia 1741 in cinque, scarpe 1790, guanti 1792, 1838, vita 573, 2050); pochi per mappa/due facce; bambino 2, riflessi 2, non scheletrati 4 |
| Points / Sprite / Shader | 3 / 3 / 5 | fiato, caldo, fumo, torce, tamburini |
| Phong · Line · Depth | 2 · 1 · 1 | pallone 1743 |

**Unire a pixel identici:** possibile solo nella famiglia «senza mappa ↔ mappa bianca 1x1», ma i gruppi senza mappa sono i più grandi
(Lambert 0: 592 oggetti): si aggiungerebbe una lettura di trama a ogni pixel per togliere 1-2 programmi. Non fatto. I corpi non si
uniscono senza toccare il loro disegno (vietato).

**Quali servono davvero** (programmi usati, contati su `useProgram` per fase, dalla chiusura del velo alla fine della partita):
32 usati in ingresso e highlights, 16 solo in ingresso, 1 solo negli highlights, **17 mai** — tutti di oggetti nascosti al momento della
prova: fiato 866, fumo e torce 1733, caldo 1953, pallone di riserva (Phong, 572 oggetti), carta 1702, livelli di dettaglio lontani.

## Prove scartate

* **Compilazione dello stadio mentre si costruiscono i corpi** (`renderer.compile` prima, senza interrogare i programmi, perché la
  scheda grafica è un altro processo): 3+3 a bracci alternati, velo 23,0-26,4 contro 22,7-24,6 s, prova sotto il velo uguale, 4
  programmi in più (le ombre non erano ancora accese). Nessun guadagno.
* `KHR_parallel_shader_compile` non c'è sul banco (misurato) e three r128 non lo usa.

## Correzione (src/12, `_provaA720b` + passata rimandata in `_pc714`)

La prova del primo fotogramma disegnava un rappresentante per ogni combinazione di **tutti** gli oggetti, nascosti compresi. Ora un
oggetto con un antenato nascosto entra nella prova sotto il velo solo se un oggetto visibile ha già la sua combinazione (il programma c'è
già: viene solo caricato). Gli altri restano fuori dall'elenco delle prove fatte e li prova una **passata rimandata**, a fette con la
barriera della scheda grafica, quando la partita è nel gioco in 2D (`matchPhase==='playing'`, nessun velo); fuori da `playing` la
passata si ferma. Nessun pixel cambia: la prova disegna su un bersaglio 4x4; un oggetto che diventasse visibile prima della passata
verrebbe compilato al suo primo disegno, come prima del giro 720.
Rosso `__CPM_NO_G2920` = prova di prima. Testimone `__CPM_T2920` {resto, t, fine}.

## Misure (banco, 6+6 a bracci alternati, stessa build)

| | rappresentanti sotto il velo | prova sotto il velo (s) | velo (s) |
|---|---|---|---|
| prima (`__CPM_NO_G2920`) | 82-87 | 14,0 · 12,6 · 13,3 · 13,4 · 16,8 · 16,1 (media **14,4**) | 23,5 · 24,4 · 26,0 · 23,5 · 32,4 · 29,9 (media 26,6) |
| dopo | 60 | 11,9 · 10,5 · 10,2 · 9,1 · 10,1 · 12,9 (media **10,8**) | 24,6 · 19,2 · 18,6 · 19,2 · 23,9 · 32,5 (media 23,0) |

Prova sotto il velo −3,6 s, 6 coppie su 6. Il velo totale ha più rumore (la seconda serie è più lenta in entrambi i bracci) ma va nello
stesso verso in 5 coppie su 6. Programmi alla chiusura del velo 67 → 65; a fine partita 67 in entrambi. La passata rimandata dura
2,6 s nel gioco in 2D e finisce 24 s prima del primo highlight (corsa del guardiano). Non confermato sul telefono.

## Guardiano

Catena `node ci-runner.mjs giro nascosti-2920` su 7.999.733: **18/18 verdi** (schermate-97 e battito-264 compresi).

`npm run nascosti-2920` = `prova-sito.mjs` con `CPM_G2920=1` (sito, percorso vero, partita intera): rosso se la prova rimandata non
c'è, non finisce, o finisce dopo l'inizio del primo highlight. Braccio rosso col gioco di prima (`__CPM_NO_G2920`): deve cadere.
Misurato: verde (60 rappresentanti, 2,6 s rimandati, prima dell'highlight) · rosso (87 rappresentanti, nessuna prova rimandata). Riga
MAPPA di src/12 e di prova-sito.

## Fuori ambito

Disegno e movimenti dei corpi; i 22 programmi dei corpi (stesso disegno, sorgenti diverse). La 734 («Migliorare i calciatori visti da
vicino», abiti e scarpe nuovi) non era su main durante le misure: da rimisurare quando arriva.
