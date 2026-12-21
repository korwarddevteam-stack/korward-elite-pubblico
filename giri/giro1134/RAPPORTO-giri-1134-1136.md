# Giri 1134-1136 (numeri provvisori) · PO-386, PO-422, PO-424 · stagione credibile in Primavera

Scelte di Antonio, 21/12/2026 08:50-08:51 (questionario, vale come prova scritta):
- PO-386 «niente schede vuote in Primavera»: «Sì, falla».
- PO-422 «la Primavera saluta»: «Solo testo e foto» (niente scena 3D).
- PO-424 «valore di mercato credibile in Primavera»: «Sì, falla».

## 1134 · PO-386 · Ufficio non vuoto
Censimento a 412 px di tutte le schede con un eroe Primavera: Club, Agente, Classifica, Calendario, Coppe, Nazionale erano già piene (le ultime due con la spiegazione «arriva col professionismo»). Vuoto vero: **Ufficio** (una sola frase).
Ora mostra: classifica Primavera (posto, punti, V/N/P, gol), «I tuoi primi traguardi» (prima presenza, primo gol, primo assist, 10 presenze, 5 gol) e «I tuoi compagni» (nomi veri dello spogliatoio). Foto: `giro1134/ufficio-prima-dopo.jpg`.
Guardiano `npm run primavera-ufficio-1134` (verde; rosso `CPM_NO_G1134=1`/`__CPM_NO_G1134` = frase di prima).

## 1135 · PO-422 · La Primavera saluta (testo e foto)
Al passaggio a professionista (promozione e trasferimento, i due punti dove nasce `proSeason`) si scrive `primaveraSaluta1135` con i messaggi di mentore, rivale, amico e capitano (solo quelli presenti, nomi veri della rosa) e l'elenco dei compagni. Nel Profilo la card «La Primavera ti saluta» mostra la foto di squadra (figurine dei compagni + eroe) e i messaggi. Campo opzionale: nessun bump di SAVE, i salvataggi vecchi non hanno la card. Foto: `giro1134/saluta-prima-dopo.jpg`.
Guardiano `npm run primavera-saluta-1135` (verde; rosso `CPM_NO_G1135=1`: card assente). Controlla anche che i due punti di passaggio scrivano il saluto.

## 1136 · PO-424 · Valore credibile in Primavera
`calcMarketValue` per `proStatus u18` scala la curva dei professionisti (OVR 65 a 17 anni: 2,64 M€) a 0,2-0,35× in base a gol+assist, con tetto per età (16 anni 0,9 M · 17 anni 1,2 M · 18 anni 1,6 M · 19+ 2,0 M). Un nuovo eroe parte da 300.000 € (era 800.000). Il rollover di stagione tiene il valore sotto il tetto. Alla promozione il valore sale (+0,5 M già esistente) e la curva piena riprende. Misura: OVR 65 a 17 anni 0,53 M senza gol, 1,2 M con 20 gol+assist; pro OVR 65 a 22 anni identico (2,39). Guardiano `npm run primavera-valore-1136`, rosso `CPM_NO_G1136=1`.

## Verificato
design-system verde · save-compat 15/15 · guardiani nuovi verde+rosso. Non girati qui: gate completo, partita-vera, catena carriera (da far girare al trenino su GitHub Actions: tocca economia/carriera).
Punti da decidere: nessuno. Le soglie dei traguardi (10 presenze, 5 gol) e i tetti di valore sono scelte mie, tarabili.
