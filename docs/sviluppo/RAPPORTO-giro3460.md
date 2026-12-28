# Giro 3460 · PO-3687 — I bambini sembrano bambini

Richiesta (28/12): «il bimbo sembra una scimmietta in tutte le scene 3D», e la mattina «le braccia troppo lunghe rispetto al corpo».

## Causa misurata
Un solo modello (ragazzo di 155 cm) rimpicciolito per ogni eta'. A 2 come a 11 anni la testa stava 7,2 volte nell'altezza (proporzioni da adulto; un bambino vero circa 5 a 2 anni e 6,5 a 11),
braccio 0,287 dell'altezza, orecchie molto sporgenti (1,33 volte il cranio), bocca avanti, mento indietro, occhi piccoli, narici in vista, capelli a calotta liscia.

## Cosa cambia (`src/16-scene-3d-cerimonie.jsx`)
- `_viso3460`: viso scolpito (orecchie, bocca, mento, naso, guance, fronte, occhi), cinque visi; `_corpo3460` con la tabella `ETA3460`: proporzioni per eta', dall'altezza.
- `_capelli3460`: sei tagli a ciocche. `_forma3460` applica la stessa deformazione a pelle, vestiti e ossa (nessuna scala sulle ossa), una volta per eta' e viso, in memoria col modello.
- Vale per ogni bambino che passa da `bimbo1108` (figlio, scuola, ospedale, campetto, vivaio, accademia, addio, parata, ingresso in campo), modello leggero compreso.
- Ritocchi collegati: distanza padre-figlio sotto 1,02 m (`XB` nell'addio), braccio che tiene la palla (`PALLA3460`), `piccolo2575` non serve piu'.
- Nessun modello nuovo. Spegnimento: `window.__CPM_NO_G3460`.

## Numeri (prima → dopo)
- Teste nell'altezza a 2, 4, 6, 8, 11 anni: 7,2 sempre → 4,98 · 5,41 · 5,70 · 6,03 · 6,55. Braccio/altezza 0,287 → 0,257-0,272.
- Triangoli 16.640 → 16.220, disegni 14 → 14; leggero 4.921 → 4.749. Sul banco un corpo in 25 ms contro 4, il primo 278 contro 197 ms; il secondo uguale non crea geometrie.

## Controlli
Nuovo `npm run aspetto-bimbi-3460` (verde + rosso), nella riga di src/16 della MAPPA. Adattati, senza abbassare soglie sul gioco: `viso-bimbi-3359`, `applausi-bimbi-3408`, `calzoni-figlio-3126`
(i punti si scelgono sul modello di partenza, `geometry.userData.base3460`), `visi-2047` (palpebre a contatto col bulbo e uguali al braccio rosso: gli occhi ora sono piu' grandi).
Strumenti: `bimbi-lab.mjs` (eta' su sfondo neutro), `bimbi-scene.mjs` (scena vera e primo piano dei bambini).

## Lezioni
- Le ossa Upperarm/Forearm hanno un riposo girato di 30 gradi rispetto alla pelle: spostare le posizioni, non ricopiare le matrici.
- Una deformazione che allarga la gamba verso l'interno fa scavalcare ai calzoncini la meta' del corpo e li strappa: controllare che le distanze crescano sempre.
- Chi scrive un punto del corpo del bambino in misure a riposo lo passa da `kid.userData.forma3460.F`.
