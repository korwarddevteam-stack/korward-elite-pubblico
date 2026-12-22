# Giro 1307 · PO-1534 — Nessun avviso sopra una scena a tutto schermo

**Segnalazione (22/12, thread delle schermate):** al primo avvio, «Vivi la Settimana» con l'apertura veloce, l'avviso «⚡ Apertura veloce:
tutto a posto.» restava sopra la scena 3D degli autografi e copriva il titolo («Autografi e foto coi tifosi / Ora sei …»), a 360 px col
testo al 130%. Causa: il toast sale in alto quando sotto ha «Vivi la settimana» (giro 1200d), e le scene a tutto schermo (z 9998) stanno
sotto il toast (z 9999). Per Modal e intervista la coda degli avvisi già aspettava; per le scene no.

**Correzione (src/18):** le scene a tutto schermo della carriera (impegno 863, infermeria 1018, autografi 883) fanno come l'intervista:
un avviso già a schermo torna in testa alla coda e lo rivedi a scena chiusa; mentre la scena è aperta la coda aspetta (`_drainNotif`) e il
toast non si disegna. Rosso `__CPM_NO_G1307`.

**Misure** (guardiano `npm run toast-scena-1307`, avviso accodato prima che la scena si apra + un secondo a scena aperta):
| taglia | prima (rosso) | dopo |
|---|---|---|
| 360x740, testo +30% | toast a schermo sopra la scena (486-556 px) | nessun toast sulla scena; l'avviso compare a scena chiusa |
| 412x915 | toast a schermo sopra la scena (698-754 px) | idem |

Foto: `giri/giro1307/avviso-scena-prima-dopo.jpg` (cartella del progetto).

**Controlli girati:** toast-scena-1307 verde 2/2 · rosso CADE · avviso-1249 · toast-247 · toast-256 · toast-intervista-247 · avviso-1200d ·
autografi-883 (verde) · test:logic 81/81 · design-system · mappa-unica.

**Fuori ambito:** dove sta il toast fuori dalle scene (regole 1200d e 1249 invariate), scene della partita (hanno il loro canale).
