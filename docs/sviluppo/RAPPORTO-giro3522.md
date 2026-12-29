# Giro 3522 · tribal house moderna: «Terrazza» e «Notte»

Antonio, 28/12/2026: «musica tribal house con bonghetti per qualche scena?» (21:42 UTC), «tribal più sofisticata e moderna» (21:53), «Spingi» (22:06, sulle tre prove con le prime due consigliate; non ha nominato i brani: letto come un via alla raccomandazione).

- Voce nuova: PO-3749 (giro 3522) due brani tribal house nostri in sei scene

## Cosa cambia (rosso `__CPM_NO_G3522`, guardiano `tribale-3522`)
- «Terrazza» (tema `estate`, file `2696-terrazza`): vacanza, preparazione estiva, casa al mare; a turno col brano sereno.
- «Notte» (file `2696-bonghi`): palestra (tema `bonghi`, a turno coi tamburi), pullman scoperto (tema `corteo`), festa nello spogliatoio (la prima volta, poi a turno con «Virtual Rush»).
- Sul pullman il brano delle premiazioni lascia il posto a «Notte» e riparte quando si scende; i cori della gente restano.
- Non cambiano partita, contratti, nozze, nascita, fine stagione e premiazioni.
Per cambiare scena o tornare indietro: `BRANI96` e `FES22` in `src/09`, i tre agganci `_g3522On()` in `src/16`.

## I brani
Nostri, `tools/audio-3522/genera.py`, seme fisso, 48 e 46 s in tondo, -20 LUFS, 488 e 473 KB in ogg, scaricati solo quando servono. I colpi (tabla accordate a fare da bonghi, legnetti, pianoforte, piatti) sono registrazioni dichiarate CC0-1.0 dai pacchetti npm `supersonic-scsynth-samples` e `@minicut/music-samples-1/2`: crediti non dovuti, provenienza in `LICENZE.json`.

## Prove
Verdi: tribale-3522 (scene vere, verde e rosso), momenti-3519, temi-2696, fine-3516, scene-3513, musica-2974, licenze-184, parata-pulita-2757, mappa-unica, test:logic. regia-3493: una riga rossa (C2, braccio rosso) con tre controlli insieme, 24/24 rifatto. festa-882: le scene sono verdi, ma la sua partita vera e' stata tagliata dal tempo che le avevo dato: quella parte non e' giudicata.
Non girati: gate completo, partita-vera, career-critical, audio-149/161/161b/172, musica-316. Mai ascoltato a orecchio ne' provato su un telefono vero.
