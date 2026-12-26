# Giro 2757 · PO-2984 — La parata senza niente davanti all'obiettivo, coi colori del club e con la voce della gente

Nasce dal video della festa a Roma chiesto da Antonio il 25/12 («Fammi vedere il video di festeggiamenti a Roma della Lazio please»): guardandolo si sono visti quattro difetti.

## Cause e correzioni (valgono per ogni club, rosso unico `__CPM_NO_G2757`)
- **Lampione davanti alla camera del marciapiede** (fino all'8-9% della larghezza): sotto le 17 u dalla camera il palo si assottiglia, a 12 sparisce. Nello shader dei lampioni uniti (`_lontani2757`, src/16), nessun disegno in più.
- **Fumo che sbianca tutto lo schermo** quando un pennacchio attraversa la camera: gli sbuffi si diradano sotto le 26 u e spariscono a 11 (`_fumo2757`).
- **Bandiere e sciarpe grigie**: la scena sviluppa il colore (ACES + uscita sRGB) ma le stoffe, che hanno uno shader modificato, restavano fuori dalla conversione e uscivano schiarite due volte. Ora `tifo1737` con `vivi` le converte e le tiene fuori dalla curva (`_vivi2757`, src/11; solo la parata lo chiede). Lo striscione «CAMPIONI» è bianco.
- **Riga «… · la città in festa» illeggibile sui palazzi**: sfumatura scura dietro al titolo.
- **Suoni** (`corteo2757`, src/09): brusio dello stadio, cori della curva, applausi ed esultanze già nel gioco (CC0), bus «Pubblico», alla pari o sotto la musica di fine stagione. Si caricano all'ingresso e si liberano all'uscita.

## Misure (verde / rosso)
Palo più largo, camera provocata a 5 u: 1,3% / 9,4% del quadro · fumo, camera provocata: 0 / 27 livelli medi su 255 · bianco delle bandiere: 255 / 206 · pixel celesti sulla stoffa: 51% / 0,4% · sorgenti audio dopo la chiusura: 0.

## Controlli
- Nuovo `npm run parata-pulita-2757` (verde e rosso), in MAPPA su src/16.
- Verdi: mappa-unica, tema-unico, design-system, citta-2508, parata-833, 969, 843, 1755, gente-2534, bus-2625, bandiere-2538, musica-2562, audio-161, save-compat, test:logic, griglia-mobile, web-237, career-critical, home-298.
- `parata-838` e `parata-1029`: rossi una volta con tre controlli in corsa insieme, verdi ripetuti con due (come sulla base).
- `parata-legibility` era già guasto sulla base (`_g2625 is not defined`: estrae dal gioco un pezzo che chiama una funzione del giro 2625): riparata la sonda, ora verde. La prima sfumatura del titolo, quasi nera, portava i pixel neri al 25%: rifatta in blu notte, 12,3%.
- `schermate-97` verde. Le altre sentinelle non sono state girate: restano al treno.

Foto: `giro2757/prima-adesso.jpg` (sopra prima, sotto adesso).
