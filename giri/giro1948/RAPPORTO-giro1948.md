# Giro 1948 · PO-2175 — dal tocco su «Gioca» al primo pallone toccabile, e fra una scena e l'altra

Solo rapporto: il gioco non è stato toccato. Banco v2 412x915, corpi accesi, percorso vero
(`__CPM_COMEVERO703` + `__CPM_T196ON`), CPU x2, base main 7.999.686 (b4439a3f). Tocchi veri:
«Gioca la partita», «Ingresso in campo» subito, «Salta ingresso». Non confermato sul telefono.

## 1. Prima partita, dal tocco su «Gioca» (5 corse)

| punto | secondi dal tocco |
|---|---|
| Formazioni | 0,2-0,3 |
| tocco su Ingresso | 0,6-1,0 |
| ingresso (walkout) | 2,5-3,5 |
| fischio (playing, sotto il velo) | 8,0-10,3 |
| velo tolto | 21,6-27,5 |
| il cronometro parte | velo + 0,5-0,7 |
| primo highlight (minuto 8-10) | 42,7-45,2 |
| prima scelta toccabile | 47,7-50,3 |

- Il pezzo lungo resta il velo dopo il fischio (12-17 s). Come misurato nei giri 1237, 1251, 1419, 1463,
  1467, 1527, 1528, 1639 e 1940, è quasi tutto la prova 720b e la compilazione degli shader sulla grafica
  simulata del banco. Il banco non può giudicare questo tratto, e non ho trovato niente da accorciare a
  immagine uguale.
- Dal cronometro al primo highlight passano 16-17 s: sono i minuti 0-10 a 1,7 s per minuto, cioè il
  disegno della partita, non un'attesa.
- Compiti lunghi oltre 300 ms: nessuno fra il velo tolto e il primo highlight.

### Trappola della sonda: 8 s in più che il gioco non ha

Senza `__CPM_T196ON`, sotto `?cpmtest=1` la trattenuta dei corpi (src/15, effetto PO-232) prende il ramo
vecchio `__CPM_CORPI232`. Lì, dopo il CH38, il motivo diventa `clip` (un corpo visibile con clip a peso
≤ 0,05) e la trattenuta molla solo al tetto `__CPM_CAP232` di 8 s. Con `__CPM_T196ON` (come nel gioco
vero) il ramo è quello del giro 196: il cronometro parte 0,5-0,7 s dopo il velo. Misurato con un registro
messo per prova nel worktree (non committato): `c:false:ch38` fino al velo, poi `c:false:clip` per 8 s,
poi `setfalse`. Chi misura l'avvio partita sotto cpmtest deve accendere anche `__CPM_T196ON`.
avvio-1200 e avvio-714 accendono COMEVERO senza T196ON, ma non giudicano il tempo del cronometro.

## 2. Fra una scena e la successiva (stessa partita, 4 highlight, tocco sulla prima scelta dopo 1,5-2 s)

| tratto | secondi |
|---|---|
| tocco → esito (hl_result) | 0,1-0,2 |
| esito → gioco fluido | 3,5-4,3 (finestra di lettura, regola post-highlight 1,8-4 s) |
| esito → highlight concatenato | 3,9 |
| apertura (hl_intro → hl_choose) | 2,6-2,9 |
| gioco fluido fra due highlight | 7-35 (minuti della partita) |

- Nessun compito lungo fra le scene, salvo uno di 946 ms all'apertura di una scena con movimento
  (minuto 30) e uno di 340 ms in gioco fluido.
- `hl_move → hl_choose` 26 s: è la sonda, che non tocca «Scegli» (il gioco aspetta il giocatore).
- I tempi fra le scene sono di regia, non di caricamento. Non li ho cambiati.

## 3. Seconda partita sulla stessa pagina (salvataggio S12, prima finita in autoplay)

| | velo tolto | cronometro | heap all'avvio |
|---|---|---|---|
| 1ª partita | 26,9 s | 27,4 s | 402 MB |
| 2ª partita | 19,3 s | 19,5 s | 641 MB (prima del GC) |

La seconda è 7-8 s più rapida (gesti, trame e programmi già pronti). Una corsa sola su questa misura.

## 4. 686 contro 685 (tabella del thread Cloudflare)

Partita intera +20 s, salienti +18 s, velo massimo uguale (8-14 s). Il rumore fra passate dello stesso
codice è 8-12 s, quindi è un indizio e non una prova. Fra la 685 e la 686 sono entrate scene più lunghe
(1809 «il pallone si vede arrivare in porta», 1975 «l'intervento fallito si chiude sull'eroe»): la
differenza sta nella durata delle scene, non nel caricamento. Non confermato con bracci separati.

## 5. Costo del controllo dei corpi in gioco fluido

L'effetto PO-232 sul ramo 196 continua a chiamare `__CPM_PRONTI196()` 4 volte al secondo per tutta la fase
`playing`. Costo misurato: 0,34 ms a chiamata a CPU x2, cioè circa 1,4 ms al secondo. È trascurabile e
fermarlo toglierebbe la protezione se un corpo torna non pronto: lasciato com'è.

## Sonde

Non sono nel repo: `/mnt/project-files/misure/giro1948/g1948.mjs` (da «Gioca», `SCENE=n` per le scene,
`COSTO=1`) e `p1948b.mjs` (due partite sulla stessa pagina). Si copiano in `tests/visual/` per lanciarle.

## Voce nuova

Nessuna correzione proposta. Il velo dopo il fischio va giudicato sul telefono.
