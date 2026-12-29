# Giro 3325 / PO-3552: l'abbraccio dello scambio di maglia più vivo

Richiesta (coordinatore, notte 29/12): rendere l'abbraccio più vivo, con avvicinamento, petto a contatto, pacche, peso che si sposta e distacco graduale con una mano sulla spalla.

## Cosa è stato provato e scartato
1. Braccia guidate dall'inizio alla fine: mani basse davanti al petto, arco attorno all'altro, presa più lunga, la destra che resta sulla spalla al distacco. I controlli erano verdi, ma il giudizio cieco ha preferito l'online: arrivo «a braccia basse, due corpi che si scontrano», distacco a mani molli.
2. Braccia che si aprono all'altezza del petto, tre pacche, mani che scivolano dalla spalla al gomito dell'altro. Di nuovo verde, e di nuovo perso nel giudizio cieco: nel distacco le braccia restano tese verso i gomiti per quattro o cinque fotogrammi («manichini»).
In tutti e due i casi l'arrivo e il distacco della clip si leggono come più umani. La diff del tentativo 1 è in /tmp (non conservata nel repo).

## Cosa resta
- Tre pacche da 6 cm (un quinto di secondo l'una, t 7,3-7,9), contro le due da 2,5 cm che nessuno dei due giudizi ha visto. Rosso `__CPM_NO_G3325` = pacche di prima.
- Verdi: abbraccio-3323 (+ rosso CPM_ROSSO=1), scambio-1025, scambio-1031, braccia-1580.
- Non girati: gate completo, partita-vera. Le pacche non hanno una voce in un guardiano (misurate solo sul filmato).

## 29/12 mattina: il braccio attraversa il corpo dell'altro
Antonio 29/12 08:16 UTC: «No, lo trovo addirittura peggirato», «Il braccio attraversa il corpo dell'altro».
- Misura (`tests/visual/misura-3325.mjs`, misuratore solo-collaudo `_pen3325` in src/12): per dieci punti lungo braccio e avambraccio, quanto il braccio entra nella pelle del busto dell'altro attorno allo scheletro (bacino-collo-testa e spalle). Una mano appoggiata sulla schiena legge 3-4 cm.
- Prima (online): il braccio destro sopra la spalla dell'altro entra 12-13 cm (avversario) e 7-10 cm (eroe), fra 7,4 e 8,05 s.
- Causa: all'arrivo il gomito era gia' puntato sopra la spalla dell'altro, e la mano saliva dritta davanti al suo viso.
- Correzione (sotto `__CPM_NO_G3325`): gomito piu' in fuori e piu' alto, mano piu' verso la spalla dell'altro; all'arrivo la mano passa di lato, poi sopra la spalla, e il gomito resta in fuori finche' non scavalca; l'avversario non arriva piu' un decimo dopo; pacche alzate di 1,5 cm invece di 5.
- Dopo: massimo 6,8 cm (avversario, 8,0 s), all'arrivo 5. Giudizio cieco solo su «un braccio entra nell'altro?»: l'online e' peggiore (braccio dentro mascella e collo dell'avversario all'arrivo e al distacco); resta in tutte e due il braccio crema dell'avversario appoggiato fondo sul fianco dell'eroe durante la stretta.
- Guardiano: abbraccio-3323 voce D (tetto 9 cm fra 6,8 e 8,6 s): verde 0,068, rosso `CPM_ROSSO=3325` 0,137 cade. Verdi anche scambio-1025, scambio-1031, braccia-1580.
- Filmato /mnt/project-files/giri/3323/abbraccio-braccio-prima-dopo.mp4.

## Voce nuova
Abbraccio dello scambio: petto a contatto, mezzo passo e peso che si sposta vanno fatti nelle CLIP, o con un'animazione delle gambe e del busto. Le sole braccia in IK non bastano: due tentativi persi.
