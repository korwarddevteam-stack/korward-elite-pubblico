# Giro 1755 · PO-1982 — La parata del titolo da vicino
Antonio, 24/12 00:28: «migliora tutti i dettagli 3D».

**Difetti visti** (384 x 758): palazzi come scatole a puntini, strada vuota senza segnaletica, muso del pullman con due rettangoli bianchi per fari, cerchi bianchi al posto delle ruote, cielo vuoto.

**Cosa cambia** (`_parata1755`, src/16): 40 palazzi con tre stili di facciata, balconi, bandiere del club alle finestre, gente affacciata, cornicioni e negozi, uniti in sei maglie; asfalto con strisce, tombini, rattoppi e coriandoli; marciapiedi a lastre; luminarie da palazzo a palazzo; fuochi d'artificio e cielo sfumato; pullman con fari veri, calandra, stemma, targa, autista, tergicristalli, cerchioni e lampadine sul parapetto.

**Misure** (bracci alternati due volte): fotogrammi/s 7,29 contro 7,78 (in un primo giro 7,51 contro 7,26); luminosita' 83 contro 69 (scena piu' chiara); trame 20,3-22,4 contro 20,8-21,9 Mpx; memoria 71 contro 70 MB.

**Guardiano** `npm run parata-1755`, rosso `__CPM_NO_G1755`.
**Vicini verdi**: parata-198, 1074, 1193 (0,89 della parata «prima»), parata-legibility, mappa-unica.
**parata-843 riparato**: era instabile anche sulla base c3f17879 (rosso 1 volta su 3): contava anche tifosi e fumo davanti alla bandiera. Ora conta solo i pixel che cambiano spegnendola; verde 3 volte su 3. In entrambi i bracci il 1755 e' spento (le bandiere alle finestre hanno gli stessi colori).
**cerimonie-192 rosso (B e D), non da questo giro**: verde su c3f17879, rosso su b09985e1 che non contiene il 1755; arriva con l'unione della presa coppa (96c67e6d, giri 1711-1712): coppa sopra la testa 0,081 (atteso 0,15), presa 0,233 (atteso 0,20), volo 0,73.
