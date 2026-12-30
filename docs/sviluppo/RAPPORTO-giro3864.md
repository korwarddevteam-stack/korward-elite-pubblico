# Giro 3864 · PO-4091 · Il primo disegno a tratti anche a scena aperta subito

Mandato (Antonio, 29/12): «ora spingi sul gioco!». Solo prestazioni: nessuna immagine cambia.

## Difetto
Sotto la schermata d'attesa una scena toccata prima che fosse pronta si disegnava la prima volta in un colpo solo.

## Correzione (src/16)
`_fette3864`: i materiali nuovi entrano pochi per volta, come dietro la Home (giro 3441); quelli gia' visti non si rifanno. Solo dove misurato non allunga l'apertura (`r.__f3864`): accademia, festa e dopo partita nello spogliatoio. Rosso `__CPM_NO_G3864`.

## Misure (sito `dist-web`, processore x4, bracci alternati, anche in ordine inverso; blocco piu' lungo)
| | prima | dopo | apertura media prima / dopo |
|---|---|---|---|
| accademia (4+4) | 5,9 · 3,5 · 5,0 · 3,6 s | 1,4 · 1,3 · 1,8 · 1,7 s | 18,5 / 18,7 s |
| festa (1+1, versione finale) | 4,6 s | 2,5 s | 21,5 / 22,2 s |

Scheda grafica SIMULATA: sul telefono la durata del primo disegno non e' misurata.

## Scartato
La lite: blocco 3,5 -> 2,3 s ma apertura media 19,6 -> 20,2 s (4+4), quindi resta com'era. Preparatore, casa, vacanza e matrimonio: nessun guadagno chiaro.

## Guardiano
`npm run disegno-3864`: T tratti, U stessi oggetti visibili, V tela coperta, L lite esclusa, X chiusa a meta', E errori. Rosso con `CPM_ROSSO=1`.

**Guardiano reso stabile (30/12, sul ramo con la 825).** Era rosso una volta su due a macchina carica per colpa sua: contava gli oggetti di un'altra scena
preparata dietro la Home, e un ultimo tratto finito nello stesso istante della scoperta. Ora guarda la scena disegnata sulla tela di quella schermata, un braccio
alla volta, e confronta gli oggetti rimasti spenti. Limite: con quattro o più browser insieme l'attesa dell'accademia scade (circa 11 s) e la scena si apre
senza tratti, com'era prima di questo giro.
