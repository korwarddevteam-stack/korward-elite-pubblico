# Giro 3024 · PO-3251 · L'attesa «Si entra in campo» dice cosa sta facendo

## Perché

Prova al buio sulla 7.999.746 (thread delle prove da giocatore): primo provino, processore x4, 6,6 s di «Si entra in campo».

- Sullo schermo c'erano solo una barretta che pulsa (sempre al 40%) e il «Lo sapevi?».
- Chi ha provato pensava che il gioco fosse bloccato, e ha suggerito una percentuale o una frase che dica che sta caricando.

## Cosa cambia

Sotto l'attesa il lavoro è in fila e si fa a pezzi: modelli, ventidue in campo, panchina, prova del primo fotogramma. Ora l'attesa mostra:

- **il passo vero**: «Arrivano i giocatori» → «Le squadre si preparano» → «La panchina prende posto» → «Si accendono le luci dello stadio»;
- **«Passo N di 4 · NN%»** e una barra piena che si allunga.

Come funziona:

- **Il conto.** Il passo si legge dai pezzi davvero fatti: `_w720` in src/12 conta i pezzi per nome in `window.__CPM_AV3024`. Il conto riparte quando parte la partita, quindi conta anche la scena nascosta del pre-partita (giro 1251).
- **La percentuale.** Non torna mai indietro. Dentro ogni passo cresce coi pezzi fatti, e si ferma al 97% finché l'attesa non si toglie.
- **Cosa resta uguale.** Testi del «Lo sapevi?», sfondo e tempi.
- **Rosso** `__CPM_NO_G3024`: la schermata di prima.

Foto: `/mnt/project-files/misure/giro3024/attesa-3024-verde.png`, banco 412x915, passo 2 di 4 al 32%.

## Guardiano

`npm run attesa-3024`, nella riga di src/15 della mappa. Percorso vero come avvio-1237: corpi accesi, `__CPM_COMEVERO703` + `__CPM_WALKTEST74`, CPU x2, «Ingresso in campo» toccato subito. Un campione ogni 100 ms.

- **Verde:**
  - il passo c'è in ogni campione;
  - almeno 3 passi diversi;
  - né il passo né la percentuale tornano indietro;
  - il passo è quello vero (pezzi della prova contati ↔ passo 4);
  - l'attesa si toglie;
  - nessun errore di pagina.
- **Rosso:** nessun riquadro col passo, e c'è la schermata di prima.

Misurato, due corse:

| braccio | attesa | campioni | passi | indietro | passo falso |
|---|---|---|---|---|---|
| verde | 26,2 s | 55 | 1>2>3>4 | 0 | 1 |
| verde | 26,6 s | 61 | 1>2>3>4 | 0 | 0 |
| rosso | 24,8 s | 52 | nessun riquadro col passo | | |
| rosso | 22,9 s | 57 | nessun riquadro col passo | | |

La durata dell'attesa non si giudica: è il banco con la scheda grafica simulata, e varia fra le corse.

## Limiti

- L'attesa non si accorcia: questo giro rende l'attesa leggibile. L'attesa più corta è il seguito del giro 3023, cioè la preparazione dei modelli prima dei corpi, ora libera dopo il giro 2977.
- Sul banco l'ultimo passo, le luci, resta al 97% per qualche secondo: è la prova del primo fotogramma sulla scheda grafica simulata. Non confermato sul telefono.
