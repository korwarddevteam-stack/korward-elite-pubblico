# Giro 2336 / PO-2563: chi riparte col pallone frena, non si inchioda

**Il difetto, visto in partita vera** (seme 52, hl 3, «Finta e cambio di passo» riuscita):
- dopo una combinazione o un dribbling riuscito con esito «chance», il blocco 92 (src/12) fa ripartire il ricevente,
  spesso l'eroe, a 5 u/s col pallone;
- arrivato a 10 u (o al limite dell'area) passava da 5,0 u/s a fermo in un fotogramma;
- le gambe continuavano a correre per mezzo secondo (scatto a peso pieno, poi corsa con cadenza che cala).

**La correzione** (src/12, blocco 92, rosso `__CPM_NO_G2336`):
- la velocità della ripartenza resta sotto quella che si smaltisce a 9 u/s² nel tratto che resta;
- partenza invariata (rampa del giro 2214, 0,2 s);
- stesso tratto per corpo e pallone, quindi il pallone resta al piede;
- testimone `__CPM_G2336`, solo al banco e in entrambi i bracci: tratto e tempo di scena per fotogramma.

**Guardiano nuovo:** `frena-2336` (npm, riga src/12 della MAPPA), al banco su gi152 azione 0.
- Misura il calo di velocità più forte fra due fotogrammi, in u/s, che non dipende dalla durata del fotogramma.
- **Verde:** 0,79 u/s (soglia 1,5). **Rosso:** 4,19 u/s (soglia 3,5).
- La ripartenza 92 nasce al banco solo su gi152 azione 0: l'ho cercata su 12 scene e azioni (152, 179, 38, 27, 24, 79,
  118, 92, 98).

**Altri controlli:** `daievai-92` è KO anche senza la mia modifica. Sulla base (62f3df3e) dà c011 = 2, cioè pallone
fermo più di 500 ms a fine scena su gi152 e gi179; con la modifica dà c011 = 1-2. I c005 che compaiono a volte su gi27
e gi38 sono scene che non passano dal blocco 92 (esiti gol e assist) e vanno e vengono fra una corsa e l'altra.

**Video:** `giri/giro2336/frenata-prima-dopo.mp4`, 384×758, banco gi152, fotogrammi 140-200.

**Lasciati fuori:**
- avanzare di lato con il passo laterale: misurato 3-5 fotogrammi, durante la dissolvenza fra le due andature;
- gambe che corrono da fermi: al massimo 3 fotogrammi e su corpi lontani (lod2).
