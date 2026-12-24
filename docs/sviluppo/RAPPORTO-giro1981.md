# Giri 1981-1984 (PO-2208 … PO-2211): ripetizioni dei testi in tre carriere da tre stagioni

Sonde: misura-racconti-1480 (STAG=3) e la nuova misura-ripetizioni-1981.mjs. La seconda conta le frasi uscite in finestre, diario e avvisi, e per ognuna la distanza minima in settimane fra due uscite.
Carriere: Luca Ferri (Italia, Felsineo, OVR 70), Diego Paredes (Hispalense, OVR 76), Hugo Martin (OVR 64, fiducia 45, morale 60).

## Cosa tornava troppo vicino, prima
- Procuratore, confronto ogni ~18 settimane: «Abbiamo fatto parecchia strada negli ultimi mesi.» e «Dimmi sinceramente: sei felice qui?» 15 volte uguali, a 18 settimane di distanza.
- Rilancio dell'intervista: la stessa risposta tornava già dopo 10-13 settimane. Esempio: «L'intensità. Nelle ultime partite ce n'è stata poca.» 8 volte, la più vicina a 10 settimane. Le domande erano solo 5 per tono, e la scelta dipendeva solo dal seme.
- Spogliatoio, «Il Rivale Interno»: un solo momento. La stessa frase («… si allena un'ora in più dopo la sessione») tornava anche a 2 settimane.
- Lasciati così perché sono interfaccia o regole, non frasi: i tre toni della verifica trimestrale, che sono etichette di bottoni; gli avvisi del mercato, che sono di calendario; il galà; le righe dei risultati.

## Correzioni (effetti e probabilità invariati)
- **1981**: il procuratore apre con 4 varianti di apertura e 4 di domanda. Fra due confronti consecutivi la frase è sempre diversa. Rosso `__CPM_NO_G1981`.
- **1982**: il rilancio scarta una domanda se la sua risposta è ancora nel diario recente (righe «🎙️ [tono]»). Se non resta niente, resta la lista intera. Rosso `__CPM_NO_G1982`.
- **1983**: i momenti del Rivale, del Mentore e dell'Amico hanno 2 varianti ciascuno (`alt`) e le alternano. La memoria è `smVar1983`, additiva. Scelte ed effetti sono gli stessi. Rosso `__CPM_NO_G1983`.
- **1984**: 7 domande di rilancio nuove: 3 per il tono diretto, 2 per l'umile, 2 per il diplomatico. Effetti nella stessa banda, nessun riferimento al passato, quindi passano i filtri 1024/1555/222. Rosso `__CPM_NO_G1984`.

## Dopo, sulle stesse tre carriere
- Procuratore: ogni frase al massimo 4 volte, la più vicina a 59 settimane.
- Rilancio: la stessa risposta torna al minimo dopo 16 settimane (prima 10). Le altre a 24-40.
- Rivale: in questa seconda passata il momento non è uscito, perché esce con probabilità 12%. Le varianti le prova il guardiano.

## Guardiano
`npm run testi-1981` ha quattro bracci, tutti verdi; il rosso li fa cadere tutti:
- A: confronti consecutivi del procuratore sempre diversi.
- B: rilancio diverso se la risposta è nel diario.
- C: tre momenti forzati del Rivale con tre frasi diverse.
- D: su 12 interviste di fila, due rilanci uguali stanno ad almeno 7 interviste (rosso: 1).

Controlli verdi:
- interviste-211, riallineato al quinto argomento del rilancio;
- nessun-passato-1024, classifica-chiusa, fine-1555;
- agent-relation-test, dopo-trasferimento-409, testi-1916;
- lingua-1426, career-invariants, save-compat, test:logic, testi-1968.
