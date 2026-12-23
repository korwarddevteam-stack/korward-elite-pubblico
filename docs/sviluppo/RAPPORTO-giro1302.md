# Giro 1302 · PO-1529 — Il coro dei tifosi non copre i tasti «Statistiche / Pagelle»

**Difetto (censimento 1300).** Nel gioco fluido, a 360 px col testo al 130%, la pillola del coro (fascia del 20%, giro 7.532) cadeva sulla
riga dei tasti «Statistiche / Pagelle» e ne copriva le etichette per 2,8 s; col pannello aperto copriva anche la prima riga delle statistiche.

**Correzione (src/15, solo presentazione).** Al montaggio la pillola misura la striscia alta (striscia918) e le linguette (linguette918):
se ne tocca una, scende 6 px sotto le linguette (sul campo). Col pannello aperto si posa sotto la riga dei tasti, sopra le righe delle
statistiche, e non scende verso la cronaca (com661): resta valido l'invariante 7.532 «il coro non si accavalla con la cronaca». Negli
highlight, a 412 px e dove non tocca nulla, la pillola resta dov'era. Testi, durata e scelta dei cori invariati. Rosso `__CPM_NO_G1302`.

| 360x740, testo 130% | prima | dopo |
|---|---|---|
| pannello chiuso | coro 243-306 sopra i tasti 225-269 ✗ | coro 277-339 ✓ |
| pannello aperto | coro 239-302 sopra i tasti 233-278 ✗ | coro 285-347 ✓ |
| 412x915, 100% | 256-289, nessun contatto | invariato |

**Guardiano** `coro-1302` (partita del provino, coro acceso con `__CPM_HUD_FORCE`, pannello chiuso e aperto, due taglie, verde + rosso).
Girati: coro-1302 verde+rosso · hud-voci · cori-291 · test:logic 81/81 · design-system.
Foto: giri/giro1302/coro-prima-dopo.jpg.

**Visto e lasciato.** L'avviso «Nuove sfide da grande» (segnalato dalle schermate): misurato, dura 3,6 s, una volta sola, non blocca i tocchi.
Nell'introduzione di un highlight («Tocca per iniziare») il coro sta sopra il titolo della scena senza toccarlo: non cambiato.
