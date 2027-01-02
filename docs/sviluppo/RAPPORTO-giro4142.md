# Giro 4142 · PO-4369 — l'azione continua dopo la respinta del portiere

Base: 7.999.861. Interruttore `__CPM_NO_G4142` = gioco di prima. Guardiano `npm run respinta-4142` (verde e rosso), confronto fra partite `npm run ribattute-uguali-4142`.

Richieste di Antonio (1/1/2027): «l'azione può continuare dopo la respinta del portiere … non deve mai dare la sensazione di un'azione mozzata» · «Niente, punteggio invariato» (scheda) · «Belle le respinte / ribattute» · «Le respinte / ribattute riusciamo a farle entrare?» · «Le respinte e ribattute non devono essere tutte uguali ovviamente» · «Fanne di più se possibile» · «Ok ribattute, post produzione inventane altre» (23:30 di Roma: le dieci del video sono approvate).

## Cosa c'è
- **Dopo la parata** (src/12 `_seguito4142`): otto seguiti. Il difensore spazza lungo, spazza alto, la mette in fallo laterale o esce palla al piede; il compagno ci arriva e calcia fuori; l'eroe ribatte alto, largo o sul palo (e dal palo un difensore rinvia). Cambiano anche forza e direzione del rimbalzo.
- **Gol sulla ribattuta** (src/12 `_golArma4142`, src/15 `_rib4142`): un gol **già deciso**, su tiro a terra da 72 a 90 di avanzamento e senza assist, in alcuni casi si vede come parata, rimbalzo e secondo tiro. Cinque tiri (traversa, angolo, primo palo, scavetto, teso), tre rimbalzi, cinque angoli, tre testi.
- **Mai due di fila uguali**: il seguito non si ripete fra gli ultimi quattro possibili e non tocca due volte di fila alla stessa persona; la combinazione del gol è diversa dalla precedente.
- La quota della formula passa da circa 1 gol su 8 a circa 1 su 5 fra quelli che possono esserlo. È la quota cercata, non contata su molte partite vere.
- Tutto è seminato sulla scena: nessun sorteggio nuovo, nessun campo nel salvataggio.

## Misure sul banco
- Partite intere con la funzione accesa e spenta: 5 su 5 identiche (3-2, 3-0, 0-4, 2-1, 1-0) per punteggio, gol e azioni dell'eroe; 2 ribattute e 3 seguiti dopo la parata; nessun errore di pagina.
- Calcio al piede: 0,38-0,85 u nell'istante del contatto.
- Otto parate forzate di fila: eroe alto, lungo, fallo, compagno largo, porta, eroe palo, lungo, alto.

## Limiti
- Il seguito parte solo quando il pallone respinto torna in campo; se il portiere lo tiene non cambia niente.
- Nel fallo laterale chi calcia può finire sul bordo del quadro nell'istante del contatto.
- Per dopo la produzione: ribattuta di testa, difensore che mura il secondo tiro, gol dopo il palo, angolo.

- Velocità (processore rallentato 6 volte, tre giri alternati): le funzioni nuove costano 0,2-0,3 ms a fotogramma su circa 130; il totale acceso e spento si sovrappone (gi2 107-133 contro 107-135, gi3 125-154 contro 122-131 ms).
- Memoria (memoria-vera-1840): dopo la prima e la seconda partita 145 e 159 MB, sulla 859 143 e 155 MB; il suo rosso «3 scene vive in campo» c'è uguale sulla 859.

## Camera
Il primo giro delle prove ha trovato un difetto vero: nel seguito la camera cambiava verso fino a 3 volte (parata-quadro-3731, gi61). Ora durante il seguito si sposta più piano e cambia lato solo se conviene davvero: al massimo 2, guardiano verde.

## Guardiani cambiati
- `respinta-1686`, `raccolta-1687` e `pallone-libero-2660` girano coi bracci senza 4142: giudicano chi si ferma sul pallone, che ora viene giocato di prima (lo giudica `respinta-4142`).

Effetto da sapere: quando il portiere respinge restando in piedi (gi10), prima andava lui sul pallone 4 volte su 4, ora 1 su 4: nelle altre lo gioca prima qualcuno.

## Rossi che non vengono da qui (provati sulla 859)
- `parata-vicina-2712`: rosso uguale sulla 859.
- `intorno-portiere-2725`, scena del pallone che rotola: a macchina carica balla anche sulla 859; a macchina libera 0 fotogrammi.
- `respinta-1275` (soglia 84): 83,9 e 90,2 sulla 859, 87,9 e 82,3 qui: balla da sola.
- `gol-subito-2121`: a volte il pallone non entra; la scena non passa da questo giro (gol subito, non parata).

## Voce nuova per il backlog
Dopo la produzione, «inventane altre» (Antonio, 1/1/2027): altri seguiti della respinta.
