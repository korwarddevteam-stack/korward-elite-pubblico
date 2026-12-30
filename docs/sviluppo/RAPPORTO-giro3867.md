# Giro 3867 · PO-4094: la pausa aprendo l'intervista dopo la partita (solo misura, gioco invariato)

**Sintomo (banco):** nelle partite del robot, 1-1,7 s senza fotogrammi quando si apre la sala interviste.

**Quando succede:** solo se si arriva alla sala 3-4 s dopo l'inizio della sua preparazione (il robot tocca subito). La sala risulta «a meta'» e il primo disegno intero avviene sotto «Ci siamo quasi».

**Provato e scartato:** continuare la resa a pezzi (`_fette3441`) anche a scena aperta. Sette scene, CPU x2, app riaperta, due corse per braccio (`carico-3033`, colonna `riapre`):

| scena | visibile prima | visibile con la prova | fermo piu' lungo prima | con la prova |
|---|---|---|---|---|
| sala | 7,0 / 6,6 s | 7,0 / 6,6 s | 3,3 / 3,0 s | 2,9 / 2,8 s |
| zona mista | 5,1 / 6,3 | 5,3 / 6,6 | 1,4 / 1,3 | 1,5 / 1,5 |
| ufficio | 5,9 / 5,9 | 6,4 / 6,7 | 1,8 / 1,5 | 1,9 / 1,7 |
| firma | 10,6 / 10,1 | 12,4 / 11,1 | 1,4 / 1,8 | 2,2 / 1,3 |
| infermeria | 8,3 / 7,2 | 9,2 / 8,3 | 2,6 / 2,0 | 2,3 / 2,2 |
| spogliatoio | 7,8 / 7,2 | 8,6 / 8,5 | 2,6 / 2,6 | 2,9 / 2,7 |
| gala | 1,6 / 1,5 | 1,5 / 1,5 | 0,9 / 0,8 | 0,8 / 0,8 |

Le scene arrivano fino a 1,8 s piu' tardi e il fermo non cala: codice ritirato.

**Che cos'e' il fermo:** profilo del solo blocco piu' lungo. Sala 2,3 s, di cui 1,9 «nativo»; spogliatoio 2,5 s, di cui 2,2 «nativo». E' tempo passato fuori dal JavaScript; sul banco la scheda grafica e' simulata dal processore, quindi e' attribuito a lei (deduzione, non misurata su un telefono). Nel codice del gioco restano 0,3-0,4 s.

**Resto:** il blocco di 1 s dello spogliatoio (maglie dipinte d'un fiato) c'e' solo ad apertura fredda ed e' voluto (giro 3736): dietro un'altra schermata cede gia' a ogni materiale.
