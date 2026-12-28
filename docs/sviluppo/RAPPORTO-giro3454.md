# Giro 3454 · PO-3681 — i punti della mano si cercano una volta per modello

**Richiesta** (Antonio, 28/12): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento, a volte diversi secondi».

## Causa misurata
Chi sta seduto ha le mani posate sulle cosce (giri 1884, 3314). Per posarne una si misura la sua pelle fino a 16 volte (`_pelleMano1882`), e ogni volta si ripassavano i pesi di tutti i punti del corpo per ritrovare quelli della mano, sempre gli stessi. Costo: 60-170 ms a scena su un computer, in spogliatoio, Natale, saluto e sconfitta.

## Correzione (src/16)
- `_elenco3454`: punti, ossa e pesi della mano si cercano una volta per forma del modello e restano accanto alla forma; si rifanno se cambiano pesi o ossa. Le posizioni si leggono sempre dal vivo.
- `_pelle3454`: stessi conti, senza creare oggetti per ogni punto.
- Rosso `__CPM_NO_G3454`, testimone `__CPM_G3454` {elenchi, ripresi}.

## Prima e dopo
- Stesse misure rifatte nei due modi nello stesso istante (tre scene): 342 → 130 ms.
- Con CPU x3, una corsa per braccio, tutto il lavoro delle mani (`_maniSu1884`): spogliatoio 465 → 373 ms, Natale 354 → 248, saluto 298 → 171, sconfitta 200 → 142.
- **Limite**: circa 0,1 s a scena. Sul tempo totale di apertura non si distingue dal rumore. Sono tempi del banco, non di un telefono vero.
- Guardato e lasciato: montare le teste costa 10-135 ms a scena, troppo poco e troppo sparso.

## Controlli
- Nuovo `mani-svelte-3454` (circa 40 s): 358 misure in tre scene, identiche fino all'ultima cifra. Con un guasto finto (`CPM_GUASTO=1`) esce rosso.
- Verdi: mano-coscia-3314, lettino-2156, mani-firma-1882, riposo-2287, mani-2354, panchina-2015, mappa-unica.
- **mani-cosce-1884 è instabile, anche senza questo giro**: ogni tanto una mano risulta dentro la coscia di 15-16 mm (soglia 8). Rosso 1 volta su 15 col giro acceso e 1 su 10 col giro spento. Causa non ancora cercata, soglia non toccata: è il prossimo pezzo.
- Non girati: gate completo, partita-vera, catena.
