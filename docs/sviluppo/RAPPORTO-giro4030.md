# Giro 4030 — i mister del Paese del club (richiesta di Antonio 31/12: «ma i mister sono tutti italiani??»)

**Misurato:** i mister dei club uscivano da `COACH_NAMES` (16 cognomi italiani) qualunque fosse il Paese del club; solo i CT usavano i nomi della nazione.
**Cambia:** `cognomiMister4030(club,h)` in src/08. Nove mister su dieci circa sono del Paese del club (nomi della sua nazione, gli stessi già controllati dall'audit copyright), circa uno su cinque è di un altro Paese, anche in Italia (scelta di partenza, ritarabile). Nome e nazionalità dipendono solo da club+stagione: stesso mister in prepartita, «Chi ritrovi», formazioni, offerte, scene. Anche il nuovo mister dopo un esonero segue la regola.
**Non cambia:** il mister in carica nel tuo club (`player.coach`, ora `coachDiClub23` lo restituisce per il tuo club nella stagione corrente), gli ex mister già salvati, i volti (restano scelti dal nome: volti per nazione dopo la produzione), SAVE, GAME_VERSION.
**Misure (guardiano `mister-paese-4030`, 2268 coppie club×stagione):** quota mister del Paese del club 82,3% (esteri) · 78,7% (Italia) · 0 instabilità · mister in carica invariato; rosso `__CPM_NO_G4030`: quota esteri <15%.
**Controlli:** esonero-1014 verde (ritarato per la nuova firma) · ritrovi-4027 verde+rosso · audit-copyright OK · mappa-unica verde · test:logic ok · save-compat e career-critical: vedi consegna.
**Aperto:** la nazionalità non è un campo salvato né mostrato; il nome la lascia intendere. Frequenza 1/5 da confermare.
