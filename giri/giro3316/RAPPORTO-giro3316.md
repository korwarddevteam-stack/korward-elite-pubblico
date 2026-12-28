# Giro 3316 · PO-3543 — 781 contro 780 all'ingresso: nessun rallentamento dimostrato (solo misura)

Domanda (coordinatore 28/12 00:52): il confronto alternato su Cloudflare dava la 781 uguale o fino a 5 s piu' lenta, col velo +1-2 s. Rifarlo con almeno 4 coppie alternate e, se vero, trovare il giro.

## Come
Percorso vero senza cpmtest, salvataggio fixtures/carriera-2483.json, CPU 4×, giocatore istantaneo da «Gioca vs» al campo 2D
(sonda `gioca3283.mjs`, copia in /mnt/project-files/misure/giro3316/). Copie esatte di main 780 (6a025447) e 781 (9f88f9cc), stessi modelli.
Ordine alternato nei due versi (ABBA/BAAB). Velo = tocco «Ingresso in campo» → prima schermata della partita.

## Numeri
| prova | coppie | velo 780 | velo 781 | «Gioca vs»→campo 780 | 781 |
|---|---|---|---|---|---|
| 15 s di lettura delle formazioni | 5 | 6,7 · 7,2 · 5,8 · 7,0 · 6,2 (media 6,6) | 6,8 · 5,0 · 6,2 · 6,8 · 8,8 (6,7) | 84,4 | 83,2 |
| tocco subito | 4 | 21,2 · 21,4 · 20,1 · 20,2 (20,7) | 22,3 · 21,2 · 20,3 · 21,3 (21,3) | 84,6 | 85,7 |

Col tocco subito la 781 e' piu' lenta in 3 coppie su 4 (+1,1 · −0,2 · +0,2 · +1,1 s), ma i due insiemi si sovrappongono
e nella stessa ora la macchina e' scivolata di 3 s fra una coppia e l'altra (vedi sotto). Con la lettura delle formazioni,
che e' il caso normale, nessuna differenza.

## Il sospetto: la regola unica delle braccia (giri 3198-3199)
781 con la regola e 781 con `__CPM_NO_G3198`, tocco subito, 4 coppie alternate:
- velo acceso 20,6 · 19,5 · 22,6 · 22,5 contro spento 19,2 · 19,5 · 23,8 · 22,5: differenza per coppia +1,4 · 0 · −1,2 · 0 s, media +0,05 s;
- fotogrammi dell'ingresso 3,1/3,3 · 3,2/3,2 · 2,8/2,8 · 2,7/2,9 fps: al massimo qualche per cento, dentro il rumore.

La regola non costa niente di misurabile sotto il velo (li' non si disegna) e quasi niente all'ingresso.

## Conclusione
Sul banco il +1-2 s di velo della 781 non si dimostra: al piu' +0,6 s col tocco immediato, dentro il rumore. Il sospettato
non lo spiega. Nessuna correzione, nessun guardiano. Non confermato sul telefono.
