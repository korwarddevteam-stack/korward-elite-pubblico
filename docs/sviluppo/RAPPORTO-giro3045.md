# Giro 3045 · PO-3272 — meno pixel solo quando servono

Richiesta: «spingi sulle ottimizzazioni» (Antonio 26/12).

**Prima (giro 547).** Sotto 24 fotogrammi al secondo la definizione della scena 3D scendeva da 1,5 a 1,0, qualunque fosse il motivo. Se a rallentare è il processore l'immagine si sfoca e non si guadagna niente; se è la scheda grafica, a 1,0 ci si fermava anche a 10 fotogrammi al secondo.

**Ora (src/12, `_adatta547`).** Si misura il tempo del conto (inizio ciclo → fine disegno) contro quello del fotogramma. Conto oltre l'80%: la definizione non scende. Conto sotto metà e meno di 20 al secondo già a 1,0: ultimo gradino a 0,75, che risale come gli altri. La partita dopo, nella stessa seduta, riparte dalla definizione trovata (prima ricominciava ogni volta da 1,5 e i primi secondi tornavano lenti). Sopra i 24 al secondo non cambia nulla. Rosso `__CPM_NO_G3045`.

**Misura al banco** (disegno software, stessa pagina a finestre alternate, altra prova in corsa sulla macchina): fotogramma mediano 117 ms a 1,5 · 83 a 1,0 · 67 a 0,75 (−20%). A schermo la differenza fra 1,0 e 0,75 è lieve; scritte e tasti non cambiano.

**Guardiano** `npm run pixel-3045` (verde e rosso). `fluidita-547` gira con questo giro spento: giudica i gradini di prima.

**Non confermato:** quanto rende su un telefono vero; lì il tempo del conto può comprendere attese della scheda grafica, e in quel caso la regola si comporta come il giro 547 o non scende.
