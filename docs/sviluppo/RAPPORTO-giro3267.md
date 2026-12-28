# Giro 3267 · PO-3494 · Festa del gol decisivo, seconda parte

**Nota di versione:** nella festa del gol i compagni stretti attorno all'eroe non tremano più, e chi arriva di corsa si mette accanto senza coprirlo.

## Misura e causa
Sul codice unito con la 777 il giro 3266 lasciava ancora 12 fotogrammi coperti su 6 scene (7 in una, 0,23 s). Traiettoria: il compagno arriva a 6-7 u/s, la
deviazione partiva a 2,5 u e l'inerzia lo portava comunque dentro (di lato da 0,81 a 0,31 u). Secondo caso: chi era già accanto e veniva spinto
davanti da un altro si riallontanava fino a 2 u e rientrava.

## Correzione (src/12, stessa regola e stesso rosso `__CPM_NO_G3266`)
Deviazione da 5 u, raggio 1,4 u finché è lontano; chi è già a meno di 0,9 u scivola al fianco a 0,55 u.
Dopo: 0 fotogrammi coperti sulle scene del guardiano; su altre 6 azioni 3 fotogrammi in tutto.

## Secondo difetto: i corpi tremavano nell'abbraccio (`__CPM_NO_G3267`, guardiano `festa-ferma-3267`)
Misura (scarto fra corpo disegnato e punto del gioco, fotogramma per fotogramma): su gi5 e gi8 quattro compagni attorno all'eroe saltavano di 0,5-1,08 u avanti e
indietro per 0,3 s; su gi44 un compagno che correva sul punto dell'eroe passava dall'altra parte in un fotogramma (1,1 u). Causa: il blocco che separa i corpi (96D5)
ripartiva ogni volta dalla posizione logica e, quando non c'è posto per tutti, trovava ogni volta una disposizione diversa. Ora per i compagni nell'esito riparte dalla
disposizione del fotogramma prima, che si riassorbe piano, e lo scarto cambia al massimo a 3 u/s (7 per chi passa di corsa).
Dopo: massimo 0,10 u sulle 8 scene del guardiano (rosso 0,58); nessun salto oltre 0,3 u su altre 24 scene, riuscite e sbagliate, avversari compresi.

## Prove riparate
`abbraccio-2376`: i bracci girano insieme; il rosso spegne anche 3266 e 3267; il braccio del 3214 è passato a `festa-ferma-3267`, dove il caso capita sempre.
`misura-3210` (rigore-area-3210): contava come lettura anche i fotogrammi delle scene prima; sul runner lento sceglieva dopo 10 e la prova usciva «non giudicata». Il gioco era giusto: 0 intrusi.

`abbraccio-2376` ora gira su scene forzate (gi6,78 e gi0,1,5): i semi di partita di prima non davano più la festa. `vita-2677`, criterio dei piedi: distanza nello spazio e per almeno
4 fotogrammi di fila; l'ultimo passo di chi arriva passa per 2-3 fotogrammi a 5-7 cm. Provato ad allargare il posto (0,74 → 0,78 u): la mano non arriva più alla spalla (0,37 contro 0,33), scartato.
`frenata-2210`: aggiunte gi100 e gi121 (rosso 7 arresti in 3 scene, verde 0). `tiri-2189`: su gi6 e gi116 nessuno sta più sulla linea del tiro, in gi2 un avversario ci viene
messo dalla prova (verde 0,83 u, rosso 0,16); per la velocità basta che una delle due scene la mostri.
