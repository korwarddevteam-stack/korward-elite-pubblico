# Giro 2693 · PO-2920 — Tamburi, battimani e cori della curva

Richiesta di Antonio, 25/12: «Migliora coreografie, tifosi con i tamburi. Audio, musica e suoni fighi».

**Prima (letto nel codice):** nessun tamburo e nessun coro si sentiva; i cori erano solo scritte. Brusio e boati uguali per ogni club.

**Ora:** la curva suona e canta a blocchi (16-25 s) e riposa. Tre intensita' che salgono con le occasioni. Dopo un gol canta chi ha segnato,
l'altra curva tace. Gli ospiti rispondono solo quando la casa riposa. Provino, amichevoli e giovanili: niente tamburi. Piccola piazza 1, media 3,
grande 4, grande con derby o finale 6.

- Suoni generati da noi (`tools/audio-2693/genera.py`, seme fisso): 12 suoni, 24 file, 491 KB. Cori senza parole, melodie nostre. Nessuna licenza di terzi.
- Motore in `AudioMgr` (src/09): un orologio musicale solo; bus del Pubblico (cursore, muto e sfondo valgono gia'); file caricati in partita e liberati dopo.
- Per il 3D: `ritmoTifo2693()` (casa/ospiti on+lv, sx, dx, mani, salto, barra, acc) e `tamburi2693(crowdCtx)`.

**Misure:** 171 colpi su 171 a tempo; mano giu' sul colpo 43/43; mani unite 26/26. Uscita: brusio da solo -23,3 LUFS, curva -16, boato del gol -9,6.
Partita vera di carriera, stesso seme, col tifo e senza: stessa impronta (304 eventi, 1-1): il tifo non tocca la partita.

**Guardiano:** `npm run tamburi-2693` (verde + rosso `__CPM_NO_G2693`), circa 2,5 minuti con la costruzione del sito.
**Rifatti verdi:** audio-149, audio-161, audio-172, brusio-238, musica-316, musica-menu-429, sw-cache-120, mappa-unica.
**Non girato qui:** le 17 sentinelle e il gate completo (li gira il treno).
**Non verificabile qui:** se i cori sembrano veri. Nessuno di noi puo' ascoltare: decide Antonio sul campione.
