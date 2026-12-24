# Giro 1668 — Mondiale e seconda Coppa delle Nazioni

Carriera vera di quattro stagioni (Italia, FC Felsineo, OVR 90, sonda `misura-racconti-1480` col testimone degli avvisi
`__CPM_TOAST1667`): Coppa delle Nazioni S1 e S3, Europeo S2 (fuori agli ottavi), qualificazioni del Mondiale andata S3 e
ritorno S4 (seconda nel girone, 14 punti), Mondiale S4 fino alla finale persa. Torneo coerente: giornate, punti, turni, presenze
(da 28 a 39 con le 11 gare), intervista «Finale persa con la Nazionale».

## Difetti trovati e corretti (src/18)
1. **«Estate: sei convocato per la Coppa delle Nazioni! … 3 partite prima della nuova stagione»** e «Partita importante: scrivi un
   post» uscivano alla 1ª settimana della S4, nati alla 39 della S3 a Coppa già giocata. Ora al cambio di stagione nessun avviso
   trattenuto passa (né quelli prioritari del giro 1664). `_drainNotif`.
2. **«Mondiale: partita 1/3 · ✅. Punti: 3/9» usciva DOPO la finale** (sette gare nella stessa settimana). Ora gli avvisi della
   fase finale di Europeo/Mondiale portano la chiave `em1668` e il nuovo sostituisce quelli ancora in coda. `notify`.
3. **«Qualif. Mondiale: risultato · 12pt»** dopo uno 0-3: ora «Sconfitta» o «Pareggio».

## Guardiano
`npm run testi-1668` (verde + rosso `__CPM_NO_G1668`): tre avvisi con la stessa chiave → esce solo l'ultimo; avviso trattenuto
della 39 → non esce alla 1ª della stagione dopo. testi-1666 riallineato (l'avviso della 39 lo giudica testi-1668).
Verdi: testi-1664/1665/1666/1667/1668, toast-247, toast-intervista-247, toast-scena-1307, toast-scene-1308, mondiale-713,
estate-723, test:logic. Non girati: save-compat (nessun campo salvato), griglia-mobile, design-system.

Voce nuova: la Coppa delle Nazioni S3 finita al girone (3 punti) non ha un avviso di eliminazione visto a schermo.
