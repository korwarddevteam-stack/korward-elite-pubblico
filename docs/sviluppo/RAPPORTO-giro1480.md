# Giro 1480 · PO-1707/1708/1709 — racconti di quattro stagioni contro i fatti

Richiesta (coordinatore 23/12): giocare al simulatore tre carriere di quattro stagioni e leggere in fila notizie, post, chiamate del
procuratore, diario, conferenze e premi; cercare frasi che contraddicono i fatti, ripetizioni nella stessa stagione e numeri scritti male.

## Come si è misurato
Sonda nuova `tests/visual/misura-racconti-1480.mjs` (dalla 1397): a ogni passo salva i testi visibili e i **fatti** (classifica, punti,
gol, presenze, infortunio, età, club, lega, Nazionale, trofei); a fine stagione salva diario, post, notizie, storia e premi.
Il giocatore risponde alle finestre (1° pulsante) **e alle scelte «Da decidere» della Home** (apre la scheda, sceglie la prima opzione):
senza, la scelta resta in sospeso e ricompare ogni settimana (prima passata: «Offerta di sponsor» 39 volte, «È arrivato uno che gioca nel
tuo ruolo» 17 volte — falsa ripetizione, è il giocatore della sonda che non risponde).

Carriere (l'eroe è sempre «Attaccante», giro 1394 revocato: al posto del difensore una carriera in difficoltà):
- A · centravanti forte, FC Felsineo (Lega A), OVR 72: 8°, 3°, 5°, 2°/1°; 12 → 28 gol.
- B · carriera in difficoltà, FC Bruzio (Lega B, prestigio 38), OVR 56, fiducia 40: 15°-18°, riserva, 4-5 gol a stagione.
- C · cambio di nazione: trasferimento alla 5ª settimana della stagione 2 al FC Werkstadt (Deutsche Liga).

## Trovato e corretto (dal più visibile)
1. **Obiettivo gol di fine stagione misurato contro se stesso** (diario, tutte le carriere, ogni stagione). A fine stagione la storia ha
   già la riga della stagione appena chiusa e il bilancio la usava come «record»: «❌ Batti il tuo record: 16+ gol (S.2: 15)», sempre
   mancato (morale −2 o +1 invece di +4), e alla prima stagione «13+ gol (S.1: 12)» invece di «La prima stagione da pro». Ora il record è
   la stagione **prima** (`_histPrima1480`, src/18). Con questo la carriera A s2 passa da «mancato» a «13+ gol (S.1: 12) ✅».
2. **«Coppa: eliminati ai Semifinale», «eliminati ai Ottavi di Finale»** (diario) e «col FC Werkstadt giochi i Ottavi di Finale»
   (registro dopo il trasferimento). Aiutante `turnoCoppa1480` (src/17): «agli ottavi di finale», «ai quarti di finale», «in semifinale»,
   «in finale»; senza preposizione l'articolo. Lo storico delle coppe legge ancora i diari vecchi.
3. **«Coppa Nazionale: 0 gare col FC Felsineo. Fanno parte della tua stagione»** (diario, trasferimento prima della coppa). Ora «In Coppa
   Nazionale non avevi ancora giocato col FC Felsineo: il cammino è del club. Col FC Werkstadt segui il suo.»; con una gara «1 gara … Fa
   parte» (`corpoCammino1480`, src/17).
4. **Euro scritti a mano**: «bonus da 19.584€» (shooting), «+400€/settimana» (sponsor), «Firma · 5.000€», «Ingaggia · …€», «Scelgo lui ·
   …€» accanto a «10.000 €» del resto del gioco. Ora tutti da `fmtEuro23`.

## Controllato e a posto
- Fatti contro testi (testa/ultimo/retrocessione con la posizione vera, gol, età, infortunio, trofei): nessuna contraddizione; «il
  paese festeggiò il tuo primo trofeo» arriva col primo trofeo vero. Dopo il trasferimento nessun testo nomina il club vecchio come attuale.
- Ripetizioni nella stessa stagione (seconda passata, il giocatore risponde): restano solo righe d'interfaccia («Intanto si gioca il
  campionato», «La corsa al capocannoniere» 3 volte in un girone d'andata).
- Numeri: nessun NaN/undefined/decimale lungo, nessun singolare/plurale sbagliato.

## Guardiano
`npm run testi-1480` (pagina vera, verde + rosso `window.__CPM_NO_G1480`): A turni di coppa, B obiettivo di fine stagione con
`persGoals646`, C cammino lasciato; D statico, nessun `toLocaleString("it-IT")}€` nei sorgenti. Esito: verde, e il rosso vede le tre famiglie.
Rigirati: obiettivo-646 (verde + rosso), lingua-1426 (verde + rosso), career-critical, test:logic, save-compat, agent-lifecycle.

## Il «record» è la stagione migliore (giro 1480b, decisione del coordinatore 23/12)
«Batti il tuo record» si confrontava con l'ultima stagione: dopo una stagione buona e una cattiva il «record» era quella cattiva. Il
coordinatore: far valere la stagione migliore, salvo che diventi quasi irraggiungibile. Conto sulle tre carriere della seconda passata
(gol a stagione A 16/13/15 · B 3/5/2/3 · C 10/14/15/15), 9 fine stagione dalla seconda in poi: col migliore l'obiettivo è centrato 3 volte,
con l'ultima 5; lo scarto fra i due bersagli è di 1-3 gol. Non è irraggiungibile: vale la stagione **migliore** già chiusa (a pari gol la più
recente). Il guardiano ha un caso in più: 20 gol in S.1, 10 in S.2 → a fine S.3 «21+ gol (S.1: 20)».
Rischio da guardare: a fine carriera, dopo una stagione da record, il bersaglio resta alto per sempre (qui non misurato: 4 stagioni).
