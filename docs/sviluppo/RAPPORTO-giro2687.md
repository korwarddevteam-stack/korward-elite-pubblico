# Giro 2687 / PO-2914: pressing e chiamata oltre 5 u/s si fanno sullo scatto

**Difetto (residuo del 2617).** `pressing582` e `chiamata582` sono costruiti sulla corsetta. Il giro 2617 ne fa seguire la velocita', ma al tetto di passi (`_PASSI2208`, 5,6 passi/s) la corsetta copre circa 5,4 u/s. Sopra quella velocita' il piede strisciava ancora: pressing a 9-12 u/s nel seme 73, chiamata a 9,5 u/s nel seme 72.

**Correzione (src/12).**
- `_scatto2687(spr, root)` monta le stesse chiavi del gesto (`CHIAVI582`, con `_terra582` per il pressing e `_tieni1697` per la chiamata) sopra la clip dello scatto, ripetuta tre volte. Le clip si costruiscono una volta per clip dello scatto.
- `_scegliGesto23` sceglie questa variante quando il corpo corre oltre 5 u/s. La clip dello scatto si prende dal canale `_a._spr252` del corpo, e l'azione si crea sul corpo solo alla prima richiesta.
- Nel blocco del 2617, per queste clip: tre cicli invece di due, e la velocita' naturale e' quella della clip stessa (`_passoNaturale7` accetta ora una clip).
- Rosso `__CPM_NO_G2687`: si torna al gesto sulla corsetta del 2617.

**Guardiano** `npm run gambe-scatto-2687` (~10 min). Sono gli stessi film di gesto-corsa-2617, ma giudica solo i fotogrammi del gesto col corpo sopra 5 u/s (testimone `__CPM_G2617`, campi `n5`/`sc5`).

| scarto medio sopra 5 u/s | verde | rosso |
|---|---|---|
| totale | 0,00 u/s | 2,49 u/s |
| semi 72 · 73 · 62 | 0,00 · 0,00 · 0,00 | 2,22 · 5,05 · 1,35 |

⚠️ Lo scarto e' calcolato sulla velocita' naturale della clip (`_passoNaturale7` misura il piede d'appoggio della clip su un clone). Nel verde quindi vale zero per costruzione finche' il timeScale resta sotto il tetto di passi. Il controllo vero e' la prova del rosso, insieme alla foto. Seme 73, pressing a 11,5 u/s: timeScale 1,43, clip `pressing582s2687`, corpi in posa di corsa senza pose strane.

**Non regressione.** Verdi: chiamata-1697 (verde e rosso), compiti-2432, gesto-corsa-2617 (verde 0,18 contro rosso 8,41), mappa-unica.

**Video** `giri/giro2687/scatto-prima-dopo.mp4`: seme 73, 384×758, prima a sinistra.
