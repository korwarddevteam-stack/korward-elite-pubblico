# Giro 1706 · PO-1933 · La pioggia negli highlight

Voce nuova: Antonio 23/12 23:33 «la grafica degli highlights eroe deve essere bella spinta, devono dire WOW».

**Prima**: delle 700 gocce attorno alla camera ne cadeva nel quadro una decina, corte e tozze; a terra non succedeva niente.

**Cosa cambia** (src/12, rosso `__CPM_NO_G1706`): righe d'acqua sottili in tutto il quadro, inclinate dal vento; schizzi dove toccano l'erba;
dal piede che calcia sul bagnato si alza anche acqua; prato bagnato appena piu' lucido. La neve non cambia.

**Costo**: un disegno al posto di due, posizioni calcolate dalla scheda grafica (il processore non riscrive piu' 1.350 posizioni a fotogramma).
Qualita' ridotta: meta' gocce, niente schizzi. `budget-1631` pioggia gi14: tutto sotto i tetti tranne i programmi (70 contro 63,2), tetto non toccato.

**Guardiano** `npm run pioggia-1706`: stessa inquadratura con e senza meteo. Verde 7,1% dei pixel in alto e 4,3% in basso, un disegno, nessun errore
di shader. Il rosso cade sul numero di disegni (due), non sui pixel: le vecchie gocce erano poche ma grosse.
`bagnato-2112` verde (ha bocciato la prima stesura del prato, troppo velata). `pioggia-2112` gira ora col 1706 spento: giudica i vecchi punti e la neve.
