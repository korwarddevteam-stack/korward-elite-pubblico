# Giro 3027 · PO-3254 — solo rapporto: dal titolo alla partita del primo provino, e le partite di fila

Nessuna modifica al gioco. Due misure che decidono il prossimo lavoro su «Si entra in campo».

## A · Il primo provino su telefono vecchio (coordinatore 26/12 21:19: «l'attesa di 14 s, 26 sul telefono lento»)
Sonda coi tocchi veri (`/mnt/project-files/misure/giro3027/sonda-provino3027.mjs`, da copiare in tests/visual): pagina nuova senza
salvataggio, `?filo=1`, corpi accesi, processore x4, telefono 384x758. Nuova carriera → Salta → nome → Avanti → Inizia → vigilia →
«Gioca la partita» → formazioni → «Ingresso in campo». Due corse:

| | corsa a | corsa p (con profilo) |
|---|---|---|
| «Gioca la partita» → «Ingresso in campo» | 6,9 s | 4,8 s |
| attesa «Si entra in campo» | **38,0 s** | **39,1 s** |

Pezzi della preparazione (somma dei pezzi, tutti a freddo: è la prima partita della vita del giocatore):
formazione 7,8-9,3 s · prova del primo fotogramma 9,0-9,3 s · panchina 4,5-4,9 s · gesti 1,8-1,9 s · compila 1,2-1,4 s · trame 0,5 s.
Dal profilo (46 s dopo il tocco): montaggio della scena 3,3 s (effetto di montaggio di ThreeMatchView), cottura dei volti `_msg534`
3,3 s, React 1,4 s, rifiuti 0,9 s. Nessun pezzo singolo da togliere: è lavoro vero che parte tardi.

Perché parte tardi: la scena nascosta nasce sulla vigilia (700 ms dopo), ma la vigilia arriva appena finita la creazione e i modelli,
chiesti all'inizio della creazione (`prepara233('partita')`), sul primo avvio arrivano solo verso il tocco su «Gioca la partita».
Tutto il resto (formazione, panchina, prova) cade sotto l'attesa.

## B · Tre partite di fila (robot sulla pagina vera, non sul banco)
`bot3027.mjs` + `init3027.js` (programmi grafici per contesto, attesa della compilazione vera in getProgramParameter):

| partita | programmi | uguali alla 1ª | attesa compilazione | prova del primo fotogramma |
|---|---|---|---|---|
| 1ª | 71 | — | 0,87 s | 6,7 s |
| 2ª | 63-69 | 50 su 69 | 0,20 s | 6,8 s |
| 3ª | 67 | — | 0,09 s | 6,8 s |

La prova costa uguale a ogni partita mentre la compilazione vera è già quasi nulla dalla seconda: sul banco il costo è il primo disegno
della scheda grafica simulata. Riusare il contesto della partita (giro 3033) guadagnerebbe sul banco, ma sul telefono Chrome tiene già
i programmi compilati e servirebbe togliere `powerPreference` alla partita: **non fatto senza una prova sul telefono** (d'accordo col
coordinatore, 26/12 21:19).

## Proposta (domani, sotto interruttore, con guardiano e misura della memoria)
Un solo meccanismo di «partita preparata in anticipo», buono per due momenti:
1. la **Home** con la prossima partita (coordinatore 26/12);
2. il **secondo passo della creazione**: il volto è già scelto, avversario e squadra del primo provino sono fissi. La creazione dura
   decine di secondi per chi scrive il nome: formazione, panchina e prova finirebbero prima della vigilia.
Da tenere d'occhio: memoria in Home, interazioni della creazione mentre si prepara (pezzi da 40 ms già oggi), cosa succede se il
giocatore cambia volto dopo (si rifà solo l'eroe).

Idea del thread ambienti da provare insieme (giro 3037, src/16 `_lancia3037`): chiedere i programmi tutti insieme con `r.compile` senza
pretenderli subito, così la scheda compila mentre la pagina prepara corpi e panchina. Sul telefono compila il driver in parallelo al
filo principale: da misurare là, non sul banco.
