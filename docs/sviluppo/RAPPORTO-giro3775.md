# Giro 3775 · PO-4002 — le sfide di inizio carriera fanno quello che dice il testo

Voce nuova: Correggere le regole e le barre delle sfide di inizio carriera.

## Misura (29/12, prima di toccare)
Lettura del codice (`CHALLENGES` in src/17, controllo a fine stagione e al ritiro in src/18) + 4 carriere simulate da 16-17 stagioni
(attaccante, partite simulate dal motore, senza allenamenti, partenza gia' da pro, contratto rinnovato dallo script).
Limite dichiarato: non dice come va con una persona che gioca davvero.

## Difetti corretti
- La Scalata: il controllo non aveva limite di stagione (un titolo della stagione 6 valeva) e contava la Primavera. Ora titolo da PRO
  (`season > u18Seasons`) entro la stagione 5; a fine stagione 5 senza titolo e' fallita.
- Scalata Rapida: contava i trofei da Primavera; col primo trofeo alla 4ª da pro restava sospesa fino al ritiro. Ora trofeo da pro nelle
  prime 3 stagioni; a fine 3ª senza trofeo e' fallita.
- Fedele per Sempre: scattava una stagione tardi (le stagioni del club si contano al passaggio, dopo il controllo). Ora conta anche la
  stagione che si chiude: completata alla fine della 5ª.
- Barre nel Profilo: Talento partiva al 70% e Sempreverde al 50% (valore/massimo da zero); ora partono da 50 OVR e da 17 anni e dicono
  «OVR 62 su 90», «18 anni su 34». Scalata e Scalata Rapida ora mostrano 1/1 solo col titolo/trofeo che serve (prima contavano ogni trofeo).
- Esito: notifica e Profilo dicono perche' la sfida e' persa (Scalata, Talento, Scalata Rapida).

## Non toccato (decide Antonio, chiesto dal coordinatore)
Soglie (Bomber 50 gol: massimo visto 36; Talento OVR 90: si chiude solo partendo da ~78), nomi, premio, sfida nella Home.

## Salvataggi
Nessun campo nuovo, nessun SAVE bump. Le sfide gia' completate o fallite non si rivalutano. Quelle aperte: Scalata (aperta solo entro la
stagione 5) invariata; Scalata Rapida sospesa dal vecchio difetto diventa fallita al prossimo fine stagione, come dice il testo.

## Guardiano
`npm run sfide-3775` (11 casi sulle regole con giocatori sintetici + 2 barre nel Profilo). Rosso `CPM_ROSSO3775=1` (= `__CPM_NO_G3775`,
regole e barre di prima): ogni caso-difetto deve vederlo, i 4 casi di controllo restano verdi (uscita 1). Misurato: verde 13/13, rosso 9 difetti visti + 4 controlli verdi.
Riga aggiunta in MAPPA (src/17 e src/18) in ci-runner.mjs.

## Controlli girati
test:logic verde · save-compat 15/15 · mappa-unica verde. career-critical 13/13 passi verdi. Non girati: gate completo, partita-vera
(non tocca motore ne' partita): le prove lunghe restano al treno.

## Seconda parte (scelte di Antonio 29/12: «Riduci pure le sfide ma devono essere molto sensate, coerenti ed interessanti» · «Fai tu»)
Misura: 11 carriere simulate (attaccanti, club di prestigio 62-92, OVR di partenza 55-78, 9-17 stagioni). Massimo di gol a stagione 36;
OVR 85 entro i 25 anni in 2 carriere su 11 (partendo da 74 e 78); Fedele chiusa da 4 carriere su 4 senza fare nulla; Sempreverde = 17 stagioni.
- Si scelgono 5 sfide, una per asse: **Campione in 5 anni** (ex La Scalata) · **Bomber Puro 35 gol** (era 50) · **Talento Puro OVR 85** (era 90,
  testo «Porta il tuo livello (OVR) a 85 prima dei 26 anni») · **Centurione** · **Assist Machine 60** (era 75).
- Tolte dalla SCELTA ma non dal gioco (`ritirata:true`): Fedele per Sempre, Sempreverde, Scalata Rapida (stessa idea di Campione in 5 anni).
  I salvataggi che le hanno le continuano con le regole di sempre. Le soglie scendono soltanto: nessuna sfida aperta peggiora.
- Non fatti (rimandati dal coordinatore a dopo la richiesta a Google): premio vero e sfida nella Home.
- Guardiano `npm run sfide-3775b` (elenco scelta, tre ritirate ancora nel gioco, soglie), rosso `CPM_ROSSO3775B=1` (= `__CPM_NO_G3775B`):
  difetti visti, controlli verdi. `decisioni-50` aggiornato (il giocatore della prova ora e' da pro, come chiede la nuova regola).
- Controlli: test:logic 81/81 · career-critical · difetti-373 verde (9/9) · mappa-unica · sfide-3775 e 3775b verdi. Non girati: gate completo, partita-vera.
