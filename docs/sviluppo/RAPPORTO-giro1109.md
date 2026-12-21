# Giro 1109 (PO-1339 pezzo 2) — le mascotte dell'ingresso in campo sono bambini veri

Richiesta di Antonio (20/12): «Le scene con i bambini devono essere credibili!». Il giro 1108 ha messo il bimbo vero
(modello RenderHub, repo privato degli asset) in reparto e scuola calcio; qui tocca alle 22 mascotte che entrano per mano
ai calciatori.

## Cosa cambia
- `src/12` `_replaceMascotsWithHyper`: il corpo di prima resta pilota nascosto e muove il bimbo (`bimbo1108`/`_tieni1108`
  del giro 1108, chiamato nel ciclo dell'ingresso dopo `_spalle146`). Il modello si carica la prima volta che servono le mascotte.
- Modello LEGGERO per le mascotte: `assets/bimbo-renderhub/bimbo-lod.glb` (repo degli asset, commit 121c7e3 sul ramo
  claude/project-thread-quitwa): 4.120 triangoli invece di 15.286, senza unghie/ciglia/cornee e senza mappe dei rilievi, 299 KB.
  Ospedale e scuola, coi primi piani, tengono quello pieno.
- `libera1109` (src/16): finito l'ingresso, alla prima scena 3D, i bimbi si staccano e si liberano (materiali, geometrie,
  modello in cache); i piloti tornano visibili sotto il loro root nascosto. Rosso `__CPM_NO_G1109`.
- Colori della divisa dei bimbi convertiti sRGB→lineare come le trame delle maglie dei calciatori: prima il nero usciva grigio
  (vale anche per reparto e scuola). Rosso `__CPM_NO_G1109C`.

## Misure (3 pagine in parallelo, salvataggio 194, 412x915, GLB accesi)
| braccio | triangoli all'ingresso | heap dopo l'ingresso (GC) | durata ingresso |
|---|---|---|---|
| senza bimbi (`__CPM_NO_G1108`) | 282-286 mila | 244,3-244,8 MB | 52-55 s |
| bimbi pieni (prima prova) | 520 mila | 249-251 MB | 57-58 s |
| bimbi leggeri, liberati | 281-284 mila | 244,9-245,2 MB | 49-55 s |
| bimbi leggeri, NON liberati | 281-284 mila | 249,4-250,4 MB | 54 s |

Pose: scarto massimo 0,21 (soglia 0,30), testa 1,09-1,11 m.

## Guardiano
`npm run bimbo-1109` (riga src/12 della mappa): verde A-G (22 bimbi, piloti nascosti, posa, testa, ≤5.000 triangoli, liberati,
colori della divisa); `CPM_ROSSO=1` (niente bimbi) ROSSO 7/7; `CPM_ROSSO=L` ROSSO su F e G. Rifatti verdi: `bimbo-1108` (14/14),
`bimbi-1095-g`.

## Limiti
- Maglia a tinta unita: il disegno della divisa (metà, righe, fasce) non c'è ancora sul bimbo; niente calzettoni. Prossimo pezzo.
- Foto: project-files giri/giro1109/mascotte-prima-dopo.jpg (sopra prima, sotto dopo).

## Pezzo b — disegno della divisa e calzettoni (`_divisa1109`, src/16)
Il modello non ha trame dei vestiti: maglia e gambe ricevono una proiezione piana di fronte (x,y a riposo, cm) e una trama piccola
disegnata dal kit (maglia 128x128 con meta'/righe/righe larghe/cerchi/fascia/maniche/banda verticale/banda; gamba 4x64 con
calzettone fino a 38 cm, in reparto il pantalone del pigiama fino a 54 cm). Una trama e una geometria per kit e pelle, nella
cache del modello (liberate con lui). Rosso `__CPM_NO_G1109D` (nel braccio L del guardiano). Prova G del guardiano: maglia bianca
con trama che contiene colore e secondo colore della divisa, gamba con il colore dei calzettoni. Verde 7/7 (disegni visti: halves,
solid), braccio L rosso su F e G; bimbo-1108 14/14, bimbi-1095-g verde. Foto giri/giro1109/mascotte-divisa.jpg e ospedale-pigiama.jpg.
