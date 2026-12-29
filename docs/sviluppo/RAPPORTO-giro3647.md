# Giro 3647 (PO-3874) · Mentre l'eroe rientra e calcia nessun compagno gli passa dentro

**Richiesta** (Antonio, riportata dal coordinatore il 27/12): «gli highlights secondo me sono ancora migliorabili, i tiri, colpi di testa ecc possono diventare ancora più naturali».

**Difetto.** Partita vera, seme 573 hl 3 («Rientra e tira»): un compagno arrivava addosso all'eroe proprio nel mezzo secondo di caricamento del tiro (0,95-1,18 u fra i corpi disegnati).

**Causa.** La regola 3402 (il compagno cede la strada) si spegneva appena finiva la corsa preparata, prima del calcio; partiva a 4,5 u, troppo tardi per chi sta davanti; e il lato era scelto dalla posizione, anche contro la direzione in cui il compagno stava gia' andando.

**Correzione** (`src/12`, blocco 3255, rosso `__CPM_NO_G3647`). La regola resta accesa finche' il pallone e' al piede, sulla direzione dell'ultima corsa; guarda da 7 u; chi e' quasi sulla linea si scosta dalla parte in cui gia' va.

**Misura.** Distanza minima eroe-compagno fra 1,4 e 2,5 s: 2,77 u (prima 0,95-1,18). Riguardata anche con la camera del gioco.

**Guardiano.** `compagno-tiro-3647`, verde + rosso, 3 volte su 3.

**Verdi.** compagno-cede-3402, compagno-largo-3379, sterzata-pallone-3633, passaggio-piedi-3253, compagno-cross-3582, dopo-passaggio-3204, spazio-passaggio-3261, uno-due-1566, tocchi-corsa-3200, finta-passi-3485, cross-incontro-3581, fascia-dietro-3157, dribbling-perso-3251, gamba-passaggio-3295, finta-pallone-3486, mappa-unica, test:logic.

**Rossi già prima.** cross-corsa-3203 (gi165:1).

**Non girati.** Gate completo, partita-vera, career-critical.

**Adeguato.** largo-eroe-3255 era rosso dal giro 3630 (stesso esito sul commit c6570a591): sul seme 429, dopo il tiro murato, l'eroe ora rincorre chi raccoglie il pallone e nell'ultimo tratto gli arriva a 0,95-1 u di proposito. Fino al passo 170 il verde chiede ancora 1,1 u; solo nell'ultimo tratto 0,9. Rosso invariato (0,62).
