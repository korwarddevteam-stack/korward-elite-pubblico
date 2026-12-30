# Giro 3795 / PO-4022: chi e' in panchina ritrova la partita dov'era

**Difetto (riprodotto).** L'istantanea di ripresa si scriveva solo con l'eroe in campo:
- app chiusa mentre era in panchina: la partita ripartiva dal primo minuto;
- app chiusa dopo che era uscito: si tornava in campo a prima del cambio, coi minuti da rigiocare;
- partita con la prima squadra dalla Primavera (sempre dalla panchina): nessuna istantanea;
- chi era entrato dalla panchina tornava come «titolare» (minuti giocati sbagliati).
Inoltre a ogni riapertura le scene si ricontavano da capo (se ne potevano guadagnare) e un gol preso negli ultimi 4 secondi prima della
chiusura poteva sparire.

**Correzione** (`src/15`, `src/18`, rosso `__CPM_NO_G3795`). L'istantanea porta il campo `p3795`: panchina, minuto d'ingresso, uscita e motivo,
espulsione, scene giocate e rimaste, eventi della gara. Si scrive subito a gol, cambio, scena, minuto d'ingresso, oltre che ogni 4 secondi.
Le istantanee della versione di prima (senza `p3795`) rientrano come prima. Nessun campo nuovo nel salvataggio della carriera.

**Guardiano** `npm run panchina-3795` (partita vera, processo ucciso): P panchina, ingresso e nuova chiusura · U uscito dal campo · S prima
squadra · V istantanea della versione di prima · G gol salvati entro 0,3 s e scena gia' giocata non rigiocabile. Rosso: P, U, S cadono.
`rientro-3794 --rosso` ora spegne anche il 3795, che da solo gia' copriva parte di quel difetto.

**Limiti.** I primi due minuti di gara non hanno istantanea (come prima). Dopo la ripresa la partita prosegue, non e' la copia esatta di
quella che sarebbe stata: chi chiude l'app non torna indietro, ma il seguito puo' essere diverso.
