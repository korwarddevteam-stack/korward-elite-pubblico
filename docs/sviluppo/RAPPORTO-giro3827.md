# Giri 3827, 3828, 3829 · PO-4054, 4055, 4056: volti, stoffa dei vestiti e arredo dietro la Home

Richiesta di Antonio del 29/12: «ora spingi sul gioco!» (velocita' dei passaggi fra le schermate). Solo prestazioni, niente cambia a vista.

**Misura di partenza** (gioco del sito `dist-web`, CPU x4, «Continua» da un salvataggio della settimana 12, 22 s osservati, profilo allineato con marcatore):
la Home si fermava piu' volte per 0,3-0,55 s mentre si preparavano le scene. Tre cause:
1. i volti (`_veste470`): il primo volto di ogni tipo faceva in un colpo solo anche i lavori che servono una volta sola (orlo, collo, ciocche, ricci);
2. la stoffa (`_trama573`): la maschera di mani e scarpe, un colpo di 0,25-0,46 s a persona;
3. l'arredo delle sale (`_unisci1772`): ogni mobile sciolto in triangoli e ricopiato numero per numero.

**Correzione**
- 3827 (`src/16`): `_pieno2090` e `_orlo2111` guardano solo i punti sul bordo che cresce; ogni lavoro da fare una volta e' un compito suo (`_prima3827`). Rosso `__CPM_NO_G3827`.
- 3828 (`src/12`): la maschera cede ogni 6 ms (lettura, triangoli, bordo allargato). Rosso `__CPM_NO_G3828`.
- 3829 (`src/16`): l'arredo sposta i punti veri una volta sola e li copia in tabelle gia' della misura giusta. Rosso `__CPM_NO_G3829`. Vale per tutte le scene che usano `_unisci1772`.

**Guardiani** (verde e rosso provati)
- `volti-3827`: volto piu' lento 35 ms contro 82; trame ciocche, ricci e orlo identiche, teste comuni identiche.
- `stoffa-3828`: passo piu' lungo 38 ms contro 228; 12 vestiti su 12 identici.
- `arredo-3829`: 0,25-0,31 volte il tempo di prima; 270.042 punti identici byte per byte.

**Prima e dopo** (`dist-web`, CPU x4, ordine rosso verde verde rosso, 6 aperture per parte, 24 s dopo «Continua», primi 1,5 s esclusi):

| | prima | dopo |
|---|---|---|
| fermi oltre 0,3 s per apertura | 10, 7, 6, 10, 3, 6 (media 7) | 3, 8, 4, 2, 2, 1 (media 3,3) |
| somma dei fermi oltre 0,15 s | 4,2-9,4 s (media 6,2) | 3,3-9,0 s (media 4,9) |

**Resta.** In un'apertura su 6 per parte si vede un fermo di 1,2-1,4 s fra 16 e 23 s. Col profilo e' risultato quasi tutto fuori dal codice del gioco
(voce «program» dentro il primo disegno di una scena, `_fette3441`): sul banco la scheda grafica e' simulata dal processore, quindi quanto pesi su un telefono non e' misurato.
I tempi sono del banco, non del telefono.

**Difetto mio trovato dalla catena e corretto prima della consegna.** Nella prima stesura del 3827 anche in partita ogni volto passava dalla coda (il lavoro sul colletto era contato per corpo e non per testa comune): `teste-502` trovava 6, 16, 44 e 45 volti su 73 al loro posto al fischio, contro 73 su 73 della 817. Ora in partita (`__CPM_IN_PARTITA923`) un volto pronto si mette subito e il colletto ha due tentativi per testa comune. Dopo: 73 su 73 in 4 sessioni su 4.

**Pagina di prova delle teste.** Dal giro 3791 (817) `tests/visual/teste-470.html` non trovava `_VESTE3791` (fuori dal pezzo TESTE470) e i guardiani che la usano restavano appesi (`ricci-2090` fermo 16 minuti, uguale sulla 817). Il gioco non era toccato. Ora la pagina la dichiara.
