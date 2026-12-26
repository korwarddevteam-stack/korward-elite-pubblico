# Giro 3074 · PO-3301 — solo rapporto: la partita preparata in anticipo (in Home o durante la creazione) non regge

Nessuna modifica al gioco. Il coordinatore (26/12 20:31) chiedeva di preparare la partita prima, cominciando dal provino, così che
«Si entra in campo» trovasse il lavoro già fatto. Ho misurato cosa si può tenere da una partita all'altra e cosa costerebbe
montarla di nascosto. Decisione del coordinatore (21:01): lasciare (strada 1).

## A · Cosa resta davvero dopo una partita (robot sulla pagina vera, 2-3 partite di fila, profilo CPU)
Somma dei pezzi `_w720` per partita, processore x1:

| partita | formazione | prova del primo fotogramma | panchina | compila |
|---|---|---|---|---|
| 1ª | 5,33 s | 7,22 s | 1,44 s | 1,16 s |
| 2ª | 1,09 s | 7,60 s | 1,21 s | 0,53 s |
| 3ª | 1,22 s | 7,24 s | — | — |

Profilo 1ª contro 2ª: `_applyHyperKit` 2,97 → 0,70 s, `_socksTex061` 1,6 → 0,36 s, `_mkGesturesG1550` 1,86 → 0,23 s.
- La 2ª partita costruisce i corpi in un quarto del tempo, ma rifà **gli stessi calcoli** delle maglie: è il codice già scaldato
  dal motore JavaScript, non un risultato tenuto. Le cache di `kitCG489` sono per istanza e muoiono con la scena.
- Tenuti davvero: solo i gesti derivati dalle clip (~1 s a x1), salvati sugli oggetti clip e in parte nel disco del giro 703.
- La prova del primo fotogramma costa 7,2-7,6 s **a ogni partita**: sul banco è il primo disegno della scheda grafica simulata
  (SwiftShader). Non confermato sul telefono.

## B · Scaldare il codice durante la creazione (provino a freddo, `?filo=1`, processore x4, attesa «Si entra in campo»)
Sonda: copia della sonda del giro 3027 con riscaldamento dall'esterno (tre livelli di dettaglio, due divise, `_applyHyperKit` +
mixer) mentre il giocatore scrive il nome.

| braccio | attesa |
|---|---|
| senza riscaldamento, 60 s sulla creazione | 40,2 s |
| con riscaldamento, 60 s sulla creazione | 38,8 s |
| con riscaldamento, 5 s sulla creazione | 35,7 s |

Tutto dentro il rumore del banco (±5 s fra due corse uguali, giri 3023-3025). Nessun guadagno da tenere.

## C · Montare la partita di nascosto prima del tocco
`LiveMatch` montato e nascosto tocca circa **120 effetti**: entrata nell'audio della partita (`AudioMgr.enterMatch`), stato
«in partita» (`__CPM_IN_PARTITA923`, che ferma salvataggi in sfondo e altri giri), salvataggio, viewport `VP234`, scorrimento
`.cpm-scroll`, tasti fisici e indietro del telefono. Ognuno andrebbe reso «muto» finché la partita è nascosta. In più il
giocatore non è definitivo durante la creazione (nome, volto, ruolo cambiano fino a «Inizia»). Dal 27/12 si fanno solo correzioni,
prestazioni e collaudi: un cambio di questa ampiezza non ci sta.

Ultima strada vista e non fatta: in three r128 `getProgram` chiama `getUniforms`, che lega il programma in modo sincrono; per
«lanciare» la compilazione senza aspettarla servirebbe uno stub e poi `renderer.properties.get(m).currentProgram=null`. Da non
fare senza una misura sul telefono, come per il riuso del contesto del giro 3033 (giro 3027).

## Esito
Opzioni proposte al coordinatore: 1) lasciare [consigliata, scelta] · 2) solo Home, 1-2 giorni su un ramo a parte · 3) chiedere ad
Antonio. Al suo posto il giro 3075: i tempi veri dell'ultimo ingresso in campo restano sul telefono e si leggono in Opzioni.

Sonde (non committate): `/tmp/sonde/_provino3027w.mjs` (WARM, IDLE), `/tmp/sonde/bot/bot3040.mjs` (PROF=1, NM=2), analisi
`cmp.py`/`kidsw.py`.
