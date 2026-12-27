# Giro 3228 · PO-3455 — prima chi conta

Antonio 27/12: «È importante che il viso venga caricato bene.» Dopo il colloquio col mister (giro 3227) ho passato le altre scene 3D nello stesso modo.

**Metodo.** 384×758, processore x2, tre scene insieme: ogni persona della scena non è ancora stata preparata e sta nella fila della Home (caso peggiore, non il caso
normale). Lettura al momento in cui il velo si alza e dopo 3 s.

**Trovato.** Diciotto scene passate (ospedale, scuola, fisioterapia, parata, presentazione, spogliatoio, festa, autografi, sala stampa, auguri, nascita, matrimonio, casa,
auto, ristorante, mare, contestazione, murale). Quattro avevano mister o eroe col viso del pacchetto: spogliatoio (mister in primo piano, testa di 58 px), auguri del mister
(56 px), autografi e matrimonio (eroe). Altrove, nello stesso caso peggiore, mancava solo qualcuno del gruppo (un compagno, il medico, i tifosi). Pullman e aereo non hanno
volti riconoscibili nel quadro; il ritiro su questa sonda non si è disegnato (lo guarda `volti-ritiro-2228`).

**Causa.** La fila dei volti si ordina per grandezza nel quadro d'apertura (giro 3014). Il mister che parla parte lontano, dietro ai compagni: finiva ultimo, e quando la
camera gli si avvicinava aveva ancora la testa del pacchetto.

**Correzione** (src/16, `_conta3228`). Fuori dalla partita eroe, mister, presidente e capitano con un nome passano davanti nella fila, anche fuori quadro, e il velo
aspetta anche loro (stesso tetto di prima). Nessun volto in più da preparare.

| scena | testa | prima | adesso |
|---|---|---|---|
| spogliatoio | mister | 4ª su 7, viso del pacchetto a velo alzato | 3ª, viso suo |
| auguri del mister | mister | 8ª su 8, viso del pacchetto | 2ª, viso suo |
| auguri del mister | eroe | 6ª su 8, viso del pacchetto | 3ª, viso suo |

**Prezzo.** I compagni sul fondo prendono il viso dopo: in questo caso peggiore, all'apertura, qualcuno di loro ha ancora quello del pacchetto (come prima).

**Guardiano** `npm run chi-conta-3228` (~90 s): giudica l'ordine e non i secondi, quindi non dipende dal carico. Rosso `__CPM_NO_G3228`.

**Controlli verdi**: chi-conta-3228, viso-sempre-3227, volti-casa-3013, volti-chiusa-3069, volti-nuova-3017, volti-altri-3116, viso-spogliatoio-2619, attesa-piena-3225,
velo-2668, volti-1073, autografi-tutti-3222; mappa-unica e check-src a posto.

**Non girati:** gate, partita-vera, sentinelle, memoria, spalle-146, pelle-240.
