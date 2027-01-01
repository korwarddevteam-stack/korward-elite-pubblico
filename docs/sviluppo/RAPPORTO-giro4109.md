# Giro 4109 · PO-4336 — Direttore sportivo e medico sociale con un ruolo vero

**Richiesta (Antonio, 1/1 01:15):** «il direttore sportivo o il direttore generale del club e il medico sociale sono un po' contorno,
una frase buttata lì senza senso. Diamogli un senso […] Che cosa fa? Che ruolo c'ha? A che serve? Rendiamolo umano e veritiero nel gioco.»
Regola del 1/1 01:11 e 01:23: le cose semplici subito, le complicate dopo la produzione. Nessuna regola di contratti, mercato o infortuni cambiata.

## Censimento (prima)
- Direttore sportivo: 7 punti. Un cognome in sede («Direttore sportivo X, medico sociale dottor Y»), la convocazione dopo un rosso
  (src/18, già legata a un fatto vero), e quattro eventi settimanali di solo testo in src/03, tre dei quali senza senso:
  «Report tecnico positivo del direttore sportivo» (il ds non scrive report tecnici); «vuole rinnovarti prima della finestra invernale»
  (usciva anche con quattro anni di contratto e nessun rinnovo seguiva); «Cambia il direttore sportivo» (la settimana dopo era la stessa
  persona). Al tavolo del rinnovo e sulle offerte non parlava nessuno del club.
- Medico: un cognome in sede, «il dottore» senza nome nei testi degli infortuni, «Il medico sociale» senza nome nella visita 3D, e la
  frase «Il medico sconsiglia il rientro anticipato» accanto alla percentuale di ricaduta.
- Chi fa già cosa: il presidente chiama per il rinnovo (giro 198), promette mercato (873) e pesa sulle trattative (1008); il mister decide
  chi gioca; il procuratore fa i tuoi interessi e tratta le offerte.

## Scelte
- **Una figura sola, il direttore sportivo.** Niente direttore generale: il lavoro di vertice (ambizioni, budget, promesse) nel gioco lo fa
  già il presidente; un terzo dirigente lo ripeterebbe.
- **Ruoli senza sovrapporsi:** il presidente chiama e promette; al tavolo siede il ds, che è anche la voce del club sulle offerte; il
  procuratore resta dalla tua parte.
- **Stessa persona per le carriere in corso:** il cognome viene dallo stesso seme del 7.30, si aggiungono nome e carattere.

## Cosa cambia (subito)
- `dsDelClub(club)` / `medicoDelClub(club)` in src/09: fonte unica, pura, derivata dal club (nessun campo salvato per la persona).
  Carattere del ds: «paterno» (ex giocatore, protegge i suoi), «diretto» (patti chiari), «manager» (progetto e numeri, dà del lei).
- Al rinnovo: «Al tavolo: il direttore sportivo», nome e una o due battute dai fatti (ti aveva anticipato il rinnovo · rinnovo già rifiutato
  in questa stagione · 8+ gol su 10+ presenze · poche presenze dopo la settimana 20).
- Sulle offerte: il tuo ds dice che cosa ne pensa il club (prestito · in lista · ti aveva detto «intoccabile» · ultimo anno di contratto ·
  altrimenti secondo il carattere). Non c'è da svincolato, in prestito o in Primavera.
- Infortunio: il medico del club, col nome, dice la gravità, se siete alla fine e il rischio del rientro anticipato con la stessa
  percentuale del tasto «Forza il rientro» (oltre 55% · 40-55% · 20-40% · sotto 20%).
- Sede: chi sono e che cosa fanno; visita medica 3D: il nome del medico.
- Eventi: report → il ds guarda l'allenamento e parla col mister; «vuole rinnovarti» solo all'ultimo anno, fino alla settimana 24, e lo
  ricorda al tavolo (`p.dsMem`, campo pigro, nessun bump del salvataggio); «intoccabile» solo da professionista in rosa, e lo ricorda sulle
  offerte; «Cambia il direttore sportivo» tolto.
- 32 frasi in inglese in zz-correzioni.json.

## Controlli
`npm run ds-medico-4109` (nuovo, verde + rosso `__CPM_NO_G4109`: rosso riproduce B C D E) · design-system · test:logic · save-compat 15/15 ·
career-critical · griglia-mobile (14 schermate × 5 larghezze) · presidente-1008 verde e rosso · lingua-3410 verde e rosso.
Non girati: gate completo, partita-vera (nessun file di partita toccato). Foto 360/412 (e 412 in inglese): /mnt/project-files/giri/4109/.
Non fotografati: riga «In sede» e nome nella visita 3D.

## Dopo la produzione (progetto, non fatto)
1. Volto 3D del ds nel colloquio del rinnovo e nell'arrivo al club (corpi esistenti, scelti di bell'aspetto).
2. Cambio vero del ds (nuova persona, nuovo carattere) legato a un fatto: retrocessione, nuovo presidente.
3. Il ds ricorda anche le tue risposte: offerta rifiutata, richiesta di cessione, rinnovo firmato al primo colpo; e una promessa sua
   (es. «a gennaio prendiamo un terzino») con esito, come le promesse del presidente.
4. Il ds nei prestiti in corso: una telefonata a metà prestito coi tuoi numeri veri.
5. Medico: la medica o il medico variabile, nomi nei testi delle settimane di cura («il dottore» → nome), consiglio sul carico
   settimanale quando la fatica è alta (solo consiglio, nessuna regola nuova).
6. Racconto dell'arrivo nel club nuovo con il ds che accoglie (era del thread «Raccontare l'arrivo nel club nuovo», passato a dopo):
   usare `dsDelClub`.
