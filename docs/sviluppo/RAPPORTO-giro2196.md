# Giro 2196 · PO-2423 — il viso neutro cerca il vertice vicino in una griglia

**Dove si è guardato prima (nuovo profilo gi14, banco, CPU x4).** JS 96-119 ms per fotogramma, sparso: giro di disegno di three
(proiezione degli oggetti 3,4 ms · ombre 2,0 · ossa 1,2), matrici della scena (`_aggiorna1950` 2,0 · LOD svegli 1,3), il ciclo
stesso 4-6 ms senza una riga calda (profilo per riga, `CPM_RIGHE`), spalle 1,0. Due piste chiuse senza modifiche:
- corpi fuori quadro: TUTTI i corpi visibili hanno già il taglio del disegno acceso (133/133 a gi14, 49/49 nelle altre scene);
- scheletri condivisi: 961 maglie su 131 scheletri, già condivisi per corpo e livello.

**Causa misurata.** `_neutro474` (src/16), la prima volta che si cuoce una testa, riporta il viso neutro del lod0 sul lod1 cercando per
ogni vertice (1.911) il più vicino fra tutti i 4.943 del lod0: 16-19 ms in un colpo a CPU piena (~80 ms a CPU x4), un blocco unico
nel primo highlight del banco. Il vertice trovato si usa solo se sta entro 12 mm.

**Correzione.** Griglia a celle da 12 mm sul lod0, si guardano le 27 celle attorno; stessa formula della distanza, a pari distanza vince
l'indice più basso, come nella scansione in ordine. Rosso `__CPM_NO_G2196`.

**Misure.** lod1: 0 valori diversi bit per bit su 5.733 numeri; tempo del calcolo 16,2-16,4 → 4,8-5,2 ms (il resto è la saldatura dei
vertici, uguale nei due bracci). Rosso: 12,8 contro 12,7.

**Guardiano.** `npm run neutro-2196` (verde + rosso `CPM_ROSSO2196=1`), nella riga src/16 della mappa.

**Strumento.** `profilo-1950.mjs` ha `CPM_RIGHE=<regex di funzione>` (tempo per riga dentro quella funzione) e `CPM_CATENA=1` con
`CPM_CHI` (catena dei chiamanti dentro three fino al primo punto del gioco).
