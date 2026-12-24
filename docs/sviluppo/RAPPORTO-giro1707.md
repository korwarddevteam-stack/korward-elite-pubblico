# Giro 1707 · PO-1934 · Due rossi del treno sulla camera

Voce nuova: segnalati dal thread dei controlli automatici (corsa 51434217652, main 7.999.662): `camera-nero-792` e `scena3d-96` rossi 2 su 2.

**camera-nero-792: difetto vero del gioco.** Sotto i 3 fotogrammi al secondo la finestra del nero pieno si chiude, la camera richiede un altro stacco e il tetto di
2,5 s la fa scattare con lo schermo ancora chiaro. Ora, quando si smette di aspettare, lo stacco in corso va dritto al nero nello stesso fotogramma (tetto 3,6 s se
non e' ancora a schermo). Rosso `__CPM_NO_G1707`. Misura: Chrome 161, corpi accesi, CPU 14x, due bracci insieme (`CPM_GLB=1 CPM_CPU=14`, `CPM_FLAGS` nuovo in
misura-792): 0 scoperti su 13 contro 3 su 7.

**scena3d-96, D2/D3 = 4: era il controllo.** E' sempre gi18 (cross riuscito, il compagno tira, il portiere para) nei 4 formati: per 1,6 s c'e' lo zoom sul portiere
del giro 948, voluto, e l'eroe resta fuori. Quei fotogrammi non si giudicano piu' (testimone `z948`), come gia' per il giro 1281.

**scena3d-96, D8: due cose mie.** La camera sul tiro (1703) mostrava sui rigori il 21-28% di quadro sopra l'orizzonte (tetto 20%): ora al piu' il 15%
(gi5 e gi58 verdi, `volo-1703` verde). Nel primo piano dell'esultanza (1700) gli spalti dietro sono la scelta: quei fotogrammi non contano (testimone `pp`).

**Aperto.** In una corsa a macchina carica gi18 ha dato una volta l'eroe enorme e fuori quadro; 6 corse dopo, anche sotto carico, sempre verde. Non riprodotto, non curato.
Formati pc e tablet di scena3d-96 non girati qui.
