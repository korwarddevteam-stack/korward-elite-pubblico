# Giro 1014 · PO-1203 — Il mister viene esonerato (versione completa)

Scelta di Antonio 15/12 sulla scheda del giro 1012 (idea 1, versione completa). Ramo `claude/project-thread-px2lsa`, base main d9cd59a.

## Cosa c'era già (misurato nel codice)
L'esonero esisteva dal 7.28.0 (`sackView`, src/18): card in Home dopo almeno 5 sconfitte nelle ultime 7 di campionato con il club negli
ultimi 5 posti, settimane 8-34, una volta a stagione; fiducia a 48, intesa −8, patto col mister annullato, esame di 4 gare. Mancava:
- **lo stile del nuovo mister era sbagliato**: usciva da una lista a parte `["Difensivista","Offensivo","Bilanciato","Motivatore"]`:
  2 stili su 4 non esistono in `COACH_STYLES` (scheda del mister, discorsi pre-partita e di fine stagione ricadevano su «Bilanciato»),
  `trustMod` sempre 0, e 1 volta su 4 poteva essere lo stesso stile del mister cacciato. Guardiano col rosso: 22.503 casi su 21.000
  prove (più di un errore per prova) contro 0 col verde;
- **il mister cacciato spariva dallo storico allenatori** (e i suoi gol finivano al successore a fine stagione);
- **nessuna presentazione né primo colloquio**: un solo tasto «Il nuovo corso comincia».

## Cosa cambia
- `nuovoMister1014` (src/08): stile dalla lista vera, sempre diverso da quello di prima, con `trustMod` e descrizione suoi; nome come prima (`misterLibero215`).
- La card dice anche lo stile in parole («Possesso Palla · valorizza tecnica e visione»); il tasto diventa **«Conosci il nuovo mister →»**.
- Al tasto il nuovo mister **si presenta nell'ufficio 3D** (scena del giro 862, testata «👔 Il nuovo mister si presenta»): frase del suo
  stile (`PRES1014`, 6 frasi) e tre risposte: «il posto me lo guadagno» fiducia +6 morale +2 · «lavoro e aspetto» +2 · «col mister di
  prima giocavo sempre» −6 morale −2. La fiducia riparte da 48 come prima.
- `esonero1014`: il mister cacciato entra nello storico con i numeri fino all'esonero, segnato «· esonerato»; `quota1014` li toglie dal
  rigo del successore (rollover) e dal mister in carica nel Profilo.
- Nessun campo obbligatorio nuovo, SAVE invariato.

## Cosa NON cambia
Quando scatta l'esonero (stesse soglie), esame di 4 gare e suoi verdetti, cambio di panchina del 20% a fine stagione, CT della Nazionale.

## Controlli
- `npm run esonero-1014` (nuovo, node puro): **verde** · rosso `CPM_NO_G1014=1` **rosso** (22.503 KO). Riga nella MAPPA (src/0[0-8] e src/18).
- `test:logic` 51/51 · `save-compat` 15/15 · `double-tap`, `stale-matchday`, `playedmd-registry`, `playedmd-stagione-999`,
  `career-invariants`, `pending-mr-durable`, `cup-final-replay`, `coppa-nazioni`, `coppa-intera`, `recovery-competition`, `save-monotonic`: verdi.
- `playing-mdref` **rosso**, identico su main d9cd59a senza le mie modifiche («il riferimento sopravvive all'uscita dal pre-partita»): non è di questo giro.
- `mappa-unica` **rosso**, identico su main (PO-1218, giro 1028).
- Prova nel gioco (salvataggio S12 con 7 sconfitte e 18° posto, telefono 412): card e colloquio nell'ufficio, nessun errore di pagina;
  stato salvato: nuovo mister «Possesso Palla» (trustMod 8), fiducia 48, il cacciato nello storico con `esonerato1014`.
  Foto in project-files `giri/giro1014/esonero-card-colloquio.jpg`.
- Non girati qui (al treno su GitHub): gate completo, `partita-vera`, catena completa.

## Aperto
- La frequenza dell'esonero non è cambiata: con un club forte non scatta mai (servono 5 sconfitte su 7 in zona retrocessione). Non posso
  dire quante volte esce in una carriera tipica: non l'ho misurato.
