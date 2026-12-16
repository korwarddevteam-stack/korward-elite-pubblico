# Giro 1021 · PO-1210 — Il tabellone del sorteggio delle coppe (versione piccola)

Scelta di Antonio sulla scheda del 15/12 (giro 1012, scena S4): «Fai più piccola» → solo il tabellone con gli stemmi, niente urna né mani. Raccomandazione del 16/12: «Mi raccomando alle scene 3D, devono essere dettagliate e di qualità».

## Cosa vede il giocatore
Una scena 3D di ~9,8 s (girone) o ~7,4 s (Coppa), sempre con «Salta» in alto:
- uno studio televisivo di notte: parete LED curva nel colore della competizione (corona di stelle e sigla, motivo che scorre, griglia dei pixel), pavimento lucido con strisce luminose e riflesso colorato, americana con sei teste mobili e i loro coni di luce che spazzano, pulviscolo, due file di delegati in controluce davanti alla camera;
- il **tabellone**: cornice metallica smussata con filo luminoso, testata con emblema e nome della competizione («Sorteggio · fase a gironi» / «Sorteggio · Quarti di Finale»), il **tuo club** acceso con bordo oro e «TU», e sotto le caselle chiuse (emblema della competizione, «Urna 2/3/4», «?») che una alla volta passano una lama di luce e **si girano** mostrando lo **stemma vero** dell'avversaria (lo stesso disegno di TeamBadge), nome, lega e prestigio; una linea luminosa la lega al tuo club. In Coppa: tuo club, «VS» che pulsa, avversaria.
- la camera parte larga dalla platea, si stringe sul tabellone e accompagna ogni casella; didascalia in basso coi nomi via via estratti.

Foto 412×915 (1 s · 3,4 s · 5,3 s · 8 s girone, 4,5 s Coppa): `docs/sviluppo/giro1021/sorteggio-momenti-412.jpg`. Prima c'era solo la lista di testo del passo «La notte dei sorteggi» (girone) e nessun sorteggio per la Coppa.

## Dove
- **Girone KCC/KEC/KCF**: passo «sorteggi» del wizard d'apertura, nuovo tasto «📺 Guarda il sorteggio» (resta «🎱 Estrai dall'urna» a testo). A fine scena o «Salta» il girone risulta estratto e si conferma con «Al lavoro — girone noto ✅» come prima.
- **Coppa Nazionale**: nella sezione Coppa, sotto «prossima: vs …», tasto «📺 Tabellone del sorteggio» (tuo club contro l'avversaria del turno).
- La scena MOSTRA avversarie già decise (groupOpponents / voce di calendario): nessun sorteggio nuovo, nessun campo nel salvataggio.

## Codice
- src/16: `Sorteggio1021`, `stemmaTela1021` (TeamBadge → SVG → tela, con disco di riserva subito), banco `__CPM_APRI1021` (solo `?cpmtest=1`), testimone `__CPM_G1021`, rilascio di geometrie/tele/renderer allo smontaggio.
- src/18: stato `sort1021`, ritorno anticipato accanto a `presEvent`, i due tasti.
- Rosso `__CPM_NO_G1021`: niente scena e niente tasti.

## Cosa NON cambia
Motore, partita, carriera, salvataggio, sorteggi veri, testi del wizard, la card del sorteggio in Home (spenta da 7.491).

## Controlli
- `npm run sorteggio-1021` (nuovo, riga src/16 della MAPPA): verde VERDE (pronta, 4/4 stemmi, caselle girate a 2,5 · 4,43 · 6,34 s, tabellone nel quadro x −0,979…0,993, nomi nella didascalia, Salta in 32/32 campioni, fine a 9,81 s; Coppa 2/2 stemmi, fine 7,43 s; Salta col clic vero; nessun errore; cablaggio), rosso ROSSO.
- `test:logic` verde · `design-system` verde · `mappa-unica` verde.
- Non girati qui (lasciati al treno su GitHub): griglia-mobile, career-critical, save-compat (catena grafica), gate.

## Aperto
- Sul banco la scena gira a pochi fotogrammi: fluidità da guardare sul telefono.
- Il tabellone nella spinta sulla casella sta al limite del quadro in verticale (x fino a 0,993).
- In Coppa la scena si apre dal tasto, non da sola dopo il turno vinto (versione piccola).
