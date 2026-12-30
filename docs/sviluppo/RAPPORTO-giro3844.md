# Giro 3844 / PO-4071: il picco di memoria negli highlight. MISURATO E LASCIATO

Nessuna modifica al gioco. Banco, partita vera (percorso `memoria-2483` parte B), oggetti + buffer.

## Che cos'e' il picco
| momento | lettura normale | con pulizia forzata ogni 2,5 s |
|---|---|---|
| prima della partita | 280-322 MB | 175-201 |
| ingresso | 382-405 | 233-241 |
| primo highlight | 400-430 | 234-236 |
| resto della partita | 245-278 | 237-244 |

La memoria davvero usata non sale negli highlight. Il resto e' scarto del caricamento gia' libero, che il browser riprende da solo circa un minuto dopo (una sonda per braccio).

## Chi produce lo scarto
331 MB di aree di lavoro nei primi 50 s, in centinaia di punti: scritte delle maglie 47 MB in quattro voci (la piu' grossa 19), calzettoni 14 MB, modelli letti 10 MB, file 8 MB, volti e trame sotto i 7 l'una.
Gli oggetti: clonazione dei modelli, azioni dei gesti, folla, volti, tutti sotto i 35 MB. Una parte delle scritte resta viva apposta: serve a ricaricare la tela quando la scheda grafica l'ha lasciata andare (3144).

## Su un dispositivo con poca memoria
Motore limitato a 170 MB di oggetti (limite scelto da noi, non misurato su un telefono), 3 coppie alternate, una prova alla volta:
| | senza limite | con limite |
|---|---|---|
| picco | 463 · 490 · 394 | 275 · 268 · 266 |
| campo 2D raggiunto | 39 · 38 · 37 s | 42 · 46 · 50 s |

Lo scarto viene ripreso appena serve e la partita prosegue senza chiudersi. Il costo e' 3-13 s di caricamento in piu' con quel limite.

## Perche' si lascia
Per togliere una parte sensibile dello scarto bisognerebbe riscrivere decine di preparazioni (divise, volti, modelli), con rischio su nitidezza e volti, per un numero che scende da solo quando serve. Riprendere il lavoro solo se un telefono vero chiude il gioco durante il caricamento.

## Trappole
- `Memory.simulatePressureNotification` non arriva al motore: 236-364 ms e nessun MB ripreso. Non prova nulla.
- Un valore alto di `performance.memory` nel primo minuto di partita non e' una perdita: rifare la lettura con la pulizia forzata.

Sonde: cartella di progetto `misure/giro3844/`. Non girati controlli: nessun file del gioco cambiato.
