# Giro 3194 (PO-3421): il riquadro «Momenti salienti» ad altezza fissa

Antonio, 28/12 03:11 di Roma: «Il box momenti salienti deve altezza fissa, con i testi più lunghi fa effetto scalino».

- **Misura prima.** Il riquadro cambiava altezza di 42 px a 360, 384 e 412 px, 76 px col testo grande del gioco, 174 px col testo del telefono al 200%.
- **Correzione (src/15).** Altezza fissa 72 px, 108 col testo grande (`alt3194`). Titolo e minuto sulla prima riga, sotto due righe già previste per il testo; un testo più lungo riduce il carattere finché entra (`testo3194`).
- **Misura dopo.** 0 px di spostamento di riquadro, campo e tasto «Torna al campo» in tutti e cinque i casi; nessun testo fuori.
- **Guardiano** `npm run fascia-3194`, rosso `__CPM_NO_G3194`.
