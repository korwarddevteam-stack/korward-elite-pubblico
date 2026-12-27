# Giro 3157 (PO-3384): nella discesa sulla fascia la camera resta dietro l'eroe

Richiesta di Antonio (27/12): «Spingi di più e non far vedere spesso il viso dell'eroe, cura le scene 3d».

Partite vere guardate: semi 411, 412 e 413 (16 azioni). Difetto uguale in tutte e tre le discese sulla fascia: alla scelta la camera correva al punto del cross prima dell'eroe, gli finiva a fianco e guardava il centrocampo vuoto e il suo viso, con la porta fuori; poi tornava indietro.

| Seme 412, prima dello stacco | Prima | Dopo |
|---|---|---|
| angolo massimo fra lo sguardo e la direzione della porta | 88 gradi | 41 gradi |
| quanto la camera sta dietro l'eroe, al minimo | 0,3 u | 8,6 u |

- Codice: `src/12-three-match-view.jsx`, regia della scena larga di cross (giro 364): il perno precede l'eroe di 5 u, di più quando manca poco al cross. Rosso `__CPM_NO_G3157`.
- Durata, probabilità di riuscita e disegno per fotogramma non cambiano.
- Guardiano: `npm run fascia-dietro-3157` (partita vera, due bracci, circa 2 minuti).
- `fasce-364`, braccio verde con la taratura finale: 3 giri verdi su 4. Quello rosso: un cross col ricevente nel quadro per il 50% del volo (soglia 60%), al 100% negli altri tre giri. La prova gira a tempo reale su grafica software: causa non confermata. Il suo braccio rosso non è stato completato (tempo scaduto).
- Non girati: gate completo e catena della notte.
