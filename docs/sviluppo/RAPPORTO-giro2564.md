# Rapporto giri 2564-2566 · PO-2791-2793 — un club piccolo può diventare grande

Richiesta (25/12): «Deve anche essere possibile il sogno, ad esempio un club piccolo che diventa più prestigioso […] un club piccolo come
la Salernitana può diventare un top club a livello europeo.» `GAME_VERSION` e `docs/governo` non toccati (li scrive il treno).

## Com'era (misurato)
- Il prestigio cresceva solo in `clubPrestigeShifts`, letto da classifica e motore. Ambienti, ingaggi, offerte, obiettivi e avversari
  leggono `club.p`, fermo per sempre al valore di partenza (45 per FC Salernum).
- Il peso dell'eroe sulla crescita del club era zero: contavano solo i piazzamenti.
- I grandi club si gonfiavano senza tetto: un club da 90 con un campione arrivava a 140 su 100.

## Cosa cambia
1. **La crescita resta** (`consolida2564`, src/02): al cambio di stagione la parte intera passa in `player.forza2564` e diventa il prestigio
   vero del club in tutto il gioco; nello spostamento resta la frazione. Il totale non cambia. All'indietro al massimo 10 punti sotto l'albo.
2. **La stella che resta trascina** (`spintaStella2564`): fino a +4 a stagione, solo se gioca almeno 15 partite, segna o fa segnare ed è
   più forte del club; metà il primo anno, piena dal quarto. Zero se va via o se la squadra retrocede, metà se delude.
3. **Il tetto** del club dell'eroe sale anche con le stagioni fra le prime otto della massima divisione, non solo coi trofei; mai oltre 97.
   Nessun altro club oltre 99, e chi è già in alto sale più piano.
4. **Tifo, stadio e cassa**: superare le attese porta tifosi; quattro stagioni in crescita bastano per l'ampliamento; l'Europa porta soldi.
5. **Si vede**: quattro tappe (58, 68, 78, 88) nel diario, riga e progetto «La scalata» nella scheda Club, parole del procuratore a chi
   chiede di restare a vita, frase nella biografia finale. Nessuna finestra nuova. Chi ricade perde la tappa, e il diario lo dice.
6. Ambienti (sala stampa, spogliatoio, ufficio) seguono da soli: leggono `livello2413(player.club)`.

## Misure: 90 carriere da 15 stagioni su GitHub Actions, handler veri, l'eroe resta sempre nel club
| Eroe e club | Prima: arriva a 78 | Dopo: arriva a 78 | Stagione in cui ci arriva |
|---|---|---|---|
| Campione (valutazione 72→88), FC Salernum e FC Pisano | 1 su 12 | 12 su 12 | dalla 6ª alla 10ª |
| Forte (66→82), FC Salernum | 1 su 6 | 5 su 6 | dalla 10ª alla 15ª |
| Normale (62→74), FC Salernum | 0 su 6 | 0 su 6 (massimo 77) | mai |
| Campione (80→92) in un grande club | fermo a 140 | fermo a 97 | parte già in alto |

Media di tutti i club: da 61,7-62,4 a 61,5-62,4. Errori di pagina: 0.
«Dopo» è la versione consegnata (30 carriere, corsa 51788189639); le altre 60 sono prima e taratura intermedia (corsa 51787128544).

**Limite della misura**: la crescita dell'eroe è imposta dalla sonda e il contratto è rinnovato a mano. Quante carriere giocate davvero
arrivino a 82-88 restando in un club da 45 non è misurato: la rarità del sogno dipende da quello.

## Scelte prudenti
- Un salvataggio vecchio si converte al primo cambio di stagione; campi facoltativi, nessun cambio di `SAVE_VERSION`. La riga «salito da»
  parte dal valore d'albo del club, perché il prestigio all'arrivo non era salvato.
- Il club lasciato torna verso il suo livello del 5% a stagione, se non è nella lega dell'eroe.

## Controlli
Guardiano `npm run scalata-2564` (rosso `__CPM_NO_G2564`: 7 bocciature). Verdi: save-compat, salvataggi-1516, career-invariants, stab-nat-trigger,
  career-sim, tripath, career-critical, replay, test:logic, typing-shortcuts, design-system, griglia-mobile, testi-1665, testi-1786,
  testi-1852, club-337, coppa-662, coppe-1930, europa-530/717/722/725/763, trofei-721, cammini-950, mercato-2387, firma-2386, fine-2388,
  panchina-2385, vita-2384, cuore-2278, presidente-1008, offerte-1000, scelte-1518, rinnovo-1933, convocati-2461, fiducia-2099, svincolato-2100.
- `bilancio-310` riallineato: leggeva la crescita solo nello spostamento, ora legge il totale.
- `prestito-2383` riparato: un momento di carriera sorteggiato (`Math.random`) copriva il tasto in 5 giri su 13; ora 8 su 8.
- Trenino del giro su GitHub: nessun posto libero, **0 guardiani giudicati**. Gli altri li deve giocare il treno.
- `partita-vera`: verde (2 partite finite su 2, 12 bande). Gate completo delle scene non girato: nessuna scena 3D toccata.
