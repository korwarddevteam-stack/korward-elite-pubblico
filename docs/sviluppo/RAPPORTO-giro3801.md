# Giro 3801 (PO-4028) — Il controllo degli interventi difensivi giudica bene la scivolata

**Origine.** Segnalazione del thread dei tiri: `interventi-650` rosso al banco e su GitHub con la clip `mx-soccer-tackle-2` (gi31, gi168: corpo girato di 48-98 gradi dal pallone; su GitHub 11 contatti su 12).

**Guardato.** gi31, gi133, gi168, fotogramma per fotogramma con la camera della partita: l'eroe scivola di fianco col piede sul pallone, il gesto e' naturale. Il salto del piede di 78 cm all'avvio di gi133 cade a schermo nero.

**Causa del rosso.** Era il controllo: misurava spalle e anche di un corpo sdraiato di fianco. E contava «da tergo» gli interventi falliti in cui, al contatto, l'avversario era gia' passato oltre (gi129) o stava cadendo (gi168).

**Correzione** (solo `tests/visual`, il gioco non cambia). In scivolata si giudica la direzione in cui scivola il corpo (radice); «da tergo» vale se l'avversario da' le spalle all'eroe sia all'ingresso sia al contatto; aggiunta la scena gi133 (16 contatti invece di 14). Soglie del verde invariate. Il braccio rosso ora deve violare due soglie del verde (entro 45 gradi e mediana tergo) invece della sola mediana del pallone.

**Misura.** Verde 16 su 16 entro 45 gradi, mediana tergo 5-11 gradi; rosso 6-8 su 16 e 101-138 gradi. Due giri finali verdi su due.

**Verdi.** interventi-650 (due volte).

**Non girati.** lunge-845 e contatto-842, che usano la stessa sonda: ho solo aggiunto un campo, i loro valori non cambiano. Tempi su GitHub non provati.
