# Giro 1375 (PO-1602) — rossi del treno grande: controlli da riallineare

Richiesta del coordinatore (23/12 02:17): il treno grande (corsa 51155370941, main 3c8e1dfb) ha trovato 100 rossi e ha
acceso il blocco dei rilasci. Divisione col thread dei controlli: qui carriera, testi, salvataggi e schermate; li' partita e 3D.
Metodo per ognuno: riprodotto in locale, trovato il giro che lo ha introdotto, poi gioco corretto se il difetto e' vero
(giri 1376-1377) o controllo aggiornato se la modifica era voluta (questo giro). Nessuna soglia alzata, nessun rosso dichiarato.

## Controlli aggiornati (la modifica del gioco era voluta)
| controllo | cosa falliva | giro che lo ha introdotto | correzione del controllo |
|---|---|---|---|
| estratti-809 | 15 sonde non registrate, `ok1352`/`cap1426`/`posto1426`/`artNaz1426` mancanti negli stub | 1342-1344, 1222, 1241, 1266, 1095, 1352, 1426 | sonde registrate, stub aggiunti (anche in conferenza-192, indice-primavera-163, club-project-variety) |
| salvezza-394 | ordine della festa giudicato a tempo | 1310 (festa-387) | passo `__CPM_PASSO854` e controllo dell'ordine come festa-387 |
| mister-215 | conta le righe «Fiducia» del Profilo | 1259 (PO-1486, «Fiducia del mister 90 o piu'») | righe contate con `/^Fiducia \d+$/` |
| gioca-188 | tasto «🏳️ Gioca» della Nazionale | 163 (ogni gara non di lega e' chiave) | tasto accettato; aggiunto il controllo dei decimali (vedi 1376) |
| store-236 | icona del manifest con «/» iniziale | manifest alla radice dal 15/12 | «/» tolta prima del confronto |
| l7-schermate | testi troncati di proposito contati come difetto | 263 (`data-tronca263`), testo per lettori di schermo `cpm-sr` | quegli elementi esclusi |
| busta-199 | «Prossimo premio»/«Il premio è tuo» | tasti in maiuscolo | regex senza maiuscole |
| salienti-243, salienti-246 | nota «solo le tue azioni» | e6310aa8 (21/12, prepartita senza scroll: «Solo» maiuscolo) | regex senza maiuscole |
| guida-929 | attesa di «playing» a 40 s | runner di CI piu' lento | attesa a tempo, 150 s |
| testata-209 | «Accetta» introvabile, edicola null | 1137 (PO-435, festa dei traguardi di gol sopra la conferenza stampa) | la sonda chiude la festa («Fantastico!») e aspetta che la domanda cambi |
| salto-1100 | prima fermata «saga di mercato» alla W3 | nessun giro: un'offerta spontanea esce dal dado (`_rnd745`), ogni sorteggio nuovo sposta la sequenza | salvataggio col mercato della stagione gia' chiuso (saga consegnata, senza card) |
| giornale-244 | testata «Stag. · G.» mai letta | 200 (PO-385, rassegna a schede: il giornale e' la scheda 3, le altre in display:none) | la sonda scorre con «Avanti» fino al giornale; era in ROSSI-DICHIARATI dal 22/11 |

## Correzioni al gioco trovate qui
- `classifica-259`: in src/18 `_ord1243` il ripiego in caso d'errore riordinava la classifica una seconda volta (giro 1243);
  ora restituisce una copia della classifica gia' ordinata. Il controllo statico torna verde.

## Gia' verdi su main (nessuna modifica)
interviste-211, ferma-salto, pausa-1242, impulsi-memoria-154, festa-387 (corretto dal giro 1310), firma-1019, barra-221.

## Lasciati al thread dei controlli (partita e 3D)
pagella-75, schede-260, mister-77.

## Lezione
Sul runner di CI le sonde cadono su attese fisse e regex sensibili alle maiuscole (tasti e note ora in maiuscolo o con
la maiuscola). Una festa a schermo intero (traguardi del giro 1137) puo' coprire qualunque schermata dopo una partita:
chi clicca dopo il fischio la chiude prima.
