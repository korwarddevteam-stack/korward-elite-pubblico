# Giro 2323 · PO-2550: le braccia del portiere non scattano in tuffi e prese

Priorita' PO 25/12: «ora concentriamoci sul realismo, la fluidità dei movimenti (braccia, gambe, ecc)».

## Misura
Otto azioni al banco (gi 0, 1, 3, 8, 50, 55, 70, 97), corpi accesi, passo fisso 1/60 s. Scatto = articolazione del braccio che in un fotogramma gira oltre 20 gradi e
oltre 10 piu' dei fotogrammi vicini. Prima: 34 scatti in 7 azioni su 8, massimo 61 gradi (gi55). Cause diverse: IK delle mani, pallone portato al petto, fine della presa.

## Correzione (src/12, `_racc2323`, rosso `__CPM_NO_G2323`)
Un raccordo unico sul disegno, per i due portieri, negli highlight: il salto oltre la quota del fotogramma prima diventa uno scarto che si riassorbe in circa 0,1 s.
Si scrive subito prima di `_disegna1525` e si toglie subito dopo: chi legge o scrive le ossa altrove non lo vede. Su stacco, cambio di scena o di livello di dettaglio riparte da zero.
Dopo: 2 scatti; massimo circa 40-42 gradi (dentro tuffi veloci, non isolato). Mani sul pallone: 0,17-0,18 u a riposo come prima, 4-5 centesimi in piu' al massimo nel raccordo.

## Controlli
- Nuovo `braccia-portiere-2323`: verde 0 scatti, rosso 16 (soglie <= 3 e >= 8).
- `portiere-fluido-2268`: il braccio rosso spegne anche il 2323, che copriva il difetto del 2271B (C rosso 12 invece di 44). Soglie invariate.
- `tuffo-braccio-2000`: una corsa rossa su tre, con 0 salti ma clip «null» (il campionamento ogni 200 ms non ha visto la clip); le altre due verdi. Intermittente da sistemare. Legge le ossa fuori dal disegno: non misura il 2323.
- Verdi: mani-parata-1680, presa-tenuta-1681, mani-riflesso-1682, rigori-parata-1685, pallone-in-mano-2030, inchino-1684, gomito-1592, disegno-1957, mappa-unica.
- Non girati: partita-vera, career-critical, design-system, replay. Costo per fotogramma non misurato (16 ossa).

### Unione con la 7.999.705
Conflitto sulla riga del disegno col giro 2232 (corpi leggeri): tenuti entrambi, il raccordo sta fuori. Rifatti dopo l'unione: validate-situations, braccia-portiere-2323, portiere-fluido-2268, mappa-unica, test:logic. Gli altri sono di prima dell'unione.
