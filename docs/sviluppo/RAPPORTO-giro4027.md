# Giro 4027 · PO-4254 — «Chi ritrovi» in ogni partita

Antonio, 31/12: «anche nelle altre partita, sarebbe carino sapere chi sono gli ex compagni o mister che affronta l'eroe».

## Cosa cambia
- Prepartita (campionato, coppe, Europa, Nazionale): sotto la sfida il riquadro «Chi ritrovi» con volto, nome e legame di uno o due ex, e gli altri per nome. Su schermi bassi o col testo grande diventa una riga sola coi nomi.
- Home: una riga «Ritrovi …» sulla prossima gara, al posto della vecchia riga sull'ex compagno ceduto.
- Compare solo se c'è qualcuno. Nessuna scena, nessun tocco in più. La riga «Il ritorno da ex» si accorcia per non dire due volte il club.
- L'ex mister: chi era in panchina quando sei andato via resta lì 1-3 stagioni; chi era stato cambiato trova un altro club dello stesso campionato. Formazioni, offerte e firma leggono lo stesso nome (`coachDiClub23`).

## Come
`ritrovi4027(p, opp)` (src/09) dà mister, compagni ceduti (`exCompagni437`), giocatori della rosa avversaria di oggi che c'erano già nelle tue stagioni lì. `exMister4027`/`misterDiClub4027` (src/08) leggono `coachHistory`; nei salvataggi vecchi il club mancante si ricava da `history` solo se non c'è dubbio, altrimenti quel mister non compare. Niente campi nuovi, nessun cambio alla versione dei salvataggi.
Corretto un legame falso già in gioco: `convocati3243` contava come compagni della prima squadra quelli delle stagioni in Primavera.

Rosso `__CPM_NO_G4027`. Guardiano `npm run ritrovi-4027`: ex club, ex mister in un altro club, vecchio salvataggio, nessuno, Primavera; misure a 384x758, 360x640, 360x640 col testo +30 %, 1280x800; più il rosso.

## Guardiani adeguati
- `mister-215`: non conta come omonimo l'ex mister che allena davvero quel club.
- `compagni-437`: accetta la riga nuova della Home al posto di quella vecchia.

## Controlli
Verdi prima dell'unione con la 838: ritrovi-4027, mister-215, compagni-437, esonero-1014, ridondanze-2554, prossima-1936, prepartita-1256, design-system, compagni-nazionale-3243, ex-club-1017, passaggi-3816, lingua-3410, career-critical, save-compat, griglia-mobile, test:logic, mappa-unica, segui-4026 (casi E, C, Q).
Rigirati verdi dopo l'unione: ritrovi-4027, mappa-unica, test:logic, save-compat, lingua-3410, mister-215, career-critical, check-src.
Non girati: gate completo, partita-vera, telefono vero.

## Limite noto
Il compagno ceduto compare in «Chi ritrovi» ma non nella formazione avversaria (le formazioni non lo hanno mai schierato).
