# Giro 3043 · PO-3270 — la qualità torna su da sola

Richiesta: «spingi sulle ottimizzazioni» (Antonio 26/12). Il coordinatore chiede di verificare che la qualità si abbassi quando il telefono non regge **e che torni su**.

**Difetto.** Scendere funzionava (giro 1632: sotto 24 fps per due finestre → qualità ridotta; giro 499: sotto 22 fps → pubblico a sagome). Risalire no: il pubblico 3D perso una volta restava perso per sempre, gli effetti tornavano solo sopra i 45 fps. Una sola partita con il telefono caldo o altre app aperte bastava.

**Correzione (src/11).** Una partita giocata tutta in qualità ridotta, con almeno 3 finestre di 5 s e nessuna sotto 30 fps, conta come buona. Dopo 1 partita buona la successiva riparte piena, pubblico compreso. Se riscende, l'attesa raddoppia (2, 4, 8, 16 partite): un telefono che non regge non fa l'altalena. Una partita piena regolare azzera l'attesa. `?qualita=auto` cancella la memoria. Rosso `__CPM_NO_G3043`.

**Guardiano** `npm run qualita-3043` (solo node, 40 partite simulate su cinque telefoni): dopo una partita storta il telefono buono torna pieno alla seconda; quello debole riprova 6 volte in 40 partite; quello debolissimo mai. Col rosso il pubblico 3D non torna.

**Non confermato:** il comportamento su un telefono vero; le soglie di fps sono quelle dei giri 499 e 1632.
