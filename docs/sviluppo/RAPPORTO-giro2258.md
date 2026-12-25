# Giro 2258 (PO-2485): meno triangoli allo stadio, stessa immagine

> **Corretto dal giro 2259:** i triangoli qui sotto sono coi corpi 3D vecchi. Coi corpi del 24/12: da 56.259 a 48.711. La causa dell'aumento sono i corpi.

**Richiesta:** `budget-1631` rosso su main 7.999.700 di giorno su gi50 (56.258 triangoli contro 54.503). Alleggerire folla, bordo campo o pallone senza alzare il tetto.

**Da dove viene l'aumento.** Fuori dai corpi: folla ~10.400, fotografi e steward (`bordo1679`, giro 1679) 5.132, pallone 2.160 (giro 1743: da 32x24 a 40x28 facce, +688).
Il numero balla con quanta gente entra nel quadro: la stessa 7.999.700 sul mio banco ha dato 51.726 (verde). La voce nuova piu' grossa fra queste e' `bordo1679`. L'aumento dei corpi non e' stato misurato.

**Cosa cambia** (`src/11`, `src/12`). La scelta si fa un attimo prima del disegno con `drawRange`: nessuna chiamata, nessun materiale, nessun programma in piu'.
- Tifosi: schiena e nuca saltate quando la telecamera ha tutto lo spicchio di fronte (74 -> 66 triangoli l'uno).
- Fotografi e steward: si disegna solo il tratto inquadrato; oltre 24 u (ottica 45 gradi) una versione con meno lati. L'ombra resta completa.
- Pallone: sotto i 24 punti di raggio, gli stessi vertici uno si' e uno no (2.160 -> 520).

| budget-1631, triangoli in scelta / conclusione | prima | dopo | tetto |
|---|---|---|---|
| giorno gi50 | 51.726 / 42.964 | 44.306 / 43.828 | 54.503 / 80.969 |
| notte gi50 | non rimisurato | 44.293 / 46.555 | 54.258 / 77.192 |
| pioggia gi50 | non rimisurato | 42.017-42.248 / 35.871-37.171 | 55.257 / 84.662 |
| giorno gi14 | non rimisurato | 119.848 / 114.360 | 185.633 / 196.340 |

La conclusione non e' confrontabile fra due corse: cambia chi sta nel quadro.

**Tempo JS con la pioggia, gi50:** tre prove, tutte nei tetti: scelta 36,8 / 32,3 / 35,1 ms, conclusione 38,1 / 36,4 / 38,8 ms. Il rosso visto da altri qui non si riproduce.

**Stessa immagine:** scena ferma disegnata piena e alleggerita, 563.832 punti. Riprese da gioco: da 6 a 358 punti cambiati oltre 40 livelli (meno di 1 su 1.000, sui bordi di fotografi e pallone). Da vicino e di lato: 0. Foto: `foto-giro2258/prima-dopo.jpg` (a coppie, prima e dopo).

**Guardiano:** `npm run leggero-2258` (MAPPA `src/11`), rosso `CPM_ROSSO=1` / `__CPM_NO_G2258`, visto rosso. Soglie: bordo e pallone almeno -60% (misurato -71%), folla almeno -5% (misurato -6,6%; la soglia era partita da 7%, scelta prima di misurare).

**Controlli verdi:** folla-499, folla-1670, porta-1679, prato-2176, luce-1676, mappa-unica, test:logic; budget-1631 giorno gi50 e gi14, notte gi50, pioggia gi50. ombre-2197 verde.
**Rosso non di questo giro:** `pallone-1743`, braccio verde PASS, braccio rosso «non riproduce» (nuvola 0 invece di oltre 500). Uguale con `__CPM_NO_G2258` acceso: da riparare a parte.
**Non girati:** gate completo, sentinelle, notte e pioggia su gi14, telefono vero.
