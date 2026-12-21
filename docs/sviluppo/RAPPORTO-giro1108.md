# Giro 1108 · PO-1339 — il bambino vero nelle scene con i bambini

Richiesta di Antonio (20/12): «Le scene con i bambini devono essere credibili!». 21/12: «Cerca modelli 3D compatibili per i bambini», «Renderhub ma fai tutto tu».

## Prima
I bambini di reparto pediatrico e scuola calcio erano il corpo adulto CGTrader rimpicciolito (testa piu' grande, viso schiacciato, giro 1234/1095): da vicino restavano ometti.

## Modello
«Free Rigged 3D Boy Character Game Animation Ready» di khaloui su RenderHub, gratuito, licenza Extended Use (gioco commerciale sì, file da solo no).
Scaricato da Antonio col suo account; alleggerito sul suo PC (three + gltf-transform): 1,14 MB, 15.286 triangoli (erano ~128.000), mappe WebP 1024/512.
Sta SOLO nel repo privato degli asset: `assets/bimbo-renderhub/bimbo.glb` + `LICENZA-renderhub.txt` (asset cd4baff). Qui `tools/asset-privati.mjs` tratta la cartella come privata.
Scheletro CC a 101 ossa, braccia a T, nessuna animazione, nessuna trama di colore (pelle e vestiti sono tinte del materiale).

## Come si muove
Nessuna clip nuova: il corpo CGTrader di prima resta in scena INVISIBILE e fa da pilota (clip rohr/mixamo invariate). A ogni fotogramma, dopo clip, scale 1234 e regola delle spalle, ogni osso mappato del bimbo prende la rotazione di mondo del pilota rispetto al riposo (`_rig1108`/`_tieni1108`, src/16). Il riposo del bimbo e' prima allineato alle direzioni del pilota (A contro T, dita). Il bacino segue lo spostamento del bacino del pilota scalato sulle altezze (il piccolo paziente resta seduto sul letto).
- Incarnato: `PELLI1108`, stesso indice di `SKIN_TONES` (quelli moltiplicano una trama, qui servono colori veri).
- Pelle sotto i vestiti e pantaloncini sotto la maglia tolti una volta per modello (`_sottoVestiti1108`, margine di due anelli all'orlo): prima la pelle scura bucava la maglia bianca a puntini. Mappa dei rilievi dei vestiti tolta (punteggiava), polygonOffset maglia > pantaloncini > pelle.
- Col bambino vero non si cuoce la testa di figurina del pilota (nascosto) ne' si rifa' il suo viso.

## Misure (412x915, corpi accesi)
- Guardiano `npm run bimbo-1108`: verde 14/14 (scarto di posa pilota↔bimbo 0,17-0,23 · teste 1,14 m in piedi, 0,82 seduto · piloti nascosti). Rosso `__CPM_NO_G1108` 6/6 rossi (0 bambini veri); rosso `__CPM_PROVA1108T` (bimbo fermo a T) scarto 0,65 → C rosso.
- Memoria (heap JS dopo GC, 8 s di scena): scuola 75,0/76,1 → 60,6/60,7 MB, reparto 81,9/78,7 → 64,1/64,0 MB.
- Tempo fino a «scena pronta»: +0,3-0,4 s (scuola 1,0-1,2 → 1,4-1,5 s; reparto 1,2-1,4 → 1,7-1,8 s) per il primo caricamento del modello; prima pero' le teste di figurina si cuocevano DOPO «pronta».
- `bimbi-1095` e `impegni-863` ora guardano il percorso di riserva (corpo rimpicciolito, quando il modello manca) con `__CPM_NO_G1108`: entrambi verdi.

## Non fatto / limiti
- Ingresso in campo (mascotte) e autografi usano ancora il corpo rimpicciolito: prossimo pezzo.
- Niente calzettoni (gambe nude) e maglia a tinta unita senza righe/sponsor del club.
- Restano rari puntini sulle maglie in qualche posa.

Foto: project-files `giri/giro1108/` (`bimbi-prima-dopo.jpg`). Sonde: `foto-1108.mjs`.
