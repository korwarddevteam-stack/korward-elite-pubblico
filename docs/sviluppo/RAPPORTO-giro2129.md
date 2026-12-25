# Giri 2129-2132 (PO-2356 · PO-2357 · PO-2358 · PO-2359): i tiri dell'eroe

**Richiesta** (Antonio, 24/12): «I tiri devono essere più credibili».

## Nota di versione
Tiri più credibili: il piede tocca davvero il pallone, le conclusioni sono tese e veloci, il pallonetto disegna una parabola vera, e nel triangolo l'eroe calcia davvero in porta.

## Difetti misurati (39 tiri di ogni tipo, tempo dell'azione, senza deviazioni del banco)
| Giro | Difetto | Prima | Dopo |
|---|---|---|---|
| 2129 | il pallone parte lontano dal piede | 0,65-1,05 u | 0,08-0,22 u |
| 2130 | pallonetto e cucchiaio: salita secca e tetto altissimo | altezza 5,6 u, salita 44-58 u/s | 2,2 u, 6 u/s |
| 2131 | tiro in porta (gol e parata) a campana e lento | altezza 2,1-2,9 u, 9-14 u/s | 0,8-1,5 u, 14-30 u/s |
| 2132 | uno-due con tiro (9 scene: 27, 38, 82, 121, 152, 179, 180, 185, 186): l'eroe fa il gesto del passaggio, sta fermo e il pallone rotola in rete a 10 u/s; sulla parata non arriva al portiere | nessun tiro | tiro vero, 14-29 u/s; sulla parata mani del portiere a 0,3 u |

Gia' a posto, non toccati: colpo di testa (contatto 0,20-0,27 u), punizioni (0,23-0,29 u).

## Correzione (`src/12`)
- **2129** `_cgKickContact`: il pallone aspetta dove sara' il piede nel fotogramma del contatto, letto dalla clip (`_ossoClip2129`); al volo la quota di partenza e' quella del piede.
- **2130** pallonetto e cucchiaio: parabola con altezza in proporzione alla distanza e durata dalla gravita'.
- **2131** gol e parata: velocita' dal gesto, altezza dalla durata del volo.
- **2132** `_tiro2132`: nell'uno-due con tiro in porta la conclusione resta un tiro, non diventa un passaggio.
Esiti, probabilita' e durata delle azioni non cambiano.

## Tiro murato, dopo il primo giro di controlli
Col pallone sul piede il tiro murato di gi0 partiva a 41 gradi dalla porta (prima 3-8): la correzione che scansa il corpo di chi calcia scattava sempre.
Ora lo spazio del corpo parte dal piede (`_su2129`), la mira resta entro 17 gradi dalla porta (`_mz2129`) e il lato del rimbalzo si decide da dove sta il corpo: 18-20 gradi, pallone a 0,35-0,55 u da chi ha calciato.
Al tocco il punto segue il passo del difensore che corre (gi9: da 0,58-0,71 a 0,46-0,57 u).
**Controllo riparato**: `murato-corpo-1855`, `muro-tocca-1863`, `cross-tocca-2128` e il gioco (`_sulCorpo1863`) leggevano anche gli scheletri nascosti degli altri livelli di dettaglio, fermi in un punto vecchio del campo. Era questa la «instabilita'» di gi9: ora 0,47-0,56 u in ogni prova. Le soglie non sono cambiate. Chi misura le ossa usa `visualRoot`, non `root`.

## Chi fa il muro
Letto il corpo vero, il difensore scelto poteva stare a 9-18 u e scivolava 6-11 u (muro-1596 rosso). Ora la scelta (`_muro1863`) conta la strada dell'uomo e, sul cross, il tempo vero del volo; chi sta gia' sul punto e' sfavorito, perche' il piede nella scivolata va 1-3 u avanti. Sul cross lo spostamento finale vale al massimo 1,2 u e quasi mai indietro.
Misurato: gi50 4,1-4,8 u (limite 5,5), gi0 1-2 u. **Aperto**: in 2 prove su circa 20 di gi0 il solo avversario vicino partiva lontano e scivolava 6,5-8,3 u.

## Controlli
- Guardiano nuovo `tiro-vero-2129`: verde piede 0,09-0,18 u, altezza massima 1,22 u, salita del pallonetto 6,2 u/s, uno-due che arriva alla porta; rosso (`__CPM_NO_G2129`, `2130`, `2131`, `2132`) 0,23-0,84 u, 2,04-2,17 u, 49-59 u/s, uno-due senza tiro.
- Gate completo `validate-situations`: PASS (00001505) prima dell'ultima correzione al muro. Rifatto dopo, con altri guardiani in parallelo: un solo rosso, initial-state su gi24 (pallone a 23 u dall'eroe all'apertura, prima di ogni tiro). La scena rifatta 3 volte a macchina libera, in sequenza con le vicine, e' verde.
- Verdi sulla versione consegnata: muro-1596, muro-tocca-1863, cross-tocca-2128, tiro-vero-2129 (verde e rosso). Verdi sulla versione appena prima dell'ultima correzione al muro: presa-2112, test:logic, mappa-unica, tiri-367, cross-murato-1287 (braccio verde).
- murato-corpo-1855 e' al limite su gi9: un rosso (0,61 u contro 0,60), poi tre prove verdi (0,41 · 0,51 · 0,54).
- NON finiti (macchina carica): portiere-295, portiere-410, ricaduta-1858.
- presa-testa-1409: braccio verde ok; il braccio rosso non cade piu' (pallone a 1,78 u, ne servono 3), identico prima di questi giri.
- Primo giro (prima delle correzioni al tiro murato e dei giri 2187-2188): verdi tiri-367, volo-fuori-1624, muro-tocca-1863, testa-tempismo, portiere-1232, portiere-295, contatto-103, legno-rete-1761, rigore-reazione-1628, gesto-vocabolario, esiti-241, parata-vicino-1448.
- fasce-364 nel primo giro: 1 cross bocciato su 14 (salto del pallone di 28,5 u). Il salto e' a 0,1 s dall'apertura, prima della scelta, sotto il velo dell'introduzione (giro 1565), e c'e' identico senza questi giri (34,8 u): il controllo non conosce quella regola.
- shot-apex: rosso anche senza questi giri (non trova piu' il blocco d'arco nel sorgente).

## Non coperto
- Telefono vero.
- Sul banco ogni tiro e' deviato: le misure spengono la deviazione (`__CPM_NO_G628`).
- Su qualche parata (58:2, 153:0) il pallone salta alle mani nell'ultimo fotogramma: c'era gia'.
- Nella costruzione di gi27 e gi82 la camera inquadra per un tratto solo il prato: riguarda la camera degli highlight.

Video prima e dopo: `giri/giro2129/prima-dopo.mp4`.
