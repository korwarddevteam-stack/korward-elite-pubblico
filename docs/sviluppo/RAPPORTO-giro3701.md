# Giro 3701 (PO-3928): prove rosse su tiri, parate, rigori e passi

Solo prove, nessuna modifica al gioco. Base 81d677a18. Nessuna soglia abbassata.

| prova | che cosa non andava | misura | correzione |
|---|---|---|---|
| tiri-367 | il rimbalzo sul cartellone contava come spinta | velocità di lato in volo e dopo | si conta solo se dopo la linea il pallone accelera di lato |
| battuto-2027 | la finestra di 480 fotogrammi partiva dal primo movimento del pallone; col pallone lento il tuffo cominciava al fotogramma 279 e la delusione restava fuori | mani alla testa 0 o 49 fotogrammi secondo la partenza | la finestra si conta dal via del tuffo |
| spalle-tiro-2114 | dal giro 3643 il pallone non va più 10 u dietro l'eroe: 0 fotogrammi guardati | verde 13 fotogrammi, 0 davanti; rosso 9 davanti | giro 3643 spento nei due bracci, come in scambio-indietro-2742 |
| murato-corpo-1855 | il rosso pretendeva il pallone dentro il corpo, che capita solo con certe partenze | rosso: angolo 43-76 gradi, 0,8-1,6 u dal difensore | il rosso vale se esce da uno qualunque dei limiti del verde |
| passi-1029 | sul runner 5 secondi-corpo misurati su 60 | ora 238 per braccio; piedi 0,001 contro 0,325 | in scelta l'orologio va a passo fisso |
| tiri-726 | sul runner 2 tiri fuori su 4 non riconosciuti; sul banco 24 su 24 giusti, anche col processore rallentato 5 volte | da leggere sulla corsa GitHub | la prova stampa come finisce ogni tiro non riconosciuto; CPM_LENTO rallenta il processore |

interventi-650: passato a chi cura gli interventi difensivi dell'eroe (con `mx-soccer-tackle-2` il corpo è a 48-98 gradi dal pallone).
