> Numero assegnato dal treno: giro 1146, PO-1372 (nel ramo provvisorio 1144, PO-1370: il 1144 è il soffitto dello spogliatoio).

# Giro 1144 (PO-1370) · testo-grande-400: due difetti veri con testo grande

Fonte: giro 1133 sez. D (runner, build 7.999.455: 4 difetti nuovi). Rifatto sul banco su 7.999.468: 2 restano.
1. Home: «SIMULATORE DI CARRIERA CALCISTICA» (src/17, versione con lo stadio) aveva `white-space:nowrap`:
   con testo al 130% (360 px) e al 200% (tutte le larghezze) usciva di 7 px e veniva tagliato. Ora va a capo
   (`white-space:normal`, centrato, `min-width:0`); a 100% resta su una riga.
2. Fine partita, «Il tuo tabellino» (src/15): a 360 px e testo al 200% il valore «37%» del possesso usciva dalla
   sua card e copriva l'etichetta «Poss.». Ora il «%» e' a 0,6 em e il valore non va a capo: «37%» entra
   come gia' entrava «30%». Rosso `__CPM_NO_G1144` (simbolo a corpo pieno, com'era).
   (Una prima prova con colonne in em non cambiava niente: text-size-adjust non tocca le misure della griglia.)

Misure (banco, testo-grande-400 completo, 90 misure):
- prima, 7.999.468: ROSSO, 2 difetti nuovi (home tagliato 360/130 + 6 casi a 200%; fine-partita sovrapposto 360/200).
- dopo: VERDE, nessun difetto nuovo (8 noti, 0 guariti), sovrapposti 0.
- test:logic verde, mappa-unica ok.
