# Giro 3842 · PO-4069 · Ingresso in campo: chi è fuori dallo schermo non si anima

**Richiesta (coordinatore, 30/12):** dopo il fermo dell'ingresso, pioggia e inizio partita.

## Cosa è stato misurato (banco, percorso vero, save-1541, partita con la pioggia)
- **Pioggia:** nessun fermo isolato dopo il primo fotogramma; un fotogramma dell'ingresso dura 365 ms con gocce e riflesso, 362 senza. Niente da correggere.
- **Inizio partita:** un compito da 0,3-0,4 s circa 1 s dopo il fischio (il cambio della folla in sagome, giro 3081: succede sui telefoni lenti e si
  ricorda, voluto) e il primo fotogramma del primo highlight, 0,35 s contro 0,2 degli altri. A CPU x4 quest'ultimo è di 0,7 s. Lasciati.
- **Ingresso:** il processore lavora circa 49 ms a fotogramma contro 23 in un highlight. Circa un terzo sono i 22 bambini, animati anche fuori dal quadro.

## Correzione (src/12)
Il bambino che non tocca il quadro (sfera di 2 u) si spegne e mette da parte il tempo della sua animazione. Il controllo si rifà appena prima del disegno,
a camera decisa: chi rientra si mette in posa in quello stesso fotogramma. Nessuna modifica a chi si vede. Rosso `__CPM_NO_G3842`.
Sul banco con `cpmtest=1` è spento, perché i guardiani misurano la fila intera; `__CPM_SI3842` lo accende.

## Misure
Lavoro del ciclo 3D per fotogramma, CPU x1, 8-13 s dopo il tocco, 3 prove per braccio: senza 43,7 · 51,0 · 51,3 ms; con 39,2 · 42,2 · 34,0 ms
(media 48,7 → 38,5). Sul banco la durata totale del fotogramma non cambia, perché lì comanda la scheda grafica simulata: il guadagno vale dove il limite è il processore.

## Guardiano
`npm run bimbi-quadro-3842` (verde + rosso): 45 fotogrammi, proietta ogni bambino con la camera del disegno. Mancati nel quadro 0 su 571, spenti fuori quadro 23%;
col rosso 0% spenti. Riga di src/12-13 della MAPPA.

## Controlli
15 su 15 verdi: mappa-unica, bimbi-quadro-3842, bimbi-prova-3841, bimbi-pronti-3184, bimbi-saltati-3057, viso-bimbi-3784, ingresso-2149, fila-227, bambini-294,
ingresso-3283, ingresso-fluido-2283, fluidita-1331, montaggio-3587, nascosti-2920, partita-vera. Non girati: gate completo, carriera, memoria-2483, catena notte.

## Dopo il 3842: guardati e lasciati (nessun numero usato)
- **Primo highlight 3D:** nessun programma nuovo all'apertura. Fotogramma d'apertura 0,3 s (CPU x1) e 1,0 s (x4), di cui 0,76 di processore sparsi: disegno 2D 0,11,
  render 0,08, targhette dei nomi 0,07, il resto sotto 0,03 l'uno. Anticipare le targhette toglierebbe circa il 7%.
- **Pezzi disegnati nell'ingresso:** 389-401 a fotogramma contro circa 155 in un highlight. I bambini inquadrati sono 126 (14 x 9 pezzi). Unire i tre senza trama e i due
  occhi ne toglierebbe circa 42, stimati 1-2 ms su 43, con un materiale nuovo da preparare sotto l'attesa: non conviene.
