# Giro 3507 · PO-3734 · lo spogliatoio dopo la partita: provato e scartato (solo rapporto)

Antonio, 28/12: «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento».

## Ipotesi
Festa (giro 882) e sconfitta pesante (giro 879) si montano quando si chiude il riepilogo: prepararle di nascosto durante il riepilogo, come l'intervista del 3506.

## Misura
Carriera e partita vere, punteggio della scena forzato, processore rallentato 2 volte, scheda grafica simulata; tempo dal tocco alla scena visibile e ferma da 0,4 s senza velo.

| | senza la modifica | con la modifica |
|---|---|---|
| festa | 0,69 s | 0,40 s |
| sconfitta pesante | 0,71 s | 0,31 s |
| festa, tocco 3 s dopo il fischio | 0,69 s | non misurata |

(La colonna «con» è presa con la sonda prima della correzione qui sotto.)

## Decisione
Scartata, nessun codice. La partita appena finita ha già corpi, abiti, volti e programmi pronti: il guadagno è 0,3-0,4 s, e in cambio si terrebbe in memoria una scena intera durante il riepilogo.

## Trappola
`__CPM_G854` resta quello dello spogliatoio di prima della partita, già «pronto»: una sonda che lo legge dopo il tocco può vedere la scena prima che ci sia. Azzerarlo prima del tocco e pretendere che la condizione regga 0,4 s.
