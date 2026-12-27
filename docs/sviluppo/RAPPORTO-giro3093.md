# Giri 3093-3094 · PO-3320, PO-3321 — il viso dell'eroe solo dove la notizia è lui

Richiesta di Antonio (27/12, 00:54): «Spingi di più e non far vedere spesso il viso dell'eroe, cura le scene 3d».

## Misura
Mezza stagione simulata (settimane 15-38, interfaccia nuova): il ritratto grande dell'eroe compariva in 18 finestre o momenti su 27. Ora 0 su 25.
Causa: `Quadro2797` e `Momento2794` usavano il viso dell'eroe ogni volta che la finestra non dichiarava un soggetto.

## 3093 · finestre e Home
- `Cosa2797` ha 20 disegni nuovi in codice (nessun file da scaricare). `cosa3093(testo)` sceglie luogo e cosa dalle parole della finestra (`TEMI3093`); `chi3093` mostra mister, procuratore o presidente se sono loro il soggetto.
- `quadro.testo` dà il testo da leggere, `quadro.eroe:true` tiene il viso (usato per il Giocatore del mese), `quadro.cosa` impone la cosa.
- Rosso `__CPM_NO_G3093`. Guardiano `viso-3093`: 231 finestre e momenti, viso 0, 27 cose diverse, 5 palloni di riserva.

## 3094 · fischio finale e primi passi
- `fine3094(d)`: viso con un gol, voto da 8 o serata grande; altrimenti scarpini (assist), sciarpa (vittoria), maglia (sconfitta), pallone (pari), lavagna (mai entrato).
- Offerte: il contratto con lo stemma del club toccato. Arrivo: la sua maglia. Provini 1 e 2: pallone o scarpini. Il viso resta in creazione, a provini finiti, nel profilo e a fine stagione.
- Rosso `__CPM_NO_G3094`. Guardiano `viso-3094`: 17 schermate, viso 6 (prima 17).

## Prove
Verdi: viso-3093 e viso-3094 (con rosso), fischio-2990 (braccio verde), primi-passi-3000 (384x758), quadro-2797, coerenza-2943, immagini-3088, presidente-3087, home-opening, giocatore-mese-1015, design-system, mappa-unica, test:logic, save-compat, career-critical (ultimo passo, estate-2692, rilanciato da solo).
Non girati: gate completo, partita-vera, ci-runner, telefono vero.
