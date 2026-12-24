# Giro 1747 / PO-1974 — le dita dei compagni

Richiesta di Antonio (24/12): «migliora tutti i dettagli 3D».

**Trovato.** Sul corpo piu' leggero (gran parte di compagni e avversari) ogni dito e' fatto di pochi triangoli lunghi: quando la mano si chiude le dita si spezzano in schegge.
**Ora.** Dal polso in giu' il corpo leggero prende la mano del corpo medio, gia' in memoria (`_mani1747`, src/11, chiamato da src/12 al caricamento). Nessun file nuovo.
**Guardiano** `npm run mani-1747`: lato medio dei triangoli delle dita 40 mm (rosso 66), giunta al polso 3,4 mm sotto pelle. Rosso `__CPM_NO_G1747`.
Le soglie sono state messe dopo la misura (prima stesura a 35 mm, sbagliata: il corpo medio fa 40).
**visi-1746 ritoccato:** la zona delle braccia si ferma a 0,51 (dopo c'e' la giunta voluta); verde 0 m, il rosso scende da 0,374 a 0,246 m e la sua soglia da 0,3 a 0,2.
**Costo.** Circa 500 triangoli in piu' per corpo leggero (+12% del corpo), 6-9 ms una volta al caricamento, niente a ogni fotogramma. Mai misurato su un telefono vero.
**Provati (verde e rosso):** mani-1747, visi-1746, pelle-1740, scarpini-1745; mappa-unica. **Non girati:** gate completo, partita-vera, sentinelle (al treno).
**Resta:** un dito del corpo medio e' ancora un po' spigoloso quando il pugno e' chiuso.
**Foto:** mani-1747-prima-dopo-412.jpg
