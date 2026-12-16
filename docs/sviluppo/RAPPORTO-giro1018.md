# Rapporto giro 1018 · PO-1207 — Scena dell'infermeria

Ramo `claude/project-thread-tftkk4`, base `b0e9e2d`. Scena S1 delle proposte del giro 1012, approvata dal PO:
un set unico (infermeria del club), due usi.

## Cosa cambia

- **Scena nuova** `InfermeriaScena1018` (src/16, prima del blocco del giro 876): 8 s, «Salta» sempre visibile
  (zIndex 10001 come gli impegni 863), testo del medico in un pannello sotto la scena.
  - **Visite mediche**: parte dopo `acceptTransfer` (sopra la presentazione del club). «Il medico sociale»:
    eroe in maglia del club nuovo seduto sul lettino, medico in tuta in piedi davanti a lui.
  - **Fisioterapia**: parte nella prima settimana d'infortunio vissuta (`wk >= originalInjuryWeeks`).
    «Il fisioterapista»: borsa del ghiaccio sul polpaccio, due cavi verso l'elettrostimolatore.
  - Stanza: pavimento a piastrelle, pareti con fascia del colore del club, croce verde, insegna «AREA MEDICA
    <club>», armadio a vetri, carrello con monitor ECG animato, lavabo e specchio, diafanoscopio con radiografia
    del ginocchio, orologio, finestra con veneziane e campo d'allenamento, pianta, cestino, sgabello.
    Visita: statimetro, tabella ottotipica, lampada da visita, cyclette, fonendoscopio e cartella.
    Fisio: elastici, palla da ginnastica, tappetino, secchio del ghiaccio, asciugamano, rullo.
- **Fermi** (richiesta del PO): eroe seduto su un fotogramma fermo di `sit-to-stand`, medico su un
  fotogramma fermo di `idle`; le ossa si riscrivono ogni fotogramma dalla base salvata (invariante 261).
  Solo lo sguardo (`_sguardo891`) si muove. Nessuna gamba che cammina sul posto.
- **Niente compenetrazioni**: il lettino si piazza sotto il bacino reale; il corpo si alza della quota misurata
  dei vertici dentro l'ingombro del lettino (`alza` ≈ 0,072); la borsa del ghiaccio sta sopra la pelle del polpaccio.
- **Pelle dalla figurina**: compensazione delle luci misurata `RESA240.infermeria = [2.64,1.62,1.36]`
  (con il valore dell'ospedale CIE76 era 23,3).
- src/18: stato `infScena1018`, chiamate da `acceptTransfer` e dalla settimana d'infortunio; la scena è
  disegnata anche dentro il ritorno di `clubPresentation` (altrimenti la visita non si vedeva).
- Collaudo: `window.__CPM_APRI1018(inf)` solo sotto `?cpmtest=1`; sul banco serve `__CPM_INFERMERIA1018`.

## Cosa NON cambia

Effetti di gioco: nessuno (trasferimento, infortunio e recupero identici). Nessun campo di salvataggio,
nessun GAME_VERSION, niente docs/governo.

## Guardiano `npm run infermeria-1018` (riga src/16 e src/18 della MAPPA)

Controlli: A scena con 2 corpi · B «Salta» ≥ 44 px · C chiusura a tempo 7-9,5 s, «Salta» chiude entro 1 s
dal tocco · D nessun vertice dentro gli oggetti (inizio e ~6,5 s) · E strada di mani e piedi di eroe e medico
≤ 5 mm · F pelle CIE76 ≤ 12 · G club cambiato e nome nel titolo.

| braccio | esito |
|---|---|
| verde | visita: dentro 0/0, strada 0 (12 campioni), pelle 3,4, 8400 ms · fisio: dentro 0/0, strada 0 (11), pelle 1,9, 8257 ms · salta: 5476 ms → **VERDE 3/3** |
| rosso `__CPM_NO_G1018` | scene assenti 2/2, trasferimento intatto → **vede** |
| rosso `__CPM_NO_G1018F` + `A` | eroe 51-52 vertici nel lettino, medico mani 0,73-1,17 m / piedi 0,63-0,79 m → **vede 2/2** |

Il testimone della strada ora campiona ogni 5 fotogrammi (con 15 sul banco lento a volte arrivavano solo 3 campioni).

## Altri controlli

- `check-src`: IDENTICO byte per byte. `mappa-unica`: verde. `test:logic`: verde. `design-system`: verde.
- `career-critical`: **rosso** su `(1) IL RIFERIMENTO SOPRAVVIVE ALL'USCITA dal pre-partita` (playing-mdref-test).
  Rifatto sulla base `b0e9e2d` senza le mie modifiche: **stesso rosso**. Non è di questo giro; non è in ROSSI-DICHIARATI.
- Non girati qui: `ci-runner giro` completo e la mappa intera (al treno su GitHub Actions).

## Foto

`docs/sviluppo/foto-giro1018/visita.jpg`, `fisio.jpg` (412×915, corpi accesi, notte). Nessun nome di giocatore.

## Aperti

- Il medico usa il corpo del pacchetto con la tuta del giro 573 (niente camice): un camice vero sarebbe un giro a parte.
- La qualità visiva (proporzioni, luci) va giudicata dal PO sul telefono: non posso confermarla dal banco.
- La fisioterapia parte solo una volta per infortunio (prima settimana vissuta); infortuni simulati senza settimana vissuta non la mostrano.
