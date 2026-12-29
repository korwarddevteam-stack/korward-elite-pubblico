# Giro 3762 (PO-3989) · prove rosse su tiri e portieri, seconda parte

| Prova | Perché era rossa | Ora |
|---|---|---|
| `pallone-piede-3404` | giocava una partita intera (seme 490 hl 7) che oggi va diversa: il braccio rosso non mostrava più il difetto | quattro scene forzate «uno contro uno» (gi0, 10, 97, 160). Verde: pallone a terra e a 0,03 u dal corpo finché l'eroe è fermo; rosso: salta a 0,57 u e scappa di 1,28 u |
| `calcio-attende-3403` | stessa causa (seme 488 hl 3): pallone già ai piedi, niente da giudicare | gi97 e gi30 forzate col pallone sulla bandierina all'inizio del calcio (gancio `__CPM_CALCIO3433`, uguale nei due bracci). Verde: l'eroe aspetta (0,3-0,4 u) e lo gioca a 0,95 u; rosso: calcia a vuoto, corre via di 8 u, pallone mai sotto 4,5 u |
| `legno-rete-1761` (barriera) | l'uomo esce dalla barriera mentre l'eroe prende la rincorsa: la prova guardava solo da dopo il calcio, quando aveva già fatto 6 u | si misura da quando il tiro si prepara: verde 0,71 u, rosso 8,34 u |
| `tiro-murato-1349` | pallone spostato di 7 u: il rosso stava a 60-64 gradi contro i 65 richiesti | spostamento 9 u, uguale nei due bracci: verde 27 e 59 gradi, rosso 68 e 70 |
| `tiri-2189` | **difetto vero** (gi116) più il rosso delle velocità sceso a 36 u/s dopo il giro 3512 | corretto, vedi sotto; velocità con gi27 (passaggio prima del tiro a 48 contro 34 u/s); nuovo braccio col solo `__CPM_NO_G3762` |
| `pallone-terra-2177` | il pallone sospeso non si vede più nemmeno col rosso | resta la distanza dal viso: 1,13 u contro 0,30 |
| `arrivo-tiro-1809` | gi64 scesa a 2 fotogrammi | aggiunta gi17 azione 2 dopo gi12 e gi16 (3 contro 0); provate 56 azioni |
| `portiere-410` | «Troppo tardi»: 1,2 s di scena sulla macchina lenta durano più del tempo per scegliere, 7 casi su 30 non giudicati | gancio `__CPM_NO_ESIT2112`: 30 su 30 giudicati, 0 difetti; rosso come atteso; 1250 s |
| `parata-948` | sul runner solo 2 parate del compagno in due partite (ne servono 3) | se mancano si gioca una terza partita, una volta sola |

## Difetti corretti (rosso `__CPM_NO_G3762`)

1. **Il pallone passava attraverso un difensore** (gi116, tiro in porta: 0,00 u dal polpaccio). La regola del giro 2191 fa scostare chi sta sulla linea del tiro, ma sceglieva il lato al
   primo fotogramma, con l'eroe ancora in corsa: poi la linea cambiava e il difensore la riattraversava col pallone in arrivo. Ora, se si trova già dall'altra parte (oltre 0,3 u), il lato
   si aggiorna. Dopo: 0,86 u. Chi sta dentro la porta si scosta di 1,25 u invece di 0,95 (gi6: piede a 0,21 u dal pallone, ora 0,6-1,4).
2. **Il colpo di testa fuori entrava per un fotogramma nella rete** (gi86, visto nella corsa GitHub di tiri-367: z 4,48, 3,39, 3,95). Il mezzo passo del giro 2967 non applicava la regola
   «chi arriva da fuori del palo resta fuori» del giro 1165. Qui il caso non è uscito in 5 partenze provate: correzione letta dal codice e dai fotogrammi della corsa.

Passato a chi cura i cross: gi14, gi84 e gi107, pallone a 0,21-0,34 u dalla gamba di un difensore (la regola del 2191 non vale per i cross).
