# Giri 3098-3103 · PO-3325 … PO-3330 · Scene 3D fuori dal campo: meno viso dell'eroe

Richiesta di Antonio, 26/12: «Spingi di più e non far vedere spesso il viso dell'eroe, cura le scene 3d».
Scene guardate una per una sulla versione online, telefono 384x758. Solo correzioni: nessuna scena nuova.
Misura: altezza della testa dell'eroe in rapporto al quadro, un campione ogni 0,2 s circa.

| Giro | Scena | Prima | Dopo |
|---|---|---|---|
| 3098 / PO-3325 | Conferenza stampa | testa oltre il 15% nel 47-55% del tempo (max 21%) | 0% (max 10%), si vedono tavolo, sala e giornalisti |
| 3099 / PO-3326 | Zona mista | oltre il 15% nel 32-36% | 0% (max 10%), si vedono cordone, telecamera e campo |
| 3100 / PO-3327 | Firma del contratto | oltre il 15% nel 23-26% (max 17%) | 0% (max 13%); mentre si firma si vedono mani e contratto |
| 3101 / PO-3328 | Brindisi del club, «Tocca a te» | camera ferma sull'eroe per tutta l'attesa della scelta | da dietro la sua spalla, con presidente, compagni e sala |
| 3102 / PO-3329 | Notte dei premi | presentatori in abiti provvisori all'apertura, che cambiano a vista | entrano in luce (0,8 s) gia' vestiti e pettinati; coppa e titolo interi in verticale |
| 3103 / PO-3330 | Sorteggio e contestazione | «sorteggio del Atletico»; «CENTRO TECNICO» spuntava dietro lo striscione | «dell'Atletico»; facciata senza scritta |

## Attese (banco, processore x2, rete 2 MB/s, bracci alternati ABBA, prima apertura)
- Notte dei premi: 1,9 e 2,0 s contro 1,8 e 1,9. Una prima stesura che faceva aspettare il velo costava 7,6 s: scartata.
- Firma: 14,1 e 14,9 s contro 14,4 e 15,3. Una prima stesura apriva sul volto del presidente e costava 2-3 s: cambiato l'ordine delle riprese.
- Conferenza, zona mista e brindisi: cambiano solo le riprese; tempo non rimisurato a coppie.

## Controlli
- Guardiano nuovo `npm run viso-3098` (verde e rosso, ~2,5 min), interruttori `__CPM_NO_G3098` … `__CPM_NO_G3103`.
- Verdi: sala-1187, sala-1360, viso-zona-2665, firma-1019/1029/1178/1754, mani-firma-1882, gala-1029/1175/1619/1757/2246, gala-presentatori-516, dettagli-2053, presidente-2588, apertura-1343, mappa-unica.
- Rossi gia' con questi giri spenti (stesso esito con gli interruttori): zona-mista-2048 (avambraccio e mano del giornalista), orlo-2049 (mano), sala-1751 (dettaglio in basso).
- Catena `giro viso-3098`: 18 su 18 verdi.

- Dopo l'unione con main (7.999.758): viso-3098, insieme-3077, dopo-partita-3076, festa-braccia-3114, ritiro-viso-3073, firma-1019, gala-1175, test:logic, save-compat, mappa-unica verdi; memoria-2483 verde (nessuna scena viva; Home 150 e 165 MB dopo la 1ª e 2ª partita, tetto 260). firma-1019 con altre due prove accanto e' uscito rosso una volta (7 tratti di inchiostro contro 8): da solo 21.
- La catena da 18 e' stata girata prima dell'unione con la 7.999.758.

## Non fatto
- Telefono vero non provato.
- Presidente della firma con volto provvisorio nella foto finale, se non e' gia' pronto: era cosi' anche prima, passato al lavoro sui volti.

Foto (sopra prima, sotto dopo): `docs/sviluppo/giro3098/`.
