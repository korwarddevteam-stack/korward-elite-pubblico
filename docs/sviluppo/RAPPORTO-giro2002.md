# Giri 2002-2003 (PO-2229, PO-2230) — fine carriera e ripetizioni della telecronaca

Mandato del coordinatore 24/12 (Antonio: «Spingi»): telecronaca contata su dieci partite; fine carriera con una carriera vera fino al ritiro.

## Giro 2002 · PO-2229 — cerimonia del ritiro
Carriera vera giocata da `misura-racconti-1480` (Renato Valli, FC Felsineo, da 32 a 35 anni, 4 stagioni, ritiro a fine S.4).
Numeri del riepilogo uguali al salvataggio: 162 presenze (33+40+43+46), 81 gol (20+17+23+21), 4 stagioni, 4 trofei; OVR 83→82→81→79.
Ultimo contratto: rinnovo a 34 anni (S.3, settimana 26) da una scelta del giocatore («Firmo»), ingaggio 20.000→40.000 fino alla S.6: coerente.

Difetti trovati e corretti (src/17):
- «Momenti indimenticabili» mostrava lo stesso trofeo due volte: «Coppa · FC Felsineo · S.3» (dai trofei) e «Campione di Coppa
  Nazionale! · S.3» (dal diario). Ora la pagina di diario `cup_trophy`/`euro_mondiale_trophy` di una stagione già in elenco non entra.
- Lettera d'addio: «Il grazie più grande va a Aurora» → «va ad Aurora» davanti ai nomi che iniziano per a.

Guardiano `npm run fine-2002` (fixture `fixtures/ritiro-2002.json`, la carriera vera, senza email): A trofeo non doppio,
B «va ad Aurora», C numeri del riepilogo = salvataggio. Rosso `__CPM_NO_G2002`: A e B tornano.

Nota (sonda, non gioco): la lettera dice «un provino al FC Felsineo» per una carriera che la sonda fa iniziare a 32 anni.

## Giro 2003 · PO-2230 — telecronaca
Misurato su 10 partite vere (`misura-cronaca-1354`, 1.141 righe): la scelta della frase era un sorteggio del minuto fra due frasi,
senza memoria. Ripetizioni della stessa frase (nomi tolti) nella stessa gara: 259, anche a 1-2 minuti («N allarga troppo: la palla
esce» 39, «Pallone di N troppo lungo» 35, «Intercetto di N» 26, «legge il passaggio» 23, «calcia alto» 13, «stende» 12).

Correzione (src/15 `narra870`): la frase uscita non torna prima di 25 minuti nella stessa partita se ce n'è un'altra (si parte dalla
scelta di prima, quindi la sequenza resta funzione della sola partita) + frasi in più per palla fuori, tiro fuori, intercetto, fallo,
tiro dal limite, parata e cross, tutte su ciò che il motore ha deciso (nessun luogo, piede o esito inventato). Solo testo.

Dopo, stesse 10 partite (stessi risultati): ripetizioni nella stessa gara 259 → 119, distanza minima da 1 a 13 minuti; frasi distinte
440 → 475. Fra una gara e le tre successive le frasi dei fatti frequenti tornano ancora (sono fatti che capitano 10 volte a partita).
`match-sequence` verde (stessa partita a ogni velocità).

Guardiano `npm run cronaca-2003` (2 partite vere per braccio): verde 0 frasi ripetute entro 10 minuti, 59 righe nuove;
rosso `__CPM_NO_G2003` 27 ripetute, 0 nuove. Sonda `misura-cronaca-1354` ha env FLAG (interruttori separati da virgola) e 10 nomi.

Controlli verdi: fine-2002, cronaca-2003, match-sequence, testi-1665, lingua-1426, test:logic, save-compat, ritiro-1514, testi-1852.

Fuori ambito: testi d'esito degli highlight (li sta guardando il thread delle braccia in partita).
