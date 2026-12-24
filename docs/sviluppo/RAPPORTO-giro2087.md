# Giro 2087 · PO-2314 — Il taglietto scuro sulla nuca

**Cosa si vedeva.** Da dietro, a metà nuca, tutti i giocatori avevano una riga scura verticale di un paio di centimetri.

**Causa (misurata).** La cucitura del modello passa lì, sul bordo del disegno della trama della testa. Subito fuori c'era il nero vuoto: 100% dei punti fra 2 e 8 oltre il bordo. La trama rimpicciolita lo mescolava alla pelle.

**Correzione.** `tools/nuca-2087/rifai.py` (repo degli asset): per 12 punti oltre il bordo il vuoto prende il colore del punto disegnato più vicino. Nessun punto già disegnato e visibile cambia nel PNG. Peso: circa 8 KB in più per ogni webp. Nessuna modifica al codice del gioco.

**Guardiano.** `npm run nuca-2087`: vuoto fuori dal disegno 100% nella trama originale, 0% nelle otto trame del gioco; con le trame di prima esce rosso.

**Controlli.** Verdi: ciglia-2024, basette-1844, capelli-1798, occhi-1796, mento-1107, mappa-unica. attaccatura-414 di notte resta rossa come prima (mister e vice 6-7 punti contro 5, già così con le trame precedenti). Non girati: gate, partita-vera, sentinelle, pelle-240.

![prima e dopo](giro2087-prima-dopo.jpg)
