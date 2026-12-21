# Giro 1107 (PO-1338) · niente colore dei capelli su mento e collo

Trovato con i primi piani delle teste (stessa sonda del giro 1105, sull'osso della testa) dopo le foto di tutte le scene fuori partita.

- Difetto: sotto la mascella e alla base del collo una macchia del colore dei capelli. Sui bambini biondi (ospedale, scuola) una chiazza gialla sotto il mento; sugli adulti scuri (autografi) una macchia nera a scalini che sembra sporco, non barba.
- Causa: le quattro mappe colorate dei capelli (`assets/hair-colors`, repo degli asset) colorano anche due chiazze sotto la mascella e una striscia sul davanti del collo. Nella trama del modello (HEAD del corpo) lì c'è pelle.
- Correzione (solo asset, repo `korward-elite-asset` commit 5fb67f5): nella zona davanti e sotto la bocca le mappe tengono la pelle della trama del modello, con il bordo sfumato. Stesse dimensioni (2048), webp a peso simile (±3 %), nessun codice, nessuna memoria o tempo in più.
- Guardiano `npm run mento-1107` (nel browser, sulle immagini che carica il gioco): quota dei texel della zona staccati dalla pelle. **Mappe nuove 0,0009** per tutti e 4 i colori; **mappe di prima 0,037-0,073**; rosso provocato (chiazza dipinta) 0,50. Soglie 0,02 / 0,05.
- Rigiocati: `capelli-1029` e `capelli-526` verdi.
- Foto: `mento-prima-dopo.png` (sopra prima, sotto dopo: autografi, ospedale, scuola).
- Visto e lasciato: i bambini hanno ancora volti e crani da giovani adulti (limite dei modelli, già noto: licenza).
