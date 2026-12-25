# Giro 2335 / PO-2562: l'eroe che va all'affondo corre, non scivola

**Il difetto, visto in partita vera** («Chiusura immediata» inquadrata da vicino: semi 41, 42 e 45, cioè 3 film
su 10):
- la clip `allungo582` parte con l'eroe in piedi e fermo; l'affondo vero sta fra u 0,40 e 0,62;
- intanto la radice dell'eroe va verso il pallone a 1-2,6 u/s per 0,5-0,8 s, e i piedi strisciano a 2,7-4,4 u/s;
- dopo l'affondo l'eroe riparte fino a 8 u/s con la posa ancora addosso.

In entrambi i momenti il corpo scivola sul prato a gambe ferme.

**La correzione** (src/12, ramo dei gesti, rosso `__CPM_NO_G2335`): prima e dopo l'affondo il gesto cede le gambe
alla corsa, in proporzione alla velocità della radice. Usa lo stesso canale del peso della presa del portiere
(`_a._w89`) e vale solo per l'eroe.
- **Prima dell'affondo:** il gesto è pieno sotto 0,6 u/s di `_spS` e cede l'85% sopra 2 u/s. Va pieno di nuovo
  fra u 0,24 e 0,38.
- **Dopo l'affondo:** il gesto cede da u 0,70, ma solo a pallone già partito.
- **Perché le soglie sono queste:** `allungo-605` vuole le gambe del gesto finché il piede cerca il pallone,
  e il giro 605 aspetta il piede sul pallone fino a u 0,66. Ho misurato tre varianti più spinte:
  - con la soglia a 0,3-0,35 u/s il piede arrivava a 0,52-0,61 u dal pallone, contro 0,25 di adesso;
  - con la cessione da u 0,62, oppure col pallone ancora fermo, il pallone si alzava;
  - in entrambi i casi `allungo-605` diventava rosso.

**Guardiano nuovo:** `affondo-2335` (npm, riga src/12 della MAPPA).
- Gira tre partite vere in due bracci.
- Conta i fotogrammi d'esito in cui l'eroe suona l'allungo fuori dall'affondo (u < 0,36 o u > 0,72), con la
  radice oltre 1,5 u/s e corsa + scatto sotto 0,3. Valgono solo le strisce di almeno 4 fotogrammi.
- **Verde:** 0. **Rosso:** 69 (19, 17, 33).

**Altri controlli:**
- `allungo-629`: VERDE (verde e rosso).
- `allungo-605`:
  - braccio rosso giusto: mediana 0,68 u;
  - braccio verde: piede-pallone mediana 0,25 u, 15 su 15 entro 0,40 u, ma «pallone basso» solo 13 su 15
    contro i 14 richiesti;
  - **è già così senza la mia modifica:** stesso banco con il blocco spento, mediana 0,23 u, 15 su 15 entro
    0,40 u, pallone basso 13 su 15. I due casi sono gi31 short_clear e gi54 loose_second, col pallone a 0,35-0,37.
    Una corsa precedente, prima della mia modifica, l'aveva dato 14 su 15: è un controllo che oscilla sulla base.

**Video:** `giri/giro2335/affondo-prima-dopo.mp4`, 384×758, seme 41, fotogrammi 86-140.

**Lasciato fuori** (lontano dalla camera, quasi invisibile): l'avversario che si scansa dal dribbling e si ferma
di colpo (seme 48, `_v2331` contro lo spunto 2212). Escludere il difensore del duello dalla spinta non lo
migliorava, quindi non l'ho toccato.
