# Giro 1015 · PO-1204 · Giocatore del mese (Sonnet)

**Richiesta (Antonio, scheda 15/12):** a fine mese tre candidati (tu e due rivali), voto dei tifosi su gol e voti; se vinci, una card e un po' di popolarità.

## Cosa c'era già (misurato)
Il gioco aveva già un «MVP del Mese» a fine W6/12/18/24, ma nascosto: confrontava il tuo punteggio (gol×10 + voto + forma) con un rivale invisibile e, se vincevi, notifica + riga nel profilo. Due percorsi di settimana (blocco inline e blocco di avanzamento) lo calcolavano a parte, uno col +5 di popolarità grezzo (senza il freno di PO-841/giro 993), l'altro con `popGain`.

## Cosa cambia
- `premioMese1015` + `scriviPremioMese1015` in `src/05` (pure, seminate su stagione+settimana): tre candidati (tu + due rivali di altri club della tua lega, nomi inventati dai vivai del gioco, cognomi diversi), percentuali del voto che fanno 100. Stessa formula di punteggio di prima; il rivale 1 è quello di prima, il rivale 2 è nuovo.
- Vinci solo se sei davanti a tutti e hai almeno 2 gol (la regola dei 2 gol c'era già).
- Scrittura unica e idempotente per (stagione, settimana) nei due percorsi: premio, diario, morale +6 e popolarità **sempre da `popGain`** (a 85 sale di 0-1, freno di giro 993 rispettato). Sconfitta: solo una riga di log e la voce nello storico, niente premio.
- Card (`Modal`, `data-cpm="giocatore-mese1015"`) una volta, solo se vinci, mai sopra un'altra finestra; nel Profilo la fisarmonica ora si chiama «Giocatore del mese» e ogni premio mostra il voto dei tifosi.
- Nuovo campo `giocatoreMese1015` (ultime 24 voci), letto sempre con `||[]`: nessun bump SAVE.

## Cosa NON cambia
Calendario, economia, formula del punteggio, mesi (W6/12/18/24, solo professionisti non infortunati), motore partita.

## Controlli
- `npm run giocatore-mese-1015` (nuovo, node puro, 480 mesi): **verde**; rosso `CPM_NO_G1015=1` **ROSSO (482)**, come prima. Riga nella MAPPA (src/05 e src/18); `mappa-unica` verde.
- Misura: profilo da 3 gol / voto 7,2 vince 68 mesi su 120 (57%): la frequenza è quella di prima (regola invariata), un po' generosa per chi segna molto; **non l'ho ritoccata**, se vuoi più difficile è una taratura da decidere.
- Foto 412×915 (sonda `giocatore-mese-1015-foto.mjs`, salvataggio a W6 con 4 gol): card con i tre candidati, 40% / 34% / 26%. Braccio rosso: nessuna card, come prima.
- `test:logic` 51/51, `save-compat` verde; build-src + check-src coerenti.
- Non girati qui: gate completo e catena carriera intera (pesanti, li giudica il treno). `career-critical`: vedi sotto.

## Bug trovato lungo la strada
Il primo getto della sonda mostrava «M. undefined»: `h>>4` su un seme a 32 bit dà indici negativi. Corretto con `>>>`; il guardiano ora controlla che i due rivali abbiano cognomi diversi.

## Resta aperto
Taratura della frequenza di vittoria (sopra). Voto dei tifosi non influenza altro che la card.
- career-critical: 1 rosso («riferimento sopravvive all'uscita dal pre-partita») IDENTICO sulla base di main (482f7b5) senza le mie modifiche: preesistente, non toccato.
