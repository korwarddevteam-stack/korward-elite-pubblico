# Giro 3147 · PO-3374: le mani non scattano nelle scene 3D

**Difetto.** Nelle scene fuori partita una mano faceva ogni tanto un salto di 1-5 cm in un fotogramma solo, col gomito fermo.
Trovato dal controllo `fisio-mani-2627`, rosso anche su main 760 (passo 1,06 cm contro 1).

**Causa.** Le ossa delle braccia hanno gli assi non perpendicolari (la corporatura allarga il corpo in modo diverso sui tre assi). Da quegli assi la
rotazione di mondo si legge in modo instabile: la formula cambia ramo da un fotogramma all'altro. E la mira fatta con quella rotazione arrivava circa
1 cm lontano dal punto: ogni volta che una regola entrava o usciva la mano saltava.

**Correzione.** `_mira3147` (src/12): la rotazione si calcola nello spazio del genitore, dove la mira e' esatta; dove serve la rotazione della mano si usa `_qW908`,
che c'era gia'. Applicata in `_spalle146` (passo delle mani), `_ik1025`, `_impugna1711` (src/12) e in `_mano1019`, `_ik1581`, `braccia_SF3` (src/16).
Rosso `__CPM_NO_G3147` (= com'era).

**Misura** (210 fotogrammi a 1/30 s; scatto = passo oltre 0,5 cm e oltre tre volte i vicini):

| scena | prima | dopo |
|---|---|---|
| infermeria, fisioterapista | 2-4 da 1,1 cm | 0 |
| spogliatoio, mister | 4 da 2,3-3,7 cm | 0 |
| cena di beneficenza, eroe | 6 da 1,2-1,5 cm | 0 |
| sala stampa, presidente | 5 da 1,0-1,4 cm | 0 |
| firma, eroe | 1 da 2,0 cm | 0 |
| presentazione | 1 da 0,6 cm | 0 |

Zona mista, ufficio, pullman, spot, ospedale, scuola, bordocampo, ritiro: zero gia' prima.
Alla festa resta un passo secco dell'eroe: e' il brivido voluto dopo il secchio d'acqua, non un difetto.

**Guardiano.** `npm run mano-scatti-3147` (~1 minuto, sette scene verdi e quattro col rosso), righe src/12 e src/16 della mappa.

**Controlli.** Verdi: mano-scatti-3147, fisio-mani-2627 (era rosso su main 760), fisio-mani-3146, mani-firma-1882, mani-staff-2873, braccio-908,
braccia-passi-1610, viso-braccia-1879, mani-1876, palleggio-mani-2220, coppa-mani-191, braccia-sf3, gelo-1958, polsi-festa-2980, festa-braccia-3114,
braccia-contrasto-1696, polso-1878, gomito-1592, mani-secchio-2219, presa-comoda-1410, coppa-in-mano-1711, mappa-unica, check-src.
Rossi con gli stessi numeri anche su main 760 (il braccio verde e' a posto, e' il braccio rosso che non separa piu'): tuffo-braccio-2000 (rosso 2222), braccia-1875 (flessione 64-67
contro 75). Non girati, al treno: gate, partita-vera, sentinelle, spalle-146, pelle-240, memoria.
