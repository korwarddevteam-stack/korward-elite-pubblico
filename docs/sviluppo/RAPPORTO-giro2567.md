# Giri 2567, 2568 e 2668 (PO-2794, PO-2795, PO-2895) · La crescita del club si vede

Richiesta di Antonio, 25/12 12:57 (Roma): «Deve anche essere possibile il sogno, ad esempio un club piccolo che diventa più prestigioso […]
un club piccolo come la Salernitana può diventare un top club a livello europeo». I giri 2564-2566 rendono possibile la crescita; questi la fanno vedere.

## Come è stato misurato
Una carriera vera a FC Salernum portata avanti dal gioco (`misura-scalata-2564`, seme 2, opzione nuova `SALVA=cartella` che scrive il salvataggio a ogni inizio
stagione). Tre punti della stessa carriera, ora nelle fixture `fixtures/crescita-2567/`: piccolo (stagione 2, prestigio 56), medio (stagione 3, 60), grande
(stagione 7, 83, stadio ampliato una volta).

| Ambiente | Prima | Ora |
|---|---|---|
| Sala stampa, zona mista, spogliatoio, ufficio, firma | già al livello giusto | invariati, ora sotto controllo |
| Serata di presentazione (grande) | stadio da 45.000 posti, senza ampliamento | arena da 55.000, la stessa della partita |
| Tipo di stadio nella scheda Club, facciata all'arrivo, promesse | senza ampliamento | con l'ampliamento |

## 2567 · Lo stadio ampliato vale ovunque
Causa: gli ampliamenti (`player.clubEvo.stadiumTier`) li passavano a `stadiumConfigFor` solo la partita e la capienza della scheda Club. Correzione unica in src/10:
la carriera aperta ricorda l'ampliamento del club dell'eroe (`ricordaEvo2567`, cancellato all'uscita) e chi non lo indica lo trova già dentro. Primavera, altri club
e chi lo indica esplicitamente non cambiano. Il diario a fine stagione dice i posti veri di prima e di dopo, solo se lo stadio cresce davvero (le due righe vecchie
promettevano posti che lo stadio poi non aveva). Rosso `__CPM_NO_G2567`.

## 2568 · Il club cambia casa
Quando il club passa da piccolo a medio o da medio a grande, il presidente invita la squadra nella sala nuova. È la scena del presidente (giri 2588-2592) nella sala
che già cambia col club: nessuna scena nuova. Una volta per livello e per club (`casa2567`, campo pigro, nessun aumento della versione dei salvataggi): se il club
scende e risale non torna, chi salta dal piccolo al grande festeggia solo il grande, chi cambia club nello stesso momento non festeggia. Settimane 2-16; chi le ha
saltate con la corsa la trova fra la 23ª e la 30ª, se non ha già visto la cena di Natale. Due scelte: brindare ai compagni (intesa +2, morale +3) o ringraziare il
presidente (rapporto +3, morale +3). Passa dalla regia comune (identificativo `presidente.scalata`). Rosso `__CPM_NO_G2568`.

## 2668 · Difetto trovato provando: una scena chiusa mentre è ancora nera bloccava quelle dopo
Il conto dei veli neri (giro 1029) scendeva solo quando la tela si rivelava. Chi chiudeva una scena 3D prima (misurato con la conferenza stampa della Nazionale)
lasciava il conto a 1 per tutta la sessione: le scene dopo si vedevano ma restavano ferme al primo istante, con «Salta» come unica uscita (260 secondi a tempo 0
con la scena disegnata). Ora il velo si toglie anche quando la tela esce dalla pagina o viene liberata. Guardiano `velo-2668`, rosso `__CPM_NO_G2668`.

## Salvataggi vecchi
Otto salvataggi veri di versioni vecchie da professionista (7.999.278, 287, 441, 478): prestigio e livello uguali prima e dopo l'apertura, nessuna festa in nessuna
settimana della stagione. Il livello può cambiare solo al cambio di stagione. Limite: sono tutti dello stesso club; svincolato, ritiro e figlio li prova `salvataggi-1516`.

## Controlli
Verdi sul banco: crescita-2567 (completo, col rosso), velo-2668 (col rosso), presidente-2588 (da solo; un campione solo era mancato con due prove insieme),
presidente-club-2620, scalata-2564, carriera-2413, spogliatoio-2415, ufficio-2416, career-invariants, career-critical, save-compat, salvataggi-1516,
tripath-chokepoint, serata-261, volti-1029, griglia-mobile, design-system, test:logic, testi-1665, attesa-2055, mappa-unica.
Rosso NON nostro: presentazione-225 (resa degli spalti 0,337 contro 0,195 della partita): su main 713 senza queste modifiche dà 0,336 contro 0,195.
Prova da giocatore: una stagione intera dal salvataggio medio e una dal grande, gare simulate: zero errori, nessuna finestra sopra un'altra.
Dopo l'unione di main 714: rifatti crescita-2567 (A, B, C), presidente-2588, home-2544, test:logic, mappa-unica, design-system.
presidente-2588 riparato: la prova F contava le tele dopo la pulizia della memoria, quando il discorso nello spogliatoio poteva essere già finito da solo; ora le conta appena la scena è pronta.
Con altre due prove pesanti insieme può ancora scadere sul tocco del riquadro (visto una volta): va girato con al massimo un'altra prova accanto.
Non girati: gate completo delle scene, partita-vera (motore di partita non toccato), treno grande.
La festa rispetta le 5 settimane dall'ultima visita del presidente (campo `dopo` di stato2588, giro 2592).
Nelle foto della firma i visi chiarissimi sono il lampo dei fotografi (0,25 s), non la luce della stanza.

## Per il treno
- Il ramo contiene il pezzo nuovo del presidente (2tedza, 2e33313c): unire prima quello, poi questo.
- Il ramo della presentazione (tsgaut) non è unito qui: la correzione dello stadio vale anche per le sue righe, perché sta dentro `stadiumConfigFor`.
- Foto in `giri/giro2567/`.
