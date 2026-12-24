# Giri 1780-1781 — le due voci aperte del blocco 1660-1669 (mandato del coordinatore 24/12 00:22)

## Giro 1780 (PO-2007): l'uscita della Nazionale nel diario
Nelle carriere dei giri 1666-1668 (Europeo fuori ai gironi e agli ottavi, Mondiale perso in finale) l'uscita la raccontava solo
un avviso, e il diario restava muto. Ora `uscitaEM1780` (src/18) scrive una riga: «Europeo: fuori ai gironi · Italia chiude il
girone con 3 punti: passavano le prime due. L'ultima con Germania finisce 2-0.», «Mondiale: fuori ai quarti · Italia esce ai
quarti con Francia: 1-2.», «Mondiale: finale persa». Se eri infortunato: «Tu l'hai vissuta da fuori, infortunato.»; se hai segnato:
«Il tuo gol non è bastato.». Guardiano `npm run testi-1780` (gestore vero, simEM713; rosso `__CPM_NO_G1780`).

## Giro 1781 (PO-2008): la volata scudetto non si ripete
Misurato: cinque «La volata scudetto» di fila quasi uguali (S2 W34-38). Ora la volata esce se nelle due settimane prima non c'è
stata, oppure se la seconda in classifica è cambiata; e nelle ultime cinque giornate la seconda frase dice «Mancano N giornate: lo
scudetto si decide adesso». Guardiano `npm run testi-1781` (capitolo vero storyChapter; rosso `__CPM_NO_G1781`).

Verdi: testi-1780, testi-1781, testi-1667, testi-1665, storia-355, storia-362, rivale-378, mondiale-713, test:logic.
Non girati: save-compat (nessun campo salvato nuovo), griglia-mobile, design-system.
