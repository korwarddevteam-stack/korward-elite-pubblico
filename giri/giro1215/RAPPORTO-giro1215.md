# Giro 1215: nastro-835 contava i metri, non la copertura

**Rosso del treno del 22/12:** «panchine: solo 47,5 u di pannello» in tutti e tre gli stadi.

## Causa: il controllo, non il gioco
Il nastro della competizione si costruisce sopra i cartelloni veri del lato (giro 835).

Dal pezzo 18 di hl2112 («la fila dei cartelloni si apre davanti alle panchine»), sul lato panchine non c'è più un cartellone fra x −20,6 e 20,6. Lì il nastro giustamente non c'è, e restano due tratti da 23,75 u.

La soglia fissa di 60 u era un sostituto della regola vera e oggi non si può più raggiungere.

## Correzione (`nastro-835.mjs`)
La regola PRESENTE ora giudica la copertura. Su ogni lato si controlla un punto ogni 0,25 u di cartellone fuori dal varco del tunnel:
- almeno il 97 % di quei punti deve avere il nastro sopra;
- il lato deve avere almeno 30 u di nastro.

`CPM_NO1215=1` rimette la soglia fissa di prima.

## Misura (`npm run nastro-835`, notte)
| Braccio | Esito |
|---|---|
| verde | 3 stadi, 0 guasti (copertura 100 %) |
| rosso (`__CPM_NO_G835`, nastro steso) | visto in 3 stadi su 3 |
| `CPM_NO1215=1` | 3 guasti, come nel treno |
