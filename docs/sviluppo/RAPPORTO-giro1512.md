# Giro 1512 (PO-1734) — il freno della popolarita' (1511) e i testi che la raccontano

Due testi potevano smentire i fatti dopo il freno del giro 1511:

1. **Riquadro Seguaci.** I seguaci (`allinea853`) guardano la popolarita' a ogni cambio. L'effetto del freno stava DOPO di loro: un rialzo
   oltre il tetto veniva prima contato («Se ne parla: la tua popolarita' sale»), poi frenato, e al giro dopo i seguaci vedevano il calo
   («Periodo opaco: la popolarita' cala») nella stessa settimana. Ora il freno gira prima. Misurato nel gioco vero (settimana 31,
   popolarita' 80 con tetto 72): ordine nuovo nessun «cala»; ordine vecchio (prova a mano scambiando le due righe) «cala» presente.
2. **Avviso dell'impulso della settimana** («⭐+3»): `deltaPop155` diceva il rialzo di `popGain`, non quello frenato. Ora passa anche dal
   freno: a tetto il rialzo vero e' 0 e la stella non compare (la riga salta gli zeri).

**Guardiano** `testi-1511` allargato: ordine statico freno → seguaci, nessun «cala» nel gioco vero, avviso 0 a tetto (rosso
`__CPM_NO_G1511`: avviso 3, popolarita' 80). Prove: testi-1511, seguaci-853, testi-1484, bassi-155 verdi.
