# Giri 3520-3521 · musica grintosa e suoni del premio

Antonio, 28/12/2026 (19:40 UTC), sul brano dopo una sconfitta: «più grintoso...è ciclaminico». Poi, per tutto l'audio: «i suoni e le musiche devono essere "droga" buona per il cervello».

- Voce nuova: PO-3747 (giro 3520) via «Generic trailer music», dopo una sconfitta solo tamburi
- Voce nuova: PO-3748 (giro 3521) i suoni del premio

## 3520
Misurato: «Generic trailer music» aveva 3 secondi di silenzio in testa e 2,2 colpi al secondo, il meno ritmato dei brani (gli altri 3,0-5,2). Tolti file, registro, credito e riga del generatore.
- Sconfitta e retrocessione: i due brani di tamburi, a turno. Provvisorio: Antonio sceglie fra tre campioni (giri/giro3520). «Tamburi di battaglia» e' nostro: `python3 tools/audio-3520/genera.py --riscossa` lo scrive nel gioco.
- Arrivo e rientro: «Epic Trial» a turno coi tamburi. Stagione senza traguardi: «Epic Trial» al posto del brano sereno. Ritiro: resta «Hero's Reprise» (4,4 colpi al secondo).

## 3521 (rosso `__CPM_NO_G3521`, guardiano `premio-3521`)
Un motivo di quattro note, sol-do-re-sol, generato da noi (`tools/audio-3520/genera.py`):
- ogni giocata riuscita di fila aggiunge una nota, la quarta chiude e si ricomincia; un errore o un gol subito azzera, in silenzio;
- il gol nato dalla giocata dell'eroe lo suona intero con tamburi e ottoni, sotto il boato vero;
- il traguardo di carriera lo suona con le campane.
Parte con l'esito, mai alla scelta. Sei file, 106 KB in ogg, scaricati alla prima partita (il traguardo quando serve): niente all'avvio.

## Licenze
In `docs/governo/CREDITI-fonti.md` NON va messa «Generic trailer music» (era nel rapporto 3517). I suoni nuovi sono nostri.

## Prove
Verdi: premio-3521 (16/16), momenti-3519, temi-2696, regia-3493, fine-3516, scene-3513 (adattato: il traguardo ha le campane), campo-2695, crediti-254, mappa-unica, test:logic, quick-gate. Una partita vera registrata per 4 minuti: 1 gol e 1 giocata riuscita, ognuno col suo suono una volta sola; nessun suono sui quattro errori; nessun errore di pagina.
Non girati: gate completo, partita-vera, career-critical dopo il cambio di brano a fine stagione, audio-161/161b/172, musica-316. Mai ascoltato a orecchio ne' provato su un telefono vero.
