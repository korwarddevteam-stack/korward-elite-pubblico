# Giri 3988-3990 · PO-4215, 4216, 4217 · Le convocazioni di ogni torneo, e chi ritrovi

Richiesta (31/12): «Anche le convocazioni all'europeo devono essere spettacolari, non solo ai mondiali, mentre per le altre competizioni tipo la Coppa delle
Nazioni meno spettacolari ma sempre carine. Non deve partire una competizione senza la diramazione delle convocazioni e soprattutto quali compagni o ex
compagni di squadra incontrerò nella competizione.»

## Misurato prima
Europeo e Mondiale aprivano già la stessa scena, uguale tranne le scritte. La Coppa delle Nazioni e le qualificazioni avevano un avviso, e solo se giocate;
simulate, da infortunato o da non convocato lontano dalla soglia non c'era nessuna lista. Nessuna scena diceva chi si ritrova da avversario.

## Cosa cambia
- **Europeo e Mondiale**: sigla propria (`Sigla3988`) e, dopo il girone, il quadro «Chi ritrovi al torneo» con i compagni di oggi e gli ex sotto la Nazionale
  che si incontra, nell'ordine delle gare, più «Più avanti potresti trovare». Se nel girone non c'è nessuno, una frase.
- **Versione breve** (circa 10 secondi): Coppa delle Nazioni e prima gara di ogni ciclo di qualificazione. Ottavi e quarti: solo il quadro, se c'è qualcuno.
- **Sempre**: anche con «Simula», da infortunato (lista senza di lui e motivo) e in estate da non convocato.
- I nomi vengono da `convocati3243(p, nazione)`: rosa vera della Nazionale avversaria contro club di oggi e storico. Le Nazionali senza giocatori di club
  del gioco danno lista vuota, mai un nome inventato.

Nessun campo nuovo nel salvataggio: le chiavi vanno in `convocazioni848.tornei` (tetto da 12 a 24). Le regole di convocazione non cambiano.

## Fuori ambito, dichiarato
- Le amichevoli restano un avviso. In Primavera, da non convocato, non c'è lista.
- Sul banco la versione breve si accende con `__CPM_SCENE3988`: i controlli che giocano la Nazionale misurano altro.

## Controlli
Guardiano `npm run convocazioni-3988` (10 casi a 384x758, due anche a 360x640), rosso `__CPM_NO_G3988`. Suono e telefono vero: non provati.

## 31/12, braccia e mani del CT (giro 3990 · PO-4217)
- Antonio: «nelle convocazioni c'è un problema grafico sul CT, non si vedono le braccia e mani».
- Causa misurata: col salotto preparato dietro la Home il banco dello studio non era ancora stato disegnato, quindi la lista risultava al centro del salotto: polsi 0,47 m DIETRO le spalle, mani a 0,78 m dalla lista. Montando la scena da sola era giusta, per questo i controlli non lo vedevano.
- Correzione: `polsoLista3246` aggiorna prima la posizione dei genitori del foglio. Ora mani a 0,12 m dal centro della lista, 0,25 m davanti alle spalle, a Europeo e Mondiale. Coppa delle Nazioni e qualificazioni non hanno il CT in scena.
- Guardiano `mani-ct-3990` (carriera vera, verde e rosso `__CPM_NO_GCT3990`); `viso-ct-3248` misura anche le mani.
- Unione con main 7.999.833: la finestra di conferma di «Simula» viene prima, poi la lista.

## 31/12, l'eroe sempre fra gli attaccanti
Antonio: «non sono mai un centrocampista ma un attaccante!». Nel video la carriera di prova aveva il ruolo «ATT», che la lista leggeva come centrocampista. Le carriere create nel gioco hanno sempre «Attaccante». Ora la lista mette sempre l'eroe fra gli attaccanti (src/17, convocati). Rosso `__CPM_NO_GRUOLO3990`, controllo in `convocazioni-3988`.
Corretto anche: per far posto all'eroe usciva l'ultimo del reparto, anche se era un compagno «con te in Nazionale» (72 liste su 1.637 provate, ora 0; stessa lunghezza, 23). Controllo `mancano` in `convocazioni-3988`.

## Giro 4025 · PO-4252, i nomi aspettano «Avanti»
Antonio 31/12 13:02: «Mi devi dare il tempo di leggere ritrovi x ex compagni». «Chi ritrovi» durava 4,5-7,6 s, «Facce conosciute» 3,4-4,6 s, e un tocco qualunque li chiudeva.
Ora lista, reparto, facce conosciute e chi ritrovi restano fermi finché si tocca «Avanti»; nei primi 0,7 s il tasto non risponde (tocco dato alla scena prima; vale anche per Ritrovo3243 e Arrivo3244, che già aspettavano). La lista in diretta scorre a 150 ms per nome (prima 95) e poi aspetta. Chi ritrovi mostra tutti col volto e la storia; se non ci stanno si scorre, con l'invito «Scorri, ce ne sono altri». Oltre i tre volti di «Facce conosciute» gli altri si leggono per nome.
Rosso `__CPM_NO_G4025`, guardiano `leggi-4025` (384x758, 360x640, 360x640 testo +30%). Sul banco `partita-166` preme «Avanti» da solo dopo 4,5 s; `__CPM_MANO4025=1` lo lascia alla sonda.
