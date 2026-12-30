# Giro 3833 (PO-4060) — Chi e' sulla strada di un compagno che scappa si allarga

**Richiesta** (Antonio): «cura le scene 3d».

**Difetto.** Partita vera, seme 637 hl 2 «Chiusura immediata» persa: Pearce scappa col pallone, il compagno Lane gli torna incontro e i due corrono uno dentro l'altro accanto all'eroe.

**Causa.** Lane finiva davanti alla coppia Pearce + eroe. Le spinte che tengono lontani i corpi vanno dal centro in fuori: lo trascinavano nel verso della corsa. Intanto il suo punto di formazione lo richiamava verso la coppia. Il difetto esce in circa meta' delle prove, secondo da dove parte Lane.

**Correzione** (`src/12`, blocco 3539). L'avversario che sta sulla strada di chi scappa tiene 3 u di lato dalla coppia, dalla parte in cui gia' sta, finche' non sono passati; poi torna al suo compito. Rosso `__CPM_NO_G3833`. Esito e durata uguali.

**Provato e scartato.** Spinta solo di fianco, e spinta calcolata sulla coppia: restavano prove con i corpi a meno di 1 u.

**Misura.** Distanza minima fra i due: da 0,65-0,9 u a 1,8-4,7 u (sette prove). Scena riguardata con la camera vera, due film.

**Guardiano.** `npm run strada-libera-3833` (60-300 s: il braccio rosso si ripete fino a 5 volte, dichiarato).

**Verdi.** strada-libera-3833, rincorsa-corpo-3539, rincorsa-lunga-3580, compagno-duello-3723, ladro-continua-3673, compagno-largo-3766, battuto-largo-3540, vinto-libero-3724, perso-subito-3422, ladro-pronto-3579, ladro-scappa-3483, finta-reagisce-3420, scatti-2212, mappa-unica, test:logic.

**Non girati.** Gate completo, partita-vera, career-critical.
