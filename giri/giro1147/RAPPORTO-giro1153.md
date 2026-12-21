> Numero assegnato dal treno: giro 1153, PO-1379 (nel ramo provvisorio 1147, PO-1373: il 1147 è il medico).

# Giro 1147 (PO-1373, numeri provvisori: li conferma il treno) · punizione-926

Fonte: giro 1133 sez. D; runner (parte 0x, build 7.999.455): tutte le 6 scene del banco ✗ «battitore al calcio a 1,4-1,9 u dal pallone»
(blocked: «n.d., barriera non colpita»), con 14-19 campioni a scena.
1. DIFETTO VERO (src/12, punizione del compagno): la rincorsa del battitore si disegna solo nei fotogrammi con la linea del tempo fra
   0,6 e 1,1 s; un fotogramma lungo che la salta (telefono che s'impunta, runner lento) lasciava il battitore dove era rimasto e il
   pallone partiva da solo. Il giro 1040 aveva gia' sistemato lo stesso salto per il gesto, non per la posizione. Ora al primo
   fotogramma del volo il battitore e' messo a fine rincorsa (0,55 u dal pallone). Rosso __CPM_NO_G1147.
2. STRUMENTO (partite-926.mjs): con la gerarchia dei tiratori (giro 416) l'eroe del salvataggio di prova e' primo nelle punizioni,
   quindi nelle 3 partite vere non c'erano piu' punizioni del compagno («non giudicato»). Ora la prova abbassa tecnica e tiro
   dell'eroe a 40 (resta il percorso del gioco: il compagno THORNTON torna punizionista). CPM_EROE_PUN1147=1 = com'era.
Misure:
- banco rallentato (CPM_CPU_LENTO=6), verde: battitore a 0,54 u in 6/6; rosso CPM_NO_G1147: 0,57-1,88 u, 3/6 ✗ (riprodotto).
  (A CPU x6 il caso «palo» del braccio verde e' una volta ✗ «palo non sul palo»: il primo campione dopo l'arco cade gia' nel rimbalzo.
  Non succede a velocita' normale ne' nel log del runner; non toccato.)
- punizione-926 completo a velocita' normale: VERDE (banco 6/6 a 0,54 u, partite 2 punizioni del compagno aperte), rossi 926 bocciati.
- test:logic verde, mappa-unica ok.
