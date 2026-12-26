# Giro 2987 · PO-3214 — Dai momenti salienti si torna al campo con un tasto in mezzo

Antonio, 26/12: «La partita 2d non si vede più tra un azione ed un altra». Causa non confermata sul suo telefono: l'unico modo trovato in cui il
campo 2D sparisce fra le azioni sono i «soli momenti salienti» (seguito del giro 2985).

- Col velo «Momenti salienti» il tasto per tornare al campo sta in mezzo, sotto la scritta: «Torna al campo», chiaro, alto 52 px. Prima era una
  pillola nell'angolo in basso a destra. E' lo stesso tasto (`salienti476`, src/15), non un doppione. Per tornare al campo l'attesa del giro 2985 non vale.
- Pre-partita: la nota di «Gioca solo i momenti salienti» dice «Solo le tue azioni, senza vedere il campo tra una e l'altra.»
- La scelta non resta per la partita dopo (provato: voce C del guardiano).
- Provati anche, campo in vista: ingresso dalla panchina (forzato col gancio di collaudo) e ripresa dopo la ricarica della pagina a meta' partita, con
  un salvataggio della 7.999.729 (non della 740).
- Verdi: salienti-2987, salienti-243, tocco-doppio-2985, tasti-498, design-system, tema-unico, mappa-unica. NON girati: gate completo, partita-vera.
- `passaggio-476` e' ROSSO qui sul banco, ma cade negli stessi punti e con gli stessi modi (2d,2d,-,2d) anche sulla 1b0703e6 e sulla 743 (b79cbb22): non viene da questo giro. Resta da capire: legge il modo del tasto 150 ms dopo il tocco.
- Rosso `__CPM_NO_G2987`. Guardiano `npm run salienti-2987` (verde + rosso, 384x758, 384x853, 360x640 testo grande). Foto in project-files giri/2987.
