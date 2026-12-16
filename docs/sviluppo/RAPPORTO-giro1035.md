# Rapporto giro 1035 — alleggerire il gioco prima della produzione (PO-1227, PO-1228, PO-1229)

Ramo `claude/project-thread-q57dxg`. Parte dai tre colli di bottiglia misurati dal giro 1034. Vincoli di Antonio rispettati:
niente cache teste 48→28 e niente Worker per le teste (esclusi il 13/12), qualità 3D invariata (foto prima/dopo), volti identici.

## PO-1227 — la difesa delle teste non ferma più la scheda grafica (f8dd1a8, poi da000a0 e 7ed134c)

**Causa misurata.** Sonda `misura-1035.mjs` (partita vera 60 s, banco): `gl.readPixels` di `gpu590` = 22 chiamate, 2.739 ms
(una lettura sincrona aspetta tutto il lavoro della scheda in coda). Sul runner di Actions lo stesso tempo finiva su `gl.isTexture`
(6.283 ms su 120 s, profilo P-rosso). `setSize` cambia davvero misura fra gioco e highlight (813↔773 px di altezza): già guardato dal
7.999.59, non toccato.

**Cosa cambia.** Con WebGL2 la riga della trama si chiede alla scheda in un buffer con barriera (PBO + `fenceSync`) e si legge al giro
dopo solo se la barriera è passata (`clientWaitSync` a 0): nessuna attesa. `isTexture` solo a un giro su 20 o dopo una perdita del
contesto. Con la lettura asincrona si controllano 8 trame per giro (con 3 il 590 sul runner arrivava tardi: rosso al primo giro su Actions).
Seguito PROVATO E TOLTO (7ed134c, revert subito dopo): tolte le attese di isTexture/readPixels, sul runner la prima lettura sincrona
del giro diventa `getImageData` di `_campione520` (4.877 ms su 120 s). Ho provato a tenere in memoria le tele delle teste cotte
(`willReadFrequently`): sul banco impronte identiche 10/10, ma sul runner teste-470 verde è uscito ROSSO (21 prove fallite) e l'attesa
non è sparita (_campione520 3.932 ms, getImageData totale 12 s). Non spedito.

**Misure.** Runner, profilo partita 120 s: isTexture 6.283 → 14 ms; readPixels sincrone 492 ms → 0 (le asincrone costano ~0);
letture sincrone complessive della difesa ~14,8 s → ~5,7 s (prima del seguito 7ed134c; la misura dopo il seguito è nella corsa
di Actions del commit, vedi sotto).

**Guardiano** `npm run difesa-1035` (verde + rosso `__CPM_NO_G1035` + `__CPM_NO_G1035L`): 0 letture sincrone nella difesa, almeno una
asincrona arrivata, isTexture a un giro su 20. Runner: verde 0 sincrone / 67 asincrone / isTexture a 1 giro su 12; rosso 29 sincrone /
227 isTexture in 13 giri.

## PO-1228 — teste 3D più leggere (c96bf94, da000a0)

**Cosa cambia.** Il margine fuori dalle isole di `_cuoci470g` percorre solo i texel vuoti interni (stessa visita, stesso ordine) e il
testimone 493 ordina con un `Float64Array`: ~2 % di cottura in meno, volti identici bit per bit (impronte di lettura e cottura 10/10 uguali
a quelle di prima, `teste-rapide-misura`). Guardiano `npm run teste-1035` (rosso `__CPM_NO_G1035T`).

**Provato e NON spedito.** (1) `willReadFrequently` sulla tela del ritratto `_img470`: sul runner (tele 2D sulla scheda) cambia la scala
del ritratto e quindi i volti (teste-1035 rosso su Actions): tolto. (2) Priorità di cottura alle teste in vista: negli autografi tutti i
9 corpi sono già in quadro e in partita il 3D non si disegna nel gioco fluido: nessun guadagno misurato, tolto.

**Misura di contesto.** Cottura sul banco in 60 s di partita: 89 % nel gioco fluido, 11 % negli highlight; fette massime ~25 ms.

## PO-1229 — mappe della testa a 1024 (8951d9c)

**Causa misurata.** Le quattro mappe testa+capelli CGTrader (viso, collo e capelli nello stesso atlante) sono 2048×2048: negli autografi
3 mappe = 12,6 dei 21,8 Mpx di trame della scena; nella parata 4 = 16,8 di 28,1.

**Cosa cambia.** La mappa si riduce a 1024 con `createImageBitmap` senza premoltiplicare l'alfa (una tela 2D annerisce i texel trasparenti:
frange scure sui ricci) e senza conversione di colore. Al primo tentativo i visi uscivano SLAVATI: `_linTex178` (sviluppoColore178)
converte in sRGB solo immagini e tele, la bitmap restava letta lineare. Aggiunta la bitmap a quella regola; il guardiano controlla che
la mappa ridotta abbia lo stesso spazio di colore di quella intera.

**Misure.** Autografi: trame della scena 21,8 → 12,4 Mpx (capelli 12,6 → 3,1). Foto a 412 px, corpi accesi, prima/dopo: autografi
uguali (a freddo e dopo prepara233), primi piani della firma identici (lì vincono le teste cotte 470), parata uguale.

**Guardiano** `npm run capelli-1035` (verde + rosso `__CPM_NO_G1035C`, quattro bracci). `capelli-1029.mjs` riconosce la mappa anche dalla
bitmap (`_src1035`).

**Non fatto in PO-1229.** LOD delle figure lontane, texture condivise e scheletri della parata li aveva già fatti il giro 1029 (scheletri
560→80, trame 429→111): non ripetuti. La festa nello spogliatoio non è stata toccata (ci lavora il giro 1029).

## Esiti dei controlli su Actions

- da000a0: difesa-1035, teste-1035, volti-gpu-590, volti-difesa-520, profili P-verde/P-rosso VERDI; memoria-938 VERDE (324 MB, budget 400).
- c96bf94: teste-1035 e volti-gpu-590 ROSSI (cause sopra, corrette in da000a0); memoria-938 VERDE (355 MB).
- 8951d9c: capelli-1035, memoria-938 (348 MB), volti-difesa-520, volti-gpu-590 VERDI; teste-470 verde in tutti i bracci JS, l'ultimo
  passo volto-478 NON GIUDICATO sul runner (numpy mancante nel Python del runner, ambiente), verde rifatto in locale. Online nella 7.999.415.
- 7ed134c (tele in memoria): teste-470 ROSSO sul runner → tolto (revert).

## Resta aperto

- Sul runner la prima lettura sincrona del giro della difesa resta `getImageData` di `_campione520` (~4-5 s su 120 s): l'attesa della
  scheda si è spostata lì, non è sparita. Voce nuova: campione della testa senza lettura sincrona (per esempio dalla tela del
  ritratto già in memoria, o lettura asincrona come il 590) — da misurare sul runner, non sul banco.

- Il costo della cottura delle teste resta sul thread principale (per decisione: niente Worker).
- Non posso confermare sul telefono vero il guadagno di fluidità: le misure sono del banco e del runner (fps assoluti non confrontabili).
