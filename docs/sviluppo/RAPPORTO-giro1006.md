# Rapporto giro 1006 · PO-1160 — via la finestra pre-partita

Scelta di Antonio sulla scheda (15/12 20:01 UTC): «Toglila del tutto». Niente finestra «Settimana N · avversario · Sei titolare ·
Come l'ultima volta / Cambia / Gioca / Simula / Non ora»: si va dritti alla partita, il modo si cambia dalle Formazioni.

## Cosa c'era (misurato su main 048f8f0)
«⚽ Gioca» della Home (e Avanza, tasti 0/A, «Vai al prossimo momento») apriva `showMatchPrompt`: un `Modal` in `src/18-career-app.jsx`.
Il prompt serve anche come stato: porta la decisione del mister (effetto su `showMatchPrompt`, `coachDecisionRef` letto da `startMatch`)
e la corsa di «Vai al prossimo momento» (giro 163) lo usa per simulare. Foto: `docs/sviluppo/giro1006/finestra-prima-dopo-412.jpg`.

## Cosa cambia (solo `src/18-career-app.jsx`)
- Il `Modal` non si disegna piu'. Lo stato resta; un effetto nuovo (`fatto1006Ref`, accanto a `salta163`) fa da solo, appena c'e' la
  decisione del mister, quello che faceva il tasto giusto della finestra:
  - «⚽ Gioca»/Avanza → la partita. Col modo ricordato (giro 903) come «Come l'ultima volta» (intera → Formazioni, salta → calcio
    d'inizio, solo salienti); senza modo ricordato → la pre-partita.
  - Il modo si cambia dalle Formazioni: «← Indietro» (giro 294) → pre-partita con le tre strade e «Torna alla home» (= il vecchio «Non ora»).
  - «Simula» della Home → simula subito (anche la sala stampa del giro 522).
  - Squalificato, non convocato/svincolato, Primavera dopo la partita con la prima squadra → la settimana si simula, con il motivo in un avviso.
  - Parti dalla panchina → avviso col motivo del mister, poi la partita.
  - «Vai al prossimo momento»: in corsa decide da se' come prima; alla fermata (partita chiave, chiamata) si resta sulla Home col suo
    «⚽ Gioca» e il suo «Simula» (prima restava aperta la finestra).
- Testimone di collaudo `window.__CPM_G1006` (az: gioca/simula/squalifica/non_convocato/primavera).
- Varco sonde: il prompt aperto da `__CPM_CAREER.apriPartita` (`_sonda1006`) mostra ancora la finestra, perche' le sonde che la
  usano come ingresso (lib/partita-166 e altre) restino giudicabili.
- Rosso `window.__CPM_NO_G1006`: la finestra torna esattamente come prima.

## Cosa NON cambia
Decisione del mister, regole di squalifica/infortunio/svincolo, `startMatch`, `simulateAndAdvance`, la pre-partita, le Formazioni,
il modo ricordato del giro 903 e il salvataggio (nessun campo nuovo, nessun bump SAVE). GAME_VERSION non toccata (la fa il rilascio).
Perso: il riquadro «Sei titolare» con la frase del mister prima della partita (resta solo l'avviso quando parti dalla panchina o non sei convocato).

## Guardiano
`npm run partita-1006` (riga MAPPA src/01|11|17|18). Verde 6/6:
- V1 prima partita: Gioca → pre-partita, finestra vista 0 volte, «Torna alla home» c'e', salvato «intera»;
- V2 seconda partita: dritti alle Formazioni, «← Indietro» → pre-partita con salienti/salta, scelta salta → salvato «salta»;
- V3 Simula della Home: settimana 2 → 3, finestra mai vista;
- V4 non convocato (`__CPM_CD229`): la settimana si simula (testimone `non_convocato`), finestra mai vista;
- V5 nessun errore di pagina (due carriere).
Rosso `__CPM_NO_G1006`: la finestra si vede (83 campioni) → BOCCIATO come atteso.

## Sonde adattate (prima premevano i tasti della finestra) e loro esito sul banco
| guardiano | cosa cambia nella sonda | esito |
|---|---|---|
| modo-903 | senza finestra: Gioca dritti, «Cambia» = Indietro dalle Formazioni; A4 «salta» = 1 tocco | verde + rosso |
| simula-v2 | B: Simula della Home fa avanzare la settimana (12 → 13) | verde + rosso |
| gioca-188 | il riquadro alla fermata e' la card della Home; il rosso accende anche `__CPM_NO_G1006` | verde 6/6 · rosso 2 ko |
| salta-163 | alla fermata si chiude il riepilogo e si simula dalla Home; la fermata «chiamata» si simula | verde 19/0 |
| momento-165, 165b, 185 | simula dalla Home se manca la finestra | verdi |
| momento-173 | nessuna modifica | verde |
| rinnovo-238 | chiude il riepilogo prima di simulare | verde + rosso (prima della correzione: rosso, il riepilogo copriva Simula) |
| presentazione-522 | nessuna modifica | verde + rosso |

`npm run mappa-unica` verde.

## Cosa resta aperto
- Non girati in sessione (vanno al treno su Actions): gate completo, catena completa, partita-vera e le altre ~35 sonde che nominano
  selettori della finestra (`partita23`, «Gioca la partita», `solo-166`…). Molte entrano da `apriPartita` (finestra ancora visibile per
  loro) o premono «Gioca la partita» della pre-partita, che ha lo stesso testo: non posso confermare che siano tutte verdi senza farle girare.
- Il riquadro «Sei titolare» prima della partita non c'e' piu': se Antonio lo vuole, puo' tornare come riga nella pre-partita.
