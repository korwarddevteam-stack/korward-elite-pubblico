# Giro 1117 · PO-1348 (numero provvisorio) · La trasferta europea arriva in aereo

Richiesta: proposta del giro 1085 (pullman), approvata da Antonio il 21/12 alle 04:57: «Ok all'idea dell'aereo».

## Cosa cambia
Nelle trasferte di coppa europea (girone e eliminazione diretta, fuori casa) al posto della scena del pullman che arriva allo stadio
si vede il **volo charter della squadra** (src/16, `Aereo1348`):
- piazzale dell'aeroporto di notte: lastre di cemento coi giunti, linea gialla di rullaggio con la barra d'arresto, luci blu del raccordo,
  la pista lontana con le luci bianche e la soglia verde, il terminal con la vetrata accesa e l'insegna degli arrivi, pontili, torre di controllo;
- il jet nei colori del club: fascia e ventre nel colore del club, deriva col colore di casa e la sigla, nome del club sul fianco,
  alette, motori, carrelli; luci di bordo vere (anticollisione rossa che lampeggia sopra e sotto, rossa a sinistra e verde a destra,
  lampi bianchi, faro di rullaggio, faro sulla deriva). Se il colore del club e' chiaro si scambiano i due colori (fascia leggibile sul bianco);
- rulla, frena col beccheggio sul carrello anteriore e si ferma accanto alla scaletta; il pullman della squadra aspetta sul piazzale;
- stessa forma della scena del pullman: «Salta» in alto, finisce da sola (9,2 s di scena), testo «Il volo del … è atterrato · stasera contro …».
Le altre trasferte che contano (campionato, coppa nazionale) restano col pullman. Nessun asset nuovo, nessuna figura umana.

Collegamento (src/15, `_apri1020`): `aereo1348({context,isHome})` sceglie; `bus1020.aereo` monta `Aereo1348`, altrimenti `Pullman1020`.

## Misure (banco, 412x915)
- aereo nel quadro: 100% dei campioni da 1,5 s; da fermo alto 0,178 del quadro (soglia 0,12);
- finisce da sola come 'fine' a 9,21 s di scena (9,7 s di parete); «Salta» chiude subito;
- 218 pezzi, 46 luci blu, nessun errore di pagina o WebGL.
Foto: `aereo-2s.jpg` (in rullaggio), `aereo-fermo.jpg` (fermo alla scaletta).

## Guardiano
`npm run aereo-1348` (riga src/16 della MAPPA): QUANDO (si' in Europa fuori casa, no in casa/campionato/coppa) · banco · flusso statico.
Rosso `window.__CPM_NO_G1348` = il pullman anche in Europa: verificato ROSSO.

## Controlli
aereo-1348 VERDE (rosso ROSSO) · pullman-1020 PASS · test:logic 51/51 · check-src · mappa-unica 0.
Non girato: catena completa (la scena e' fuori dalla partita; sotto ?cpmtest=1 resta spenta come quella del pullman).

## Seconda passata · Antonio 21/12 05:17 «Migliora la grafica, rendila moderna!»
- jet: muso a ogiva e cono di coda tirati al tornio (prima sfera schiacciata e cono dritto), vetri della cabina sul muso, vernice lucida
  col trasparente (MeshPhysicalMaterial, ripiego Standard), livrea «swoosh» che dal ventre sale sui fianchi e avvolge la coda nel colore
  del club col filo del secondo, ventre grigio perla, motori bianchi col labbro nel colore del club, nome del club piu' grande, alette piegate;
- piazzale umido: cemento lucido, pozze di luce sotto i pali, riflessi allungati delle luci blu;
- terminal di vetro curvo con riflessi e striscia LED sotto la pensilina sospesa, torre di controllo affusolata con la cabina vetrata;
- vignettatura da ripresa; scaletta alla porta posteriore (davanti lasciava coperti muso e nome), inquadratura finale di tre quarti con tutto l'aereo.
Misure: aereo nel quadro 100%, da fermo 0,146 del quadro; aereo-1348 VERDE (rosso ROSSO), test:logic 51/51.
