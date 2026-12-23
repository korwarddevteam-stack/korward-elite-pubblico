# Giro 1510 (PO-1732) — il «record di gol con il <club>» conta solo i gol con quella maglia

**Difetto (voce aperta del giro 1488).** A fine stagione, se batti il tuo record di gol in una stagione, il gioco scrive la memoria
`record_club` col club attuale; lo studio dell'avversario, prima di una gara contro quel club, dice «🏅 Hai segnato il record di gol
con il <club> (N in S.x)». Dal 7.293 una stagione giocata con due maglie tiene i gol tutti insieme (`p.goals`), quindi nella stagione
del trasferimento N contava anche i gol segnati col club lasciato.

**Correzione.** Al trasferimento la memoria `ex_club` porta `gPrima1510` (gol della stagione fin li'). `golColClub1510(p)` (src/17) toglie
quei gol nella stagione del trasferimento; un salvataggio vecchio senza il dato da' 0, quindi nessun «record col club» per quella stagione
(non si sa quanti fossero). Il record personale (`records.topSeasonGoals`) non cambia. Rosso `__CPM_NO_G1510` = come prima.

**Guardiano** `npm run testi-1510`: statico (scrittore ex_club + chiusura di stagione) e pagina: 14 gol, 9 col club lasciato → 5 e
«(5 in S.4)» nello studio dell'avversario; senza trasferimento 14; salvataggio vecchio 0. Rosso: 14.

**Prove.** testi-1510, test:logic, save-compat, career-critical: 0.
