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
`npm run ritiro-vivi-3751` (quattro scene, verde e rosso). ESITI
