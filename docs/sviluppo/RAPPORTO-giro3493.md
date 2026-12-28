# Giri 3493-3496 · regia dei suoni, ambienti, stadio attorno, musiche a turno (PO-3720/3721/3722/3723)

Antonio, 28/12: «Migliora gestione audio, suoni e musiche... spingi».

Misure sull'uscita vera del gioco (dist-web), interruttori accesi e spenti. `npm run regia-3493`: 20/20, il rosso cade in ogni sezione.

| Cosa | Prima | Dopo |
|---|---|---|
| Suoni arrivati durante la pausa, al ritorno (picco di volume, LUFS) | −14,0 (tutti insieme, più forti di un boato: −17,6) | sotto −40, nessuno scoppio |
| Audio fermato dal telefono | resta fermo fino a un nuovo tocco | riparte da solo |
| Musica spenta, scena aperta, musica riaccesa | muta | −38,7 nei primi 2,5 s |
| Stadio negli spogliatoi prima della partita | uguale al campo (−19,8) | −26, attutito |
| Fanfara sulla musica / inno sul pubblico | nessuna precedenza | 10 dB e 8 dB di spazio |
| Pioggia, temporale, vento, mare, prato, sera, pullman, aereo, sala, stadio lontano | muti | fra −27 e −42, tacciono alla chiusura |
| Colpo del pallone a sinistra / destra (dB fra i due canali) | 0 / 0 | 9,6 / −9,3 |
| Pubblico: somiglianza fra i due canali | 0,89-1 | 0,39-0,54 |
| Temi aperti due volte | stesso brano | due brani |

Partita vera con la pioggia (60 s dall'ingresso, stesso seme): volume medio −19,2 → −19,1, picco invariato −2,0.

- **3493**: regia in `src/09`. Rosso `__CPM_NO_G3493`.
- **3494**: `AudioMgr.ambiente(nome,su)` e `useAmbiente3494(nome)`; suoni generati da noi (`tools/audio-3494/genera.py`), 1,5 MB nei due formati. Rosso `__CPM_NO_G3494`.
- **3495**: `AudioMgr.dove(f)`: la vista 3D dice dove sta il pallone nel quadro, letto solo quando parte un suono. Rosso `__CPM_NO_G3495`.
- **3496**: quattro brani CC0 da opengameart.org (Marwan Antonios, nene, Wolfgang_, Bobjt), registro e crediti compilati, 1,1 MB in ogg. Rosso `__CPM_NO_G3496`.

Peso: niente in più all'avvio, ogni file si scarica quando la scena lo chiede e si libera all'uscita.

Per la scena della lista vista dal salotto (giro 3246): profilo `salotto` pronto (pubblico come da una tv: «ohh» −18,2 → −26,7, boato −17,8 → −24,7). Basta che la scena chiami `useAmbiente3494('salotto')` quando i due rami stanno insieme.

Verdi: regia-3493, campo-2695, boati-2694, tamburi-2693, musica-2974, brusio-238, audio-149, inno-1010, sw-cache-120, mappa-unica, test:logic, quick-gate. inno-1010 cadeva già sulla base per la parola «Math.random» in un commento: riscritto il commento.
Rosso noto: temi-2696, sola voce «autografi»: con quel salvataggio si apre prima lo sponsor e gli autografi non partono, identico sulla base.
Non girati: gate completo, partita-vera, catena, audio-161/161b/172, musica-316, musica-2562. Mai ascoltato a orecchio né provato su un telefono vero.

Voce nuova: PO-3720 Regia dei suoni: pause, precedenze, spogliatoi
Voce nuova: PO-3721 Ambienti: meteo, viaggi, scene
Voce nuova: PO-3722 Stadio attorno e colpi dal lato giusto
Voce nuova: PO-3723 Seconde tracce dei temi musicali

## Giro 3497 (PO-3724) · più spazio ai tamburi

Antonio 28/12 16:29 UTC, dopo i campioni: «I primi 9 seconda della musica sono fighissimi» (nel campione dei brani nuovi, i primi 10 secondi sono «Cinematic percussion loop»; lettura nostra).
- Il brano passa da 12 a 48 secondi con un calo e un crescendo; apre sempre la vigilia delle partite pesanti e accompagna la riunione tecnica (`tema('riunione')`).
- Gli si alterna «Pirates Incoming» (Eldritch Grim, CC0), solo tamburi. «The Ancient Legend» passa alla notte prima della finale (`tema('notte')`).
- Rosso `__CPM_NO_G3497`. regia-3493 24/24, riunione-2789 e notte-2804 verdi; temi-2696 col solo rosso noto degli autografi.

Voce nuova: PO-3724 Tamburi nella riunione tecnica e nella vigilia
