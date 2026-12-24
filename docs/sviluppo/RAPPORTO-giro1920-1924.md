# Giri 1920-1924 (PO-2147-2151): partita, prestito giocato e riserva «ad esempio» contro i fatti

Mandato del coordinatore (24/12 10:13 UTC): cronaca, tabellino, pagelle, titoli del giorno dopo e domande post partita contro i fatti della
gara; il prestito accettato davvero fino al rientro o al riscatto; la frase della riserva portata «ad esempio»; la media gol solo misurata.

## Misure
- **Partite**: 10 partite di campionato giocate fino al fischio (sonda `misura-fine-1555`, tre carriere OVR 73/76/79). Confrontati tabellino
  (gol, ammonizioni, espulsioni), momenti chiave (minuto, marcatore, assist), pagella, mister, i tre giornali, curva, migliore in campo.
  Risultato, marcatori, minuti, assist e scelte tattiche col loro esito tornano tutti. Falsi trovati: vedi 1921 e 1922.
- **Prestito**: due carriere (misura-racconti-1480, nuova env `TIPO`) da Felsineo a FC Laguna (Lega B), con opzione e con obbligo; poi i
  quattro esiti provocati dal salvataggio di fine stagione: semplice, opzione esercitata, opzione non esercitata, obbligo scattato.
  L'avviso di 3 secondi dice il vero in tutti e quattro; falsi e buchi: vedi 1923 e 1924.
- **Media gol** (taratura, NON toccata): tre carriere di 3 stagioni (Zebre, Capitale, Felsineo) segnano 16-24 gol di campionato a stagione,
  69-76 in tutte le competizioni in tre stagioni; i capocannonieri generati dal gioco nelle stesse stagioni stanno a 24-26, il record di
  lega a 38. Non e' fuori scala: nessuna scheda ad Antonio.

## Correzioni
- **1920**: riserva con fiducia 95-99 (carriera vera a Torino Athletic): cambio di clima e voce in Home dicevano «Ti ha promosso a ESEMPIO
  in sala video». Fiducia e ruolo invariati; per riserva/primavera la frase dice «ti indica ai compagni: guardate come lavora chi parte
  dalla panchina. Il posto non è ancora tuo». `riserva1920` (src/17), voce in `clubVoices` (src/18). Rosso `__CPM_NO_G1920`.
  **1916b**: il cambio di clima della curva (`deriveStances`, src/17) conta i trofei di club come la scheda Club (scelta di Antonio del 24/12):
  prima i due davano fasce diverse. Rosso `__CPM_NO_G1916`.
- **1921**: nota tattica dei giornali (src/09): «Blocco difensivo impeccabile» detto su un 2-1 con un gol subito → «Vittoria con qualche
  sofferenza dietro»; «Partita tatticamente chiusa» detto su un 1-1 con sei tiri dell'eroe → «Botta e risposta» per i pari con gol;
  «piegata una squadra di categoria superiore» nella stessa lega → «più forte sulla carta» (src/15). Rosso `__CPM_NO_G1921`.
- **1922**: momenti chiave «Filtrante per COSTA» fra «Gol di Costa»: il nome del ricevente arriva in maiuscolo dal 3D. Rosso `__CPM_NO_G1922`.
- **1923**: al rientro dal prestito (semplice o opzione non esercitata) la Home apriva «Presentazione ufficiale: sciarpa, maglia e prima
  domanda», come a un acquisto nuovo. Il cambio di stagione segna il club madre come gia' presentato. Rosso `__CPM_NO_G1923`.
- **1924**: l'esito del prestito restava solo nell'avviso: ora una riga nel diario della stagione coi fatti (presenze, opzione, obbligo,
  club di rientro). Rosso `__CPM_NO_G1924`.

## Guardiani
- `npm run testi-1920` (riserva, curva nel cambio di clima, note tattiche, nome del filtrante; verde + rosso).
- `npm run testi-1923` (quattro esiti del prestito; fixture `fixtures/prestito-1923.json`, carriera della sonda, nessun dato personale).

## Controlli verdi
testi-1920, testi-1923, testi-1916, testi-1874, testi-1868, testi-1786, testi-1665, fine-1555, giudizi-372, incongruenze-659 (verde e
rosso atteso), lingua-1426, mercato-1559, presentazione-522, save-compat, test:logic, career-invariants.

## Rossi gia' presenti su HEAD (non da questi giri, rifatti sul commit c0be9e53 senza le modifiche)
- `prestito-91`: «notifica rientri al Torino Athletic: no» in tutti e tre i casi, anche su HEAD. Il gioco l'avviso lo mostra (misurato qui
  con la sonda del prestito): da guardare la cattura del guardiano.
- `presentazione` (presentazione-2d): FAIL anche su HEAD.

## Voci nuove
- Classifica marcatori generata: in Lega A tre «Schmidt» fra i primi tre (Victor, Robert, Lucas) nella stessa stagione: da guardare la
  varieta' dei cognomi per lega.
- Le note dei giornali restano generiche («Il pressing alto ha soffocato…», «Tattica vincente: domina») anche con il 40% di possesso:
  non false sul risultato, lasciate.
