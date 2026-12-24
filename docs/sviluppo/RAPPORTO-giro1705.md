# Giro 1705 · PO-1932 · Luce da cinema sull'eroe

Voce nuova: Antonio 23/12 23:33 «la grafica degli highlights eroe deve essere bella spinta, devono dire WOW».

**Prima**: l'eroe aveva la stessa luce piatta degli altri e il suo bordo si perdeva contro gli spalti. Nel primo piano (1700) il telaio della porta
lontana, disegnato apposta sopra tutto dal 7.8.11, passava davanti ai suoi pantaloncini.

**Cosa cambia** (src/11, src/12, rosso `__CPM_NO_G1705`): negli highlight un filo di controluce sul profilo di maglia, pantaloncini e pelle dell'eroe (freddo di
notte, dorato al tramonto, accennato di giorno; pelle a meta' forza); bordi del quadro piu' scuri (velo CSS, centro intatto); nel primo piano la porta lontana
torna dietro al corpo.

**Costo**: nessuna luce, nessun disegno in piu'. Tutti i corpi usano lo stesso shader con la controluce a zero, quindi un solo programma in piu' (la prima
stesura ne aggiungeva sei). `budget-1631` notte gi14: disegni, triangoli, tempi e memoria sotto i tetti; **programmi 62 contro 56,3: rosso**, ma coi giri
1700-1705 spenti la base e' gia' a 59. Tetto non toccato: lo dichiaro al thread della velocita'.

**Guardiano** `npm run luce-1705` (verde + rosso, 1 minuto): controluce accesa, nessuno shader rotto, vignetta, porta dietro al corpo.
Trappola: un materiale clonato da uno gia' avvolto dichiarava l'uniforme due volte e la testa spariva.
