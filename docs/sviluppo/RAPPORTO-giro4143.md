# Giro 4143 · PO-4370 — Tifosi sugli spalti

Antonio 1/1/2027: «migliora la qualità grafica dei tifosi sugli spalti». Decisione sua delle 19:02: «Prima della produzione».

**Visto nelle foto.** Corpi 3D: busti a scatola, bavero bianco enorme, pelle di gesso e maglie rosate (colori dello schermo usati come luce).
Figure piatte (telefoni lenti): alone chiaro attorno, braccia dritte, niente vestiti diversi, niente ombra fra le file.

**Fatto** (solo `src/11`, rosso `__CPM_NO_G4143`): busto, spalle, collo e mascella nuovi; colori pieni, schiariti di notte; niente capelli biondi o rossi
sulla pelle scura; atlante delle figure piatte ridisegnato (`_tifoso4143`), maschera divisa per la trasparenza del bordo, gli otto vestiti e
l'ombra di fila dei corpi 3D. Stessi tifosi sugli stessi posti, stessi disegni.

**Misure.**
Seconda passata (richiesta del PO delle 19:18: «ancora di più senza creare problemi di prestazione»): viso in rilievo, bianco degli occhi, capelli di volume diverso, stemma e sponsor, risvolti, lacci, quadri, imbottitura sfumata. Tutti conti nel colore. Da lontano (figura sotto ~45 punti) si disegna un tratto più corto dello stesso indice (`lod41`).

Misure (prima → dopo, banco):
- saturazione delle maglie 0,557 → 0,69 (3D), 0,543 → 0,69 (sagome); fili chiari attorno alle sagome 30,6 → 25,2 per mille
- disegni uguali (69 gradinata, 75 tribuna). Triangoli della scena: gioco 255.582 → 257.268, tribuna 255.252 → 244.308, primo piano degli spalti (non è una vista di gioco) 134.294 → 177.674; sagome invariati
- corpo intero da vicino 77 → 107 triangoli per tifoso
- telefono lento imitato (CPU ×6, qualità ridotta, sagome, 2 coppie, sito compilato), fps prima/dopo: preparazione 9,4/10,1 e 9,9/10,1 · scelta 10,1/10,4 e 10,6/11,1 · calcio 9,1/9,3 e 10,3/10,3 · esito 9,8/10,2 e 10,7/10,3
- memoria (misurata sulla prima stesura): heap 113 = 113 MB, texture 101,1 = 101,1 MB. Atlante delle sagome: circa +0,1 s una volta per sessione sul telefono lento
- NON misurato: il costo del colore sulla scheda grafica di un telefono vero (il banco non ne ha una)

Controlli: verdi tifosi-4143 (rosso provato), sagome-2706, tifosi-giusti-2704, tifosi-3907, tifosi-serata-4036, folla-2d-3081, folla-499, coreo-nuove-4125, parata-gente-2534 (al secondo giro), mappa-unica.
Rossi già sulla base: pullman-gente-2535 (+123.133 triangoli sulla base, corpi da giocatore, non toccati), viso-2536 (48,6 contro 32,6 sulla base), folla-1670 a cavallo della soglia (1,145-1,157 contro 1,15).
folla-1670 e viso-2536 girano ora col giro 4143 spento: giudicano solo il loro confronto storico; la folla nuova la giudica tifosi-4143.

**Guardiano** `npm run tifosi-4143` (riga `src/1[17]` della MAPPA), rosso `CPM_ROSSO=1`. `viso-2536` spegne il 4143 in tutti i bracci.
