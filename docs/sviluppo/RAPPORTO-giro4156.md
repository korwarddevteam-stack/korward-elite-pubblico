# Giri 4156 e 4157 — la parata che non partiva e la convocazione anticipata

Richiesta (Antonio, 02/01/2027 01:52, con foto): «La parata non è partita e non deve nemmeno spoiler are eventuale convocazione». Alla domanda se avesse giocato tante partite di fila: «Si ma molte simulate».

## 4156 / PO-4383 — la scena nera
**Causa, riprodotta sulla carriera vera (stessa immagine della foto).** Alla W.39 la parata si monta di nascosto dietro la Home. Al tocco la schermata la prende; subito dopo gira la pulizia della carriera («non sei a fine stagione: butta la parata», src/18) che smontava proprio la scena appena presa. Restavano titolo e «Continua» sulla pagina scura. Nessuna tela, quindi la rete di sicurezza 3707 (che cerca una tela ferma) non interveniva. Non dipende dalla memoria: succede ogni volta che la parata è già pronta al momento del tocco. Con la parata toccata prima che fosse pronta la scena partiva, per questo i controlli del giro 4088 non l'avevano visto (giravano senza 3D).

**Correzioni** (rosso `__CPM_NO_G4156`)
- `buttaScena3441`: una scena già presa la smonta solo la schermata che la mostra, quando si chiude. Vale per tutte le scene preparate.
- `VistaParata4088`: se per 6 s non c'è nessuna tela, o se la scena va in errore, compare la chiusura (stemma e «Che giornata!»); se la tela arriva tardi la chiusura si toglie. Il fondo è il blu della notte. Prima un errore all'apertura portava alla pagina «Qualcosa è andato storto».
- Difetto del giro 3957: dopo il finale la scena non disegna più, e la rete 3707 l'avrebbe creduta bloccata toccando «Continua» da sola dopo circa 8 s. Ora la scena finita esce dalla rete.

Guardiano `npm run parata-nera-4156`: A scena pronta e toccata, B finale con la rete accesa, C grafica 3D assente.

## 4157 / PO-4384 — la convocazione anticipata
Tolti tutti i testi che nominavano il torneo prima della lista, in italiano e in inglese: la riga «Poi si parte per …» sulla parata, il sottotitolo del tasto «Prima dell'Europeo, …» (ora «La città ti aspetta per la festa»), la riga del registro e quella del diario. Resta «Segui le convocazioni», uguale per chi è chiamato e per chi non lo è (giro 4026). Guardiano: `parata-4088` ora pretende che tasto, parata, registro e diario non nominino Nazionale, torneo o partenza.
Le righe già scritte nei salvataggi vecchi non cambiano.

## Controlli
- Nuovo guardiano `parata-nera-4156`: verdi A, B, C; col rosso cadono A e C.
- Sessione lunga sulla stessa pagina, 3D acceso: partita giocata, circa 75 passi di carriera simulati (due stagioni), seconda partita giocata, poi la parata: parte al primo tocco, tela presente per 18 s, nessun guasto segnato. Memoria JS 97 → 431 MB dopo le simulate (banco senza scheda grafica, non un telefono).
- Verdi: mappa-unica, test:logic, lingua-3410, lingua-pronta-4150, lingua-avvio-3411, design-system, griglia-mobile, save-compat, career-critical, parata-4088 (8 casi + rosso), parata-finale-3957 (i due bracci; il rosso al primo giro non giudicato per carico, rifatto da solo cade come deve), parata, parata-198, parata-pulita-2757, parata-legibility, pronta-3441, pronta-3545, segui-4026, sudamerica-4140, rete-3707, rete-tela-3707, rete-passi-3793.
- Non girati: 17 sentinelle, gate completo, partita-vera, telefono vero. `parata-838` era già rosso su main prima del giro 3957.
- Dopo l'unione con main (giro 4153): rifatti parata-nera-4156, parata-4088, mappa-unica, test:logic, lingua-build --check, check-src. I due controlli della parata a volte trovavano una finestra del gioco sopra la Home (il gioco ferma il tocco apposta, freno 23): ora la chiudono come farebbe un dito (`tocca-parata-4156.mjs`).
