# Giro 3918 · PO-4145 · la squadra sul pullman della parata si veste a pezzi

Segnalato da «Velocizzare avvio, schermate e partite lunghe»: in ParataBus3D i sedici corpi sul tetto si vestivano nello stesso compito.

## Che cosa cambia (src/16, una riga di src/12)
- La costruzione della squadra è un conto che cede fra un corpo e l'altro e dentro la divisa (`tetto3918`, `_pezzi1521`), come già mister, autista e tifosi.
- I corpi restano nascosti finché non ci sono tutti; il velo aspetta. Nel frattempo la scena coperta non disegna (`veste3918`).
- Se la costruzione fallisce si passa agli omini di riserva, come prima.

## Misura (banco, processore x4, coppie alternate)
- Vestizione: da un compito unico di 1,8-2,0 s a pezzi da 0,18-0,22 s al massimo.
- Velo che si toglie: verde 34,0 · 32,5 · 30,2 s, rosso 34,9 · 30,7 · 32,5. **La scena non arriva prima**: il guadagno è che il gioco non si ferma, per esempio quando la parata si prepara dietro la Home.
- Senza fermare il disegno sotto il velo la squadra era pronta 1,1 s dopo; anche ora è pronta 1-2 s dopo, ma il momento in cui il velo si toglie non cambia, perché nel frattempo vanno avanti altri lavori.
- Trame dei vestiti e corpi identici nei due bracci (impronta dei pixel, 126 corpi, 69 trame).

## Lasciato
Prima che la scena si scopra c'è un fermo di 7-10 s a x4: circa 6 su 7,5 sono attesa della grafica software del banco, non codice del gioco.

## Controlli
Rosso `__CPM_NO_G3918`, guardiano `npm run parata-pezzi-3918` (verde; `:rosso` esce 1).
Verdi: parata-rosa-2452, parata-bus-2625, parata-1163, mani-parata-1680, viso-parata-2664, parata-1029, targa-parata-3373, parata-dritta-3786, autista-2450, parata-gente-2534.
Rossi già sulla 822 pulita: parata-figurine-2155 (cade il braccio rosso), volti-parata-2716 (822: 13 corpi su 18 senza la loro testa; qui 11 su 43).
