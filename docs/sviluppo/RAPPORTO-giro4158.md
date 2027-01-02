# Giro 4158 · PO-4385 — Gli undici avversari in Nazionale

Antonio, 02/01: «La formazione avversaria sembra completamente inventata e senza senso, non c'è neanche un ex titolare?!» (Italia-Spagna, Coppa delle Nazioni).

**Misura.** La sua formazione si riproduce nome per nome alla stagione 11. I giocatori sono veri (CF Madrid e FC Catalunya), ma il CT sceglieva gli undici solo per forza del club e Espinosa, Roldan, Álvarez restavano in panchina. Su 358 gare simulate con almeno un conoscente convocato, 134 non ne avevano nessuno titolare.

**Correzione** (`undici4158`, src/09). Il conoscente convocato prende il posto dell'ultimo scelto del suo reparto: al massimo due per reparto e un portiere, compagni di oggi prima degli ex. Sono solo scambi fra i 23 convocati. Chi ha il cognome di uno dei tuoi cede il posto a un altro convocato invece di cambiare cognome. Il volto grande della prepartita è uno che parte titolare. Nelle formazioni della Nazionale ogni nome ha il suo club, «Compagno» o «Ex · SIGLA» in oro; col testo grande sotto i 400 px solo il nome in oro.

**Salvataggi.** Nessun campo nuovo: la rosa è derivata.

**Guardiano** `npm run undici-4158` (verde a 412x915, 360x640 e 360x640 testo +30 %, più rosso `__CPM_NO_G4158`).

**Limite.** La regola vale per gli avversari; gli undici della tua Nazionale restano scelti per forza. Le Nazionali senza giocatori nei club del gioco tengono i nomi generati.
