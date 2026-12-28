# Giro 3410 · PO-3637 — Versione inglese: meccanismo e dizionario (SPENTI)

**Richiesta (Antonio, 28/12 11:35):** «rilasciamo la traduzione in inglese ed aggiornamento schede alla richiesta di rilascio in produzione?» · scelta sulla scheda: insieme alla richiesta.

**Cosa cambia per chi gioca oggi:** niente. In italiano non si carica nessun file in più e nessuna funzione viene toccata. L'inglese si vede solo con `?lang=en`.

**Come funziona**
- `src/00-head.html` sceglie la lingua: `?lang=it|en` → scelta in Opzioni (`cpm-lingua`) → con `APERTA=true`, lingua del telefono, solo se non ci sono già carriere salvate.
- In inglese si carica `assets/lingua/en.js` (dizionario + motore, 16.722 messaggi, ~0,6 MB compressi). Il gioco ragiona e salva sempre in italiano: si traduce ciò che va a schermo, e chi rilegge il testo dal DOM riceve l'italiano.
- Nomi di club, persone, marchi e cori di curva non si traducono.
- `src/19`: scelta «Italiano / English» in Opzioni, visibile solo con `APERTA=true` o già in inglese. `src/01`, `11`, `18`: la «P» di pari nello schema V/P/S diventa «D» in inglese (in italiano resta «P»).

**Attrezzi**
- `node tools/lingua-build.mjs` rifà `en.js` da `tools/lingua/diz/*.json` (`--check` controlla). Le correzioni a mano stanno in `zz-correzioni.json`, che vince sugli altri file.
- `node tools/lingua-mancano.mjs` elenca le scritte italiane nuove non ancora tradotte (nell'elenco restano nomi propri e chiavi interne).

**Misure**
- Giocatore-robot su 9 salvataggi: 4.471 scritte diverse, 112 con parole italiane, in maggioranza nomi propri.
- Traduzione di una scritta: 0,017 ms di mediana, al massimo 7,6 ms (con tetto di prove, così una scritta lunghissima non ferma il gioco).
- Schermo 360×780 con testo grande +30%: gli stessi avvisi di taglio dell'italiano (sono titoli nascosti per la lettura vocale), nessuno in più.

**Guardiano:** `npm run lingua-3410` (verde + rosso, ~35 s per braccio), nella riga della MAPPA di `src/00-head.html`.

**Non provato:** telefono vero; partita intera con corpi 3D accesi in inglese; pagina `privacy.html` esterna (resta in italiano, dentro il gioco è tradotta); gate completo.

**Per accendere:** `APERTA=true` in `src/00-head.html`, poi `node tools/build-src.mjs`.

**Controlli girati sulla 788 unita (28/12):** check-src identico · lingua-3410 verde e rosso · mappa-unica · design-system, un-byte-3082, privacy-542, trenino-317 verdi (questi quattro prima dell'unione con la 788) · build web ok.
**righe-perse-3321:** rosso nel mio clone (58 righe), ma e' rosso anche su origin/main da solo (75): il clone e' parziale. Le uniche due righe di codice che questo giro toglie da src/ sono lo schema V/P/S in src/11 e src/18, modificate apposta. Da rifare sul clone completo del treno.

**Secondo giro di prove (28/12, provini e partita con corpi 3D accesi in inglese):** trovate e corrette le scritte che un componente restituisce come testo semplice (`EmoText`: nome della giocata, titolo dell'esito, umore della curva), che restavano in italiano: il motore ora copre anche `document.createTextNode`. Elenchi di nazioni, frasi tra virgolette dentro una frase, passaggi «per te», avviso di rinnovo. Dopo la correzione: 0 errori di pagina su tre partite-robot; restano in italiano nomi, marchi e cori. lingua-3410 rifatto: verde e rosso.
