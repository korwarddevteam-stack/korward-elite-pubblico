# Giro 2990 · PO-3217 · Il dopo partita in una schermata sola

Antonio, 26/12: «Rivedi il post partita, troppe schermate...più sintetica e figa».
Sostituisce, solo nell'interfaccia «Il filo», le quattro schede (PO-385/461/488/490).

## Cosa vede il giocatore
Al fischio finale una schermata, senza scorrere: esito, risultato coi marcatori (i gol tuoi in oro, sempre visibili), il tuo volto con la maglia del
club (colori e disegno veri), voto grande che sale, gol, assist, posto in classifica con le posizioni guadagnate o perse, titolo del giornale, frase
del mister, prossima partita. Un tasto, «Torna alla Home». «Tutti i dettagli» e' facoltativo: Partita, Tu, Giornali, Classifica (o Tabellone).
Toni: raggi oro con voto da 8 in su, coriandoli se vinci, colori spenti se perdi. Chi ha chiesto meno movimento vede tutto fermo.

## Come
- `Fine2990` + `dati2990()` in src/15: solo lettura, niente calcoli nuovi e niente salvataggi. Il titolo ha una sorgente sola (`titolo2990`).
- Se lo spazio non basta si stringe a gradini (data-liv 0-4): via mister, giornale, prossima; restano nei dettagli.
- Nei primi 0,7 s il tocco non fa uscire (chi stava ancora toccando per andare avanti).
- `ritaglia2797` accetta il disegno della maglia (strisce, fasce, meta', banda, maniche).
- Virgole al posto dei punti, momenti chiave detti una volta, scudo per «Recuperi», il mister dei dettagli non contraddice piu' il voto.

## Difetto trovato dal guardiano e corretto
Senza vittoria uno «0» invisibile in cima spingeva «Torna alla Home» 19 px sotto il bordo.

## Prove
`npm run fischio-2990`: partite vere di campionato, Coppa Nazionale (persa ai rigori) e Coppa delle Nazioni a 384x758, piu' quattro casi disegnati a
384x758, 360x640 e 360x640 col testo grande. Rosso `__CPM_NO_G2990`: tornano le quattro schede e cade.
Con dati preparati, non con partite vere: panchina, sconfitta nei 90', testo grande, 5 marcatori.

## Strumenti
`breve-2238` era rosso per il gancio `__CPM_CAREER`, che a fine 3D risulta svuotato: ora conta le partite salvate prima del fischio d'inizio.
`rassegna-200` ha tutti i controlli verdi (14/14) ma esce rosso su «partita salvata prima di Salta … carriera false»: stesso sintomo, non corretto qui.

# Giro 2991 · PO-3218 · Rigori e ritratti senza scalini
- Partita decisa ai rigori: sotto il risultato c'e' la serie («rigori 4-5»), contata dai rigori davvero calciati.
- Ritratti (`ritaglia2797`, src/17: vale ovunque nel filo): la maglia e' una maschera sfumata invece di un si'/no per pixel, il colletto non lascia
  piu' pezzetti chiari, spalle lisciate, niente puntini bianchi attorno ai capelli. Giudicato a occhio su otto volti.
- `fischio-2990` controlla che la serie scritta sia quella calciata, e che fuori dai rigori non compaia.

## Unione con la 7.999.746 (26/12)
Il conflitto era in `src/17` (`ritaglia2797`/`Volto2797`) con i giri 3000 e 3003. Restano tutti e due i lavori: sagoma, volto precedente velato e contorno
piu' morbido dei volti grandi (primi passi); maglia col disegno del club e spalle lisce (2990-2991). La memoria dei ritagli distingue colore, disegno e morbidezza.
Rigirati sulla versione unita, tutti verdi: fischio-2990, primi-passi-3000, guida-corta-3004, opzioni-3005, salienti-2987, tocco-doppio-2985, breve-2238,
filo-2794, coerenza-2943, quadro-2797, indietro-2797, salto-2797, griglia-mobile, design-system, tema-unico, test:logic, save-compat, mappa-unica, career-critical.
Non girati: gate completo, partita-vera, replay.
