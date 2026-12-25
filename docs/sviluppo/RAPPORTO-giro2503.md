# Giro 2503 · PO-2730 · Guancia senza stacco fra il viso e il lato della testa

Richiesta: «migliora tutti i dettagli 3D» (Antonio, 24/12).

**Difetto.** Visti di tre quarti, molti calciatori avevano sulla guancia una fascia grigia o arancione che finiva in verticale, fra il viso (dalla
figurina) e il lato della testa (disegnato).

**Causa.** A 35-50 gradi il ritratto cedeva alla pelle disegnata con un'altra luce e un'altra tinta; in piu' i lati copiavano a gradini l'ombra di studio.

**Correzione** (`src/16`, solo cottura delle teste): `_tono2503`/`_passa2503` misurano il tono largo del ritratto e quello dei lati e da 12 a 40 gradi portano
il primo sul secondo, tenendo pori e segni; `_cede2503` fa finire il ritratto prima (30-44 gradi) su guancia e fronte, non su occhio e sopracciglio;
`_lati2503` toglie i gradini di quota sui lati. Davanti del viso, barba, sopracciglia e capelli esclusi. Interruttore `__CPM_NO_G2503`.

**Tempo di cottura.** `_g2360` ora si legge una volta per cottura e non a ogni punto (segnalato dal thread prestazioni: circa 3 s di processore a
partita). Con la lettura unica la nuova passata non pesa: 20 cotture 6,35 s prima, 6,34 e 6,78 s dopo (`teste-rapide-misura`).

**Guardiano** `npm run stacco-guancia-2503`, 12 teste: salto di colore in 6 gradi 29,9 % -> 16,3 % (mediana), testa peggiore 21,9 %; davanti della guancia 0,0 %.
**Guardiani ritoccati** (soglie invariate): `aloni-guancia-2362` e `tempia-pelle-2361` misurano «il resto fermo» con un terzo braccio senza il 2503.

**Prove verdi**: stacco-guancia-2503, aloni-guancia-2362, tempia-pelle-2361, orecchio-2360, basetta-2359, tempia-curva-2358, fronte-rasati-2312,
tempia-rasati-2311, ombra-2310, rasati-2309, guance-2159, mandibola-2160, barba-bordo-2161, tempia-2158, nuca-2087, tempia-2089, ricci-2090, fili-2111,
rasati-2112, tondo-2186, visi-493, barba-589, basetta-620, pizzetto-667, teste-568, teste-470, teste-502, capelli-2230, barba-2231, neutro-2196, mappa-unica.
**Rosso gia' noto**: attaccatura-414 di notte (di giorno verde).
**Non girati**: gate completo, partita-vera, sentinelle, spalle-146, pelle-240.
