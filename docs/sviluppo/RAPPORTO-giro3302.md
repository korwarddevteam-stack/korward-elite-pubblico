# Giri 3302 e 3303 · PO-3529 e PO-3530: scivolata dell'esultanza senza scatto, braccio dell'arbitro che non salta

Trovati rifacendo i controlli rossi sul 3D in partita.

## 3302 · esultanza in scivolata
**Causa.** Nel fotogramma in cui l'eroe cade sulle ginocchia il corpo era mosso due volte (corsa e scivolata) e per altri quattro l'avanzo della corsa si sommava alla scivolata.

**Misura** (gol di gi2 e gi9, u/s fotogramma per fotogramma): prima 7,2 · 14,2 · 9,4 · 8,5 · 7,6 · 6,7. Ora mai oltre 7,2.

**Correzione** (src/12, rosso `__CPM_NO_G3302`): il primo fotogramma e' ancora della corsa, poi guida solo la scivolata. Guardiano `festa-corsa-2749`: prima della correzione il verde nuovo dava 14,21 (tetto 9,8), ora 7,21.

## 3303 · braccio dell'arbitro sul fallo
**Causa.** Quando il corpo lontano salta un aggiornamento della clip, le ossa restano quelle gia' puntate e venivano puntate una seconda volta: il braccio andava avanti e indietro a fotogrammi alterni.

**Misura** (falli di gi31 e gi137, scatto massimo dell'omero fra due fotogrammi): prima 58-60 gradi in 2 scene su 6; dopo mai oltre 30 in 8 scene, quasi sempre 12. Col rosso `__CPM_NO_G3303` torna a 58.

**Correzione** (src/12): se nessuno ha riscritto l'osso si riparte dalla posa della clip. Guardiano `arbitro-braccio-2324`.

## Prove riparate (il gioco era giusto)
| controllo | che cosa era | che cosa ho fatto |
|---|---|---|
| distanza-tiro-2762 | dal giro 3254 chi ha il pallone tira subito, lo scambio non c'e' piu' | quella regola spenta nei due bracci |
| volo-lontano-2818 | nel rosso l'eroe non finisce piu' sul bordo | il rosso si giudica sulla taglia (0,166 contro 0,359) |
| intervento-1800 | nel rosso la camera sta a 4,2-6,1 u, la soglia era 5 | soglia del rosso a 4 (verde 1,9) |
| vista-compagno-2083 | contava l'eroe che passa sotto l'inquadratura | l'eroe conta se la testa supera il quinto basso |
| abbraccio-raccordo-2688 | il rosso 2689 era coperto dai giri 3214 e 3267 | spenti anche quelli |
| festa-corsa-2749 | in quelle partite l'eroe festeggia vicino | aggiunti due gol forzati con la scivolata (hanno mostrato il difetto 3302) |
| inseguimento-1495, scivolata-1497 | partite dove il caso non capita piu' (non giudicati) | scene forzate, circa un minuto invece di dieci |
| arbitro-braccio-2324 | il rosso era coperto dal giro 3268 | spento anche quello |
| duello-davanti-2495 | il caso capita in una corsa su due | il banco lo provoca (`__CPM_OST2495`): verde 0 fotogrammi coperti, rosso 14 |
| pressing-fermo-2690 | il caso capita in una corsa su quattro | il banco lo provoca (`__CPM_OST2690`): peso delle gambe 0,00 contro 0,95 |

I due ganci valgono solo sotto `?cpmtest=1`: in partita non cambia niente.

## Aperti
- dribbling-226 (finta nel vuoto su gi21 e gi3), camera-252, piede-598: area dell'eroe. portiere-223, parata-100, portiere-1232, piedi-portiere-2029, intorno-portiere-2725: portieri. gigante-212, spazio-296, ritiro-1774, ritmo-2051: fuori dal 3D in partita.
