# Giro 2616 / PO-2843 — esultanza: nessun compagno si inchioda

**Difetto.** Durante l'esultanza (hl_result dopo un gol) i compagni che non erano ancora partiti verso l'eroe, o che uscivano dal ciclo dell'esultanza per uno dei quattro `return` (troppo lontani, gia' arrivati, mini-esultanza, fuori dalla finestra), non venivano piu' mossi in quel fotogramma: correvano a 7,5 u/s e il fotogramma dopo erano fermi, poi ripartivano. Chi arrivava all'abbraccio (`_h2112`) andava dal pieno della corsa a zero in un fotogramma.

**Misura prima.** Trappola sui setter di `proc.position`: seme 61 hl1 c8 a 7,05 s 7,5 → 0 u/s per 5 fotogrammi senza nessuno scrittore, poi 7,48 di nuovo; seme 68 hl2 c9 uguale. All'abbraccio: 6,5 → 0,5 u/s in un fotogramma.

**Correzione (src/12, ciclo dell'esultanza).**
- `_fr2616`: prima di ognuno dei quattro `return`, se il corpo ha ancora velocita' (> 0,3 u/s) `animOne` lo fa frenare col suo modello a inerzia invece di lasciarlo inchiodato.
- Ultimo metro dell'abbraccio: se arriva piu' veloce del tetto, la velocita' cala a 22 u/s² fino al tetto; altrimenti il passo di sempre sul posto.
- Rosso `__CPM_NO_G2616`.

**Guardiano** `npm run inchiodati-2616` (~5 min, tre film in parallelo: semi 61:1:first:success:day, 68:2:last:success:day, 63:3:assist:success:night; eroe escluso). Conta i fotogrammi di hl_result in cui la velocita' del corpo guidato (proc) cade da oltre 5 u/s a meno di 1,2 u/s. Verde 0, rosso >= 1.
- Verde 0 su tutti e tre i semi (quattro corse).
- Rosso: seme 68 f278 c9 5,3 → 0,0 u/s in tre corse su tre. Gli altri due semi a volte lo mostrano (61), a volte no: la partita vera non e' identica fra corse, per questo la soglia del rosso e' 1 e non 2.
- Si misura su `proc` e non sulla radice disegnata: la radice ha il suo recupero di ritardo (fino a 6 u/s di differenza) e confondeva le due cose.

**Non regressione.** esultanze-637 verde e rosso · posto-2085 verde · abbraccio-2376 verde · mappa-unica verde. festa-libera-1806 rosso (eroe coperto 7,2%) anche col giro spento nei due bracci (6,6%): non e' di questo giro.

**Video** `giri/giro2616/esultanza-prima-dopo.mp4` (seme 68 hl2, 384×758, prima a sinistra).
