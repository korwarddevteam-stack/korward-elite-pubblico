# Giri 2576-2578 · PO-2803-2805 — Staff e investimenti in 3D

Parole di Antonio, 25/12 12:01: «prendo un preparatore più costoso, vuol dire che c'è uno staff dietro che verifica … tutti i valori fisici, cardiaci … o allenamenti particolari che fanno capire il valore di quella scelta. Oppure faccio un investimento e guadagno parecchio, o perdo, faccio vedere l'eroe che è felice o si dispera.»

## Cosa vede il giocatore
- **Preparatore** (tre livelli): da solo con la lavagna · con un operatore · con medico, analista, maschera e sensori. Sui pannelli i numeri veri dell'eroe.
- **Personal trainer** (tre livelli): scatti (copertone / paracadute), pallone (tecnica, passaggio, dribbling, tiro) o lavagna (mentalità, posizionamento), secondo il piano scelto.
- **Mental coach** (tre livelli): spogliatoio · studio · stanza col giardino.
- **Investimenti**: nel salotto di casa (tre case, secondo il conto), con l'importo vero della stagione chiusa. Due varianti per il guadagno e due per la perdita.

Quando: ingaggio o salita di livello dello staff, primo piano di ogni genere, esito forte degli investimenti (almeno +12% o −10%, e 1.000 €) nelle settimane 1-4 della stagione dopo. Regia comune 2593: mai due di fila, «Salta» sempre. Nessun campo obbligatorio nuovo nel salvataggio.

## Misure
- Viso dell'eroe a schermo contro il ritratto (`pelle-2576.mjs`, cinque carnagioni, quattro scene): distanza mediana 4,1-6,3 (limite usato al giro 2507: 9), tinta entro 2,2 gradi. Prima della taratura 6,5-10,5.
- Braccia (`braccia-2576.mjs`: ogni persona da tre lati, ogni mano da due). Trovati e corretti: dita della mano d'appoggio che bucavano tablet e cartellina; mani alla testa che non la toccavano (ora ci appoggiano e la seguono).
- 18-64 chiamate di disegno; contesto grafico chiuso all'uscita.
- Guardiano `staff-2576` (dall'Ufficio vero e dalla fine stagione), rosso `__CPM_NO_G2576`.

## Controlli giocati, verdi
staff-2576 (verde e rosso) · scelte-2569 · regia-2593 · funzioni-2467 · career-critical · tripath-chokepoint · save-compat · test:logic · design-system · mappa-unica. Tutti tranne staff-2576 sono stati giocati prima dell'ultima correzione delle mani, che tocca solo queste scene.

## Non controllato
Gate completo, partita-vera, un telefono vero. Su un telefono lento, se i volti non sono pronti entro 10 secondi la scena si apre col volto generico: è la regola comune di tutte le scene (giro 1029), sul banco carico succede.
