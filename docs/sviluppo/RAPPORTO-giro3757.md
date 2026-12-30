# Giro 3757 · PO-3984 — Opzioni più semplici

**Richiesta (Antonio, 29/12):** «il menù opzioni miglioralo, rendilo più semplice ed intuitivo».

**Prima (giro 3005):** una pagina sola lunga quasi tre schermi, con salvataggio, guida, lettura, sei volumi con interruttore, prestazioni e privacy uno sotto l'altro.

**Adesso (nel filo)**
- Prima pagina: Sostieni / Problemi e idee, poi i tre comandi più usati (Suono, Grandezza del testo, Salva la carriera), cinque voci, «Torna al menu principale» e la versione.
- Cinque pagine brevi: Volumi e vibrazione · Ritmo e animazioni · Rivedi le spiegazioni · Copia la carriera · Privacy e prestazioni. «‹», Esc e l'Indietro del telefono tornano alla prima; «×» chiude.
- Un cursore per ogni volume, senza interruttore accanto: a zero la voce è spenta, muoverlo la riaccende (e toglie il silenzio generale).
- Gli interruttori si toccano su tutta la riga.
- Nessuna opzione tolta, stesse preferenze salvate di prima.
- Prima della carriera compaiono solo le voci che servono (niente salvataggio, guida, copia).

**Codice:** `src/19` (`Opzioni3757`, `Audio3757`, `Ritmo3757`, `Leva3757`, `Scelte3757`, `Lista3757`), `src/11` (`Testa2940`: `onBack`). Una voce nuova va dentro la pagina del suo argomento, mai nella prima. Ritirata: `window.__CPM_NO_G3757`. Traduzioni inglesi in `zz-correzioni.json`.

**Misure:** a 412×915 la prima pagina sta intera in uno schermo (741 su 741); a 384×758 le cinque voci si vedono subito (fino a 727 su 758), «Torna al menu» e versione con un piccolo scorrimento; a 360×640 col testo al massimo i tre comandi rapidi si vedono subito, il resto scorre.

**Guardiano:** `npm run opzioni-3757` (verde + rosso, tre formati; prova suono, testo, salvataggio, volumi, ritmo, Indietro). `opzioni-3005` ora giudica solo Adesso e la presenza dei due servizi in Opzioni.

**Controlli:** verdi opzioni-3757, opzioni-3005, indietro-2797, collaudo-471, misura-1250, privacy-134, guida-922, riduci-909, accessibilita-234, coerenza-235, testo-2656, volume-921, tema-unico, design-system, mappa-unica, lingua-3410, griglia-mobile, test:logic, save-compat, typing-shortcuts, career-critical (spezzato in due: il tetto di 7 minuti ha tagliato il braccio rosso di estate-2692, rifatto da solo). Rossi già presenti nel treno grande su main e non di questo giro: coerenza-2943 (emoji in src/15:104) e ridondanze-2641 (scene 3D). Non girati: gate completo, partita-vera (nessuna modifica alla partita), sentinelle.
