# Giro 1053 · PO-1256 · volti in partita al sole e al tramonto

Ramo `claude/project-thread-1xnmv1`. Tocca solo il materiale delle **teste cotte della partita** (src/16), solo **di giorno e al tramonto**.

## Difetto, misurato sulla versione attuale (7.999.431)
Sonda nuova `sonda-1053.mjs`: partita vera (save di prova), solo dentro gli highlight (il 3D della partita), testimone 532 (resa con le
luci e ritratto cotto sugli STESSI pixel). Riquadro largo 0,28 (guance e zigomi; quello di guance-627, 0,18, prende solo il centro del
viso e in partita non vede niente: 0-0,7 %). Per foto: % di pixel oltre 8 L* sotto (scuri) o sopra (chiari) il ritratto, tolta la mediana
del viso, nelle colonne < 30 % e > 70 %, righe 25-95 %.
- **Giorno** (10 primi piani): scuri 1,5-13,5 %, mediana 3,5. **Tramonto**: 1,6-14,1 %, mediana 4,3. Al ritiro al tramonto (giro 1047) 0-0,2 %.
- Dove: sotto mento e mascella, nell'orbita dal lato in ombra, ai lati del naso: l'ombra che il ritratto ha già dipinto, contata una
  seconda volta dalle normali della testa cotta (la stessa causa del giro 1047, che l'aveva corretta solo al ritiro al tramonto).
- **Macchia chiara**: su un volto di giorno (stessa posa, clip ferme, `stessa-posa-giorno.jpg` riga 1) il 17,3 % della guancia girata verso
  la luce stava oltre 8 L* sopra il ritratto. Prove sulla stessa pagina e stessa posa: rugosità 1 e metallo 0 sono già così (non è un
  riflesso); **sole spento: 21 %** (non viene dal sole, viene dai riflettori dello stadio); **normale del viso in avanti: 2,5 %**.
  Al ritiro la macchia chiara del rapporto 1047 non esce sopra la soglia nei miei 12 primi piani (0-0,9 %).

## Correzione
- La normale piegata `n1047` (giro 1047, già presente sulla geometria della testa cotta) la usa anche lo shader delle teste della
  **partita**, con un interruttore condiviso `_W1053` che `d532Partita` scrive con l'ora: 1 di giorno e al tramonto, 0 di notte.
  Di notte, in cerimonie, ritiro e spogliatoio non cambia niente.
- Il fattore D532 della partita **non cambia**: la tinta resta (mediana dL dei corpi negli highlight **+0,2** contro +0,4 senza; al
  tramonto +0,6 contro 0,0; ingresso in campo di giorno +2,3 contro +1,7, dentro la banda ±2,7 di pelle-1046).
- Rosso `window.__CPM_NO_G1053`: niente normale piegata in partita, come main.

## Guardiano `npm run volti-1053`
Partita di giorno e al tramonto, 10 primi piani per ora, misura della sonda. VERDE: ≥ 16 foto, mediana scuri ≤ 2,2 %, nessuna foto con
chiari > 3 %, mediana dL dei corpi entro ±2,5. ROSSO (`__CPM_NO_G1053`): mediana scuri ≥ 3,0 %. Riga nella MAPPA (src/16).
Esito in sessione (~10 min): **verde mediana 1,63 %** (chiari max 1,62 %, dL +0,2) · **rosso 4,77 %** (fino a 14,9 %).
Soglie a metà strada fra le misure dei due bracci (verde 1,3-1,6 · rosso 3,6-4,8).

## Altri controlli (in sessione)
- `guance-1047` verde (max 0,22 %; rosso fino a 14,6 %).
- `teste-chiare-532`: rosso alla prima corsa (partita di notte dL 4,3, girata in parallelo con guance-1047 a macchina carica, 8 corpi
  pescati in un altro highlight), **verde da solo** (partita di notte +0,4, ritiro +3,4). La notte non la tocco.
- `pelle-1043`: **1 rosso su 3** sul mio ramo («D autografi-883: bambini 17,2 dal ritratto»), poi 2 verdi di fila; su main verde 1 su 1.
  Gli autografi non passano dalla modifica (l'interruttore lo scrive solo la partita e vale 0 finché non si gioca di giorno o al
  tramonto): lo considero instabile, non posso confermarlo con più corse.
- `pelle-1046` verde (notte +1,4, rosso +4,5).
- `test:logic` 51/51, `save-compat` 15/15, `mappa-unica` verde.
- **Non girati qui**: `memoria-938` (oltre 10 min), `career-critical`, `griglia-mobile`, gate, catena completa: al treno su Actions.
  Memoria: nessun dato nuovo (l'attributo `n1047` c'era già, cambia solo lo shader: una chiave di programma al posto di un'altra).
- Mani e dita: non toccate (solo il materiale della testa).
- Tele delle teste: nessun `willReadFrequently` aggiunto.

## Sullo schermo
Telefono 412, ingrandito ×6 (`schermo-telefono-x6.jpg`): in partita i visi sono di 10-15 px, la differenza a schermo non si vede;
si vede nei primi piani (`primi-piani-prima-dopo.jpg`: prima, dopo, ritratto, di giorno e al tramonto; `stessa-posa-giorno.jpg`).

## Cosa NON cambia
Notte, ingresso di notte, ritiro, cerimonie, spogliatoio; D532 di ogni scena; corpi, mani, capelli; `_guance627`/`_naso596`/`_orbite604`.

## Aperto
- Sotto il mento resta qualche chiazza scura in alcuni primi piani dal basso (fino al 6 % nel verde): è ombra vera della mascella, il
  ritratto ce l'ha più chiara. Non l'ho toccata.
- Ritiro di giorno (sole alto, non partita): non misurato in questo giro.
- `pelle-1043` bambini degli autografi: un rosso su tre, da guardare se torna.
