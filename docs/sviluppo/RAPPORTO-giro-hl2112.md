# Giro «highlights credibili» (21/12, numero dal treno) — Antonio: «Mi raccomando alla credibilità del gioco e soprattutto degli highlights e scene 3D»

Sonde nuove (non guardiani): `tests/visual/misura-credibili.mjs` (partite vere a ora congelata, `CPM_TOD`, esito forzato `CPM_ESITO`,
foto delle fasi hl_*) e `tests/visual/misura-volti-esultanza.mjs` (gol decisivo con esultanza corale, 412x915 a densità da telefono,
giorno/tramonto/notte).

## Pezzo 1 — l'abbraccio del coro si chiude davvero (rosso `__CPM_NO_G2112A`)
**Visto** (esultanza corale, giorno/tramonto/notte): i quattro compagni del coro si fermavano a **2,6 u** dal marcatore e tenevano
`abbraccio577` (braccia tese in avanti all'altezza delle spalle) verso il vuoto; l'eroe, a metà esultanza, faceva lo stesso. Sei-sette
corpi «a braccia tese», nessuno che tocca nessuno.
**Causa misurata**: (1) bersaglio di corsa a 2,6 u e `if(_d<3)return`; (2) la separazione morbida dei corpi (`_MINSEP` 1,7 u) li
respingeva anche quando arrivavano; (3) il modello a inerzia mancava il punto di 0,3 u o lo superava.
**Correzione** (src/12): ogni compagno del coro prende un posto attorno al marcatore a 0,48 u (±100° e ±150° dalla direzione
eroe→camera, ricalcolata ogni fotogramma: mai davanti all'eroe), l'ultimo metro e mezzo lo fa al passo dritto al posto, è escluso dalla
separazione durante l'esultanza, chi arriva dal lato della camera gira attorno; arrivato si gira verso il marcatore e le mani vanno sulla
sua schiena con l'IK dell'abbraccio dello scambio di maglia (`_abbraccio1025`, disfatto e riscritto a ogni fotogramma). Il marcatore,
abbracciato, alza le braccia al cielo (`cielo577`) invece di tendere le braccia.
**Misura**: due compagni entro 0,7 u 43-80 fotogrammi su 133-140 (prima 0); distanza minima 0,44-0,48 u (nessun corpo dentro l'altro);
compagno davanti all'eroe 0-0,12 (651) e 0 (656). Foto `giro-hl2112/abbraccio-prima-dopo.jpg` (412 px, notte).
**Guardiano** `npm run abbraccio-2112` (verde + rosso, riga src/12-13 della MAPPA). Riallineati: `esultanze-637` (la chiusura
dell'eroe è anche `cielo577`), `esultanza-656` (il suo rosso spegne anche l'abbraccio nuovo: col gruppo stretto la camera non frusta più
all'uscita neanche senza dissolvenza, picco 19-33 °/s). Verdi qui: abbraccio-2112, esultanze-577, esultanze-637, esultanza-651,
esultanza-656, test:logic, mappa-unica. Non girati qui (pesanti, al treno): gate, partita-vera, replay, career-critical.

## Volti «ustionati» nell'esultanza
Guardati da vicino (densità 2,6, giorno/tramonto/notte, due esultanze ciascuna): **non riprodotti**. Visti invece puntini chiari sulle
cuciture di maglia e braccia dei compagni a distanza ravvicinata: in elenco per il prossimo pezzo.
