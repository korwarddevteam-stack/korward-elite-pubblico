# Giro 2048 · PO-2275: l'intervista della settimana in una zona mista 3D

Origine: Antonio 24/12, «L'intervista settimanale è normale che non sia 3D?» e, sulla scheda, «Sì, zona mista semplice in 3D».

## Cosa si vedeva
L'intervista settimanale era un riquadro sopra la Home, senza scena (dopo la partita invece c'è la sala stampa).

## Cosa è cambiato
- `ZonaMista2048` (src/16): di giorno, nel centro sportivo. L'eroe in piedi in tuta davanti al pannello con stemma vero, nome del club e lo stesso sponsor della maglia; un giornalista gli tende il microfono (presa vera delle dita), altri due microfoni sulle aste con cubi mai dello stesso colore, nastro nel colore del club, telecamera, campo d'allenamento oltre la vetrata. Tre inquadrature con stacchi, sottopancia col nome.
- Se chi chiede è una giornalista, il microfono lo tiene un altro inviato: il pacchetto dei corpi ha solo uomini.
- src/18: la settimanale usa il foglio dal basso come la conferenza. Se le tre risposte non ci stanno: via le righe di contorno, poi il foglio sale lasciando una striscia di scena, poi scorre dentro.
- «In sala» diventa «Presenti … in fila».
- Durante «Vai al prossimo momento» la finestra non si monta (giro 194), quindi neanche la scena.
- Rosso: `window.__CPM_NO_G2048`.

## Misure
| | zona mista | sala stampa |
|---|---|---|
| un disegno (mediana, due giri) | 57,6 e 59,5 ms | 77,6 e 85,2 ms |
| disegni / triangoli | 41 / 27 mila | 64 / 43 mila |

Risposte: tutte e tre in vista a 360x640 e 384x758 col testo normale, raggiungibili col +30%. Mano del giornalista a 4-5 cm dal manico (nocche). Dopo la risposta i contesti grafici vivi passano da 1 a 0.
Pelle: `RESA240.zona2048` misurata col testimone 240 su tre volti.

## Controlli
- Verdi: zona-mista-2048 (verde e rosso, anche 1280x800), settimanale-1932, sala-1187, conferenza-1577, intervista-1309, intervista-1431, intervista-pc-416, interviste-183, toast-intervista-247, zfight-1241 (scena nuova), design-system, griglia-mobile, save-compat, test:logic, mappa-unica, bimbi-pelle-1880.
- momento-194: verde; in una corsa su tre, sotto carico, è mancata la riga del riepilogo della Primavera (nella corsa la finestra non si monta: non dipende dalla scena). Il suo braccio rosso ora spegne anche il 2048, perché con una scena 3D aperta la corsa va in pausa (giro 1242) invece di fermarsi.
- bimbi-pelle-1880: dopo l'unione con main il braccio rosso B si pretende solo in ospedale; soglie invariate.
- Non conclusi: intervista-231 (quattro partite intere, oltre 9 minuti; riguarda il dopo partita). career-critical: primi tre controlli giusti, poi tempo scaduto a 290 secondi. Non girati: gate completo, partita-vera.

## Seconda consegna: i corpi (Antonio 24/12, «il giornalista ha braccio corto, spalle strette ecc»)
Le ossa erano già lunghe e larghe come negli highlights: a ingannare erano la posa, la manica e l'inquadratura.

| | prima | dopo | highlights |
|---|---|---|---|
| giornalista, spalle / anche | 2,34 | 2,34 | 2,34-2,40 |
| giornalista, spalla sotto il collo (in anche) | -0,91 | -0,52 | da -0,44 a -0,52 |
| eroe, spalla sotto il collo (in anche) | -0,96 | -0,51 | da -0,44 a -0,52 |
| omero / statura | 0,113 | 0,113 | 0,10-0,13 |
| avambraccio / statura | 0,137 | 0,137 | 0,12-0,155 |
| gomito del braccio col microfono | quasi teso | 124-128 gradi | |

- Spalle: la quota viene dal giro 2019 (thread braccia), dentro `_spalle146`: qui nessuna regola propria. La colonna «prima» delle spalle è misurata spegnendolo.
- Manica: col giro 2014 la giacca ha la manica lunga vera; prima si vedeva una manica corta sopra il braccio tinto.
- Braccio: il giornalista è più vicino e la mano sta davanti alla sua spalla, che respira. A punto fisso il gomito andava da 118 a 172 gradi.
- Inquadratura C: da dietro il giornalista il braccio spariva e la mano sembrava uscire dal petto. Ora è di fianco ai due.
- Mano: nel corpo leggero due vertici della punta dell'indice pesavano sul medio (stirati 3,7 volte, un artiglio): `_dita2048`. Manico del microfono da 3 a 4 cm.
- Riga del giubbotto blu scuro invece che bianca (sembrava una tuta). Nastro 12 cm più indietro: toccava la mano del giornalista.
- Guardiano: punto G (spalle, omero, avambraccio, gomito su cinque istanti); con `CPM_FLAG=__CPM_NO_G2019` cade.
- Costo: 127 e 116 ms a disegno contro 179 e 197 della sala stampa (banco carico, stesse condizioni); 41 disegni e 32 mila triangoli contro 60 e 45 mila.
- Rifatti e verdi: zona-mista-2048 (412x915, 360x640 anche +30%, Primavera, 1280x800, rosso), spalle-scene-2019 sulla scena (verde e rosso), settimanale-1932, conferenza-1577, design-system, mappa-unica.
