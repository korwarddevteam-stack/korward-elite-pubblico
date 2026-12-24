# Giri 1874 (PO-2101) e 1915 (PO-2142) — le due voci aperte del blocco estero/Nazionale

| Giro | Cosa diceva | Fatto | Correzione | Rosso |
|---|---|---|---|---|
| 1874 | trasferimento a girone europeo cominciato: «il club ha superato il girone — entri agli Ottavi» | il club nuovo il girone non l'ha giocato: si entra dagli Ottavi per regola (giro 287, regola NON toccata) | «il girone è già cominciato senza di te: col club nuovo entri direttamente agli Ottavi» (src/18) | `__CPM_NO_G1874` |
| 1915 | curva di un campione del mondo (Argentina, AT Manzanares, S.5): «Ti osservano ancora: i cori si conquistano coi fatti» | scheda Club: «Beniamino della curva» (curvaView 58, fascia 32-59); la voce aveva due frasi sole, «idolo» (60+) e «di passaggio» | frase propria della fascia di mezzo | `__CPM_NO_G1915` |
| 1915 | procuratore: «La valutazione è ferma» | valore sceso da 87,5 a 80,9 mln dall'inizio del piano | «La valutazione è scesa dall'inizio della stagione» quando il valore sta sotto la base del piano | `__CPM_NO_G1915` |

Causa della curva «fredda»: era il TESTO (fascia sbagliata). Numeri di gioco, solo misura (non toccati): punteggio curva = stagioni nel club ×10
+ gol col club ×0,5 + capitano 8 + popolarita' ×0,15 (minimo 32 da idolo di popolarita'); 58 per l'Argentina (2 stagioni, 46 gol, 100 di
popolarita'), a 2 punti da «L'idolo della Sud» (60). Ne' i trofei col club (Liga vinta nella S.4) ne' il Mondiale contano.
Proposta al coordinatore (non applicata): +5 per ogni trofeo vinto col club (qui 63 → idolo); il Mondiale resta fuori (e' della Nazionale).

Guardiano `npm run testi-1874` (fixture argentina-s5-1868.json, verde + rosso). Verdi: testi-1874, testi-1868, testi-1665, test:logic, save-compat.
