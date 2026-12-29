# Giro 3528 (PO-3755) — Gli stadi dei grandi club seguono quelli veri

Voce nuova: gli stadi dei 32 grandi club hanno capienza, copertura e angoli presi da quelli veri.

Antonio 28/12 17:05 UTC «È corretto lo stadio?» (München), poi sulla scheda 17:13 UTC «Tutti i 31 grandi club, adesso». Nella tabella sono 32: l'elenco era stato contato male.

## Causa misurata
Forma e capienza uscivano dall'hash dell'id del club (`stadiumKind46`, `profileCapacity`). München: ferro di cavallo da 68.000 con una curva scoperta. 17 grandi club su 31 con una curva scoperta estratta a sorte; 8 capienze lontane dal vero oltre il 20%.

## Cosa cambia
- `src/10`: tabella `STADI_VERI_3528` (posti, modello, angoli, copertura, tinta), letta da `stadiumConfigFor`. La capienza è la base: ampliamenti e promozioni ci si sommano come prima. Inter/Milan e Roma/Lazio hanno lo stesso impianto. Primavera e Nazionali escluse. Nessun campo nuovo nel salvataggio.
- `src/11`: uno stadio vero coperto solo sulla tribuna principale resta così (Valencia, Siviglia); Newcastle ha la Est più bassa; in tutte le arene gli angoli salgono al livello delle tribune, sotto un tetto e un muro continui (prima all'80% e col cielo dietro).
- Rosso `__CPM_NO_G3528`.

## Fonti (lette il 28/12/2026)
Capienze: stadiumdb.com (pagina di ogni stadio) e Wikipedia «List of European stadiums by capacity». Dove le due non coincidono è stata scelta una sola cifra (West Ham 62.500 dalla pagina London Stadium; Feyenoord 51.117 da stadiumdb, Wikipedia 47.500). Barcellona: 62.652 posti aperti (Wikipedia, licenza 10/03/2026) e nessun tetto, che si monta dall'estate 2027 (en.ara.cat, 10/10/2026).

## Non confermato dalle fonti lette
- Copertura completa di Porto, Sporting, Beşiktaş, Napoli, Fenerbahçe (tribuna principale), Feyenoord (40.000 posti coperti su 51.117): messi coperti su tutti i lati.
- Angoli di Liverpool e Chelsea: lasciati aperti. Tinte di struttura e seggiolini: scelta di resa, non misura.
- Sul telefono restano al massimo due anelli (limite di prima): il terzo di München, San Siro o Bernabéu non si vede. Nessuna pista d'atletica (bocciata in passato).

## Verifiche
- `stadi-veri-3528`: verde e rosso (81 difetti). Costruisce tutti gli stadi e conta tetti, angoli e posti.
- Verdi: retro-2260, conca-2297, insegna-2262, stadi-1239, crescita-2567, led-appoggiato-2732, pullman-1401, folla-1312, schermo-2295, career-invariants, mappa-unica, test:logic.
- Ritoccati due guardiani: `stadi-1239` spegne gli stadi veri nel braccio rosso (il mondo di prima non li aveva); `led-appoggiato-2732` non conta come copertura ciò che sta a meno di un'unità dal punto di vista (un punto cadeva a 4 cm dietro l'insegna, dentro la tribuna).
- Prestazioni, budget-1631 di giorno a bracci alternati (3 giri col nuovo, 3 senza): programmi 65 contro 64-67, memoria 105-108 contro 105-109 MB, tempo per fotogramma dentro la stessa oscillazione. Stadio München: 28.426 triangoli contro 26.474.
- Non girati: gate completo, partita-vera, mappa intera, telefono vero.

## Seguito del 28/12 sera: lo stadio di Salerno

Antonio, 28/12 21:54Z: «lo stadio arechi di Salerno, fallo please».

- Prima: modello `storico_it` con angoli pieni e coperture su tutti i lati, 36.000 posti usciti dall'hash.
- Fonti: 37.180 posti, quattro tribune senza raccordi negli angoli, nessuna pista e quindi spalti vicini
  (it.wikipedia.org/wiki/Stadio_Arechi, copia del 08/04/2025); tribune scoperte, a due anelli, con «a much larger upper tier» e varchi
  negli angoli (stadiumdb.com/designs/ita/stadio_arechi).
- Ora: riga `sal` in `STADI_VERI_3528` (angoli aperti, nessuna copertura, `dist` 0,95) e campo nuovo `altoGrande`: in `buildStadium` i confini dei
  due anelli stanno in `_an3528`; senza il campo i numeri sono quelli di sempre. La tela della folla riceve le file in proporzione e
  bandiere e sciarpe della curva (src/12, `_surf185`) seguono gli stessi confini.
- Peso: 21.532 triangoli e 233 oggetti contro 25.120 e 296 di prima.
- E' l'impianto del 1990. Dal 2026 la Curva Nord e' in demolizione (salernonotizie.it, 03/12/2026) e il progetto prevede anello unico, angoli chiusi e copertura:
  da rifare quando il nuovo sara' pronto.
- Non confermati dalle fonti: colore dei seggiolini e forma delle torri faro. Restano quelli del gioco.
- Interruttore `__CPM_NO_G3528` e guardiano `stadi-veri-3528`, lo stesso del giro (33 stadi, piu' il controllo degli anelli).
