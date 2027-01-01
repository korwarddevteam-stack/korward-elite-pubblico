# Giro 4103 (PO-4330) · L'arrivo nel club nuovo — FERMO, da riprendere dopo la produzione

Stato 1/1/2027: lavoro salvato sul ramo e **non consegnato al treno**. Scelta del coordinatore
(delega di Antonio 1/1 02:23): il racconto dell'arrivo nasce intero dopo la produzione, insieme a tour
dello stadio e museo in 3D.

## Cosa c'è sul ramo
- `src/03-eventi-narrativi.jsx`: `CITTA4103` (città vere con luoghi verificati, dal rapporto del giro 2598),
  `arrivo4103(p)` (dati dell'arrivo: livello del club, calore dei tifosi, famiglia, prestito, ritorno,
  estero, rivale di reparto), `CAPITOLI_4103` (7 capitoli `wi_arr_*`: ds, spogliatoio, mister, stadio,
  città, tifosi, rivale), `capitolo4103`. Rosso `__CPM_NO_G4103`.
- `src/18-career-app.jsx`: aggancio dopo `capitolo4059` (stesso cancello `_k4059`), icona 🧳, titolo,
  etichetta «il club nuovo».
- `tests/visual/arrivo-4103.mjs` (manca ancora lo script npm e la riga di MAPPA).

## Misura dell'ultimo giro del guardiano
Verdi: A (capitoli col loro fatto, tacciono senza, fuori dall'arrivo niente), C scelte che tornano e
memoria per arrivo, D settimane vere (9 ds · 10 spogliatoio · 12 mister · 17 città · 20 tifosi),
F finestre a 360 (testo 130 %) e 412, zero errori di pagina.
Rossi: B due controlli (testi del club grande/piccolo e del prestito da riallineare al guardiano),
C effetti delle scelte oltre il tetto della Lega B (fatigue 4 > 2, form 4), E inglese non scritto
(44 testi su 46).

## Da fare alla ripresa
Inglese in `tools/lingua/diz/zz-correzioni.json`; effetti nel tetto; foto con `__CPM_G2794=1`;
nome del direttore da `dsDelClub` (altro thread); primo club da pro dopo la Primavera non coperto;
niente conteggi di trofei nel museo (mancano dati veri). Catena carriera completa prima del treno.
