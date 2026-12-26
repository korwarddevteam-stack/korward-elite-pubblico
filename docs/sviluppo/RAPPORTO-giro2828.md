# Giro 2828 · PO-3055 · I monumenti di Roma, Salerno e delle altre 25 città italiane

Antonio, 25/12 23:59 e 26/12 00:00: «Il Colosseo eccetera?» · «2/3 cose fondamentali ci devono essere per città».
Sul ramo ci sono anche 2757 (bandiere, fumo, cori), 2816 (campetto) e 2817 (24 città estere).

## Cosa cambia
- **Parata**: ai lati della via la fila di palazzi si apre su due piazze, ognuna con un monumento vero in 3D, illuminato. La via gira nello stesso tempo delle quattro riprese (30 s), così ogni monumento torna sempre nella stessa inquadratura.
- **Roma**: Colosseo a sinistra (dietro l'eroe che alza il trofeo), Vittoriano a destra, San Pietro nel panorama. **Salerno**: Stazione Marittima e golfo a sinistra, duomo a destra, castello di Arechi in alto.
- **Un monumento solo per ripresa**: la via si ripete ogni 96 u e se ne vedevano due uguali.
- **Niente sparizioni**: riguardando il video di Salerno la Stazione Marittima spariva per circa mezzo secondo fra l'ultima e la prima ripresa (e il Colosseo a Roma). La copia da tenere accesa era contata col segno sbagliato quando la via ricomincia. Rimesso l'errore, il guardiano diventa rosso (1 sparizione per città).
- **San Pietro**: in parata sembrava posato sul tetto di un palazzo. Ora sta sopra il Colosseo, col tamburo in vista.
- **Pali**: i pali delle luminarie attraversavano ancora il quadro a 6-8 s. Ora si assottigliano e spariscono fra 36 e 24 u dalla camera.

## Misure
| Controllo | Esito |
|---|---|
| monumenti-2828 (nuovo): 82 club, due copie insieme, pali | verde: 0 istanti con due copie, 0 sparizioni su 960 fotogrammi per città, palo largo 0 · rosso `__CPM_NO_MONU2758`: 0 forme, palo 6,5-7,3% del quadro |
| citta-2508 (parata), monumenti-2817, parata-pulita-2757, parata-1755, 705, 833, 838, 969, 1029, campetto-2816, parata-legibility, design-system, tema-unico, mappa-unica | verdi |
| Peso (città e monumenti accesi e spenti nello stesso istante) | +554 triangoli su circa 150.000, +3 disegni, 160 contro 154 ms sul banco |

`citta-2508` era diventato rosso sul tempo della parata: fra i suoi due bracci cambia la folla nel quadro (fino a 60.000 triangoli). Ora misura città accesa e spenta a turno nello stesso istante; il margine (15% + 1 ms) non è cambiato.

**Non girati**: mappa intera e 17 sentinelle (al treno); citta-vita-2602 dopo le ultime unioni. Fluidità sul telefono: non misurata.

## Monumenti e fonti
«2598» = verificato in `giri/giro2598/RAPPORTO-giro2598.md`.

| Città | Monumenti 3D | Fonti |
|---|---|---|
| Roma | Colosseo · Vittoriano (San Pietro nel panorama) | [turismoroma](https://www.turismoroma.it/it/luoghi/lanfiteatro-flavio-colosseo) · [turismoroma](https://turismoroma.it/it/luoghi/monumento-vittorio-emanuele-ii-vittoriano), [Wikipedia](https://en.wikipedia.org/wiki/Vittoriano): 16 colonne, due quadrighe, marmo bianco (San Pietro: 2598) |
| Salerno | Stazione Marittima · Duomo (Arechi nel panorama) | [Wikipedia](https://en.wikipedia.org/wiki/Salerno_Harbor_station) · [Wikipedia](https://en.wikipedia.org/wiki/Salerno_Cathedral): campanile di 56 m, archetti e bifore |
| Napoli | Maschio Angioino · Castel dell'Ovo | [Wikipedia](https://en.wikipedia.org/wiki/Castel_Nuovo) · [discovercampania](https://nuovo.discovercampania.it/esplora-la-campania/territorio/napoli/andare-vedere-napoli/castelli-napoli) |
| Milano | Castello Sforzesco · Duomo | [Wikipedia](https://en.wikipedia.org/wiki/Sforza_Castle) · 2598 |
| Torino | Gran Madre · Mole | [archeomedia](https://www.archeomedia.net/wp-content/uploads/2018/10/GRAN-MADRE-di-DIO_55.pdf) · [Wikipedia](https://en.wikipedia.org/wiki/Mole_Antonelliana) |
| Firenze | Palazzo Vecchio · Duomo | [Wikipedia](https://en.wikipedia.org/wiki/Palazzo_Vecchio) · 2598 |
| Genova | Lanterna · San Lorenzo | [Wikipedia](https://en.wikipedia.org/wiki/Lanterna_di_Genova) · [Wikipedia](https://en.wikipedia.org/wiki/Genoa_Cathedral) |
| Venezia | Rialto · campanile di San Marco | [Wikipedia](https://en.wikipedia.org/wiki/Rialto_Bridge) · [Wikipedia](https://en.wikipedia.org/wiki/St_Mark%27s_Campanile) |
| Bologna | San Petronio · Due Torri | [bolognawelcome](https://www.bolognawelcome.com/it/cosa-fare/cultura/basilica-di-san-petronio): facciata incompiuta, in parte in marmo · [Wikipedia](https://en.wikipedia.org/wiki/Garisenda) |
| Pisa | Battistero · Torre | [Wikipedia](https://en.wikipedia.org/wiki/Piazza_dei_Miracoli) |
| Bergamo | Porta San Giacomo · Campanone | [thewom](https://travel.thewom.it/italia/lombardia/bergamo-alta.html) |
| Palermo | Teatro Massimo · Mondello | [italia.it](https://www.italia.it/it/sicilia/palermo/teatro-massimo-palermo) · [italia.it](https://www.italia.it/it/sicilia/palermo/antico-stabilimento-balneare-di-mondello) |
| Cagliari | Sella del Diavolo · Bastione Saint Remy | [FAI](https://fondoambiente.it/luoghi/promontorio-della-sella-del-diavolo) · [sardegnaturismo](https://sardegnaturismo.it/it/esplora/bastione-saint-remy) |
| Bari | Teatro Margherita · San Nicola | [siviaggia](https://siviaggia.it/varie/tutti-segreti-teatro-margherita-bari/323513/) · [thewom](https://travel.thewom.it/italia/puglia/bari/basilica-di-san-nicola.html) |
| Verona | Arena · Torre dei Lamberti | [archeoveneto](https://archeoveneto.beniculturali.unipd.it/en/ricerca/file/?recid=73) · [torredeilamberti](https://torredeilamberti.it/en/storia/) |
| Udine | Loggia del Lionello · Castello | [Wikipedia](https://en.wikipedia.org/wiki/Piazza_Libert%C3%A0) |
| Parma | Battistero · Duomo | [italia.it](https://www.italia.it/it/emilia-romagna/parma/battistero-di-parma) · 2598 |
| Modena | Palazzo Ducale · Ghirlandina | [Wikipedia](https://en.wikipedia.org/wiki/Ducal_Palace_of_Modena): barocco, tre piani · [italia.it](https://www.italia.it/it/emilia-romagna/modena/torre-civica-ghirlandina) |
| Cremona | Battistero · Torrazzo | [turismocremona](https://www.turismocremona.it/en/la-cattedrale-il-torrazzo-e-il-battistero) |
| Lecce | Santa Croce · campanile del Duomo | [FAI](https://fondoambiente.it/luoghi/basilica-di-santa-croce-lecce) · [artribune](https://www.artribune.com/?p=813091) |
| Como | Tempio Voltiano · Duomo | [italia.it](https://www.italia.it/it/lombardia/como/tempio-voltiano) · 2598 |
| Brescia | Capitolium · Duomo Nuovo | [finestresullarte](https://www.finestresullarte.info/viaggi/brescia-cosa-vedere-10-luoghi-ad-arte) · [italia.it](https://www.italia.it/it/lombardia/brescia/duomo-nuovo-brescia) |
| Bolzano | Castel Mareccio · Duomo | [suedtirolerland](https://www.suedtirolerland.it/it/cultura-e-territorio/castelli/castel-mareccio/) · [suedtirolerland](https://www.suedtirolerland.it/it/cultura-e-territorio/attrazioni/duomo-maria-assunta/): campanile di 65 m |
| La Spezia | Ponte Thaon di Revel · Castello San Giorgio | [gpsmycity](https://www.gpsmycity.com/attractions/ponte-thaon-di-revel-(thaon-di-revel-bridge)-64239.html) · [italia.it](https://www.italia.it/it/liguria/la-spezia/musei/castello-san-giorgio): sull'altura del Poggio |
| Cosenza | Castello svevo · Ponte di Calatrava | [italia.it](https://www.italia.it/it/calabria/cosa-fare/cosenza-cosa-vedere-nell-atene-italia) · [Wikipedia](https://en.wikipedia.org/wiki/San_Francesco_di_Paola_Bridge) |
| Cesena | Rocca Malatestiana · Duomo | [romeartlover](https://romeartlover.it/Cesena.html) |
| Cittadella | porta delle mura · Torre di Malta | [italia.it](https://www.italia.it/it/veneto/padova/cittadella/mura-cittadella) |

Tutte le 27 città italiane hanno due monumenti esistenti in 3D.

**Dettagli della forma che le fonti lette non confermano**: fasce di San Lorenzo; colori e colonne del Tempio Voltiano; dettagli del Capitolium; forme precise di Castello San Giorgio, Rocca e duomo di Cesena, Sella del Diavolo, torri di Palazzo Ducale di Modena, mattoni in alto a San Petronio, facciata del duomo di Salerno; disegno e colori del tetto del duomo di Bolzano. Le proporzioni sono semplificate.

## Limite noto
Nelle altre scene con la città (aereo, autografi, ufficio, scuola) i monumenti italiani restano nel panorama dipinto, come dal giro 2598.
