# Giro 1632 — una qualità sola che si adatta al telefono

Richiesta (coordinatore 24/12 notte): verificare se il gioco ha già una qualità che si adatta al telefono; se no, farla in modo
semplice, senza salti visibili a metà azione, con un punto unico che i thread grafici possano usare per i loro effetti.

## Cosa c'era già
- risoluzione che scende a passi di 0,25 sui fotogrammi lenti e risale quando torna fluido (giro 547);
- folla 3D che diventa sagome dopo due finestre sotto 22 fps, ricordato fra le partite (giro 499);
- corpo dell'eroe più leggero sui dispositivi piccoli o con ≤ 4 GB (giro 233);
- ombre semplici sul telefono.
Mancava un punto per gli effetti nuovi: ogni effetto avrebbe dovuto inventarsi il suo.

## Cosa ho fatto (src/11, due chiamate in src/12)
`effetto1632('caro')` → `true` disegna l'effetto, `false` lo lascia spento. Due livelli, `piena` e `ridotta`.
- Si parte da `piena`. Si contano gli fps dei soli fotogrammi disegnati negli highlight, finestre di 5 s (la prima di ogni partita
  si butta). Due finestre di fila sotto 24 fps → `ridotta`; in `ridotta`, tre finestre sopra 45 fps → torna `piena`.
- **Mai a metà azione:** il livello nuovo resta in attesa e si applica solo quando cambia l'azione (`hlSitKey` di LiveMatch:
  prossimo highlight o ritorno al gioco fluido) o alla partita dopo. La scelta si ricorda (`cpm-qualita-auto`).
- A mano: `?qualita=piena|ridotta` (si ricorda, niente automatico), `?qualita=auto` cancella.
- Banco: `__CPM_QUAL1632`, `__CPM_Q1632_ON`, `__CPM_Q1632_FPS`. Rosso `__CPM_NO_G1632` = sempre `piena`. Testimone `__CPM_Q1632`.
Nessun effetto esistente cambia: oggi nessuno chiama `effetto1632`, quindi l'immagine è identica su ogni telefono.

## Prova (`npm run qualita-1632`)
- A: a 15 fps il livello in attesa scende a `ridotta` mentre la scena in corso resta `piena`; al highlight dopo la scena è
  `ridotta` ed `effetto1632('caro')` è `false`, un cambio registrato.
- B: a 60 fps torna `piena` in attesa, la scena resta `ridotta` fino al highlight dopo.
- C: forzato `ridotta` senza automatico, 60 fps per 20 s: resta `ridotta`.
- Rosso `__CPM_NO_G1632`: a 15 fps resta `piena`. Verde e rosso passano.
- budget-1631 verde col codice nuovo (6 scene sotto i tetti).
Non confermato sul telefono.
