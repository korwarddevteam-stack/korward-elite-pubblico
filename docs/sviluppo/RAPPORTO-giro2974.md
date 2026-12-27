# Giro 2974 · PO-3201 — le musiche restano compresse finché non suonano

**Misura.** All'avvio si decodificavano 79 file audio: 113-114 MB sempre in memoria, fuori dal conteggio della memoria JavaScript (per questo le misure di prima non li vedevano). Circa 96 MB erano cinque brani lunghi, che in partita non suonano.

**Correzione** (`src/09`). Di quei brani si tiene il file compresso (circa 2 MB). Si decodifica quando il brano parte e il risultato vive solo dentro la sorgente che suona. Effetti, cori e pubblico restano pronti come prima.

| CPU x4 | prima | dopo |
|---|---|---|
| audio decodificato vivo, senza musica | 113,1 MB | 25,3 MB |
| attesa prima che il brano parta | 0-1 ms | 129-332 ms |

Il rallentamento x4 del banco può non valere per la decodifica, che gira fuori dal filo principale: su un telefono vero l'attesa può essere più lunga. Non posso confermarlo da qui.

**Prove.** `musica-2974` verde e rosso (`__CPM_NO_G2974`): le quattro musiche partono col brano giusto, uscendo prima non resta musica accesa, dopo l'uscita la memoria torna a 25 MB. Verdi: musica-2562, musica-316, musica-menu-429, audio-149, audio-172, musica-avvio-430, test:logic 81/0, mappa-unica.

**Sonde ritoccate.** audio-149 non misura il livello dei brani ancora compressi (lo giudica il registro nel controllo statico). musica-avvio-430 riconosce il file anche dalla copia che si decodifica.

**Rosso.** audio-161: i controlli sul suono (1-7) sono verdi. Cadono 8 («non giudicato», nella partita di prova nessun gol subito) e 9 (due partite uguali non danno la stessa sequenza, voce «candidate»). In quella parte l'audio è muto, quindi non viene da qui; non rifatto sulla base.

Non girati: gate completo, partita-vera, career-critical.
