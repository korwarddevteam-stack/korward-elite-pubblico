# Giro 1254 · PO-1481 — Classifica dei gironi della Nazionale coerente

Richiesta di Antonio (22/12 18:58): «La europeo mi sembra un po' sballata, chi ha fatto 2 partite, chi 5, e poi compare nella home. Non è sbagliato in teoria?»

## Cosa era sbagliato (misurato)
1. **Girone di qualificazione (Europeo e Mondiale, `cammino440`, src/17).** Cinque nazionali, otto giornate nelle soste: ogni giornata
   aveva la gara della tua Nazionale piu' UNA sola delle altre, scelta in modo sbilanciato. Carriera vera (Italia, S5): a fine andata
   Croazia 2 partite, Turchia 4, Italia 4; nel calcolo puro su 60 gironi lo scarto arrivava a 3 partite (2 contro 5), a fine girone
   nessuno arrivava a 8 tranne la tua Nazionale, e alcune coppie non si incontravano mai.
2. **Girone della fase finale (`natGroupTable`, src/17).** Le tre avversarie erano inventate riga per riga: punti e gol non tornavano
   fra loro (somma delle differenze reti diversa da zero, vittorie diverse dalle sconfitte). Si passava con «4 punti», anche quando la
   tabella ti metteva terzo (e si usciva da secondi).
3. **Home.** La card del girone usciva a chiunque fosse professionista, anche senza mai una convocazione.

## Correzione
- Girone all'italiana vero a cinque squadre: per ogni giro cinque turni, il quinto (tu riposi) nella stessa sosta del quarto (doppia
  giornata). Dopo ogni sosta le partite giocate differiscono al massimo di una, a fine andata e a fine girone sono uguali per tutti,
  ogni coppia si incontra due volte, punti e gol chiusi.
- Fase finale come sistema chiuso (come `euroGroupTable` dei club): il tuo risultato vale anche per chi l'ha subito, le altre due giocano
  fra loro. Si passa da prima o seconda di quella classifica (`qualGirone1254`, usato dalla chiusura del girone, dall'intervista e dal
  riquadro post-partita). Testo in Home «Passano le prime due del girone».
- Salvataggi in corso (`aggiorna440`, al primo caricamento): stesse avversarie e stesso ordine, i tuoi risultati restano (giocati e
  simulati); le altre gare si rigiocano sul calendario nuovo. Un girone gia' chiuso tiene il suo esito (si cerca un seme delle altre gare
  che lo confermi, fino a 400 tentativi; se non esiste il girone vecchio resta com'era).
- Card in Home solo se ti riguarda: almeno una presenza in Nazionale o una convocazione per una giornata di quel girone, e nessun addio.
  Nel pannello Nazione resta sempre.

## Misure
- Carriera vera due stagioni (sonda `misura-girone-naz.mjs`, Italia S5-S6, «Simula» delle gare di Nazionale): dopo ogni sosta scarto <= 1,
  fine andata 4-4-4-4-4, fine girone 8-8-8-8-8.
- Guardiano `npm run cammino-440`: verde; rosso `CPM_NO_G1254=1` = calcoli di prima (scarto 3, coppie mancanti, migrazione assente,
  fase finale non chiusa, card in Home per chi non e' mai stato convocato); rosso `CPM_NO_G440` invariato.
- Verdi anche: test:logic 81/81, mondiale-713, mondiale-706, mondiale-ko-849, europei, euro-attesa-181, riquadro-euro-105,
  calendario-nazionale, save-compat 15/15.

## Note
- Cambiando il calendario cambiano i risultati simulati delle altre gare: una carriera puo' qualificarsi dove prima usciva e viceversa.
- Rosso `__CPM_NO_G1254` (gioco) / `CPM_NO_G1254=1` (guardiano).
