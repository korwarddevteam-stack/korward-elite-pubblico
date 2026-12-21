# Rapporto · PO-381 piano del mister come sfida · PO-392 studio dell'avversario che paga

Ramo `claude/project-thread-1y87r1`, due commit (uno per idea). Numero di giro e versione: li assegna il treno
(GAME_VERSION non toccata, docs/governo non toccato).

## Scelte di Antonio (da registrare in DECISIONI.md)
- 21/12, questionario delle idee parcheggiate: **PO-381 «Sì, falla»** (piano del mister come sfida di partita, premio in
  fiducia e voto) e **PO-392 «Sì, falla»** (studio dell'avversario con suggerimento in 1-2 azioni e più probabilità).
- 21/12: «Mi raccomando alla credibilità del gioco e soprattutto degli highlights e scene 3D» → nessuna scena 3D toccata;
  le due idee cambiano testi, etichette e probabilità, mai il motore delle scene.

## PO-381 · il piano del mister
- **Cosa vede il giocatore.** In pre-partita, nel riquadro «Il mister · come vincerla», un blocco «Il piano · la sfida»
  (📋 «Attacca la profondità», la frase del mister, la sfida). In partita, nelle scene in cui il piano si può seguire o no,
  la giocata in linea porta l'etichetta «📋 Piano del mister». A fine partita una riga nel registro e una notifica.
- **Da dove viene il piano.** Dal punto debole della loro difesa (`oppMatchProfile`): palle filtranti → «Attacca la
  profondità», dribbling → «Punta l'uomo», cross/testa → «Allarga e metti in mezzo»; contro chi pressa forte, a volte
  «Palla a terra, gioco corto». Deterministico per stagione/settimana/avversario.
- **Quando c'è.** Solo partite di club (campionato, coppa, Europa). Mai in provino e Nazionale, e mai se in quella
  settimana c'è già il compito del mister del big match (non due richieste del mister nella stessa gara).
- **Bilanciamento.** Una scena conta solo se mette alla prova il piano (almeno una giocata in linea e non tutte).
  Rispettato (seguito almeno quanto ignorato, almeno una volta): fiducia del mister **+2** (+3 se seguito 3 volte),
  voto **+0,1** (+0,2 se seguito 2 volte), dentro la pagella del motore. Ignorato (mai seguito in 2 o più occasioni):
  fiducia **−1**, nessun voto tolto. A metà o mai messo alla prova: nulla. Tetti: fiducia [−1, +3], voto [0, +0,2].
- **Salvataggio.** Campo aggiuntivo `piano381Ult` (una sola applicazione per partita), nessun salto di SAVE_VERSION.
- **Misure.** Copertura sulle 185 situazioni (scelta vera): profondità 35%, uomo 27%, fasce 28%, corto 33%.
  Scartati «conclusione» (71%, troppo facile) e «pressing» (solo scene difensive, rare).

## PO-392 · lo studio dell'avversario
- **Prima** il +9% sul punto debole valeva SEMPRE, anche senza aver mai aperto l'analisi: studiare non cambiava niente.
- **Ora** il punto debole colpito vale **+4%** (la debolezza c'è comunque), il reparto forte resta −5%. Se hai
  **studiato** l'avversario (aperto «Analisi dell'avversario» prima della partita, oppure in settimana la scelta
  «📊 Studi il video dell'avversario» o l'evento «🧠 Studio video avversario»), in **una o due** azioni compare il
  suggerimento «🔎 Dallo studio: il terzino che hai davanti è lento sul primo passo: puntalo.» e la giocata
  suggerita (etichetta «🔎 Dallo studio») vale **+10%**. Il messaggio d'esito dice «🔎 Lo studio dell'avversario ha pagato».
- In pre-partita una nota sotto i tasti: «Apri l'analisi dell'avversario: in partita avrai un suggerimento…» oppure
  «Avversario studiato: …».
- Il suggerimento c'è solo quando la scena offre una scelta vera (non tutte le giocate colpiscono il punto debole).
- **Salvataggio.** Campo aggiuntivo `studio392 {s,w}` (vale per la partita di quella settimana), nessun salto di SAVE.

## Guardiani e prove
- `npm run piano-381`: partita di campionato vera, bracci «segui» (esito rispettato 2/2, voto +0,2 nella pagella del
  motore, riga «Fiducia del mister +2» nel registro) e «ignora» (ignorato in 2 occasioni, nessun voto, «−1»).
  Rosso `__CPM_NO_PIANO381`: esce rosso (verificato).
- `npm run studio-392`: bracci «studiato» (nota «Avversario studiato», 2 suggerimenti, 2 giocate a +10%) e
  «non studiato» (nota d'invito, nessun suggerimento, nessuna giocata a +10%). Rosso `__CPM_NO_STUDIO392`: esce rosso (verificato).
- Test di logica: `piano-mister-381` (7) e `studio-avversario-392` (5); `npm run test:logic` 63/63 verde.
- Foto a 412 px con i corpi accesi: `out/piano-381/prepartita.png`, `scelta.png`; `out/studio-392/prepartita.png`, `scelta.png`.

## Non girato qui (al treno su GitHub Actions)
Gate `validate-situations`, `career-critical`, `save-compat`, `partita-vera`, mappa dei guardiani. Le due idee toccano
`handleAction` (probabilità della scelta) e la carriera (fine partita, scelte della settimana): catena completa.

## Note
- Il ritocco del +9% → +4% senza studio è una scelta di bilanciamento di questo giro: chi non studia perde 5 punti
  sul punto debole, chi studia guadagna +10% su 1-2 giocate. Si torna al vecchio col rosso `__CPM_NO_STUDIO392`.
- Già prima di questo giro, nella pre-partita nuova il riquadro del compito del big match (compito876) non compare:
  fuori ambito, da valutare.
