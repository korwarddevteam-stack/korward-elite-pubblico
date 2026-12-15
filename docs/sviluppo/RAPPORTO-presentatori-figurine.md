# Presentatori del galà come le loro figurine

Voce nuova: «al galà la presentatrice e il presentatore 3D sono completamente diversi dalla loro figurina (Chiara Loreti ha i capelli rossi nella figurina ed è mora nel 3D)» — richiesta di Antonio del 10/12 23:40.

## Causa misurata
I due presentatori del galà sono attori Rocketbox (`actor-presenter.glb`, `actor-presenter-f.glb`) con le trame dipinte: capelli scuri e pelle chiara sempre uguali, nessun legame con la figurina. Le figurine invece pescano il volto dall'indice dei ritratti: Chiara Loreti = volto 744 (rossi, pelle #dca88f), Tommaso Varesi = volto 373 (neri, pelle #c28265, testa rasata nel ritratto).

## Correzione (src/16, `GalaStage3D`)
- `tingiAttoreFigura948`: una volta per corpo ridipinge le tre trame dell'attore con gli stessi dati della figurina (`aspettoFigurina225`, stessi nome e tipo del riquadro): calotta e chignon nella trama della testa, ciocche (trama con trasparenza), pelle della testa e del corpo (solo i pixel di pelle; il maglione resta). Materiali e trame sono copie, buttate allo smontaggio (il GLB in cache è condiviso con l'intervista).
- Pelle: il fattore è (ritratto / pelle resa)^(1/γ) per canale, con la pelle resa sotto le luci del galà misurata sui primi piani (`RESA948`) e γ misurati (`GAM948`): luci + curva ACES schiarivano il viso fino a 236 di rosso.
- `rasato948`: se il ritratto ha la testa rasata (righe sotto il bordo alto della testa quasi tutte pelle; provato sui 70 volti dello staff: 6 calvi su 6 sopra 0,95, ricci grigi e biondi/rossi sotto) le ciocche spariscono e la calotta diventa ricrescita; le sopracciglia restano del colore pieno.
- Rosso: `window.__CPM_NO_FIG948` (trame originali).

## Misure (primo piano sotto le luci del galà, mediana della pelle in sRGB)
| | ritratto | 3D prima | 3D dopo |
|---|---|---|---|
| Chiara Loreti | 219,167,142 | 238,210,175 | 223,177,148 |
| Tommaso Varesi | 188,128,97 | 233,200,167 | 174,128,103 |

Capelli: Chiara rossa (era mora), Tommaso rasato con ricrescita scura (aveva una zazzera).

Foto: `presentatori-figurine/figurina-3d-prima-dopo.jpg` (figurina | 3D prima | 3D dopo) e `gala-schermo-prima-dopo.jpg` (telefono 412x915).

## Limiti dichiarati
- I tratti del viso (forma, età, occhi) restano quelli dei due attori: ci sono due soli modelli e la geometria non si può derivare dalla figurina. Chiara resta più giovane del ritratto (56 anni).
- Anche le ciglia di Chiara prendono il rosso (sono nella stessa trama delle ciocche).
- Nel primo piano la fascia chiara che a volte attraversava la guancia era un cono di luce additivo della scena, non la tintura: nel gancio di prova `__CPM_PRIMO948` i coni si spengono durante la foto.

## Prove
- `npm run presentatori-figurine` (nuovo, riga src/16 della MAPPA): verde ✅ (volto 744/373 come le figurine, 3 trame rifatte per attore, 0 errori), rosso `__CPM_NO_FIG948` ✅ (0 trame rifatte).
- `npm run gala-presentatori-516` ✅ · `npm run mappa-unica` ✅ · `tools/check-src.mjs` ✅.
- Non girati: gate completo, catena grafica (`griglia-mobile`, `design-system`, `career-critical`, `test:logic`, `save-compat`): li lascio al treno.
- GAME_VERSION non toccata (la mette il rilascio).
