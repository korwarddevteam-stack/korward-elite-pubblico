# Giro 3272 · PO-3499 — Le scene 3D sul percorso vero, una per una (solo rapporto)

Seguito del 3271, chiesto dal coordinatore: misurare le scene che un giocatore vede più spesso, correggere i casi che
il banco sa giudicare e dire in parole semplici quali si sono accorciate.

## Correzione della sonda (prima di ogni numero)

La sonda delle scene (carico-3033 e le sue copie) apre ogni scena con un **club di prova** («Atletico Valdora»),
non con quello della carriera caricata. Così i volti che la Home prepara in anticipo (staff, medico, dirigente:
giro 3013; prossima partita: giro 2356) **non erano mai quelli della scena**, e ogni scena cuoceva da zero i volti
di chi compare. L'infermeria, per esempio, passava da 14,3 s a 5,6 s usando il club vero. Nella copia della sonda
di questo giro c'è `CPM_VERO=1` (club, nome, mister della carriera di `fixtures/carriera-2483.json`). Il thread dei
volti l'ha notato anche sugli autografi. carico-3033 nel repo non l'ho toccata.

## Misura

Percorso vero: salvataggio, Continua, 30 s di Home, poi la scena; sito `dist-web`, 384x758, processore x2, una
scena alla volta, modelli già sul telefono, volti preparati solo da ciò che il gioco prepara da sé.

| scena | si vede dopo | cosa la trattiene |
|---|---|---|
| ufficio | 3,3 s | — |
| bordo campo | 3,3 s | — |
| infermeria | 5,6 s | primo disegno 1,8 s (1,6 s scheda simulata) |
| firma | 5,8 s | — |
| sala stampa | 5,9 s | — |
| presentazione | 5,9 s | primo disegno |
| ritiro | 7,1 s | — |
| zona mista | 7,5 s | — |
| spogliatoio | 7,6 s | — |
| staff (preparatore) | 8,5 s | abiti 1,2 s |
| autografi | 12,6 s | volti dei tifosi (nel gioco li prepara il giro 2715 prima: qui è il caso peggiore) |
| parata | 12,8 s | corpi a pezzi e primo disegno; volti mancanti solo sotto 6 px |
| matrimonio | 13,6 s | abiti 2,8 s e volti degli invitati |
| murale | 14,8 s | volti della gente intorno, nessuno li prepara prima |
| contestazione | 15,1 s | volti dei tifosi ai cancelli, nessuno li prepara prima |

## Cosa ne segue

- Le scene che si vedono quasi ogni settimana (ufficio, bordo campo, infermeria, firma, sala, zona mista,
  spogliatoio, ritiro) aprono in **3,3-7,6 s**. Il resto della loro attesa è soprattutto il primo disegno sotto il
  velo, che sul banco è in gran parte scheda grafica simulata. Non confermato sul telefono.
- Le lente sono scene rare (contestazione, murale, matrimonio) e la loro attesa è la cottura dei volti di persone
  che compaiono solo lì. La contestazione si apre da sola al cambio di settimana (src/18, `contesta2808`), quindi
  non c'è un momento prima in cui prepararli senza indovinare. Da valutare col thread dei volti.
- **Programmi compilati in parallelo**: ci sono già. `pronti3037` usa `KHR_parallel_shader_compile` quando il
  telefono lo offre (sul banco non c'è). Non serve un interruttore nuovo.
- Volti provvisori al tetto: corretti dal thread dei volti nel giro 3257 (una regola sola, `_tiene3227`).

## In questo giro non è cambiato niente nel gioco

Le scene accorciate oggi da questo thread: nessuna nel tempo di apertura. Il 3219 toglie gli stacchi neri
all'ingresso degli highlight. I tagli provati nel 3218 non hanno dato guadagno sul percorso vero.

Sonda: `/mnt/project-files/misure/giro3271/sonda-x3271.mjs` (`CPM_VERO=1 CPM_FASI=riapre CPM_HOME=30000 CPM_PAR=1`).
Con `CPM_PAR=2` i tempi salgono fino al doppio (due pagine si contendono il processore): non usarlo per i confronti.
