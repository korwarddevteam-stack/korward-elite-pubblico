# Giro 3719 · PO-3946 — una stoffa, un programma grafico

**Richiesta.** Antonio, 30/12 00:59 ora di Roma: «Puoi fare di più sull'ingresso in campo».

**Causa misurata.** Chi tocca subito «Salta formazioni e ingresso» aspetta che la scheda grafica costruisca un programma per ogni variante di materiale.
Sul salvataggio 1541 con pioggia erano 72 programmi (50 visibili, 10,4 s di lavoro sul banco). Molte varianti dicevano la stessa cosa a meno di un particolare.

**Cosa cambia (src/12, src/16).** Il particolare lo spegne un numero e il programma e' uno solo per famiglia. Otto varianti unite:
maglia senza fango · maglia del capitano · maglia dell'arbitro · calzoncini senza fango · senza numero · senza trama · braccia e mani senza tinta · gambe senza tinta.
Costo di ciascuna prima: 0,24-0,67 s sul banco. Chi aggiunge un segno a un capo lo mette nello shader comune, col suo numero per spegnerlo.

| | prima | dopo |
|---|---|---|
| programmi (visibili) | 72 (50) | 64 (42) |
| attesa fino all'ingresso, banco a velocita' normale, 3+3 prove alternate | 11,6 · 11,1 · 11,8 → 11,5 s | 8,4 · 8,3 · 8,9 → 8,5 s |
| la stessa a CPU x4, 4+4 prove | 22,1 · 28,6 · 25,4 · 32,1 → 27,1 s | 19,4 · 27,0 · 26,8 · 24,1 → 24,3 s |
| pause oltre 120 ms a inizio partita, velocita' normale | 0 | 0 |
| pausa piu' lunga a CPU x4 | 296 · 293 · 404 · 373 ms | 507 · 310 · 370 · 367 ms |

A CPU x4 le prove si sovrappongono: il guadagno e' probabile, non dimostrato quanto a velocita' normale. Il 507 ms e' una prova sola su quattro.
I tempi sono del banco, non di un telefono.

**Aspetto.** 76 corpi da davanti, dietro e di fianco, stessa posa e stesse luci (228 immagini 480x800): 198 identiche bit per bit, 29 diverse di un punto su 384.000,
una di 13 punti su un corpo di scorta mai mostrato. Le differenze di un punto ci sono anche su corpi non toccati (staff).

**Guardiano.** `npm run varianti-3719` (corpi accesi, pioggia): una sola chiave per maglia, calzoncini, braccia e gambe; arbitro, guardalinee, eroe e capitani identici nelle due pagine.
Rosso `__CPM_NO_G3719` (4 · 4 · 2 · 2 varianti). Trappola: la maschera dei capelli (giro 240) finche' non e' caricata e' bianca; una foto scattata prima mostra i capelli tinti. Il guardiano la aspetta.

**Preparare prima.** La scena della partita si monta gia' dalla scheda della partita e dalle formazioni (giri 714 e 1251). Dalla Home servirebbe un secondo contesto 3D acceso: valutato, non misurato, non fatto.

**Restano.** Circa 2,7 s sul banco vanno in 22 programmi di oggetti nascosti in quel momento (vecchi giocatori procedurali, bambini dell'ingresso): possibile pezzo successivo.

**Rossi gia' presenti senza questo giro** (rifatti sulla copia pulita di 510f3acf0): `programmi-2194` (4 programmi di scarto invece di 5), `pelle-2175` (il suo braccio rosso non cade piu'), `righe-2109` (verde «non giudicato»: 3 corpi in scena).
Anche `pelle-240` (solo la parata: visi piu' chiari del ritratto) e `budget-1631` (peso scaricato 36,3 MB contro 31,8 e tempi di disegno) cadono sulla copia pulita. Rifatto a prove alternate, pioggia scena 50: disegno mediano 54,4 · 50,9 ms col giro, 72,4 · 67,5 ms senza.

**Girati verdi:** varianti-3719, arbitro-1790, fascia-2713, fascia-1748, banda-2714, compila-1637, bacino-2183, collo-puntini-2960, fianco-2454, grembo-2869, inguine-3287, lod-testa-1749, maglia-puntini-2825, occhi-1796, orlo-ombra-2667, scalette-2826, spalla-fascia-2827, volti-neri-3182, semina-3716, ingresso-lento-3706, attesa-3024, attesa-3025, nascosti-2920, montaggio-3587, ingresso-3075, ingresso-3624, guardalinee-222, partita-vera, mappa-unica.
**Non girati:** validate-situations, catena completa.

**Sulla versione unita alla 816** rifatti verdi: varianti-3719, semina-3716, attesa-3024, arbitro-1790, fascia-1748, mappa-unica.
Memoria (`memoria-2483` parte B, Home dopo la 2ª partita): 164 · 164 MB col giro, 165 MB senza. Prima dell'unione una prova aveva dato 248 MB (tetto 260, nessuna scena viva): sulla 816 non si e' ripetuto, causa non cercata.
Le tre parti complete di `memoria-2483` insieme superano i 25 minuti: la terza (rosso 3463) non e' arrivata in fondo. `partita-vera` e' stata girata prima dell'unione, non dopo.
