# Giri 2187-2188 (PO-2414 · PO-2415): rovesciata e parata comoda

**Richiesta** (Antonio, 24/12): «I tiri devono essere più credibili». Seguito dei giri 2129-2132.

## Nota di versione
Nella rovesciata il piede colpisce davvero il pallone, e nelle parate facili il pallone va dritto al portiere senza sterzare all'ultimo.

## Difetti misurati
- **Rovesciata** (gi68, gi1, gi41): piede e pallone a 0,54-0,63 u nel fotogramma del colpo.
- **Parata comoda** («parata facile», gi58 rigore, gi153): il portiere scivolava in piedi fino a 2,8 u di lato mentre il pallone andava a 0,8; nell'ultimo tratto il pallone sterzava di 1,6-2,3 u per finirgli in mano, da 28-31 a 56-64 u/s. Causa: il punto della presa veniva riscritto da quello del tuffo.

## Correzione (`src/12`)
- **2187** il pallone aspetta in aria dove il piede sara' al colpo (stessa lettura della clip del 2129).
- **2188** il portiere resta sul punto della presa; l'ultimo tratto corregge solo lo scarto fra bersaglio e mani; il volo punta alla quota vera delle mani (1,5 u).
Esiti e probabilita' non cambiano.

## Dopo
- Rovesciata: 0,21 (gi68), 0,22 (gi1), 0,12 u (gi41 parata).
- Parata comoda: velocita' costante (massima 1,03-1,15 volte la mediana; prima 1,76-2,15), pallone nelle mani a 0,1-0,3 u, portiere fermo o al piu' 0,8 u di lato.

## Controlli
- Guardiano `tiro-vero-2129` esteso (gi68, gi58:2, gi153): verde e rosso (`__CPM_NO_G2187`, `__CPM_NO_G2188`).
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
- Il tocco al volo da lontano (gi49) viaggia a 42 u/s, come prima di questi giri.
