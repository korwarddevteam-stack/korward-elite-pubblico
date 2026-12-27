# Giro 3120 / PO-3347 — tiro del compagno dopo il cross: chi tira e il pallone restano nel quadro

**Richiesta (Antonio, 27/12):** «Spingi di più e non far vedere spesso il viso dell'eroe, cura le scene 3d».

**Difetto (partita vera, seme 198, quarto saliente, Difensore, pioggia).** Cross dell'eroe, il compagno calcia, il portiere para:
per circa un secondo e mezzo chi ha tirato restava tagliato sul bordo destro (0,94-1,02 della larghezza) e il pallone usciva (fino a 1,11).

**Causa misurata.** La camera sull'area (blocco 1281, `src/12`) considera il cross «arrivato» solo se il pallone passa a meno di 2,5 u dal punto
previsto o se ne allontana. Qui il compagno lo prende prima del punto previsto: «arrivato» non scattava mai, e le regole che tengono insieme
compagno, portiere e pallone (2275 e 2721) restavano spente. Lo sguardo rimaneva a meta' strada verso il punto previsto.

**Correzione.** Quando il compagno ha calciato (o il pallone e' stato respinto, e' entrato, ha preso il palo) il cross e' arrivato. Nessun secondo in piu',
nessun primo piano nuovo, esiti invariati.

**Dopo.** Pallone fra -0,47 e 0,13, chi tira fra -0,09 e 0,38: tutti e due sempre nel quadro.

**Guardiano:** `npm run tiro-compagno-2721` (era rosso anche nel verde: 0,64 contro 0,90 richiesti). Rosso `__CPM_NO_G3120`.
**Prove vicine:** respinta-lunga-2275, testa-fuori-2274, porta-cross-2744, cross-vicino-1808, cross-vuoto-2782, cross-area-1281, gol-compagno-2779,
secondo-palo-2780 (il suo braccio rosso ora spegne anche il 3120: da solo portava il rosso da sotto 0,20 a 0,22; soglie invariate).
**Non girati:** gate completo, catena della notte.
