# Giro 1187 · PO-1413 — La sala stampa dell'intervista in 3D, rifatta da zero

**Richiesta (Antonio 21/12 20:32):** «La scena dell'intervista in 3D manca. Se riesce a farla davvero bella, sostituiamo l'attuale
template dell'intervista, altrimenti lasciamo quello. Già in passato ci avevamo provato, ma si vedeva proprio molto male. Fallo
davvero bello, un po' come il sorteggio alle urne della Champions League o delle coppe europee.»

## Cosa c'è
`SalaStampa1187` in `src/16-scene-3d-cerimonie.jsx` (scritta da zero: `InterviewStage3D` resta codice morto col rosso `__CPM_NO963`).
- Studio TV di notte come il sorteggio (giro 1021): pannello «step and repeat» nei colori del club (stemma vero da TeamBadge,
  marchio del gioco, nome del club, sponsor di `sponsorDi947`) con cornice LED, alone dietro l'eroe e velatura ai bordi;
  pedana in moquette col filo LED, pavimento lucido, americana coi fari e i coni di luce, pulviscolo.
- Tavolo con pannello frontale stampato, targhetta col nome, bottiglietta del club e bicchiere, cartellina e telefono
  dell'addetto stampa sulla sedia vuota accanto.
- Sei microfoni che convergono verso l'eroe (sotto il mento: il viso resta libero) con i cubi delle sigle: le testate dei tuoi
  giornalisti e le emittenti inventate di `TELECRONISTI` (Korward Sport, Rete Elite, Canale Nord) più tre nuove inventate.
- La platea: due file di giornalisti di spalle (istanze, colori in lineare), telefoni alzati verso il palco, telecamera sul
  treppiede con la luce rossa; lampi dei fotografi ogni 1-4 s.
- **L'eroe è vero:** corpo CGTrader seduto (posa dell'ufficio 862, riscritta in assoluto ogni fotogramma), tuta di rappresentanza
  del club, **volto della figurina** (`figurina240`, sotto il velo 1029 finché la testa non è cotta), mani sul piano con
  `_maniScrivaniaUff`, sguardo con `_sguardo891` verso il giornalista in platea (errore misurato 0,8-1,0°).
- Regia con stacchi netti: largo dalla platea → mezzo busto → tre quarti → primo piano (ciclo di 22 s).
- Sopra la scena solo la grafica TV in 2D: LIVE · Conferenza stampa, risultato (sigle dei club), sottopancia col nome.
  Domanda e risposte restano nella finestra di sempre.

## Accensione
Per ora si accende **solo** con `window.__CPM_SI1187` (le foto vanno ad Antonio prima). Se Antonio approva, un passo a parte
toglie la bandiera (verde di default) e aggiorna `intervista-2d` (oggi pretende zero tele nella sala disegnata). Rosso
`__CPM_NO_G1187` = sala disegnata.

## Misure (banco, 412x915)
- Costo, DSF 1, finestra di 6 s: **22,7 fotogrammi/s**, 53 chiamate, 24 mila triangoli, 24 texture. Per confronto, sullo stesso
  banco (censimento-1029, tela 412x384): ufficio del mister 20 fps / 61 chiamate, firma 11,3 fps / 93 chiamate.
- Heap JS dopo l'apertura: 76-79 MB contro 71 MB della sala disegnata (misura senza gc, ±30 MB di rumore).
- Pezzi fermi uniti: 47 in 7 chiamate.

## Guardiano
`npm run sala-1187` (percorso vero `forceInterview('win')`, telefono): verde = tela 3D, volto della figurina, mani sul piano,
sguardo < 5°, almeno due stacchi in 12 s, chiamate ≤ 70, nessun errore; rosso `__CPM_NO_G1187` deve tornare alla sala
disegnata. Esito: VERDE (sguardo 0,9°, chiamate 52, 2 stacchi). Riga della MAPPA di src/16.
Vicini: `intervista-2d` verde (bandiera spenta: la sala disegnata è intatta), test:logic 81/81, mappa-unica verde.

## Foto
`docs/sviluppo/giro1187/intervista-prima-dopo.jpg`: oggi (2D) e la nuova scena in quattro inquadrature, più la schermata intera.

## 1187b — accesa per tutti (Antonio 21/12 22:03, scheda «Sì, usa la 3D»)
- `_g1187()` ora vera di default; il rosso `__CPM_NO_G1187` rimette la sala disegnata (resta la ritirata, per esempio senza THREE).
- I guardiani della sala disegnata (intervista-2d, cartellone-987, stampa-144-foto, intervista-pc-416) alzano `__CPM_NO_G1187`: continuano a misurare la ritirata.
- sala-1187: il verde non alza più bandiere (prova che è accesa di default). VERDE.
- Vista da PC misurata con `CPM_SALA3D416=1 node intervista-pc-416.mjs` (bracci verde, sola misura): a 1920×1080, 1895×950 e 1366×768 la sala 3D copre 39-45% dello schermo, proporzioni 1,49, home coperta (0/160 punti), domanda affiancata a 8 px e composizione centrata (scarti 1/0 px). S3 e S6 non si applicano (tavolo e marchi sono quelli SVG della sala disegnata).
- Verdi: sala-1187, intervista-2d, cartellone-987, stampa-144-foto (scena trovata a 412 e 1440). toast-intervista-247 è rosso anche con la sala disegnata (`__CPM_NO_G1187`): non dipende da questo giro, segnalato. intervista-231 (quattro partite intere) non finisce in 10 minuti sul banco: lasciato al treno.
