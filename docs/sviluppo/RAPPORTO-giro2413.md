# Giri 2413-2414 · PO-2640, PO-2641 · gli ambienti fuori dal campo cambiano con la carriera

Antonio, 25/12: «spingi più che puoi!». L'idea (club piccolo e grande con ambienti diversi, trofei vinti in bacheca) è una proposta nostra.

## Cosa vede il giocatore
- **Sala stampa (2413).** Club piccolo e Primavera: stanzetta intonacata coi colori del club, telo chiaro su telaio, tovaglia, tre microfoni, porta degli spogliatoi, pochi giornalisti. Club medio: sala tinta del club, pannelli fonoassorbenti, schermi con la sigla. Club grande: la sala di prima. Sorteggi e campo neutro: sala di prima.
- **Vetrina dei trofei (2413).** Accanto al tavolo e in zona mista compaiono i trofei vinti **con quel club** (coppa europea, campionato, coppa), con la targa. Mai quelli di un altro club o della Nazionale; niente vetrina se si gioca fuori casa o non si è vinto nulla. Fino a 6 pezzi, 3 nel club piccolo.
- **Zona mista (2414).** Club piccolo: si parla all'aperto, accanto alla rete del campo comunale (paese, campanile, pettorine stese, cassa dei palloni, prefabbricato). Medio: la palazzina di prima. Grande: legno, soffitto scuro, luce nel colore del club.

Livelli dal prestigio del club: fino a 57 (e Primavera) piccolo, 58-77 medio, da 78 grande.

## Come è fatto
`livello2413`, `trofei2413`, `vetrina2413`, `_stanza2413` in `src/16`; `trofei` passato da `src/18`. Chi vuole la vetrina in un'altra scena chiama `vetrina2413` e libera `userData.vetrina2413.env`. Rosso unico `__CPM_NO_G2413` per i due giri. Nessun campo nuovo nel salvataggio.

## Misure (banco, 384x758)
| Scena | chiamate | triangoli | fotogrammi/s |
|---|---|---|---|
| zona mista di prima | 41 | 32.944 | 30-31 |
| zona piccola | 37 | 34.818 | 30-31 |
| zona grande con 4 trofei | 48 | 38.154 | 30 |
| sala piccola / media / grande con trofei (percorso vero, picco) | 61 / 63 / 69 | — | — |

Il limite della sala è 70 chiamate: nella sala grande la vetrina è senza lastra di vetro per restare sotto. La vetrina costa fino a circa 5.000 triangoli in zona mista: non è gratis, ma la velocità sul banco non cambia.

## Controlli
Nuovo `carriera-2413` (verde; il rosso perde livelli e vetrina, sala e zona tornano quelle di prima). Verdi: zona-mista-2048 (verde e rosso), sala-1187, sala-1751, orlo-2049, attesa-2055, dettagli-2053, ombre-1895, design-system, mappa-unica.
Non girati per intero qui: `persone-1902` (oltre 5 minuti: verdi firma, infermeria, fisio e sala, le altre scene non toccate), `fondali-1898` (la prima corsa è caduta per la pagina chiusa sul pullman, rifatto da solo: verde; il suo braccio rosso non girato).
