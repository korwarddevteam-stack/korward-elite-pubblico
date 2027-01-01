# Giro 4065 · PO-4292 · Esultanza: la maglia tolta

**Cosa vede il giocatore.** L'eroe si sfila la maglia, la fa girare in aria e la mostra al pubblico col suo nome e il suo numero. Sotto ha una maglietta bianca (scelta: niente torso nudo, il corpo del gioco non e' fatto per quello). Nessun cartellino.

**Come è fatto.** `src/12`: `MAGLIA4065`, `_stoffa4065` (stoffa appesa alle mani), `_rimetti4065`.

**Misura.** Guardiano `npm run esultanza-maglia-4065`: maglia in mano 6,5 s, distanza maglia-mani al massimo 0,14, braccia fuori dai limiti 1,6% (sette istanti, mentre la maglia passa sulla testa). Rosso `__CPM_NO_G4065`: 0 fotogrammi.


Gesti resi piu' naturali su richiesta di Antonio (31/12 21:28): vedi RAPPORTO-giro4063.

## Terza versione (31/12 notte): movimenti registrati
- Il corpo viene da persone vere: corsa CMU 16_35, poi saltelli, un salto e l'arrivo della 142_09 (gioia). `tools/mocap-4063/giubilo.py` li unisce; il file `giubilo.glb` sta nel repo privato.
- L'eroe si toglie la maglia correndo, la fa girare in alto e salta mostrando il numero ai tifosi. A mano solo le braccia, che hanno la stoffa (`_passo4065`, `_mescola4066`).
- Guardiano verde: braccia fuori limite 1,8% (limite 3; avambraccio 26 gradi oltre per pochi fotogrammi mentre sfila), maglia in mano 6,5 s, presa 0,15, mano 1,74. Rosso: 0 fotogrammi.
- Non fatto: telefono lento, catena completa, altri gol oltre a gi20.

## Quarta versione (notte 31/12-1/1): stoffa vera
- Stessa stoffa del giro 4064: si sfila dalla testa, gira in aria appesa alla mano destra, si apre e mostra nome e numero.
- Guardiano verde: maglia in mano 6,1 s, mano-stoffa 2,7 cm (limite 7, misura nuova), stoffa attraverso la testa per un solo fotogramma mentre esce. Rosso: 0 fotogrammi.
- Provata da due gol e con maglia tinta unita e a strisce.
- Peso: circa 7 ms ogni 33 sul banco; sopra 5 ms la stoffa scende da 240 a 160 e 120 passi al secondo (guardata a 120: stessa forma). I conti si provano in anticipo mentre si entra in campo (`_telaScalda4065`). Non provato su un telefono vero.
