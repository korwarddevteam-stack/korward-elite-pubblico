# Giro 3283 · PO-3510 — l'ingresso in campo dura i suoi secondi anche a pochi fotogrammi

## Difetto misurato
Prova da giocatore della 779 (CPU 4×): da «Gioca vs» al campo 2D circa 4 min 40 s. Rifatto sul percorso vero senza banco
con un giocatore istantaneo (sonda in /mnt/project-files/misure/giro3283/): 83-86 s, così divisi:
- Home → formazioni 3-6 s;
- velo «Si entra in campo» ~21 s se si tocca subito «Ingresso in campo», **3,5 s con 20 s di lettura delle formazioni**
  (la preparazione mentre si legge c'è già, giri 1251/3025): nessuna attesa vera da togliere;
- **ingresso in campo ~56 s**: la coreografia dura 9 s di scena ma il passo di scena ha un tetto di 0,05 s per fotogramma
  (src/12, `_rdt=Math.min(_raw708,0.05)`), quindi sotto i 20 fps rallenta in proporzione: a 3,2 fps 9 s di scena = 56 s.
  Su un telefono a 10 fps sarebbero 18 s invece di 9 (non confermato sul telefono).
Il resto dei 4:40 è lo strumento della prova (pause fisse del robot di 1,2-2,5 s a ogni giro) più conferenza e lettura.

## Correzione
Solo durante l'ingresso (fase `walkout`, coreografia non finita) il tetto del passo sale a 0,12 s (tempo reale fino a ~8 fps).
Sopra i 20 fps non cambia nulla per costruzione (il passo vero è già sotto 0,05). Tutto il fotogramma usa lo stesso passo:
corpi, camera e stacchi restano fra loro in sincrono. Le sonde a passo forzato (`__CPM_DT60`, `__CPM_DTALT503`, `__CPM_DTREAL`)
non sono toccate. Rosso: `window.__CPM_NO_G3283`. Testimone `__CPM_I3283` (solo collaudo o con `__CPM_W3283`).

## Misure (percorso vero, senza banco)
| | prima (tetto 0,05) | dopo (0,12) |
|---|---|---|
| CPU 1× | 31,0 s a 5,7 fps | 15,7 s a 4,8 fps |
| CPU 4× | 56 s / 58,9 s a 3,2-3,4 fps | 24,8 s / 27,2 s a 2,9-3,3 fps |
Teoria: 9 s / (fps × passo). Fotogrammi filmati (`ingresso-prima-vs-dopo-cpu1.mp4`): stesse pose e stessi percorsi, passi più
lunghi fra un fotogramma e l'altro, nessun corpo fuori strada, piedi a terra come prima. La voce dello speaker (a orologio vero) prima
cadeva mentre le squadre erano ancora nel tunnel, ora cade quando sono in campo. 30 fps: identico per costruzione. 15 e 10 fps non si
ottengono sul banco (che gira a 3-6 fps): provato a 4,8 e 2,9 fps, caso peggiore.

## Guardiano
`npm run ingresso-3283` (verde + rosso, percorso vero da fixtures/carriera-2483.json, CPU 4×, ~3 min per braccio): rapporto
(scena/orologio) / min(1, 0,12 × fps) verde 0,98, rosso 0,42, soglia 0,85; sopra 18 fps «non giudicato». Riga MAPPA src/12-13.

## Esito
Catena `node ci-runner.mjs giro ingresso-3283` su 7.999.778 + questo giro: **18/18 verdi**.
