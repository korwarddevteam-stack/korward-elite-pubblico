# Giro 1600 — Offerta di prestito senza «hai superato il livello del tuo club»

Mandato del coordinatore (23/12 19:21 UTC): «niente "hai superato il livello del tuo club", ma il vantaggio reale (minuti,
esperienza). Solo testo.»

Riprodotto nel giro 1559 (sonda misura-mercato-1559, carriera Cittadino Lega B, 31 anni, OVR 73): «📩 FC Canario presenta
un'offerta ufficiale: hai superato il livello del tuo club.» per un prestito da riserva al 37% dei minuti.

Corretto: la riga del registro delle offerte «grandi» (src/18, `_bigMove`, due punti: passo settimana e settimana vissuta) passa da
`logOfferta1600` (src/06). Sul prestito dice i minuti stimati dell'offerta: dal 65% «minuti veri», dal 45% «spazio a
rotazione», sotto «pochi minuti … ma un'esperienza in un club più grande». Il club è davvero più grande: `_bigMove` vuole almeno
6 punti di prestigio in più. Il trasferimento definitivo resta com'era. Solo testo, nessuna regola toccata.

Guardiano: braccio C di `npm run mercato-1559`, verde; rosso `CPM_ROSSO=1` (arma anche `__CPM_NO_G1600`) → C rosso. test:logic verde.
