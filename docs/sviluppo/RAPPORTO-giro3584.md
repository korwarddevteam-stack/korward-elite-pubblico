# Giro 3584 · la sigla «Tutti in campo» nella schermata iniziale

Antonio, 29/12/2026: «crea una sigla del gioco ed usiamo sempre quella nei video» (08:26 UTC), scelta sulla scheda «1. Tutti in campo (nostra)» (08:48), «Si» (08:51) alla domanda se sentirla anche nella schermata iniziale.

- Voce nuova: PO-3811 (giro 3584) la schermata iniziale suona la sigla del gioco

## Cosa cambia (rosso `__CPM_NO_G3584`, guardiano `sigla-3584`)
- Home, creazione, provino, offerte e video intro suonano «Tutti in campo» al posto di «Determined Pursuit». Stesso volume, dissolvenze, muto e cursore di prima (giro 430): cambia solo il file.
- Versione lunga: 40 battute, 51,6 s in tondo (tema, strofa stoppata, tema, ponte a tempo dimezzato, tema). -19 LUFS.
- Avvio: nessuna musica si scarica prima del primo tocco, come prima; il file ogg pesa 564 KB contro 596. `sw.js` tiene in memoria la sigla al posto del brano vecchio.
- Il brano vecchio resta nel repo solo per il rosso.
- Difetto trovato provando: il tema dell'addio aveva un brano solo, e a giorni alterni si ripeteva subito dopo una vittoria (`momenti-3519` rosso anche su main 805). Ora ne ha due.

## Il brano
Nostro, `tools/audio-3584/genera.py`, seme fisso, fatto con l'IA nello stile pop punk anni 90 (melodia e accordi nostri). Basso e batteria sono registrazioni CC0 di Karoryfer Samples e Versilian Studios; le chitarre sono il basso vero suonato acuto dentro un amplificatore simulato. Provenienza in `LICENZE.json`, voce nei crediti.

## Prove
Verdi: sigla-3584 9/9, musica-avvio-430, musica-menu-429, musica-2974, audio-149, sw-cache-120, licenze-184, momenti-3519, scene-3513, fine-3516, mappa-unica, test:logic. Dopo l'ultima correzione (brano dell'addio) rifatti solo sigla-3584, momenti-3519, scene-3513, fine-3516 e test:logic.
`musica-avvio-430` punto 5 era rosso anche su main: aspettava 1,6 s fissi, ma dal giro 3517 la musica si spegne in 2,2 s. Ora aspetta la fine, al massimo 4 s.
Rosso anche su main 805, non toccato: `temi-2696`, riga «impegno fuori dal campo»: la scena dell'impegno non si apre entro 30 s nella prova. Causa non cercata.
Non girati: gate completo, partita-vera, career-critical. Brano misurato, mai ascoltato a orecchio da noi; mai provato su un telefono vero.
