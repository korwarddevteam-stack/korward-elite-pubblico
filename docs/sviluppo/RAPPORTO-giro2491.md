# Giro 2491 (PO-2718): quando l'avversario ti salta, la camera va subito su di te

Voce nuova (PO-2718), trovata guardando partite vere (seme 110, highlight 2).

- **Difetto:** intervento fallito con l'eroe in cima al quadro: l'avversario usciva dal basso e per quasi un secondo restavano l'eroe piccolo in alto e solo prato, finché non partiva il finale (0,6 s d'attesa).
- **Correzione:** se la testa dell'eroe sta oltre un terzo sopra il centro del quadro disegnato (`_hy2118`), il finale parte subito. Vale anche per i falli dell'eroe, dove però nella partita vista (seme 113) il guadagno a occhio è piccolo.
- **Contrasto da vicino:** dopo l'unione con la 7.999.709 l'avversario passava davanti all'eroe (gi155: coperto il 30% dei fotogrammi, anche col 2491 spento). Ora la camera guarda dove saranno i corpi vicini fra 0,45 s, si sposta prima e tiene il lato scelto 0,6 s: coperto 0.
- **Guardiano:** `saltato-prato-2491` (gi31 fallita, corpi accesi): eroe in cima 25 fotogrammi contro 43 col rosso `__CPM_NO_G2491`.
- **Controlli vicini verdi:** contrasto-1978, difesa-persa-1975, intervento-1800, murata-2118, respinto-prato-2369, fallita-1803, mappa-unica. Gate completo non girato.
