# Giro 3477 / PO-3704: l'offerta non ferma la pagina

Richiesta (28/12): «cerca di ottimizzare le prestazioni il più possibile!». Difetto trovato giocando una carriera intera sulla 798.

## Causa
`legaDopoTrasferimento212` (src/09) giocava col motore TUTTE le giornate passate del club nuovo, dentro il disegno dell'offerta o dentro
il tocco «Accetta». Con un club di un'altra lega la classifica viene dal mondo (giri 633 e 927) e quel lavoro si buttava via.

## Correzione
- Ogni giornata si gioca solo quando qualcuno la legge (`_gio3477`), stesso seme e stessa memoria di prima.
- Club della stessa lega: servono tutte, quindi `preparaOfferta3477` (src/14, effetto in src/18) le gioca a fette da 10 ms mentre leggi
  l'offerta. Chi accetta prima che siano pronte aspetta solo quelle mancanti.
- Rosso `__CPM_NO_G3477`.

## Misure (banco, CPU x4, salvataggio S12 alla settimana 22, blocco più lungo)
| caso | prima | dopo |
|---|---|---|
| offerta da un'altra lega | 3331 ms, 19 partite | 108 ms, 0 partite |
| firma con un club della tua lega | 3414 ms, 19 partite | 73 ms (preparate prima) |

Classifica d'anteprima, calendario e classifica dopo la firma identici nei due bracci. Telefono vero non misurato.
Fuori ambito: la cessione accettata nella notte del mercato (870) non passa dalla finestra dell'offerta, quindi non ha la preparazione a
pezzi; con un'altra lega guadagna comunque.

Guardiano: `npm run offerta-3477` (quattro pagine, circa 50 s).
