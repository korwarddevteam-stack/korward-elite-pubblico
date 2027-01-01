# Giro 4142 · PO-4369 — l'azione continua dopo la respinta del portiere

Base: 7.999.859. Interruttore `__CPM_NO_G4142` = gioco di prima. Guardiano `npm run respinta-4142` (verde e rosso), confronto fra partite `npm run ribattute-uguali-4142`.

Richieste di Antonio (1/1/2027): «l'azione può continuare dopo la respinta del portiere … non deve mai dare la sensazione di un'azione mozzata» · «Niente, punteggio invariato» (scheda) · «Belle le respinte / ribattute» · «Le respinte / ribattute riusciamo a farle entrare?» · «Le respinte e ribattute non devono essere tutte uguali ovviamente» · «Fanne di più se possibile».

## Cosa c'è
- **Dopo la parata** (src/12 `_seguito4142`): otto seguiti. Il difensore spazza lungo, spazza alto, la mette in fallo laterale o esce palla al piede; il compagno ci arriva e calcia fuori; l'eroe ribatte alto, largo o sul palo (e dal palo un difensore rinvia). Cambiano anche forza e direzione del rimbalzo.
- **Gol sulla ribattuta** (src/12 `_golArma4142`, src/15 `_rib4142`): un gol **già deciso**, su tiro a terra da 72 a 90 di avanzamento e senza assist, in alcuni casi si vede come parata, rimbalzo e secondo tiro. Cinque tiri (traversa, angolo, primo palo, scavetto, teso), tre rimbalzi, cinque angoli, tre testi.
- **Mai due di fila uguali**: il seguito non si ripete fra gli ultimi quattro possibili e non tocca due volte di fila alla stessa persona; la combinazione del gol è diversa dalla precedente.
- La quota della formula passa da circa 1 gol su 8 a circa 1 su 5 fra quelli che possono esserlo. È la quota cercata, non contata su molte partite vere.
- Tutto è seminato sulla scena: nessun sorteggio nuovo, nessun campo nel salvataggio.

## Misure sul banco
- Partite intere con la funzione accesa e spenta: 3 su 3 identiche (3-2, 3-0, 0-4) per punteggio, gol e azioni dell'eroe; 2 ribattute e 2 spazzate; nessun errore di pagina.
- Calcio al piede: 0,38-0,85 u nell'istante del contatto.
- Otto parate forzate di fila: eroe alto, lungo, fallo, compagno largo, porta, eroe palo, lungo, alto.

## Limiti
- Il seguito parte solo quando il pallone respinto torna in campo; se il portiere lo tiene non cambia niente.
- Nel fallo laterale chi calcia può finire sul bordo del quadro nell'istante del contatto.
- Per dopo la produzione: ribattuta di testa, difensore che mura il secondo tiro, gol dopo il palo, angolo.

- Velocità (processore rallentato 6 volte, tre giri alternati): le funzioni nuove costano 0,2-0,3 ms a fotogramma su circa 130; il totale acceso e spento si sovrappone (gi2 107-133 contro 107-135, gi3 125-154 contro 122-131 ms).
