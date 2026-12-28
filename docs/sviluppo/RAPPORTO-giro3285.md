# Giro 3285 · PO-3512 — Autografi: il telefono del tifoso sembrava un cappello dell'eroe

**Difetto visto:** nella foto ricordo degli autografi un rettangolo nero stava appena sopra i capelli dell'eroe.

**Causa misurata:** il tifoso 5 sta subito dietro l'eroe col telefono nella mano destra; la sua clip della foto («batte due volte le mani in alto») porta la mano sopra la testa dell'eroe. Su quattro club, circa 95 fotogrammi di foto ciascuno: telefono in testa all'eroe in 25, 0, 1 e 27 fotogrammi; mano sopra la testa in 25, 0, 7 e 31.

**Correzione:** nella foto quel tifoso tiene le braccia basse (`rohr-swaying-arms`). Provate cinque clip al suo posto: pugno alzato e indice alzato finiscono sulla testa del vicino. Tre tifosi hanno ancora il telefono. Interruttore `__CPM_NO_G3285`.

**Dopo:** zero casi su quattro club, contro 117 col braccio rosso.

**Guardiano:** `npm run telefono-testa-3285` (75 s, verde + rosso), nella riga di src/16 della MAPPA. Lezione: portando l'orologio della pagina a passo fisso va lasciato camminare anche fra i fotogrammi, o chi lavora «per 8 ms» non finisce piu'.

**Rifatti:** verdi autografi-883, 1613, 1719, 1877, 1023, gemelli-2621, tutti-3222 (1023 e 3222 rossi una volta con altre quattro prove in corsa, verdi da soli), gesti-1346 riparato, punto autografi di persone-1902.

**Controllo riparato:** gesti-1346 leggeva dopo 14 s fissi, a meta' fra firma e foto (3 corpi su 9), col braccio rosso cieco. Ora aspetta la foto e ha trovato che due tifosi con la nuova clip si muovevano in coppia (1,2 gradi di differenza): i tre con la stessa clip vanno allo stesso passo, sfasati di un terzo. Rosso `__CPM_NO_G3285B`: una coppia; verde zero

**Non girati (al treno):** gate, partita-vera, sentinelle, spalle-146, pelle-240.
