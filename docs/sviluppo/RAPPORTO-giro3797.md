# Giro 3797 (PO-4024) · Le prove che restavano «non girate», e un modo corto di girarle a ogni rilascio

Mandato: sulla 817 online far girare il Salerno a processore 4 volte più lento (almeno 3 volte), le sentinelle e la Nazionale giocata; correggere i rossi; accorciarle.

## Cosa c'è di nuovo
- `npm run salerno-3797` (circa 70 s): la pagina dei giocatori, salvataggio della settimana 30 (`fixtures/save-3797-salerno.json`), tocchi veri, processore ×4 da «Gioca vs».
  Verde se si entra in campo entro 60 s, l'avviso «La partita in 3D non si carica» non compare mai, la rete di sicurezza non interviene, il primo momento da giocare ha il campo che disegna.
  Rosso: `salerno-3797:rosso` (giri 3741 e 3706 spenti, ×16: a ×4 l'ingresso di oggi è troppo svelto perché la rete scatti). A ×16 col gioco giusto si entra in 55 s senza interventi.
- `nazionale-ko-793` e `nazionale-giocata-768` tornano a girare. CAUSA: al fischio il rilascio della scena 3D (`_spoglia2482` in src/12, e la pulizia 3398 in src/16) svuotava
  anche `__CPM_CAREER`, gli handler di solo collaudo della carriera («screen is not a function»). Nel gioco dei giocatori quell'oggetto non esiste: nessun difetto visibile.
  In più il 793 faceva partire la partita a tempo fisso, prima che fosse montata. I bracci girano insieme; `CPM_ARMS` giudica solo quelli chiesti.
- `npm run nazionale-corta-3797`: finale (con i rigori) + qualificazione, per ogni rilascio.
- `node ci-runner.mjs solo <a> <b>…`: quei passi in fila, un rosso si riprova una volta.
- `.github/workflows/prove-rilascio-3797.yml` («Prove del rilascio»): Salerno ×3, Nazionale corta e le 17 sentinelle in 9 gruppi, 4 macchine insieme.
  Quando il file è su main: `gh api -X POST repos/korwarddevteam-stack/korward-elite-pubblico/actions/workflows/prove-rilascio-3797.yml/dispatches -f ref=<ramo>`

## Esiti (30/12)
- Salerno ×4 sulla 817, GitHub Actions: 7 verdi su 7, in campo 18-35 s dopo il tocco, avviso mai, rete mai. Rosso sul banco: la rete interviene.
- Sentinelle su GitHub: vedi la corsa 52682020328. Nazionale intera: quarti, Coppa delle Nazioni, girone e qualificazione verdi; la finale ai rigori era rossa due volte
  perché la prova smetteva di aspettare durante la premiazione: ora la serie si salta col suo tasto dopo 8 s.
- 811: nessun rosso del gioco da confrontare.

## memoria-2483 ferma sulla 818 (segnalazione del treno)
Non è un blocco del giocatore. La finestra era «Il conto delle parole»: con tocchi veri si chiude al primo tocco a 360×640, 384×758, 412×915 e 1280×720.
Il robot sceglieva il tasto `(same + i) % n`: fermo sulla stessa schermata i due numeri crescono insieme, quindi salta un tasto sì e uno no; con 24 tasti metà resta irraggiungibile.
Stesso salvataggio, partenza pari: ferma 45 passi; dispari: chiusa. Con `i % n`: chiusa in 5-6 passi in entrambi i casi. Corretti memoria-2483 e censo-3559.
Secondo difetto del robot: finito nell'Ufficio per caso, non conosceva il tasto «HOME» in basso e restava lì 45 passi. Ora, fermo, lo tocca. Due giri sulla 818: 2 partite su 2, verdi.
Seconda lettura a 257 MB in uno dei due giri (tetto 260, l'altro 172): memoria già libera non ancora ripresa dal browser, vedi RAPPORTO-giro3796.

Esito finale su GitHub: Nazionale corta verde (corsa 52688487740); le 17 sentinelle tutte verdi (7 gruppi, 7-12 minuti l'uno, corsa 52682020328).
