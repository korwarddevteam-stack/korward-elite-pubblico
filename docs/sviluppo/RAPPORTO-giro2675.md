# Giri 2675 e 2703 · PO-2902 e PO-2930 · Tamburi veri e una coreografia per ogni partita

Richiesta di Antonio, 25/12: «Migliora coreografie, tifosi con i tamburi. Audio, musica e suoni fighi» (l'audio è il giro 2693).

## 2675 · I tamburi
**Prima:** quattro figure stilizzate, fisse, solo nei derby e nelle finali.
**Adesso:** in ogni partita vera, davanti alla curva, i tamburini sono tifosi veri col tamburo a tracolla e due mazze (1 negli stadi piccoli, 3-4 nei medi e grandi,
6 nei derby e nelle finali; 0-2 per gli ospiti). Accanto, sul trespolo col drappo del club, il capo coro col megafono, girato verso la curva. Chi sta attorno batte le mani e salta sullo stesso colpo.
- Un ritmo solo: `ritmo2675` legge `ritmoTifo2693()` del giro audio (campi `casa/ospiti.on`, `sx`, `dx`, `mani`, `salto`, `barra`, `acc`); se manca c'è un ritmo di riserva della stessa forma. I tamburini li conta `tamburi2693(crowd)`.
- Codice: `tamburini2675`, `quanti2675`, `BRACCIA2675` in src/11 (scelta delle persone dentro `buildFolla129`), `_d2675` in src/12.
- Costo: un disegno per curva, 308 triangoli a persona; tolte le vecchie figure.
- Guardiano `tamburi-2675` (rosso `__CPM_NO_G2675`): quanti per stadio, mazza sulla pelle al colpo (scarto 0,024 u), gente attorno ferma a ritmo spento e in moto a ritmo acceso.
- `tamburini-2475`, `derby-1736` e `viso-2536` girano col 2675 spento nei due bracci: giudicano altro.

## 2703 · Le coreografie
**Prima:** 12 disegni pescati alla cieca: una finale poteva avere gli scacchi. Quelle in movimento si muovevano mentre la telecamera guardava il tunnel.
**Adesso:** otto disegni nuovi (coppa, corona, cuore, palazzi della città, maglie, anno di fondazione, quadro che si svela, sciarpata) e il telone rifatto in stoffa vera: 20 in tutto, divisi per occasione (`ROSE2703`):
finale → coppa; derby → corona e palazzi; ultima giornata di campionato → cuore; coppe europee → stemma, maglie; Nazionale → bandiere, cuore; partita normale → disegni semplici.
- Mai una delle ultime quattro viste (regola del giro 244, estesa alle rose). `ultima2703` riconosce l'ultima giornata dal calendario.
- «Svela» (i cartoncini si voltano dal centro) e telone (scende dall'alto) partono quando la curva entra in quadro.
- Solo forme inventate: nessun simbolo o frase di gruppi veri.
- Guardiano `coreo-occasione-2703` (rosso `__CPM_NO_G2703`): 60 scelte per occasione, poi tre ingressi veri.
- `coreografie-244` aspetta la fine dell'ingresso per giudicare il movimento di quei due.

## Controlli
Verdi prima dell'unione con main: tamburi-2675, coreo-occasione-2703 (braccio verde), viso-2536, cartoncini-1732, coreo-piena-2402,
ingresso-2471, coreografie-252, folla-499, tamburini-2475, folla-1670, derby-1736, curva-pose-2672, bandiere-2538, test:logic, mappa-unica.
Dopo l'unione con la 7.999.716: verdi tifosi-giusti-2704, coreo-occasione-2703 (anche il rosso cade), folla-499, derby-1736, coreo-piena-2402, tamburi-2675,
reazioni-1734 (riparata: ballava anche su main), viso-2536, serata-314, tifosi-171, reazioni-2398, mappa-unica, test:logic.
Dopo l'unione con la 7.999.718: verdi tamburi-2675, braccia-vicino-2705, tifosi-giusti-2704, mappa-unica, test:logic.
Rossi uguali su main 7.999.716, misurati: folla-1670 (contrasto 1,149 contro 1,15) e budget-1631 (memoria: main 209-216 MB, 4 sfori; qui 210-211, 3 sfori).
maxischermo-458: rosso solo su «provincia 3.000 notte», pannello mai inquadrato, difetto gia' noto prima di questi giri.
Non girati: mappa intera e sentinelle (li gira il treno), coreografie-244 intera, telefono vero.

# Giro 2704 · PO-2931 — ogni tifoso coi colori del suo club

Antonio 25/12 16:49: «… ed occhio che i tifosi siano quelli giusti».

- Misurato: `buildStadium` riceveva solo il primo colore dei due club e il secondo era un bianco fisso nello shader della folla. Il pubblico
  di una squadra rosso-nera era bianco-nero in ogni settore, in casa e in trasferta (segnalato dal thread della squadra sotto la curva).
- Misurato: in 862 coppie su 4.284 dello stesso campionato (Primavera comprese) il primo colore delle due squadre e' quasi lo stesso: il
  settore ospiti sembrava un altro pezzo di curva di casa.
- Ora (`tifi2704`, src/11): righe, colletti, sciarpe e bandierine della folla hanno il secondo colore vero; col primo colore quasi nero la
  gente porta soprattutto il secondo (la regola che la mappa 2D aveva gia'); se le due tifoserie si somigliano gli ospiti vestono il loro
  secondo colore (0 coppie simili su 4.284, minimo 31,3 in Lab). Bandiere grandi, striscioni e tamburi restano coi colori di prima, gia' giusti.
- Chi va allo stadio in borghese non porta il colore dell'altra squadra (`abito2704`). Vale anche per la serata di presentazione.
- Settori controllati in partita vera in trasferta: Curva Sud e Tribuna Ovest solo casa, Curva Nord solo ospiti, spicchio ospiti in Tribuna Est.
- Nessun triangolo ne' disegno in piu' (stessa vista: 140.852 triangoli, 64 disegni con e senza).
- Guardiano `tifosi-giusti-2704`, rosso `__CPM_NO_G2704` visto (CPM_ROSSO=1). `foto-1670` accetta CPM_TIFI=casa,casa2,ospiti,ospiti2.
- Limite: le sagome piatte (telefoni lenti) hanno il bianco dipinto nell'atlante e tengono quello.

# Giro 2705 · PO-2932 — si abbraccia chi c'e'

Antonio, 25/12: «Occhio sempre alle braccia». Al gol un tifoso su cinque sta a braccetto coi vicini: chi stava accanto alla scala o a un posto vuoto
stendeva il braccio dritto nel nulla. Ora ogni tifoso sa se ha un vicino a destra e a sinistra (due segni in `iC.z`, nessun triangolo in piu'):
col vicino il braccio passa dietro la schiena, senza vicino va su. Misura in partita vera: 10.028 tifosi, 17.354 lati col vicino, 0 abbracci a
nessuno. Guardiano `braccia-vicino-2705`, rosso `__CPM_NO_G2705` (cade).

Correzione dopo la prima consegna (2488ac0d): i segni dei vicini finivano anche nella condizione dell'applauso prima del gol, che partiva pure
nell'anello alto. Ora la condizione legge solo il suo segno (`mod(iC.z,2.0)`), nelle sagome e nei corpi 3D.

# Giro 2706 · PO-2933 — i telefoni lenti hanno gli stessi colori

Le sagome (telefoni lenti, sotto 22 fotogrammi al secondo) di giorno si slavavano: granata diventava rosa. Ora hanno la stessa regola di luce dei
corpi 3D (giro 2536), la bandierina con la fascia del secondo colore e la sciarpa tesa a righe. Misura: rosa dall'8,27% allo 0,03% del quadro.
Guardiano `sagome-2706`, rosso `__CPM_NO_G2706` (cade). Limite: nelle sagome le braccia restano quelle dell'atlante.
Verificate anche le 32 Nazionali: 166 abbinamenti su 992 avevano il primo colore simile, ora nessuno.
