# Giro 1900 · PO-2127 — pullman e aereo, seconda passata

Richieste di Antonio, 24/12: «spingi tanto sulla grafica soprattutto!» e «Spingi anche sul miglioramento delle prestazioni!».

- **Inquadratura finale piu' vicina e piu' bassa.** Pullman: insegna, muso e tifosi piu' grandi; l'insegna resta intera anche con un nome lungo (la prima stesura la tagliava: l'ha trovata `pullman-1020`). Cestino spostato, copriva la ruota. Aereo: il nome del club a schermo passa da 89 a 127 px.
- **Le luci si specchiano sull'asfalto umido** (`_bagnato1900`): ingresso, lampioni, torri, luci blu della pista e fari del pullman, che si muovono con lui. Un velo solo, di notte e al tramonto; sull'aereo sostituisce pozzanghere, aloni e riflessi dipinti.
- **Luce accesa dentro il pullman**, si vedono i sedili.
- **Marciapiede e cordolo** avevano il fianco sullo stesso piano e si contendevano una riga di punti (0,24% del quadro, trovata da `fondali-1898`): il marciapiede e' rientrato di 10 cm, ora 0,001%.
- **Costo ripagato**: i materiali opachi non calcolano piu' un riflesso che valeva zero (`_opachi1900`), la vernice dell'aereo ha un riflesso solo, le colline non si fondono col cielo.

**Misura** (tempo di un disegno a fine ripresa, giro migliore di due, banco senza scheda grafica, non un telefono): pullman 74,7 ms contro 97,1, chiamate 104 contro 122; aereo 65,5 contro 70,4, chiamate 94 contro 105. Il banco oscilla di circa il 10%: il segno e' affidabile, il decimale no.

**Guardiano** `viaggi-1900` (V-R-R-V): velo sul 4% e 18% del quadro, distanza dal muso 15,6 contro 20,3, nome 127 contro 89 px, chiamate e tempo non sopra il rosso. Rosso `__CPM_NO_G1900`.

**Verdi**: viaggi-1900, viaggi-1759, pullman-1020/1029/1180/1315/1361/1362/1401/204, pullman-tifo-1738, aereo-1181, aereo-1348, revisione-1775, lampeggi-1241 (pullman e aereo rifatti alla fine), fondali-1898, mappa-unica, test:logic. In viaggi-1759, pullman-1180 e aereo-1181 il giro 1900 e' spento nei due bracci: le loro zone sono quelle dell'inquadratura di allora.
**Rosso**: `aereo-252` (pallone alto in partita, non la scena dell'aereo): il suo braccio rosso non si accende, 0 salti su 3. Il giro 1900 non tocca la partita; non rifatto sulla base. Non girata: catena completa.
