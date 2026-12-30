# Giro 3907 · PO-4134 — I tifosi dell'arrivo e della presentazione sono quelli della partita

Antonio 30/12: «Spettatori non conformi» (foto: arrivo a Manchester, mezzi busti quadrati e sedili bianchi vuoti) · «I tifosi devono essere uguali a quelli della partita.»

**Causa.** Prima di aprire la scena il gioco disegna un tifoso di prova; se la prova dà zero pixel ricostruiva lo stadio col pubblico dipinto di riserva. La schermata della foto è identica a quella ottenuta sul banco facendo fallire la prova. Perché fallisca su quel telefono NON è confermato: i sospetti sono le istanze non disegnate, l'atlante svuotato (già successo, giro 1083) e la lettura della scheda grafica che torna zero. La correzione copre tutti e tre.

**Correzione** (src/11, src/16; rosso `__CPM_NO_G3907`)
- La prova conta sulla scena vera: folla accesa contro folla spenta. Se la lettura è rotta (tutto nero) la folla resta.
- Se la folla non si vede: sagome della partita con l'atlante ridisegnato → la stessa folla senza istanze (`aIntera`, circa 8 MB) → solo per ultimi i dipinti.
- `index0AttributeName` sui materiali della folla (attributo 0 mai istanziato); atlante su tela tenuta in memoria.
- Tribune con la quota di maglie della curva (88%) nella serata e nell'arrivo, dove i tifosi sono tutti di casa.
- Solo arrivo e serata avevano i dipinti di riserva; parata e pullman no.

**Misure sul banco** (412, 69.789 spettatori scritti): 22.322 tifosi, riempimento 0,936 contro 0,94 richiesto. Disegno 253 ms (prima, dipinti, 141); senza istanze 213. A 360: 205 contro 117. Il banco non ha scheda grafica: **telefono vero non misurato**.

**Guardiano** `npm run tifosi-3907` (folla 3D · istanze non disegnate · lettura rotta · niente si disegna · rosso). Adattati: `presentazione-225` (braccio «ripiego»: dipinti solo col rosso) e il rosso di `presentazione-1313`.

**Controlli sul banco.** Verdi: tifosi-3907, presentazione-1313 (verde e rosso), presentazione-225 (verde, ripiego), presentazione-1758, presentazione-3773, serata-314, folla-499, folla-1312, folla-1670, tifosi-giusti-2704, tifosi-1904, mappa-unica. Rossi sugli stessi punti già rossi prima: presentazione-2559 A (numero di spettatori), arrivo-2560 A (prestito 47). Non girati: partita-vera e la mappa intera.

**Fluidità, telefono simulato (412, processore ×4, scheda grafica simulata via programma).** Lavoro del processore per immagine: prima 11,6-13,2 ms, dopo 13,9-14,2. Fotogrammi al secondo, dove comanda la scheda simulata: prima 6,5 e 5,6, dopo 3,7 e 3,5; **un'azione della partita sullo stesso banco 2,9**. Triangoli: prima 54 mila, dopo 159 mila, partita 298 mila. Tutti i tifosi in versione leggera (100% invece di 75%): 3,6 fotogrammi, nessun guadagno; perciò le file lontane restano come sono. Telefono vero non misurato.
