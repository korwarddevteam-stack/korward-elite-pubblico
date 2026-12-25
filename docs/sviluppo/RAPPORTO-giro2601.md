# Giri 2601-2602 (PO-2828, PO-2829): la città dietro il pullman e nelle scene della vita

Richiesta: Antonio 25/12, «prendi spunto dalla vera città se puoi nelle scenografie fuori dallo stadio», «mi raccomando voglio anche Salerno». Dalla verifica sulla 713: all'arrivo del pullman si vedeva solo la facciata dello stadio.

## 2601 · Pullman
La camera parte con il pullman, lo stadio e la città insieme, poi va all'insegna. Città nel quadro fino a 4,5 s (prima 3,45 s), e più al centro. Il valore è calcolato dalla regia a passi di 0,05 s: letto dai fotogrammi del banco (uno ogni due secondi circa) ballava fra 2,2 e 4,3. L'insegna resta leggibile.
Costo senza corpi: 113 chiamate prima e dopo, 54.874 triangoli contro 54.906, 45,5 ms contro 46,2.
Rosso `__CPM_NO_G2601`.

## 2602 · Scene della vita
Città del club dietro il matrimonio in comune e in chiesa, la casa in città (slargo con parapetto e panchine al posto della via chiusa), la villa, e dalla finestra nel discorso del presidente.
Casa: 44,2 ms contro 43,4. Villa: 92,9 contro 89,8.
Fuori, d'accordo con chi ha fatto le scene: casa al mare, matrimonio al mare, nascita.
Rosso `__CPM_NO_G2602`.

«Il primo pallone» (giro 2575) riusa casa e villa: guardato, la villa mostra la citta', davanti al portone la camera la perde quando si avvicina.

## Guardiani
`citta-2508` (prova P per il pullman) e `citta-vita-2602` (quota di schermo della città misurata coi raggi, minimo 3%).
Verdi sul banco: citta-2508 per pullman, ufficio, casa e villa; citta-vita per comune e chiesa; memoria-2570, vita-2570, braccia-vita-2570, regia-2593, presidente-2588, pullman-1020, pullman-gente-2535, autista-2450, parata-bus-2625, mappa-unica.
Prima delle ultime unioni, non rifatti dopo: pullman-1029, 1180, 1315, 1361, 1362, 1401, pullman-tifo-1738, pullman-arrivo-2623.
Non girati qui: catena completa e partita-vera (il giro non tocca il motore).

## Due controlli corretti (il gioco andava bene)
- `pullman-gente-2535`: il braccio rosso si misurava prima dell'arrivo dell'autista (circa 16.000 triangoli in meno). Ora aspetta l'autista nei due bracci.
- `presidente-2588`: la prova torna indietro nelle settimane e la regia delle scene (giro 2593) vedeva una scena appena passata, quindi teneva fermo il conforto. Ora la prova azzera anche quella memoria, e conta le tele prima degli oggetti (il conto dura secondi e la scena poteva chiudersi intanto).

## Limiti
- Nelle scene della vita la città occupa una striscia a sinistra: dal 4,5% dello schermo (comune) al 10% (villa).
- In parallelo ad altri controlli `pullman-1020` e i tempi di `citta-vita-2602` possono uscire rossi per il carico; da soli sono verdi.

## Versione consegnata
Unita a main 7.999.715 e alle punte o36jtm 4e1f412b, knij7d 2e0bf2e3, fod1n8 448e014d, 2tedza ac15e13d.
Rifatti sulla versione unita alla 715: citta-2508 (pullman), citta-vita-2602, pullman-gente-2535, autista-2450, mappa-unica. Sulla stessa versione unita alla 714: presidente-2588 (8/8), vita-2570, memoria-2570, pullman-1020, parata-bus-2625.
Finestra del presidente: 84 chiamate e 136.591 triangoli nei due bracci; il tempo di disegno del banco qui non e' attendibile (0,6 ms) e non lo uso come prova.

## Dopo la 719: citta-2508 rosso su main (25/12 sera). Riparato il controllo, il gioco non cambia
- **Presentazione** (4,38 contro 3,66 Mpx): dal giro 2559 la serata di giorno ha la citta' vera (2048x352, 0,72 Mpx) al posto del paese dipinto (2048x256, 0,52). Il braccio rosso non rimetteva il paese, quindi il confronto era col vuoto. Peso vero in piu': 0,20 Mpx. Le tele della scena sono 4,38 Mpx, nel giro 2508 erano 5,49. Ora il margine conta il paese sostituito.
- **Autografi e presidente**: sotto il velo nero d'apertura (giri 2052 e 2716) i disegni sono sospesi; il controllo a volte misurava li' (0,5 ms, conti di un disegno di prima). Ora aspetta che il velo si alzi e usa una camera sua.
- **Parata (anche Juve)**: folla e accessori cambiano dettaglio da soli, fino a 6.500 triangoli fra due corse uguali contro un margine di circa 6.000. Ora li' si giudica la sola citta', accesa e spenta nello stesso istante: 96 triangoli, 1 chiamata. Il rosso visto dal treno non si e' riprodotto qui: questa e' la causa probabile, non confermata.
- **27 club francesi rinominati** (ramo della 720, 5e8eb9c4): tutti con la loro citta'. La citta' si trova dall'id, che non cambia.
