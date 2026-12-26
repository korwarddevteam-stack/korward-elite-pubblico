# Giro 2956 · PO-3183 · Il tiro deviato arriva dritto al difensore

**Nota di versione:** quando un difensore devia il tuo tiro, il pallone gli arriva addosso dritto e veloce: prima curvava da solo a metà strada.

**Richiesta (Antonio, 25/12):** «rendere più naturali le conclusioni.»

**Difetto misurato (partite vere, seme 893 azione 2 e seme 895 azione 5).** Fra il calcio e la deviazione il pallone piegava di 30-44 gradi in un fotogramma e passava da 24 a 32-37 u/s senza che nessuno lo toccasse.

**Causa (src/12, ramo del giro 628).** Il pallone mirava a ogni fotogramma al piede più vicino a lui. Nella scivolata il piede più vicino cambia (sinistro, poi destro) e la mira saltava di quasi un metro.

**Correzione.** Il piede del difensore viene già portato sul punto deciso: il pallone va dritto lì a velocità costante, e solo nell'ultimo tratto si aggiusta sul piede vero, senza pieghe visibili. Chi devia, esito, bersaglio e probabilità non cambiano. Rosso `__CPM_NO_G2956`.

**Dopo:** velocità massima 1,00-1,03 volte la mediana, piega massima 3-5 gradi.

**Guardiano** `npm run deviato-dritto-2956` (due partite vere, verde e rosso insieme, circa 2 minuti).

**Video:** `giri/giro2956/prima-dopo.mp4`.
