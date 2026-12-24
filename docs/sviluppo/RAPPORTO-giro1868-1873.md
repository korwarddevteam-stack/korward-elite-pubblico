# Giri 1868-1873 (PO-2095-2100) — pannello Nazione e Coppe contro i fatti

Due carriere vere rigiocate fino alla 5ª stagione con `misura-racconti-1480` (Italia: da FC Felsineo a FC Islington, Europeo fuori ai
gironi nella S.2, Mondiale mancato nella S.4; Argentina: da FC Amsterdam ad AT Manzanares, campione del mondo nella S.4). Il testo di
ogni scheda con le fisarmoniche aperte lo scrive la sonda nuova `misura-schede-1868.mjs` (SAVE=file, OUT=prefisso).

| Giro | Cosa diceva | Fatto | Correzione | Rosso |
|---|---|---|---|---|
| 1868 | badge «🏅 Titolare · In Nazionale» | la lista del CT: «sei il primo nome dietro al titolare» | con 20+ presenze il badge e' «Titolare» solo se il CT ti mette primo, altrimenti «Nel gruppo» (src/18) | `__CPM_NO_G1868` |
| 1869 | «Momenti in Nazionale»: «🏆 nations_cup · S.3» | qualificazioni e uscita dall'Europeo erano nel diario, ma fuori da EVENT_SCOPE | `cammino440` e `euro_mondiale_out` sono internazionali (src/07); la Coppa delle Nazioni si legge per nome ed esito, 🏆 solo se vinta (src/18) | `__CPM_NO_G1869` |
| 1870 | giornate 5-8 della qualificazione «Qualif. Mondiale» | le 1-4 dicono «(andata)» | «(ritorno)» quando esiste il cammino (src/18, storico Nazionale) | `__CPM_NO_G1870` |
| 1871 | albo coppe «Finale: FC Islington 1–1 FC Haringey» con la coppa a Islington | il tabellone decide il pari ai rigori | «· FC Islington ai rigori» quando la finale e' pari (src/18) | `__CPM_NO_G1871` |
| 1872 | alla S.5 la card del girone diceva «siamo al Mondiale! La fase finale si gioca in estate» (Mondiale gia' vinto), con un tasto «Che festa!» che nel pannello non faceva niente | torneo giocato | il tempo segue i fatti: «qualificata al Mondiale della stagione 4» dopo, «la fase finale e' in corso» durante; da fuori «niente X della stagione N» solo dalla stagione dopo; il tasto c'e' solo in Home (src/17) | `__CPM_NO_G1872` |
| 1873 | la finale della Coppa delle Nazioni nello storico come una gara del girone | `nationsCupQueue.isFinal` | «Coppa delle Nazioni · Finale» (src/18) | `__CPM_NO_G1873` |

Guardiano `npm run testi-1868` (fixture `italia-s5-1868.json`, `argentina-s5-1868.json`; verde + rosso). Girati verdi: testi-1868,
testi-1865, testi-1351, cammino-440, testi-1666, save-compat, test:logic, career-invariants.

Visti e non difetti: chip dei traguardi non raggiunti (grigi, sono la lista dei traguardi); «Stagioni rimaste 1» con scadenza a fine
S.6 alla S.5 (conta le stagioni dopo questa, «Ultima stagione» quando e' 0); obiettivo del procuratore «−€12,6 mln su +€7,4 mln» (valore
sceso, conto giusto).

Voce nuova (non toccata): alla S.5 la curva dice «Ti osservano ancora: i cori si conquistano coi fatti» a un idolo campione del mondo
e il procuratore «Serve un mese da copertina» (valore sceso con l'eta'): da guardare con le regole della curva. Libero: 1874 / PO-2101.
