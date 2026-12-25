# Giri 2216 e 2217 — nessuno si pianta o cambia verso di colpo nell'esito

Richiesta di Antonio (25/12 01:44): «ora concentriamoci sul realismo, la fluidità dei movimenti (braccia, gambe, ecc)».
Parte mia: la parte bassa del corpo in partita (frenate, cambi di direzione).

## Misura
Guardiano `scatti-2212` (partite vere, semi 1, 6 e 16, primo highlight, solo `hl_result`), con una seconda misura nuova:
le **sterzate** = il vettore velocita' di un corpo che corre (almeno 6 u/s) cambia di piu' di 6 u/s in un fotogramma
a 30 fps. Si escludono i fotogrammi in cui il rallenty dell'esito (src/12, `slow`) rallenta tutti insieme: e' voluto.

Prima delle correzioni il braccio verde (gioco com'e') aveva: seme 1 corpo 8 da 11,4 a 5,3 u/s con il verso rovesciato
(cambio 15,8), seme 6 corpi 14, 15 e 16 da 13-14 a 6 u/s in un fotogramma.

## Cause trovate (trappola sulla posizione, righe del precompilato)
- **2216** — corridoio della camera del finale (`_via1806`): quando la camera passa il corpo, il lato della spinta si rovescia
  (`S.s=-S.s`) e la velocita' laterale passava da +11 a -11 u/s in un fotogramma. Ora la velocita' laterale (con segno) cambia
  al massimo di 90 u/s al secondo, anche quando la spinta si spegne. Rosso `__CPM_NO_G2216`.
- **2217** — cono davanti alla camera sul compagno (giro 2083): arrivato al bordo del cono la spinta laterale (9 u/s) si fermava
  sul bordo e poi a zero. Ora non si ferma sul bordo e fuori dal cono si spegne frenando di 90 u/s al secondo nella direzione in
  cui andava. Rosso `__CPM_NO_G2217`.
- Con lo stesso numero: lo spunto del difensore del duello (giro 2212, `_du226`) quando l'esecutore smette di guidarlo (fine
  costruzione) smaltisce lo scatto in piu' a 90 u/s al secondo; lo perdeva in un fotogramma (da 12,9 a 6,9 u/s). Spento con
  `__CPM_NO_G2217` o `__CPM_NO_G2212`. Provato e scartato: farlo frenare PRIMA dell'arrivo (30 o 60 u/s al secondo, o fino al
  suo passo): arrivava tardi alla finta e dribbling-226 diventava rosso su «Tunnel» (gi98, eroe fuori quadro nel 40% del dribbling).

## Esito
`scatti-2212` due corse: verde 0 scatti e 0 sterzate; rosso (2212-2217 spenti) 4 scatti e 6-7 sterzate. VERDE.
Il guardiano ora fa girare tre film alla volta (sei insieme finivano la memoria).

Controlli verdi: vista-compagno-2083, festa-libera-1806, occasione-2082, sfiorato-2117, partenze-2209, dribbling-226, mappa-unica.
frenata-2210: rosso alla prima corsa (con altri due guardiani in parallelo), verde alle due successive.
Gate completo non girato (lo gira il treno).

Video: `giri/giro2216/uscite-prima-dopo.mp4` (seme 6, 384×758, prima a sinistra, dopo a destra).

Resta: seme 1 corpo 14 a f197 da 5,5 a 14,7 u/s, una volta su tre corse, non attribuito.
