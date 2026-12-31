# Giro 3462 · PO-3689 — Bambini realistici

Richiesta (30/12): «Sti figli sono un po' bruttini, i bambini devono essere più realistici, sembrano cartoni animati più che bambini reali.» Vale per i figli dell'eroe e per ogni bambino delle scene 3D.

## Causa
I giri 3460 e 3461 avevano corretto proporzioni e postura, ma la testa restava quella del modello di partenza: pochi volumi, occhi piatti, capelli a casco liscio, collo infilato nella maglia, stoffa senza una piega.

## Cosa cambia (`src/16-scene-3d-cerimonie.jsx`), spegnimento `window.__CPM_NO_G3462`
- Testa nuova (`_testa3462`): forma propria per eta' da 2 a 11 anni, occhi e palpebre veri, dodici visi inventati (dai ritratti generati gia' nel gioco). Le palpebre si chiudono (abbraccio, sonno).
- Capelli a ciocche: piu' tagli, maschi e femmine, che seguono la testa e scendono attorno alle orecchie.
- Collo e girocollo a coste (`_collo3462`); pieghe e grana della stoffa su maglia e calzoncini (`_stoffa3462`, spegnimento a parte `__CPM_NO_G3462P`).
- Da lontano (scuola, ospedale, spalti) una testa piu' leggera.
- Salotto della convocazione: il pollice del papa' affondava nella schiena del figlio, ora resta sopra la maglia.
- File nuovi in `assets/bimbi/` (1,4 MB). Se non arrivano, resta la testa di prima. Generatore e licenze in `tools/bimbi-3462/LEGGIMI.md` (forme CC0).

## Numeri
Un bambino da vicino circa 21.900 triangoli e 8 disegni (prima 16.200 e 14).

## Controlli
- Nuovo `npm run bimbi-3462` (verde + rosso), riga di src/16 della MAPPA.
- Verdi sul file finale: bimbi-3462, bimbo-1109, aspetto-bimbi-3460, posa-bimbi-3461, viso-bimbi-3359, bimbi-pelle-1880, manica-bimbi-3425, bimbo-coperto-3405, bimbo-1108, scorta-3450, campetto-2816, applausi-bimbi-3408, biondi-3382, mappa-unica, salotto-3246 (parte verde, gruppo A), asset-pubblici, check-src.
- Verdi prima degli ultimi ritocchi ai capelli e al pollice: bimbi-1095-g, viso-bimbi-3784, bimbi-pronti-3184.
- aspetto-bimbi-3460, viso-bimbi-3359 e applausi-bimbi-3408 misurano la testa di riserva: spengono il 3462 in tutti e due i bracci.
- Rosso: visi-2047 «firma» (solo adulti). Sulla base il controllo C balla allo stesso modo; il tempo di disegno D (149 contro 135 ms) e' stato misurato con altre prove in corsa. Parata 221 contro 227 ms. Scuola e ospedale di visi-2047 non giudicati (tempo scaduto).
- NON girati: gate completo, partita-vera, career-critical, guardiani di memoria, telefono vero.

## Lezioni
- Gli attributi di una geometria possono essere intrecciati: leggerli con getX e simili, mai copiando l'array.
- Un controllo sulla testa di riserva spegne la testa nuova in tutti e due i bracci, altrimenti misura una cosa che non c'e' piu'.
- Un bambino da lontano deve stare sotto i 5.000 triangoli (`bimbo-1109`).
- I primi piani stretti (l'abbraccio) mostrano difetti che le scene larghe nascondono: riguardare il filmato ingrandito fino all'ultimo fotogramma.

## Ritocchi del 30/12 sera

- Girocollo: il bordo era seghettato. Tre cause: triangoli della maglia a cavallo del bordino (ora i loro vertici rientrano sotto), bordino troppo vicino al collo (staccato di piu') e ogni tratto del bordino legato alle ossa per conto suo (ora i pesi sono mediati sui vicini). Guardato ingrandito sui cinque bambini, di fronte e di tre quarti. Restano righe sottili un pixel solo a forte ingrandimento.
- Labbra: meno rosse, in `tools/bimbi-3462/pelle.py`; rigenerati i dodici visi in `assets/bimbi/`.
- `visi-2047` rifatto da solo a macchina libera: tempi a posto in tutte le scene. Resta rosso «firma C» (viso del presidente alla firma, colore 137,97,66), identico in due corse sulla versione 825 senza questi bambini: non dipende da questo giro.
- Non girati: gate completo, partita-vera, memoria, telefono vero.

## Proporzioni del corpo (30/12, ore 19:27, Antonio: «ok i volti, ma mi raccomando alle proporzioni del corpo»)

- Misurati i corpi delle scene da 2 a 11 anni e confrontati con le tabelle ASTM D5826-95 (bambini 2-7 anni, corpo nudo; lette in una copia in rete con testo in parte sporco; oltre i 7 anni e' una prosecuzione, non un dato di tabella).
- Giuste gia' prima: anca, ginocchio, piede, gambe nude. Braccia lasciate com'erano (Antonio le voleva piu' corte il 29/12).
- Sbagliate: torace 0,47-0,49 dell'altezza con la maglia (in tabella circa 0,53-0,57 nudo) → 0,54-0,55; distanza fra le spalle 0,18 → 0,19-0,20; pantalone lungo a tubo, ginocchio 0,33 → 0,30 e caviglia 0,27 → 0,23 a 5 anni.
- Codice: `ETA3462` dentro `_corpo3461`, curva del pantalone in `_pigiama2053`; rosso `__CPM_NO_G3462C`; guardiano `bimbi-corpo-3462`.
- Verdi: i guardiani dei bambini, `salotto-3246` (gruppo A, abbracci), `mano-figlio-3389`, `abbraccio-mano-3358`, `estate-2950/2951`, `ritorno-addio-2812`, `figlio-2575`, `calzoni-figlio-3126`, `orlo-pigiama-3288`, `visi-2047 parata`. `passeggio-3819` rosso solo sulla parte A (borse degli adulti al ritiro), identico sul commit precedente.

## Sagoma con la divisa addosso (30/12, ore 21:48, Antonio: «i bambini in generale li vedo in tutte le scene 3D ancora sproporzionati fisicamente»)

- Metodo: sagoma intera (fronte, schiena, profilo, in corsa, seduti) accanto a un centinaio di foto di bambini veri in divisa, guardate in privato e non conservate nel repo. Le tabelle da sole non bastavano: misurano il corpo nudo.
- Causa: la maglia era una calzamaglia (vita stretta, pancia e fianchi in fuori, orlo a V), spalle esterne circa 0,24 dell'altezza contro circa 0,31 nelle foto, braccia sottili, maniche aderenti.
- Ora: la maglia cade dritta dal petto con le sue pieghe e un orlo in piano (`_cade3462`, tabella `TELO3462` per eta'), spalle piu' larghe e meno cadenti, braccia piu' piene, manica larga sopra il gomito, calzoncini larghi alla coscia. L'orlo segue le cosce davanti e i calzoncini dietro, o da seduti spuntavano. Il pantalone lungo resta della misura di prima.
- **Testa, collo e gambe (causa principale, trovata riguardando il prima e dopo):** la testa era fra l'8 e il 15% troppo grande. Altezza in teste misurata sui corpi disegnati: prima 4,9 a 2 anni, 5,2 a 4, 5,6 a 6, 5,9 a 8, 6,4 a 11; ragazzi misurati (Applied Sciences 2024, 14(16) 7185, tabella 4, https://mdpi.com/2076-3417/14/16/7185) 5,65, 6,00, 6,36, 6,40, 7,09; ora 5,5, 5,9, 6,3, 6,5, 6,8. Tabella `TESTA3462`: anche il mento e' un po' piu' alto sulle spalle e l'anca un po' piu' alta. I volti approvati non cambiano forma. Lo studio e' su una sola popolazione: e' un riferimento, non una norma.
- Braccio lungo il fianco: l'avambraccio entrava nella maglia larga. `_fianco3462` apre il braccio solo di quanto serve; rosso `__CPM_NO_G3462F`.
- Manica: una piega scendeva sotto la pelle e di profilo si vedeva un buco; dentro la manica il braccio e' piu' sottile (`BRACCIO3462`).
- Puntini scuri in fondo alla maglia (visibili solo ingrandendo): il calzoncino era portato davanti alla stoffa dallo scarto di profondita' dipendente dalla pendenza; tolto.
- Costo: circa 20 ms in piu' per ogni eta' diversa, una volta sola (al banco).
- Rosso `__CPM_NO_G3462M`. Guardiano `bimbi-corpo-3462` esteso: i limiti del torace sono passati da 0,52-0,59 a 0,53-0,62 perche' ora misurano una maglia comoda e non piu' una aderente; aggiunti altezza in teste entro 0,4 dai misurati, braccio fuori dalla maglia nell'accademia, vita non piu' stretta del petto, spalle almeno 0,195, orlo sotto l'anca. Sonde: `bimbi-lab` (CPM_CORTI, CPM_CLIP, CPM_T0), `bimbi-gente` (accademia, campetto, vivaio a tempo fermo).
- Provato unito al ramo delle scene (oea485, 0621da3f). Verdi: bimbi-corpo-3462, bimbi-3462, aspetto-bimbi-3460, posa-bimbi-3461, manica-bimbi-3425, bimbo-coperto-3405, bimbi-pelle-1880, viso-bimbi-3359, bimbo-1108, bimbo-1109, gambe-bimbi-3125, mani-bimbi-1581, biondi-3382, bimbi-saltati-3057, bimbi-pronti-3184, bimbi-1095-g, bimbi-3976, battito-3977, campetto-2816, scorta-3450, applausi-bimbi-3408, salotto-3246, mano-figlio-3389, calzoni-figlio-3126, abbraccio-mano-3358, estate-2950/2951, ritorno-addio-2812, figlio-2575, orlo-pigiama-3288. visi-2047 rosso solo su «firma C» (viso del presidente, gia' noto, non bambini).
- Con le teste nuove riguardate: accademia, vivaio, campetto, ospedale, scuola calcio, foto di casa a 3, 6 e 9 anni, salotto fino all'abbraccio. Con la sola maglia nuova erano state guardate: accademia 1-3, vivaio, campetto 0-1, ospedale, scuola, foto di casa a 3, 6 e 9 anni, salotto, vacanza al mare, addio in campo. L'ingresso in campo e' coperto solo dal suo guardiano.
- NON girati: gate completo, partita-vera, memoria, telefono vero.
- Abbraccio in salotto alla stagione 9: 121-123 punti di mani e braccia dentro i corpi (tetto 120, lasciato com'era). La mano destra del papa' ora sta 3 cm piu' in alto sulla schiena del figlio e quella del figlio 8 mm piu' fuori: 79 punti; 14 alla stagione 4, 77 alla 13, 86 coi genitori. Guardato il filmato fino all'ultimo fotogramma.
- `aspetto-bimbi-3460` misura le teste di riserva del 3460: ora spegne anche `__CPM_NO_G3462M`, che cambia l'altezza in teste; quella nuova la giudica `bimbi-corpo-3462`.
- Giro finale sui corpi definitivi, unito a oea485 (0621da3f): 30 guardiani dei bambini verdi. Dopo l'ultimo ritocco all'abbraccio rifatto il gruppo A verde di `salotto-3246`; gli altri suoi casi e il suo rosso erano gia' a posto nella corsa precedente.

## Terza passata (31/12) - spalle e movimento
Richiesta (30/12, 22:50 UTC): «I bambini non sono disegnati bene, mancano pezzi di spalla ed il movimento delle braccia e gambe non sono molto naturali».

**Cause**
- Spalla: la stoffa passava dal petto al braccio in due centimetri e i due pesi la schiacciavano; la manica aveva una sola faccia, quindi da certi lati si vedeva attraverso.
- Movimento: il «jog» registrato su un adulto, braccia alzate dritte, polsi girati tutti in un punto, dita chiuse.

**Cosa cambia (`src/16`)**
- Rosso `__CPM_NO_G3462S`: tre ossa d'appoggio per spalla (`_ossaSpalla3462`, `_pesiSpalla3462`), `_clavicola3462`, fodera interna di maniche, orlo e colletto (`_fodera3462`; sul modello leggero da lontano solo la doppia faccia), vita dei calzoncini rientrata (`_vita3462`) e maglia davanti ai calzoncini, che in corsa spuntavano.
- Rosso `__CPM_NO_G3462B`: corsa, passo e saluto da bambino (`clipBimbo3462`, `_saluto3462`), giro del polso spalmato sull'avambraccio.
- Campetto e accademia: chi saluta di profilo usa il braccio lontano dalla camera, la mano non copre viso o capelli.
- Papa' e figlio per mano: il palmo non entra piu' nella mano del figlio sopra 1,15 m. Abbraccio in salotto col figlio grande: la mano del papa' finiva dentro la maglia (342 punti alla stagione 13, tetto 120); ora 108.

**Prove toccate, dichiarate**
- `campetto-2816`: velocita' della corsa dei bambini ammessa fino a 4,2 (il papa' resta sotto 3,2). `bimbi-3462`: tetto dei triangoli da vicino 23.000 -> 24.500 (la fodera). `viso-bimbi-3784`, `aspetto-bimbi-3460`: il braccio rosso spegne anche i nuovi interruttori. `bimbi-corpo-3462`, `manica-bimbi-3425`, `lib/contatti-3246`: riconoscono le ossa d'appoggio come spalla o braccio.
- Nuovi: guardiano `spalla-bimbi-3462` (nella MAPPA, riga di src/16), sonda `bimbi-moto.mjs`.

**Verdi**: spalla-bimbi-3462, manica-bimbi-3425, bimbi-corpo-3462, bimbi-3462, campetto-2816, tema-unico, bimbo-coperto-3405, calzoni-figlio-3126, gambe-bimbi-3125, bimbi-pelle-1880, orlo-pigiama-3288, mappa-unica, aspetto-bimbi-3460, mano-figlio-3389, bimbo-1109, bimbi-3976, estate-2951, posa-bimbi-3461 sul file finale prima dell'unione con la 829; Unito alla 829, rigirati verdi: salotto-3246 gruppo A, spalla-bimbi-3462, bimbi-corpo-3462, aria-3905, mappa-unica. Altri dieci guardiani dei bambini verdi su versioni precedenti di questa passata.
**Non girati**: gate completo, partita-vera, memoria, telefono vero. La parata e i bambini all'ingresso in campo sono coperti dai guardiani, non riguardati ingranditi.
