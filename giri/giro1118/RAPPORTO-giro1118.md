# Giro 1118 · PO-1349 (provvisorio) · tiri sbagliati negli highlight 3D — il tiro murato volava indietro

Richiesta PO 21/12 04:56: «I tiri sbagliati sono davvero sbilenchi o centralissimi», scelta sulla scheda: «Negli highlight 3D».
Riapre PO-1314 (giro 1084, misurato solo sul banco).

## Misura (partite vere, sonda scratch _p1348: copia di partite-367 che registra ogni tiro dell'eroe)
12 partite (salvataggi s5/s12 × semi 7, 2021, 33, 91, 5, 12), 43 tiri dell'eroe:
- **Fuori (12)**: escono 0,9-2,0 m oltre il palo (z 4,52-5,62), sulla linea: credibili, nessuna correzione.
- **Parati (12)**: tutti nello specchio, |z| 0,30-2,29 (mediana ~0,95); 9 su 12 arrivano entro 0,4 m dal portiere e 8 su 12 sono
  «parata addosso» (gk_block). Coerente col testo dell'esito (il tuffo c'e' solo se il testo lo dice, giro 23/410): e' questo che
  sembra «centralissimo». NON toccato qui (cambia testi e regole del portiere 23/229/295/410): da proporre al PO come pezzo a se'.
- **Murati (9)**: **2 volavano INDIETRO** (seme 33: 27,58 → 23,87 con 4,95 di lato · 26,88 → 24,37) e uno di 0,33 indietro.
  CAUSA: il bersaglio del muro (7.197, dentro il blocco dell'arco) e' calcolato dalla posizione LOGICA dell'eroe (P.playerX/Y);
  quando pallone e corpo sono altrove il volo parte dal pallone vero verso un punto calcolato da un'altra parte.

## Correzione (src/12, fuori dal blocco dell'arco, prima del muro del giro 41; rosso `__CPM_NO_G1349`)
Lo stesso spostamento (taglio verso la porta + rimbalzo di lato) si riattacca al pallone vero, con almeno 1,6 u in avanti e mai oltre
x 47,6. Il muro del giro 41 cerca poi l'uomo sul punto giusto. Testimone `__CPM_G1349` (banco), gancio di sola prova
`__CPM_SPOSTA1349` (sposta il pallone di lato sotto ?cpmtest=1, per provocare la divergenza che sul banco non c'e').

## Dopo (stessa sonda, semi 33, 7, 91, 2021 × s5/s12)
- Murati 9: avanti 1,25-6,28 u, **0 indietro** (prima 2-3 su 9). Il rimbalzo dopo il contatto torna indietro di 2-5 m, come una
  respinta vera sul corpo del difensore.
- Fuori e parati invariati.

## Guardiano `npm run tiro-murato-1349` (riga src/12-13 della MAPPA)
gi0 tiro e gi7 testa, tipo forzato «blocked», pallone spostato 7 u di lato.
- VERDE: gi0 avanti 2,15 angolo 20° · gi7 avanti 5,07 angolo 11°.
- ROSSO (`__CPM_NO_G1349`): gi0 angolo 75° · gi7 angolo 50° → il difetto si vede.
- test:logic 51/51, check-src ok, mappa-unica verde.
