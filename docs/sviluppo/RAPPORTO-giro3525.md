# Giro 3525 · PO-3752 · la festa con la squadra è pronta quando si tocca

Antonio, 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

## Prima
Titolo, promozione e salvezza mostrano sulla Home il tasto «Festeggia con la squadra». La festa nello spogliatoio (giro 387, 394) si montava solo al tocco: 5,9 s di attesa sul banco.

## Dopo
Finché il riquadro è sulla Home la festa si monta dietro (macchina del giro 3441, chiave `festa`), muta e con l'orologio fermo. Al tocco si apre già completa e parte la musica. Se si cambia pagina si smonta. Ha la precedenza sul discorso del presidente, non sulla firma di un contratto.
I corpi dello spogliatoio, quando la scena si prepara dietro un'altra schermata, si vestono uno alla volta (vale anche prima della partita, dietro le formazioni).

| processore 2 volte più lento, scheda grafica simulata | prima | dopo |
|---|---|---|
| dal tocco alla festa | 5,93 s | 0,39-0,64 s |
| Home ferma mentre si prepara (tutti i corpi insieme → uno alla volta) | 1312 ms | 701-957 ms |

Il telefono vero non è stato misurato.

## Codice
- src/16: `festa3525`, `firmaFesta3525`, `stageFesta3525`, `rosaFesta3525`; in `Spogliatoio854` la musica parte quando la scena si vede (`musica3525`) e i corpi si montano con un generatore (`monta`).
- src/18: `d3525`/`k3525` accanto alla preparazione del discorso; la festa passa da `ScenaPronta3441 k="festa"`.
- Rosso `__CPM_NO_G3525`.

## Guardiano
`npm run pronta-3525`: tempo, Home ferma, inizio, muta prima del tocco, musica dopo, effetti e foto nel diario, scena chiusa, scena smontata cambiando pagina. Rosso: cade solo il tempo.

## Controlli vicini
Verdi: festa-387, salvezza-394, festa-882, pronta-3489, pronta-3444, spogliatoio-854, spogliatoio-879, spogliatoio-871, spogliatoio-1026, spogliatoio-2415, memoria-scene-3398, career-sim, design-system, test:logic, mappa-unica.
Rosso: fascia-434, una finestra copre il tasto prima della scena; è già nell'elenco del treno grande, non rifatto col giro spento.
Non girati: gate, partita-vera, catena.
