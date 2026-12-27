# Giro 3182 · PO-3409 — Nessun viso nero all'ingresso in campo

Antonio, 27/12: «Occhio ai volti neri all'ingresso in campo».

## Misure prima
- Ingresso di una notte europea, memoria dei volti vuota: 63 persone (squadre, bambini, arbitri, allenatori) × 25 istanti, da vicino. Nessun viso nero: chi non ha ancora il volto pronto mostra la faccia di riserva col colore di pelle giusto.
- Difetto provocato azzerando sulla scheda grafica le trame dei volti cotti (cio' che si legge quando il caricamento fallisce per memoria piena): 7 volti pronti su 63, 7 teste nere (luminanza 4-9, contro 70 e oltre).
- La difesa dei giri 520 e 590 ricarica la trama, ma a giri di 1,5 s con l'esito al giro dopo: per alcuni secondi la testa resta nera.

La causa sul telefono di Antonio **non e' confermata**: e' la strada piu' probabile, non una misura fatta li'.

## Correzione (src/16)
Lo decide il disegno, nello stesso fotogramma: dove la trama legge nero pieno si prova il livello intero e, se la trama e' tutta nera, si usa il colore di pelle e capelli della figurina. Ricci e ciocche col disegno mancante non si disegnano; faccia di riserva, bambini e braccia prendono la pelle media. Rosso `__CPM_NO_G3182`.

## Misure dopo
- Stesso guasto: 0 visi neri su 63, anche azzerando la pelle del pacchetto (viso piu' scuro 68-72, uguale a prima del guasto).
- Volti sani: con e senza la correzione, 0 punti diversi su tutti i 63 visi.
- Volti piccoli da telefono lento (256) e memoria su disco, di giorno: 0 visi neri.
- Non provati: telefono vero, scheda grafica vera, velocita' sul telefono.

## Unione con main 768
- Passo nello spogliatoio: valgono insieme il passo corto del 3108 e i passi verso il cerchio del 3181. Mani dell'eroe (3176) e applauso rifatto (3127) insieme. Zona mista: vale la misura del 3112.
- Trovato dopo l'unione: nell'applauso del 3127/3150 le dita delle due mani si intrecciavano (nocche a 4 cm). Ora 7 cm, palmi a contatto (src/12, `_applauso1712`, rosso `__CPM_NO_G3164`).
- `passo-ginocchio-3163`: il braccio rosso spegne anche il 3108, che nasconde meta' dello scatto. `volti-neri-515` e `volti-difesa-520`: il braccio rosso spegne anche il 3182, altrimenti la testa non diventa piu' nera.

## Guardiano
`npm run volti-neri-3182` (~2 min, i due bracci insieme): notte europea vera, tre foto da vicino di tutti i visi (sani, volti persi, tutto perso). Verde nessun viso sotto 30; rosso almeno 4 visi neri.
- `coppa-in-mano-1711`: palmi a contatto entro 9 cm (prima 6, che voleva le dita intrecciate; stessa soglia di applausi-3150).
