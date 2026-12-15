# Giro 969 · PO-940 — la folla della parata del titolo

Voce: «dal giro 705 (voce aperta): nella parata del titolo la folla è ancora rada».

## Misura su main prima di toccare

Sonda nuova `tests/visual/misura-969.mjs` (412x915, corpi accesi, parata montata come in Fine Stagione): conta i tifosi
(folla della partita del giro 833 + corpi CGTrader del giro 705) per lato e per fascia, e quanti cadono nel quadro di ogni inquadratura.

- I 1.868 tifosi del giro 833 stanno a x >= 14,4 (destra) e >= 18,4 (sinistra). Il quadro verticale ha un campo orizzontale di ~22
  gradi: le inquadrature li vedono **solo oltre 45 u**. Tifosi nel quadro entro 45 u dalla camera: **2-7** su 400-700 nel quadro
  (il resto è lontano, piccolo, spesso dietro il pullman).
- La banda sinistra del giro 833 comincia **dietro** la camera dal marciapiede (x -17,5): il marciapiede sinistro fra -12 e -18 era vuoto.
- I 72 corpi del giro 705 erano 36 per lato; la destra non la vede da vicino nessuna inquadratura.

Quindi sì: il difetto c'è ancora sulla versione attuale.

## Cosa cambia (solo `src/16-scene-3d-cerimonie.jsx`, componente `ParataBus3D`, ricomposto)

1. **Banda del marciapiede sinistro:** la stessa folla della partita (`makeCrowdTex` + `buildFolla129`, forma scelta da `formaFolla499`)
   fra x -13,6 (dietro la fila dei corpi 705 e i lampioni) e -18,4, dove comincia la banda 833: **1.069 tifosi in più** (2.937 in tutto),
   istanze, nessun corpo animato in più. Stesso shader del giro 833 (colori in lineare + rimpicciolimento vicino alla camera) ma col
   raggio `R969` 14,5-16,5 u: la camera dal marciapiede sta dentro questa banda e dal suo quadro il marciapiede si vede solo entro ~14,4 u,
   quindi lì davanti restano i corpi CGTrader come prima (il «mezzo quadro di corpi low-poly» scartato nel giro 833 non torna).
   Provato anche il raggio 8-10: folla piena davanti alla lente ma corpi low-poly grandi e chiari accanto ai CGTrader. Scartato.
2. **Gli stessi 72 corpi CGTrader ridistribuiti:** 48 a sinistra (il marciapiede che la camera dal marciapiede ha davanti), 24 a destra.
3. Il tick aggiorna il tempo dello shader di tutte le bande (prima solo la prima).

Rosso `window.__CPM_NO_G969` = la via del giro 833. Testimone `__CPM_PARATA.g969`.

## Cosa NON cambia

Camere della regia, pullman, squadra sul tetto, coppa, luci, bande del giro 833, clip dei tifosi. Nessun tocco a motore, partita,
carriera, salvataggi.

## Controlli

| controllo | esito |
|---|---|
| `npm run parata-969` (nuovo) | ✅ verde: banda 1.069 · corpi 48/24 · 161 tifosi visibili da vicino nell'inquadratura migliore (soglia 100) · rosso: 0 · 36/36 · 58 |
| forma a sagome (`CPM_FORMA=sagome`, sonda) | ✅ banda 1.069, nessun errore |
| `parata-833` | ✅ (2.937 tifosi, chiavi shader `-833` e `-969-833`) |
| `parata-705`, `parata-838`, `parata-198`, `parata-843`, `alzata-trofeo`, `cerimonie-192`, `pullman-204` | ✅ |
| catena grafica: `test:logic`, `save-compat`, `design-system`, `griglia-mobile` | ✅ |
| `mappa-unica` | ✅ (parata-969 nella riga src/16) |
| `memoria-938` | ✅ 309 MB alla 3ª partita (budget 400; main sullo stesso banco 326 MB). Una prima corsa è caduta («page closed», poi 665 MB) mentre girava in parallelo a quella di main sullo stesso file: non vale, rifatta da sola |
| `career-critical` | non girato qui: lo lascio al trenino (prova lunga, il giro non tocca la carriera) |

## Foto

`docs/sviluppo/giro969/folla-prima-dopo.jpg` (412x915 per pannello): dal marciapiede, primo piano sul tetto, tre-quarti frontale.
Il guadagno si vede soprattutto nel primo piano sul tetto (folla fino al parapetto) e dal marciapiede (più persone sul marciapiede).

## Resta aperto (per te, Antonio)

- **Tre-quarti frontale:** a destra del pullman resta asfalto vuoto. È la carreggiata fra il pullman e il cordolo: con quel quadro
  verticale nessun tifoso sul marciapiede ci entra. Per riempirla serve toccare la camera (o mettere gente in strada accanto al pullman):
  è un giro a parte, se lo vuoi.
- Fluidità sul telefono: 1.069 istanze in più (una draw call per spicchio, come in partita), nessun corpo animato in più. Non posso
  confermarla senza il tuo telefono.
