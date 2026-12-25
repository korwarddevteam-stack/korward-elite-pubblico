# Giro 2559 · PO-2786 — La presentazione della squadra cambia col club e con l'anno

Richiesta (PO 25/12 12:56): «Data di presentazione non deve essere sempre uguale, anche nella stessa squadra, anno per anno deve essere un po' diversa,
non sempre i soliti fuochi d'artificio. E soprattutto, più il club è piccolo o grande, più la presentazione deve essere in pompa magna oppure più semplice,
con più o meno spettatori».

## Com'era
Una serata sola per tutti i 252 club: notte, passerella, nove cannoni di fiamme, ventidue fasci, fuochi, cinque chiamati. Foto: `giro2559/prima.jpg`.

## Cosa cambia (`src/16` `TEMI2559`, `tema2559`, `allestisci2559`; `src/18` testi; `src/11` spalti)
| | piccolo (fino a 57 e Primavera) | medio (58-77) | grande (da 78) |
|---|---|---|---|
| feste | sagra, merenda, palloncini, furgone | coriandoli, fumogeni, palco, palloncini | fuochi, droni, tifo, luci, palco |
| chiamati | 3 | 4 | 5 |
| spettatori (min · mediana · max) | 3.378 · 4.269 · 5.168 | 10.499 · 21.683 · 36.387 | 24.909 · 53.099 · 75.568 |
| tono dello speaker | alla buona | caldo | solenne |
- La fascia viene da `livello2413`, non modificata. La festa ruota con la stagione: su 252 club nessuna uguale all'anno prima. Fuochi: 68 anni su 360 dei grandi, mai altrove.
- Stadio vero del club, pubblico diverso per tribuna, città vera dietro (giro 2508), giorno, tramonto o notte. Nome dell'evento, spettatori, diario e registro seguono la festa.
- Ripresa finale: l'eroe resta almeno un quinto del quadro e dietro di lui si vede la festa. La panoramica d'apertura rallenta e si ferma.
- Dalla prova da giocatore: velo scuro dietro le scritte dello speaker (sugli spalti pieni non si leggevano); «stagione N» solo in apertura.
- Durata: mai più battute di prima (6, 7, 8 invece di 8 sempre).

## Costo (stesso banco, verde contro rosso)
| | triangoli | disegni | ms |
|---|---|---|---|
| piccolo | 138k / 235k | 201-204 / 180 | 80-88 / 94 |
| medio | 148k / 248k | 193-195 / 200 | 87-91 / 99 |
| grande | 221-226k / 359k | 210 / 212 | 115-117 / 126 |

Trame entro +2%. Per starci, tre quarti dei tifosi delle file alte usano un corpo da 24 triangoli.

## Controlli
Nuovo `npm run presentazione-2559` (temi e testi su 252 club, scena, costi, carriera), rosso `__CPM_NO_G2559`; strumento foto `presentazione-2559-foto.mjs`; banco tema `__CPM_TEMA2559`.
Adattati perché pretendevano la festa unica: presentazione-142, -1179, -1758, serata-261, serata-492, scene-tifo-1737, dettagli-2054, serata-vicino-2449.
In presentazione-142 le mani dell'applauso si giudicano al petto (il gesto è così dal giro 1618: era rosso anche con `__CPM_NO_G2559`).

Verdi sul codice definitivo: presentazione-2559 (A-D), -142, -1179, -1758, -200, serata-314, serata-492, serata-vicino-2449, dettagli-2054, design-system, testi-318, griglia-mobile, career-critical, audit copyright.
Verdi sul ramo prima dell'ultimo ritocco (velo, riga della stagione, panoramica che si ferma), non rigirati: presentazione-1313, -522, -550, serata-261, serata-535, scene-tifo-1737, scene-918, collo-1197, musica-316, save-compat, folla-499, mappa-unica, test:logic, tema-unico, scarpe-2229, sponsor-1588, applauso-1618, home-298, schermate-97, replay.
Rossi, su schermate che il giro non tocca (non rigirati sulla base): rosa-angoli-299 (solo barra «Vivi la settimana» contro «Sostieni il progetto» in Home; la parte sulla serata è verde), ombre-1029 (infermeria e firma), citta-2508 (0,1 ms sugli autografi).
Non girati qui: gate completo, partita-vera, presentazione-225, pelle-240 (già fra i rossi dichiarati), web-237, tunnel-285, braccia-passi-1610, festa-vicino-2448, autista-2450. Il trenino su GitHub ha risposto «non giudicato» per mancanza di posti.
Il controllo dei millisecondi in presentazione-2559, se sfora, rimisura una volta entrambi i bracci di fila; soglia invariata (+15%).

Il ramo contiene `claude/project-thread-tb6wqd` 8e94bdc5 e `claude/project-thread-o36jtm` b9a198cf.
Foto a 384×758: `giro2559/tre-fasce.jpg`, `giro2559/due-anni.jpg`.
