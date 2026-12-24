# Giri 2061-2062 · PO-2288-2289 — ultimi anni di carriera coerenti con età e addio

Mandato del coordinatore (24/12 15:18): estremi della carriera, con ultimi anni, ritiro e saluti coerenti con età, trofei e club. Solo testi e condizioni.

Misura: due carriere vere da veterano con `misura-racconti-1480`. La prima va da 31 a 34 anni con Italia (`/tmp/v4a.jsonl`, 369 passi); la seconda da 32 a 35 con Argentina (`/tmp/v4b.jsonl`, 353 passi). Sonda con 0 errori; contraddizioni scansionate con contra/contra2.

Trovato e corretto:
- **2061 interviste:** nella stagione dell'addio annunciato uscivano «Quanti anni ancora ti vedi giocare ad alto livello?» e «Hai mai pensato di allenare dopo il ritiro?» (risposta «C'è ancora tanto»). Ora nell'addio non escono; esce «È la tua ultima stagione. Come la stai vivendo?», con effetti dello stesso ordine.
  - «Il pubblico impazzisce per te. È la tua stagione migliore?», con la risposta «Sì, è la mia stagione migliore», usciva a 35 anni, in rotazione, con 10 gol e una stagione passata da 18. Ora esce solo se i gol della stagione (almeno 5) sono il meglio della carriera. Rosso `__CPM_NO_G2061`.
- **2062 patto della curva:** la richiesta del derby usciva identica ogni stagione alla settimana 3. Ora ha quattro forme, una per stagione. Nella stagione d'addio il «resta» non parla più di «valigie a gennaio»: «Sappiamo che è l'ultima…». Patto, scadenze ed effetti restano invariati. Rosso `__CPM_NO_G2062`.

Guardiano: `npm run testi-2061`, su funzioni vere con verde e rosso.

Altri controlli verdi: patto-872, patto-880, capo-curva-873c, testi-1831, testi-1665, interviste-211.

Falsi segnali dello scanner, verificati: l'intervista «Hai segnato ma la squadra non ha vinto» era sulla gara dell'Europeo (pareggio con gol), non sulla gara di campionato. I gol del derby erano sulla gara appena giocata.

Lasciati: la scelta di preparazione del veterano (stessa schermata ogni estate, descrive gli effetti) e le risposte alla verifica del mister (liste da 10).

## Giro 2063 · PO-2290 — interviste fuori contesto

Nella carriera veterana, alla settimana 31 della stagione 3, l'intervista chiedeva «Nuova stagione, nuovi obiettivi. Cosa prometti ai tifosi?». Causa: in `pickInterviewByCtx` (src/07) una domanda vale se basta UNO dei suoi contesti. `["pro","season_start"]` usciva così a qualunque professionista, in qualunque settimana.

Lo stesso succedeva a undici domande:
- «Stagione straordinaria per te» dopo una vittoria qualsiasi;
- «Il mister ti schiera sempre» a una riserva che vince;
- «Il mister ha detto che si aspetta di più da te» a chiunque;
- «Sei nel momento di forma migliore» e «Il morale è alle stelle» dopo una vittoria qualsiasi;
- le quattro domande su sconfitta, forma e morale bassi dopo una sconfitta qualsiasi;
- «Stagione finita…» fuori dal finale.

Ora queste domande, marcate `tutti2063`, chiedono TUTTI i loro contesti. Le altre domande non cambiano. Rosso `__CPM_NO_G2063`.

Braccio C di testi-2061: 400 interviste a un veterano riserva alla settimana 31. Verde: 0 fuori contesto su 87 domande diverse. Rosso: 7 fuori contesto.

Controlli verdi: interviste-211, interviste-183, domande-1352, testi-1665.

Nazionale e grandi tornei: sono stati misurati sulle stesse carriere, una Italia con qualificazioni Europeo e Mondiale, fase finale, Coppa delle Nazioni e finale persa, e una Argentina mai convocata. Non ci sono contraddizioni con convocazioni, punti del girone o esito. Fra le domande da Nazionale non c'è nessuna ripetizione ravvicinata.

La «prima convocazione» del bar a 32 anni è un artefatto della sonda: la carriera parte da veterano alla stagione 1, senza passato.
