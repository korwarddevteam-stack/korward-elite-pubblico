# Rapporto giro 993 (PO-841) — «Più freno oltre 65»

**Esito:** fatto sul ramo, non pubblicato. 7.999.346 nel sorgente. Scelta di Antonio 15/12: sale normale fino a 65, poi sempre più lenta.

## Cosa cambia (`src/05` popGain, `src/18` due punti)
- Da 65 in su i gradini scendono: 0,42→0,30 (65-79), 0,24→0,15 (80-89), 0,12→0,06 (90+). Sotto 65 la curva è identica a prima (verificato per ogni valore 20-64).
- Il «+1 d'obbligo» di ogni evento vale solo sotto 65: sopra, un guadagno piccolo può dare 0. Era il vero motore della salita (decine di eventi da +1…+3 ognuno valeva +1).
- Due fonti che aggiravano `popGain` ora passano dal freno: obiettivi di stagione + premio giovane a fine stagione (fino a +15/+8/+25 in un colpo, era +24 al rollover) e amichevole della Nazionale simulata (+4). Restano fuori, per non allargare l'ambito, le altre ~30 scritture dirette (eventi a scelta, Coppa Nazioni, ecc.): se dopo il collaudo serve altro freno è il prossimo passo.

## Misura (sonda `misura-popolarita-841.mjs`, partite simulate, pro da S.1, un giro per profilo, motore non seedato quindi indicativa)
Popolarità a fine stagione, prima → dopo:
- forte: S.3 96 → 78, S.4 **100** → 83, S.5 100 → 87, S.7 100 → 91, **100 in S.8**
- medio: S.5 81 → 75, S.6 90 → 82, S.7 97 → 87, S.8 100 → 99
- scarso (solo dopo): S.8 93
Prima il forte toccava 100 in S.4 e il medio in S.8; ora 80 arriva in S.4-5 (forte), 100 solo in S.8 e per il medio/scarso resta fuori portata nelle 8 stagioni. Primi anni invariati (S.1-S.2 simili).

## Guardiano
`npm run popolarita-993` (node puro): sotto 65 uguale a prima; sopra 65 la somma dei guadagni è <80% di prima; +2 a 85 e +4 a 95 = 0; anno-tipo di eventi: 90 arriva 4,2 stagioni contro 3,0, 100 a 9,0 contro 3,4. Rosso `CPM_NO_G993=1` (in gioco `__CPM_NO_G993`) = curva di prima: 7 KO.

## Controlli girati
test:logic 51/51 · save-compat 15/15 (nessun campo nuovo, nessun bump di SAVE) · career-critical (catena) verde · build-src/check-src. **Non girati:** gate visivo 14/14, partita-vera, design-system (non tocca motore di partita né grafica).
