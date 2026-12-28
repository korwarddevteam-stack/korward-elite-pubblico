# Giro 3296 (PO-3523) — Il colpo di testa ha la frustata

**Richiesta** (Antonio, 27/12, riportata dal coordinatore): «i tiri, colpi di testa ecc possono diventare ancora più naturali», «la preparazione dei gesti in generale».

**Difetto**: partite vere, semi 456 hl 3, 457 hl 6, 458 hl 6. L'eroe colpiva col busto all'indietro e ci restava, le braccia tese davanti e le gambe diritte in volo: un corpo rigido. È la clip `header` del pacchetto, senza lo scatto in avanti.

**Correzione** (src/12, rosso `__CPM_NO_G3296`): clip `testa3296`, tabella `CHIAVI3296` sopra la stessa `header` (funzione dei passaggi del giro 576), costruita una volta per clip di base. La schiena si arca e le gambe si piegano dietro, il busto scatta in avanti sul pallone, le braccia si aprono e scendono. Vale per eroe, compagni e avversari. Durata, istante del contatto (0,79 s), quota del salto ed esiti non cambiano.

**Misura** (ossa disegnate, semi 458 e 456, prima → dopo): testa che va avanti dal caricamento a 0,2 s dopo il colpo 0,21 → 0,42 u; mani davanti alla testa dopo il colpo 0,32 → −0,07 u; piedi dietro il bacino in volo 0,05 → 0,49 u. Distanza pallone-testa al colpo invariata (0,21-0,23 u).

**Guardiano**: `npm run frustata-testa-3296` (partite vere, due bracci, ~2,5 min). Soglie messe a metà fra i due bracci misurati.

**Verdi**: frustata-testa-3296, stacco-testa-3201, corsa-testa-3264, pallone-testa-3292, testa-fronte-1890, testa-scatti-3148, testa-area-2711, testa-angolo-2698, testa-distanza-2931, rincorsa-testa-2863, tiro-perso-3122, testa-murata-2933, testa-lontana-2639, test:logic, mappa-unica.

**Rosso non di questo giro**: spalle-146, due compagni con le spalle alte nella premiazione (−0,126 e −0,121; col giro spento −0,125 e −0,120).

**Non girati**: testa-342, prestacco-422, angolo-117, testa-419, testa-569, salti-274, gate completo, partita-vera, mappa intera.
