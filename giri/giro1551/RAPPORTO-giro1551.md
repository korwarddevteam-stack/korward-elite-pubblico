# Giro 1551 · PO-1778 — la maschera dei capelli fermava la pagina sulle Formazioni

Voce nuova: secondo difetto riprodotto giocando coi tocchi (CPU x4, testo 130%, percorso vero).

## Partite giocate in questo giro
- Partita con l'eroe che parte dalla panchina (stanchezza 92) fino alla Home: tutti i tocchi sotto 0,4 s tranne
  «Salta l'attesa →», con un fermo di 1,7-3,2 s subito dopo. Profilo CPU: il compito JavaScript più lungo dopo il
  tocco è 187 ms (cottura di una testa), il resto del fermo è disegno della grafica simulata del banco. Non è
  codice del gioco: **non confermato sul telefono**, non toccato.
- Partita con stanchezza 70, per vedere l'uscita dell'eroe sostituito: fino al 5° highlight nessun tocco sopra
  0,45 s in partita, ma «Ingresso in campo» toccato 2 s dopo l'apertura delle Formazioni ha aspettato **1,8 s**
  anche col giro 1550 già dentro. L'uscita dell'eroe non è arrivata entro il tempo della sonda: resta per il giro dopo.
- La finestra «Prometto / Non prometto niente» che la sonda segnalava come coperta è un riquadro della Home in fondo
  alla pagina, sotto la barra dei tasti: la sonda guardava un pezzo scorso, non un difetto.

## Difetto riprodotto
Profilo CPU sulle Formazioni (tocco a 2 s, tre pagine: 601 / 1456 / 575 ms di attesa del tocco): oltre alla nascita
dei corpi (`_buildAvatars907`, ~1 s, da trattare a parte) c'è un compito di **814 ms** tutto in `getImageData`, dentro
`_maschera240` (src/16): la maschera dei capelli si ricava disegnando due ritratti 2048x2048 in una tela 2D da 256 e
leggendone i pixel. La decodifica dell'immagine avviene lì, sul filo principale (il disegno della tela è differito e
si paga alla lettura). `decode()` sull'immagine non basta (misurato: 330-412 ms lo stesso).

## Correzione
I due ritratti passano da file → Blob → `createImageBitmap` (decodifica fuori dal filo, come la Home dal giro 1330),
dallo stesso file dell'`<img>` che il gioco ha già scaricato (il webp di `urlTesta233`). La tela da cui si leggono è
«da leggere» (`willReadFrequently`) e riduce con `imageSmoothingQuality='medium'`. Se fetch o la decodifica falliscono
si torna all'`<img>`. Rosso `__CPM_NO_G1551` = `<img>` come prima.

## Misure (CPU x4, pagina nuova per braccio)
| browser | lettura di un ritratto prima | dopo | maschera |
|---|---|---|---|
| Chrome 158 (banco) | 231-383 ms | 26-46 ms | identica (f1d924f4, 6188 pixel di capelli) |
| Chrome 161 (runner) | 240-295 ms | 31-38 ms | uguale a quella del 158 |

Sul 161 la versione di prima dava già un'altra maschera (4e5543fd, 5965 pixel di capelli: il 161 riduce l'`<img>`
in modo diverso dal 158). Con la correzione il 161 dà la stessa maschera del 158: 223 pixel di bordo su 65.536
(0,34% della maschera) cambiano solo su quel browser. Lo dichiaro: la maschera dipendeva già dalla versione del browser.

Tentativi scartati (misurati): solo `decode()` (nessun guadagno); solo `willReadFrequently` (290-350 ms); bitmap
dal PNG invece che dal webp (maschera diversa: il gioco usa il webp).

Sulla partita: attesa del tocco su «Ingresso in campo» a 2 s dalle Formazioni 129-716 ms nelle pagine provate dopo
la correzione (prima 575-1456). Resta il compito della nascita dei corpi (~1 s), per un giro suo.

## Guardiano
`npm run maschera-1551` (riga della MAPPA di src/16 + riga sua): pagina nuova per braccio, ritratti del gioco
preparati come in partita, `_maschera240()` a CPU x4; giudica la lettura più lunga (tetto 150 ms) e l'impronta della
maschera (uguale in tutte le pagine verdi; contro il rosso uguale, oppure entro il 5% dei pixel di capelli, l'eccezione
del 161). Verde 158: 43 ms contro rosso 322 ms, una impronta. Verde 161: 46 ms contro 289 ms.

## Altri guardiani
- capelli-1035 verde · mappa-unica verde.
- pelle-240: ROSSO sul braccio di controllo `rosso630` («metro: non giudicato — nessun viso cotto che il riquadro segni
  oltre 12»), identico col mio cambio spento (`__CPM_NO_G1551` in ogni pagina): rosso già sulla base, non di questo giro.
  Gli altri bracci (verde, rosso606) come atteso.

Non confermato sul telefono.
