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
