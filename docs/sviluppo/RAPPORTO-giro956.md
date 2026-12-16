# Rapporto giro 956 — rossi della mappa (corsa 49659743525, d44c560)

**Esito della corsa:** 783 guardiani, 620 verdi, 122 rossi (104 rossi nuovi, 18 non giudicati), parti 60/60. L'elenco è in `docs/governo/BLOCCO-RILASCI.json` (scritto dal treno). Log e artifact non sono leggibili dalla sessione (host bloccato), quindi i rossi si diagnosticano rigirandoli qui, uno alla volta.

## Riparati (controlli fragili o dati del controllo non aggiornati), verdi sul banco
- `crediti-254`: tre cause. (1) il documento dei crediti ha una riga nuova (inno, giro 1010) che l'elenco ordinato del guardiano non conosceva; (2) il gioco non mostrava quella voce nella schermata Crediti: **difetto vero, corretto** in src/17 (voce «Aeitian National Anthem», CC0, Spring); (3) il cercatore del tasto «Nuova carriera» pretendeva il testo nudo, ma il tasto ora porta icona e freccia.
- `chip-269`: l'«ostacolo» era lo stadio disegnato della testata, `svg` con `aria-hidden="true"` (decorazione). Non conta più come contenuto. Braccio rosso `CPM_ROSSO=1` ancora rosso (1018 px²).

Non ho abbassato nessuna soglia.

## Ancora da fare (non diagnosticati): 120 guardiani
Il lavoro è metodico ma lungo (circa 40 s-30 min ciascuno). Non posso confermare quali siano difetti del gioco finché non li rigiro. Famiglie sospette di essere ambientali sul runner pubblico (modelli 3D arrivano dal privato): audio-*, controlli-lunghi-*, tutti i GLB.
