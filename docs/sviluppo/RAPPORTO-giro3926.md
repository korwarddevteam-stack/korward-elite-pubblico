# Giro 3926 · PO-4153 — Nadia e Corrado in ogni carriera, con un volto solo

- **Volto.** I ritratti nuovi usavano i numeri 1001 e 1002, presi anche dai presidenti: 16 club avevano per presidente Nadia o Corrado, e una ricerca per numero trovava il presidente. Ora 9001/9002; il volto di Nadia di prima (844, capelli corti) restava libero per altre giornaliste in caso di volto doppio nella stessa scena: tolto a tutte, come l'8 e il 501. Rosso `__CPM_NO_G3926V`.
- **Guida.** Le carriere già avviate vedono la lezione di ogni pagina alla prima apertura; il benvenuto c'è a ogni carriera nuova (anche il figlio d'arte). Nessun campo obbligatorio nel salvataggio. Rosso `__CPM_NO_G3926`.
- **Fumetto.** Su 360×640 l'anello usciva dal riquadro quando la cosa era a metà fuori schermo: ora la si porta in vista e il riquadro si ferma sopra il fumetto.
- **Banco.** `lib/harness.mjs` spegne la guida nelle carriere avviate (coprirebbe i tasti ai guardiani sui salvataggi): chi la prova scrive `__CPM_NO_G3926 = 0`.
- **Prove.** `guida-avviate-3926` verde (volti, PC, 360×640, benvenuto) e rosso; `casa-guida-3772`, `guida-schermate-3781`, `volti-crea-3758`, `presidenti-volti`, `mappa-unica`, `design-system`, `test:logic`, `save-compat`, audit nomi verdi.

## Seguito 30/12: la telecronaca dopo il debutto
Antonio: «la donna di colore con i capelli lunghi in tutto il gioco». Dal secondo turno le voci della partita erano sorteggiate fra sei coppie (`pickTelecronisti`): da PC, accanto al commento tecnico, poteva comparire un'altra donna coi capelli corti (Wanda Trevisiol, volto 316), nel posto che la guida promette a Nadia. Ora le partite del giocatore hanno sempre Corrado e Nadia (src/15). Prova T di `guida-avviate-3926` (`CPM_SOLO=telecronaca`): verde Nadia, rosso un altro commentatore. Le altre cinque coppie restano nel codice (braccio rosso).
Aperte anche tutte le pagine di tre carriere vecchie: nessun altro volto vecchio. Video della campagna e immagini della scheda Play: Nadia non compare.
