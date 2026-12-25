# Giro 2501 · PO-2728 · «Giochi poco: resti o vai?» si chiede una volta sola

Base: main 7.999.709 unito a 2e0b591f (riordino Agente e Ufficio).

## Cosa succedeva
Dopo due stagioni in panchina, nella stessa settimana uscivano il procuratore che si fa avanti (giro 2385) e il momento «Giocare, a Ogni
Costo» («Voglio giocare» / «Resto e me lo prendo qui»). Riprodotto col braccio rosso: tutti e due alla settimana 2. Una terza voce fa la
stessa domanda, l'impulso del prestito d'inverno. «È arrivato uno che gioca nel tuo ruolo» è invece una carta della Home con il solo
«Continua», ma cade sullo stesso tema.

## Cosa cambia (`src/03`, `src/06`, `src/18`)
- `domandaMinuti2501`: chi arriva dopo aspetta dodici settimane (quanto vale già una parola data, giro 769).
- «Resto» detto al momento o all'impulso vale anche per il procuratore, e al contrario. Chi ha firmato «a vita» non riceve nessuna delle tre.
- La carta «È arrivato uno che gioca nel tuo ruolo» non esce nelle tre settimane attorno alla domanda.
- Campo opzionale `minuti2501` {a,r}; `panchina2385` porta anche `a`. I salvataggi vecchi funzionano (caso A2).

## «Resto» fino al salvataggio
Provato coi tasti veri per tutte e due le domande: la finestra si chiude, la risposta è nel salvataggio, e ricaricata la pagina la partita
riprende dalla stessa settimana senza rifare la domanda. Nella prova, una volta su quindici, un'intervista in sospeso teneva in fila il
procuratore: è la coda voluta (una finestra alla volta), la prova ora la chiude.

## Controlli
`minuti-2501` verde con rosso `__CPM_NO_G2501` visto. Il momento è reso certo dal banco (nel gioco esce col 14% a settimana).
Non girati: gate 14/14, partita-vera, mappa intera. Il numero 2502 / PO-2729 non è stato usato.
