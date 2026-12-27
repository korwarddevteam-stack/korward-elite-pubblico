# Giro 3184 · PO-3411 — I bambini dell'ingresso in campo non sono mai adulti in miniatura

- **Difetto:** i 22 bambini nascono come un corpo da calciatore rimpicciolito (il «pilota») e diventano bambini veri quando arriva il loro modello. Se arriva tardi, a scena già scoperta, per 1,3-2 secondi si vedono adulti in miniatura.
- **Quando succede:** sul banco nel percorso di prova sempre; nel percorso vero (scena preparata durante le formazioni) i bambini erano già pronti in tempo. Resta possibile con la rete lenta o entrando subito: non misurato su un telefono vero.
- **Correzione (src/12):** il modello (300 KB) si chiede appena nasce la scena; la prova del primo fotogramma aspetta i bambini al massimo 2,5 s, insieme al mister; sotto il velo nascono di seguito e non uno per fotogramma; chi non è ancora pronto non si mostra. Se il modello non arriva proprio, restano le figure di prima. Rosso `__CPM_NO_G3184`.
- **Misura (modello in ritardo di 6 s):** adulti in miniatura visibili 22 → 0; alla fine 22 bambini veri in tutti e due i bracci. Costo: con la rete molto lenta i bambini compaiono un attimo dopo i calciatori.
- **Guardiano:** `npm run bimbi-pronti-3184` (~1 min: verde, rosso, modello mancante).

Verdi: bimbi-saltati-3057, bimbo-1109, attesa-3025, gambe-bimbi-3125, bimbi-pelle-1880, ingresso-2149, fluidita-2224, mappa-unica, check-src. Rosso: bambini-294, identico con la correzione spenta (ne giudica 16 e ne pretende 20: sei coppie arrivano al posto meno di due secondi prima della fine; i 16 giudicati sono fermi). Non girati: gate, partita-vera, sentinelle.
