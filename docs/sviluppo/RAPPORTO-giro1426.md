# Giro 1426 (PO-1653) — errori d'italiano nei testi composti a pezzi

Richiesta del coordinatore (23/12 01:45): «Mi manca la tua fisico» fa pensare ad altri errori; cercarli in tutti i testi composti
(articoli, preposizioni, genere e numero, «1 gol»/«2 gol», club/nazioni/competizioni con l'articolo giusto, segnaposti rimasti)
con i valori veri, e lasciare un controllo automatico.

## Strumento
`tests/visual/lib/testi-1426.mjs`: la pagina del banco tradotta con un passo di Babel in piu' che avvolge OGNI testo composto del
codice (template con `${}` e catene di `+` con testo) in un registratore: 8.466 punti nel codice, ciascuno col suo file:riga di
src/. Sopra ci girano carriere vere (sonda `misura-ripetizioni-1397.mjs` con `TOUT`) e partite vere (`misura-cronaca-1354.mjs`
con `MROOT`). Regole in `tests/visual/lib/lingua-1426.mjs` (solo errori certi: niente regole su «lo/gli» generici, che sono
anche pronomi).

## Misura (prima delle correzioni)
3 carriere × 3 stagioni (buona, male, panca) + 6 partite intere + lettura dei punti del codice che mettono un articolo davanti a
un nome di squadra, nazione o posto:
- «ultimo posto a **1 punti**», «con 1 punti», «(1 punti)», «6.1 (**1 gare**)» — notizie del campionato e pagella;
- «FC Nerazzurri **al 8°** posto», «**il 11°** posto» — classifiche e notizie (otto e undici vogliono «l'»);
- «Il mister ha deciso: **il dischetto restano** a …» (saga dei senatori, anche «la fascia restano»);
- «si gioca **contro Polonia**», «l'esordio contro Polonia», «Sconfitti in FINALE **da Francia**» — nazionali senza articolo;
- «**La prima maglia Italia**»;
- giornale locale in Nazionale: la squadra e' la nazione, e veniva «**il Italia** vince», «lacune difensive **del Italia**»; senza
  squadra il ripiego «la squadra» dava «**il la squadra**».
Cronaca delle partite: 3.530 testi composti, nessun errore. Club: lo stile della casa resta «il FC Sardo».

## Corretto (src/17 aiutanti, uso in src/03, 08, 09, 15, 16, 17, 18)
- `quanti1426(n,"punto","punti")`: singolare con 1 (punti, giornate, gare);
- `posto1426(n,prep)` / `alPosto1426`: «l'8°», «all'11°», «dell'8°»;
- «resta» col dischetto e con la fascia, «restano» solo con le punizioni;
- `artNaz1426(nome,prep)`: «contro la Francia», «dal Portogallo», «contro gli Stati Uniti», «dell'Italia» (22 punti del codice;
  i club restano come sono);
- `artClub1426(nome,prep)` + `cap1426`: nazione, club, ripiego gia' articolato («la squadra») e nome che comincia per vocale
  («dell'AT Manzanares») nel giornale locale e nelle notizie di classifica.
Rosso `__CPM_NO_G1426` (tutto come prima).

## Controllo automatico
`npm run lingua-1426` (~1 min): A) enumerazione coi valori veri — 32 nazionali e tutti i club con 8 preposizioni, posti 1-20,
numeri 0-3, le 8 doti, il giornale locale con squadra = ogni nazionale / tre club / nessuna, contro nazionali e club, vittoria /
pari / sconfitta, finale vinta, eliminazione ai rigori (22.233 testi); B) una stagione vera sulla pagina registrata (2.778 testi
composti + 2.114 righe a schermo). Verde: 0 errori. Rosso (`CPM_ROSSO1426=1`): 294 errori nell'enumerazione.
Anche: test:logic 81/81, save-compat PASS, audit-copyright OK, cronaca di 6 partite senza errori.

## Restano (non errori certi, non toccati)
- Altri punti del codice con «il ${...}» davanti a nomi di club non passano da `artClub1426`: con i 232 club «FC …» e i tre
  con nome proprio («Torino Athletic», «Manchester Rovers», «CF Madrid») escono giusti; solo «AT Manzanares» darebbe «il AT».
- Le carriere usate sono di attaccante italiano: testi di altri paesi (nazione dell'eroe diversa) visti solo nell'enumerazione.
