# Giro 3796 (PO-4023): memoria di una stagione senza ricaricare

Base: ramo col 3795 (sopra la 7.999.814). Prova sul banco, scheda grafica simulata; telefono vero non misurato.

## Misura
Robot che tocca lo schermo, dalla settimana 8 a fine stagione, 25 partite vere, 68 minuti, pagina mai ricaricata
(`CPM_PARTE2483=B CPM_STAGIONE2483=1 node memoria-2483.mjs`). Memoria nella Home dopo ogni partita, pulizia forzata.

| Partita | Settimana | Memoria |
|---|---|---|
| 1 | 9 | 153 MB |
| 3 | 12 | 176 MB |
| 7 | 16 | 180 MB |
| 14 | 25 | 183 MB |
| 19 | 31 | 188 MB |
| 25 | 38 | 188 MB |

Scene 3D rimaste vive nella Home: 0, tranne una alla 6ª partita. Cinque partite (dalla 8ª alla 11ª e la 15ª) non misurate: la sonda scambiava per scena
aperta una scena preparata di nascosto (la cena di Natale); ora non piu'.

In tre misure su 20 la memoria segnava 270-274 MB, poi tornava sotto 190. Istantanea presa in uno di quei momenti, in una seconda prova: contenuto
uguale a quello di una misura normale. Erano dati gia' liberi che il browser non aveva ancora ripreso, non una perdita.

## Difetto trovato
L'istantanea mostrava la trama della stoffa (`_TELA1741`, una sola per tutto il gioco) che teneva vivi i contesti grafici di scene chiuse.
Causa: l'involucro del giro 2482 (src/12) chiamava la `addEventListener` presa al caricamento, prima che src/16 mettesse la sua, quella che annota gli
ascoltatori per disegnatore. Quindi `staccaRendererMF` non toglieva piu' nulla da trame, geometrie e materiali: ogni scena fuori partita chiusa
restava appesa. Peso misurato nell'istantanea: circa 5 MB dopo 19 partite, piu' gli oggetti della scheda grafica (non misurati).

## Correzione
L'involucro chiama la funzione in vigore in quel momento; anche la partita, allo smontaggio, usa il distacco esatto oltre a quello a maggioranza.
Rosso `__CPM_NO_G3796`.

## Guardiano
`npm run tela-3796` (circa 40 s): un disegnatore di prova e una scena vera aperta e chiusa tre volte. Verde: 0 appesi. Rosso: 1, 2, 3.
