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
