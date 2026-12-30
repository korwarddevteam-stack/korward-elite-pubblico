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
