# Giro 2969 · PO-3196 · Il compagno colpisce il cross di testa al volo

**Nota di versione:** sul cross il compagno salta mentre il pallone arriva e lo colpisce di testa al volo, senza più tenerlo un attimo fermo sulla fronte.

**Richiesta (Antonio, 25/12):** «rendere più naturali le conclusioni.»
**Difetto (caccia-2543, 28 cross finiti di testa su 28).** All'arrivo il pallone saliva di colpo da 1,4 a 1,7-1,9 e restava attaccato alla fronte 5-6 fotogrammi, circa 0,2 s, poi ripartiva.
**Causa (src/12).** La clip di testa si armava solo ad arrivo avvenuto, e il pallone aspettava che la frustata arrivasse al contatto.
**Correzione.** Il gesto si arma negli ultimi 0,24 s del volo, il salto parte con la clip e il pallone punta all'altezza della fronte nel salto. Rosso `__CPM_NO_G2969`.
**Dopo (sei partite intere):** nei tre cross alti rimasti la pausa scende a 1-2 fotogrammi e la quota all'arrivo non salta più di 0,2.
**Guardiano** `npm run incornata-al-volo-2969` (verde e rosso, circa 30 s).
**Resta com'è:** il colpo di testa dell'eroe, dove la pausa dura 1-2 fotogrammi.
**Esiti e probabilità non cambiano.** L'azione dura circa 0,15 s in meno.
**Video:** `giri/giro2969/prima-dopo.mp4`.
