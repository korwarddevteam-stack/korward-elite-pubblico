# Giri 3118-3119 (PO-3345, PO-3346) — meno viso dell'eroe, contrasti e cross ben inquadrati

Richiesta di Antonio (27/12): «Spingi di più e non far vedere spesso il viso dell'eroe, cura le scene 3d». Solo correzioni: nessun momento nuovo, nessun secondo in più, probabilità e scelte non toccate.

## Metodo
Partite vere intere filmate a passo fisso (384x758), semi 394-404: 11 partite, 76 azioni guardate, in parte prima e in parte dopo le correzioni.

## 3118 — l'esultanza di un gol normale si vede larga (rosso `__CPM_NO_G3118`)
- Prima (semi 394-396, 18 azioni): eroe oltre il 20% del quadro per 0,78 s ad azione, oltre il 30% per 0,39 s. A ogni gol normale arrivava a metà dello schermo per 1,5-2,2 s.
- Dopo (stessi semi): 0,49 s e 0,15 s, stesse durate. Semi 402-404: 0,13 s e 0,07 s (azioni diverse, non confrontabili coi primi).
- Il primo highlight non conta più come momento speciale. Restano da vicino i rigori e le azioni offensive dall'80' con al massimo un gol di scarto (regola del 24/12).
- Nell'esultanza larga gli avversari a meno di 7 u dall'obiettivo non si disegnano: uno attraversava il quadro (seme 398).
- Guardiano `festa-larga-3118`: altezza massima 0,30-0,33 contro 0,49-0,55 del rosso.

## 3119 — contrasti e cross non guardano più il prato (rosso `__CPM_NO_G3119`)
- Nei duelli difensivi la camera guardava 24-35 gradi in giù per 0,4-1,4 s, con l'eroe fino a metà del bordo sinistro; nel cross sulla fascia (seme 402) 2,2 s.
- Ora la camera scende e, nei duelli, guarda fra eroe e pallone. Oltre 24 gradi: seme 402 cross 2,24 -> 0,83 s, seme 402 contrasto 0,56 -> 0,36 s, semi 394 e 400 nessun fotogramma.
- Resta uno stacco di pochi fotogrammi sul prato quando parte il finale di un fallo o di un contrasto (seme 402, seme 404).
- Guardiano `duello-quadro-3119`: quota della camera 5,2-5,4 contro 6,7-9,5 del rosso.

## Controlli riparati
- `mezza-via-2178`, `saltato-prato-2491`: girano coi giri nuovi spenti, giudicano solo il loro.
- `alta-2276`: il 2971 non disegnava il compagno provocato.
- `film-1700.mjs`: spegne di suo il 2986 (campo fra due momenti), che sposta le scene a seme noto. Tornano verdi `cross-camera-1261`, `saltato-fuga-2640`, `duello-davanti-2495`, `scambio-indietro-2742`, `spalle-tiro-2114`, `giro-cross-2277`.
- `finta-persa-2720`, `vita-2677`, `abbraccio-2676` tengono il 2986 acceso, com'erano tarati.

## Rossi che restano (non riparati)
- `tiro-compagno-2721`: verde a 0,64 invece di 0,90, identico coi due giri spenti. Da guardare: può essere un difetto vero.
- `coperto-2743`: il verde è a posto, il rosso separa solo a volte (0-1,0 su 0,5).
- `volo-lontano-2818`: il verde è a posto, il rosso dà 4 fotogrammi invece di 5. Non provato coi due giri spenti (la scena è una volée: il 3119 non agisce, il 3118 riguarda solo l'esultanza).
- `vita-2677` e `abbraccio-2676`: rossi sul braccio verde (posa dei corpi). Girano coi momenti che contano, dove i due giri non agiscono; non provati sulla base.

Non girati: gate completo, catena notte.
