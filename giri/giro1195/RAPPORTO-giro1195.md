# Giro 1195 · PO-1421 — ufficio-1311, «Conti 8,5 contro 7,5»

Richiesta (coordinatore 21/12 22:54): ufficio-1311 è rosso anche senza il giro 1169. Va capito se il difetto è nella scena o nel controllo, senza alzare la soglia per farlo passare.

## È ancora rosso?
Sì: verde Conti 8,5 (resa 91,53,29 contro ritratto 108,73,48), Greco 4,5, Rossi 5,9, media 6,3.

## Da quando? (bisezione sulle versioni di main, stesso banco, solo il volto di Conti)

| Versione | Commit | Resa | Ritratto | Scarto |
|---|---|---|---|---|
| 7.999.448 | 18d001da | 123,77,53 | 136,84,54 | 5,7 |
| 7.999.451 | 7d1f64bf | 123,77,53 | 136,84,54 | 5,7 |
| 7.999.452 | 0167b5f9 | 91,53,29 | 108,73,48 | 8,5 |
| 7.999.453, 465, 497 | | | | 8,5 |

Nella 7.999.452 è cambiato anche il **ritratto**. Il giro 1099 («lo staff non pesca più il volto col riflesso di studio sul contorno», commit 211ec187) ha dato a «Mister Conti» un altro volto: oggi è lo stesso di «Mister Coralli» (stesso ritratto 108,73,48, scarto 8,2). Il guardiano del giro 1081 era tarato sul Conti di prima, cioè il volto della foto di Antonio, che era il più scuro.

## Scena o controllo?
- **A schermo il viso non è «ustionato».** Foto a doppia densità `docs/sviluppo/giro1195/ufficio-conti-rossi-dsf2.jpg`: il Conti di oggi è un uomo calvo, di pelle chiara, coi baffi. Il colore è naturale e non ha le chiazze arancioni del PO-1311. Rossi, accanto, è a 5,9.
- Ho misurato tutti i 16 volti del mister (`_p1195.mjs`, non committata): Rossi 5,9 · Ferrari 3,1 · Bianchi 7,7 · Conti 8,5 · Greco 4,5 · Mancuso 3,2 · Bellandi 3,8 · Coralli 8,2 · Petrucci 3,4 · Montaldo 3,2 · Ferrantini 6,1 · Colussi 3,7 · Tarantola 9,8 · Ghiselli 6,1 · Lupinacci 4,9 · Verdiani 6,3. Media 5,5; il giro 1081 misurava 9,1 prima della sua correzione.
- **La regola dell'ufficio (`UFF1311`: D × lin(pelle del ritratto)^e) non può fare meglio su questo volto.** Ho ricalcolato la regressione sui 16 volti. Conti/Coralli e Rossi/Lupinacci hanno quasi la stessa pelle nel ritratto (108,73,48 contro 112,75,55 e 109,73,54), ma il primo volto chiede +44/+69% di luce e il secondo −20/−37%. Una regola che guarda solo il colore del ritratto non può dare due correzioni opposte allo stesso colore. Rifatta la regressione, Conti resterebbe sopra soglia e peggiorerebbero Rossi e Lupinacci.

**Conclusione:** non è una regressione della scena né del giro 1169. Il volto di prova è cambiato col giro 1099. Il nuovo volto ha uno scarto un po' più alto che a schermo non si vede come ustione, e non si chiude con la regola dell'ufficio. Non ho toccato scena, regola né soglia.

## Scelta da fare (di giorno)
1. **(consigliata)** Guardiano ufficio-1311 sul volto che descrive il difetto: il volto della foto di Antonio, cercato per ritratto e non per cognome (il cognome lo ha spostato il 1099). Soglia invariata. Rosso dichiarato fino a quel giro.
2. Correzione per volto, calcolata alla cottura della testa (luce media della pelle cotta contro quella del ritratto) invece che dal solo colore del ritratto. È un giro Opus più grosso e chiuderebbe anche Tarantola 9,8 e Bianchi 7,7 (il «filo più pallidi» del 1081).
3. Lasciare ufficio-1311 fra i rossi dichiarati con questo rapporto.

## Cosa non ho girato
Il braccio rosso di ufficio-1311 (`CPM_PROVA_ROSSO`): codice non toccato.
