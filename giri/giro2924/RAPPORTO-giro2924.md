# Giro 2924 · PO-3151 · «Si entra in campo» sulla 742: dove va l'attesa (solo rapporto)

Antonio, 26/12 14:14: «Il si entra in campo è lento».

## Come ho misurato

- Build del sito: `dist-web` della 7.999.742 con il giro 2922 (scene fuori partita, nessun effetto sulla partita).
- Telefono emulato 412x816, CPU x2, rete a 2000 KB/s, cache vuota.
- Percorso del telefono: `__CPM_COMEVERO703` + `__CPM_W720`. Sonda `_velo2485-finale.mjs`, copia di prova-sito.
- Il giocatore tocca «Ingresso in campo» appena si aprono le formazioni: è il caso peggiore, perché non resta tempo per preparare la scena sulle formazioni (`t714` nullo).

## Numeri

| partita | tocco → «Si entra in campo» tolta | velo più lungo (registro in pagina) |
|---|---|---|
| intera | 24,6 s | 26,8 s |
| salienti | 27,6 s | 29,3 s |

prova-sito di controllo, una corsa: velo massimo 23 e 25,1 s.

Il banco oscilla di qualche secondo fra due corse. Per questo serve sempre più di una coppia di corse prima di dire che un cambio aiuta.

## Dove va il tempo sotto il velo (partita intera, profilo CPU, 26,8 s)

| voce | tempo | cosa è |
|---|---|---|
| prova del primo fotogramma (`_provaA720b`) | 8,2 s | quasi tutta attesa della scheda grafica simulata (lettura dei pixel). Sul banco non si giudica, va misurata sul telefono |
| corpi della formazione (`_lineupGen720`) | 3,6 s | |
| panchina (`_benchGen720`) | 2,9 s | |
| cottura dei volti (`_msg534`) | 2,6 s | il velo aspetta anche le teste in arrivo (`_testePend232`) |
| gesti (`_mkGesturesG1550`) | 1,5 s | |
| compilazione dei programmi | 1,5 s | |
| mixer e postura dei corpi | ~2 s | |
| altro | resto | |

Attese minime fisse sul percorso: una sola. La prova del primo fotogramma aspetta al massimo 2,5 s la copia nascosta del mister (giro 219), e solo se arriva tardi. Non c'è un tempo minimo del velo.

## Cosa propongo per domani (in ordine)

1. **Panchina dopo il velo** (2,9 s). La panchina si costruisce nascosta dopo l'ingresso, a pezzi, e si mostra quando è pronta. Prima va verificato che non si veda nelle inquadrature dell'ingresso; se si vede, si mostra al primo stacco.
2. **Volti in ordine di inquadratura.** Sotto il velo si cuociono prima i volti dei 22 in campo. Quelli della panchina e del pubblico si cuociono a gioco iniziato.
3. **Preparazione sulle formazioni.** Se il giocatore resta qualche secondo sulle formazioni, la scena 714 è già avanti. Va misurato quanto si guadagna con 5 e con 10 s di lettura.
4. **La prova del primo fotogramma.** 8 s sul banco sono la scheda grafica simulata. Sul telefono il numero vero esce dal riepilogo «📊 Misura» (righe «avvio partita N»). Non confermato sul telefono.

Ogni punto avrà il suo guardiano e il suo rosso, come di consueto.

## Altro

- Nessuna modifica al gioco in questo giro.
- I numeri della seconda partita nella stessa pagina non li ho rifatti oggi. L'ultima misura è del giro 2485: velo 19 s contro 27 s della prima.
