# Giro 1055 · PO-1258 · portale del tunnel nella parete della tribuna

Richiesta di Antonio: «Migliora esteticamente il tunnel» (seguito del giro 1048, che aveva rifatto soffietto, pensilina del borgo e vetro dell'arena).

**Cosa restava:** negli stadi con la tribuna a ridosso del campo (nessun tratto coperto, `_L <= 0,6`: inglese; anche gli stadi piccoli senza tipologia) la bocca era ancora tre blocchi pieni nel colore del club.

**Cosa cambia (src/11, `_parete1055`, rosso `__CPM_NO_G1055`):** strombatura in lamiera chiara sfumata che prosegue le pareti del corridoio del giro 411, zoccolo scuro e battiscopa a LED, architrave con luce in intradosso, cornice nel colore del club col bordo a LED, arco ribassato pieno, lunetta di vetro retroilluminato caldo con montanti a raggiera, piastra di fondo scura, zerbino di soglia con la riga del club. 24 mesh, nessuna texture.

**Vincoli misurati (testimone `__CPM_T1055`):** sotto 2,6 largo al massimo 3,10 (limite 3,16, tunnel-304) e mai più avanti della cornice di prima (pezzo più avanti a z -35,64, cornice vecchia a -35,625: il varco di tunnel-285 resta dov'era); alto 3,84 (limite 3,85); facce interne a 2,72 (corridoio 411 a 2,70).

**Foto (412×915, corpi accesi, notte e giorno):** `docs/sviluppo/foto-giro1055/portale-parete-prima-dopo.jpg` e `portale-parete-dettaglio.jpg`.

**Prove girate qui (stadio inglese):** tunnel-1055 verde (notte+giorno) e rosso ✓ · tunnel-285 verde (0 superfici nel varco, 0/517 celle) · tunnel-245 verde · tunnel-411 verde · tunnel-485 verde.
**Non girate qui (al trenino su Actions):** tunnel-304 (solo comunale, non toccato), tunnel-529, tunnel-1048 (stadi col soffietto, non toccati; misura-1048 restituisce in più `t1055`), memoria-938 (+24 mesh solo negli stadi a parete).
