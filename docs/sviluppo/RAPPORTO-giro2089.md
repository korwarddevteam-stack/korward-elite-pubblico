# Giro 2089 · PO-2316 — Niente macchia scura alla tempia

Richiesta: «migliora tutti i dettagli 3D» (Antonio, 24/12). Segnalazione del thread delle persone fuori dal campo: presidente e fisioterapista con una striscia scura verticale fra fronte e occhio.

**Causa.** Il ritratto e' piatto: ai lati della fronte il bordo dei suoi capelli cade davanti alla linea dove comincia la chioma 3D. Li' restava stampata una toppa di capelli staccata dal resto. Non era solo dello staff: c'era anche sull'eroe (ombra in coda al sopracciglio) e su gran parte dei giocatori.

**Correzione** (src/16, blocco TESTE470; rosso `window.__CPM_NO_G2089`):
- alla tempia, dal punto in cui il ritratto comincia a mostrare capelli in fuori, il ritratto cede alla pelle (`_bordo2089`, `_tempia2089`);
- i capelli letti dal ritratto valgono solo vicino alla linea dei lati (12 mm sugli stempiati, 20 sugli altri);
- la pelle di base in quella zona usa il suo colore tipico (`_liscia2089`): aveva toppe di grana grossa e un solco che stavano sotto i capelli del pacchetto;
- sopra gli occhi il bordo del ritratto porta solo la luce, ridotta, mai lo scuro dei capelli.

**Misura** (`npm run tempia-2089`, 24 figurine a passo fisso): punti scuri alla tempia, media 9,6 % → 0,1 %; peggiore 38 % → 1,4 %.

**Controlli verdi:** tempia-2089, teste-470 (tutti i bracci), teste-502, teste-568, volti-507, basetta-620, barba-589, basette-1844, capelli-1798, nuca-2087, fronte-1837, ciglia-2024, mento-1107, occhi-1796, mappa-unica.
**Rosso gia' prima, invariato:** attaccatura-414 di notte (6,7 e 6,1 punti contro 5, gli stessi numeri del giro 2087).
**Non eseguiti:** gate, partita-vera, sentinelle, pelle-240, budget-1631.

**Resta:** su qualche volto un ciuffo ancora un po' netto dove il ritratto ha i capelli tirati indietro (figurina 411).
