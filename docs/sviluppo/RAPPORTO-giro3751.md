# Giro 3751 · PO-3978 — nel ritiro ci si guarda e ci si parla

Richiesta (29/12 17:55): «Nel ritiro estivo i giocatori sembrano zombie. Migliora le scene e non solo il video.»

## Causa misurata
Angolo del viso sotto l'orizzonte (`sguardo564`), tutte le scene del ritiro:
- chi sta fermo: fino a 19 gradi SOPRA l'orizzonte. La clip e' `rohr-swaying-arms`, un tifoso che guarda gli spalti;
- chi cammina: 13-17 gradi sotto, tutti uguali, a passi lunghi;
- nessuno guardava nessuno: al discorso del mister i giocatori sbagliavano la sua testa di 24 gradi (mediana) e lui teneva le mani ferme.

## Correzione (`src/16`, RitiroStage481, rosso `__CPM_NO_G3751`)
- Ogni scena dice chi guarda chi (`sc.mira51`); `_vivi3751` porta collo e testa sul bersaglio con una molla, entro 60 gradi di lato.
- Chi parla gesticola (`_parla884`, nuovo parametro `dallaClip`: parte dalle braccia della clip); chi passa davanti ai tifosi li applaude. Le braccia tornano al valore della clip prima del mixer.
- Il passo di chi passeggia e' quello corto del giro 3108.
- Preparatore dello stretching e capannelli davanti ai tifosi: posa dritta al posto di quelle con le ginocchia piegate.
- I tifosi in piedi guardano il giocatore piu' vicino.
Foto di squadra e viso (`S.f3338`) non toccate.

## Controllo
`npm run ritiro-vivi-3751` (quattro scene, verde e rosso):
| misura | prima | dopo | soglia |
|---|---|---|---|
| discorso: errore fra lo sguardo dei giocatori e la testa del mister (mediana) | 24-34 gradi | 0,5 | 14 |
| viso piu' alto di chi sta fermo (gradi sopra l'orizzonte) | 19 | 4-12 | 13 |
| chi passeggia, viso sotto l'orizzonte (mediana) | 15 | 5 | 11 |
| scatto massimo della testa in un fotogramma | - | 6,8-9,8 | 10 |
Il controllo ha trovato anche un corpo che arrivato all'ombra girava di 28 gradi in un fotogramma: ora 5.

Applauso: e' quello gia' studiato del giro 1712 (`_spalle146` col petto); non si ritocca prima, verrebbe riscritto.
Nota per le sonde: `apri` prende l'orologio dopo l'inizio della scena; i fotogrammi a tempo fermo non si confrontano. Due corpi possono avere lo stesso numero (il 10): chiave con l'indice.

## Confronto con la versione online (stesso banco, 29/12)
| guardiano | con la 3751 | su main | motivo |
|---|---|---|---|
| passo-ritiro-2343 | rosso | rosso | scatti: salto 0,33 m, uguale; partitella: il rosso non cade |
| ritiro-viso-3073 | rosso | rosso | tramonto: 30 scuri / 15 chiari qui, 20 / 14 su main, varia fra i giri |
| corsa-ritiro-1824 | rosso | rosso | uno stacco di camera di 883 gradi/s, uguale; i corridori restano in quadro |
| ritiro-foto-3338, ritiro-pose-3337 | rossi sul banco | rossi sul banco | scene non raggiunte in tempo; su GitHub `ritiro-pose-3337` e' verde |
| ritiro-489 | rosso | rosso (26/12) | il ramo rosso973 trova 11 teste su 12 |
`passo-ritiro-2834`: il suo ramo rosso ora spegne anche la 3751 (il passo corto aiutava anche lui).
