# Giri 1628, 1629 e 1760 (PO-1855, PO-1856, PO-1987): rigori e punizioni, dopo il tiro

Metodo: scene riprese a fotogrammi con l'orologio della pagina a passi (0,05-0,1 s), corpi accesi, telefono. Riprese la serie finale, i rigori
e le punizioni dei compagni, i rigori e le punizioni dell'eroe.

## Cosa si vedeva e perché
- **Pallone appeso (1628).** Dopo l'arrivo il pallone restava fermo per circa due secondi a 1,80 sui tiri alti e a 0,50 sugli altri. Il tempo del
  volo si ferma a 1 e ogni fotogramma riscriveva la posizione d'arrivo sopra la caduta. Sulle punizioni dei compagni scendeva in linea retta.
- **Portiere che salta in piedi (1628).** La radice saliva di 0,5-0,6 u mentre la clip del tuffo era ancora in piedi; il corpo toccava terra prima
  dell'arrivo del pallone.
- **Chi calcia fermo (1629).** Le braccia alzate erano del manichino nascosto: il corpo vero restava immobile, sia sul gol sia sull'errore.
- **Barriera accovacciata (1760).** Sulle punizioni dell'eroe i quattro restavano nell'attesa in difesa per tutta la scena; il salto partiva durante
  la rincorsa, su tre uomini, e finiva prima del calcio.

## Cosa cambia (src/12)
- `_dopo1628`: dopo l'arrivo gravità, rimbalzi, respinta del portiere, palo, rete, cartellone, barriera; usata da rigori e punizioni del ramo della serie.
- Portiere: quota data dalla clip, distesa guidata dal volo (`_ext465`, bandiera `_so1628`), radice prima del pallone: ci arrivano le mani.
- Gesti `cielo577` e il nuovo `testa577` (mani alla testa) per chi calcia.
- I quattro di `_w72` in piedi e in salto (0,45 u) dal contatto.
Esiti, probabilità e tempi del tabellino non cambiano. Interruttori: `__CPM_NO_G1628`, `__CPM_NO_G1629`, `__CPM_NO_G1760`.

## Misure
| | prima | dopo |
|---|---|---|
| quota del pallone 1,1 s dopo l'arrivo | 0,50 (1,80 sui tiri alti) | 0,22 |
| radice del portiere nel tuffo | +0,48 / +0,60 | 0 |
| mani-pallone sulla parata, rigore / punizione | 0,63 / 0,94 | 0,12 / 0,08 |
| barriera dell'eroe accovacciata al calcio | 0,99 | 0 |
| salto della barriera dopo il calcio | 0 | 0,45 u, quattro su quattro |

## Guardiani
Nuovi: `rigore-reazione-1628` (verde e rosso di 1628+1629), `barriera-salta-1760` (verde e rosso).
Ritoccati: `punizione-926` e `punizione-932` giudicano la fascia dei pali quando il pallone arriva sulle mani (ora poi esce di lato);
`punizione-926`, parte B: `p926-1` non ha più punizioni del compagno, identico sulla base 63743b91, sostituita con `p926-6`.
