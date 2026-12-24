# Giro 1976 / PO-2203 — L'highlight si apre sull'eroe da vicino

Voce nuova: PO-2203 «Apertura degli highlights: si parte da vicino sull'eroe, poi la camera sale sul campo».
Richiesta di origine (PO, 23/12): «la grafica degli highlights eroe deve essere bella spinta, devono dire WOW».

**Misura prima.** Partite vere e 24 situazioni forzate a passo fisso, 384x758, corpi accesi: nei 2,5 s della presentazione l'eroe era alto
il 4-8% del quadro (28% solo sulla rimessa gi83), dietro un velo scuro sfocato, col testo in mezzo al campo.

**Cosa cambia.**
- `src/12`: durante `hl_intro` il fotogramma DISEGNATO parte a 4,9 u dall'eroe, a 1,25 u da terra, con campo e spalti dietro; da 1,7 a 2,5 s sale
  alla camera della regia. La regia sotto non viene toccata (camera salvata prima del disegno e rimessa subito dopo, come la scossa 548).
  Il lato si sceglie fra sette, vicino a quello della regia, dove nessun corpo copre l'eroe. Freccia e targhette spente finche' si e' vicini.
  Il pallone che nelle scene di testa aspetta fermo a mezz'aria non si disegna finche' la camera e' vicina.
- Tocco anticipato: la camera sale in 0,35 s. La presentazione dura quanto prima. Con «riduci scossa» la camera non parte da vicino.
- `src/15`: titolo, testo e barra in basso su un velo a sfumatura, niente sfocatura; il coro dei tifosi, prima della giocata, sta in cima (2%)
  perche' al 20% copriva la testa dell'eroe.

**Misura dopo.** Eroe al 46% del quadro, mai tagliato nelle 24 situazioni; bordo massimo 0,62 (il punto della regia di gi0/gi84/gi96).

**Guardiano** `npm run apertura-1976` (verde + rosso `__CPM_NO_G1976` + tocco anticipato), testimone `__CPM_W1976`.
Sonda: `film-1700.mjs` ha `CPM_INTRO=n` (foto della presentazione ogni n fotogrammi).

**Non misurato:** fluidita' su telefono vero (banco senza scheda grafica). In apertura si disegnano gli stessi corpi di prima.
