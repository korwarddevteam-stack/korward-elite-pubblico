# Giri 3987 e 3989 (PO-4214, PO-4216) — I pantaloni della tuta (numeri provvisori, li conferma il treno)

Richiesta di Antonio, 30 e 31/12: «migliora la grafica della riunione tecnica!», «il pantalone sgranato del mister», più due foto dal telefono.
La sala della riunione (giro 3988) è una consegna separata.

## 3989 — la macchia rossa sulle gambe
**Sintomo.** Fascia sotto la giacca scura (giusta), gambe rosse, confine a denti.
**Causa, riprodotta uguale alla foto.** Trama dei pantaloni e maschera «qui è vestito» si tengono sul telefono (giro 3478). Se la copia non si rilegge, la trama si
ridipinge ma restava in uso la maschera ancora vuota: la tinta della pelle finiva sulla stoffa. Perché su quel telefono la copia non si rileggesse NON è noto.
**Correzione** (`_prendi3478`, src/12). La maschera nasce «tutta vestita»; se la rilettura fallisce si butta e si rifà con la trama; la copia rotta si cancella dal telefono.
Vale per chiunque indossi la tuta (mister, staff, compagni). Rosso `__CPM_NO_G3989`.

## 3987 — il pantalone in un pezzo solo
Prima: gambe, più i calzoncini sopra, che si compenetravano in vita. Ora `_calzone3987` fa un pantalone unico, caviglia un filo più larga, fianco dritto, ombra all'interno coscia.
Circa mille triangoli in più per corpo vicino, un disegno in meno. Rosso `__CPM_NO_G3987`.

## Prove
Guardiano nuovo `pantaloni-3989`: rosso, blu, bianco e giallo, modello vicino e lontano; copie buone, rotte e assenti danno lo stesso disegno (differenza 0 su 255). I due bracci rossi cadono (fino a 27 su 255; gambe a pezzi 8 su 8).
Nei guardiani che misurano le gambe a pezzi il 3987 è spento in tutti e due i bracci; `tuta-876` legge `fianco3987` sul pantalone intero.
`pelle-240` rosso sulla parata, uguale sulla base senza questa modifica (stessi quattro motivi). `infermiera-1049` era già «non giudicato» sulla base.
NON provato: telefono vero.
