# Giri 3396 e 3397 · PO-3623 e PO-3624 — Volti già pronti, mai il viso del pacchetto

Richiesta di Antonio, 28/12: «in diverse scene 3D esce l'avviso di default, non deve comparire mai. Il viso del pacchetto deve comparire solo quando c'è la folla, può essere utilizzato per personaggi secondari in scene secondarie, altrimenti non deve mai comparire. Mi raccomando, all'ottimizzazione 3D».

## Cause misurate
1. Ogni telefono preparava da sé ogni volto partendo dal ritratto: circa 2 s di lavoro l'uno sul banco, uno alla volta. Alla parata, a scena finita, 11 volti su 23 mancavano ancora.
2. Censimento a velo alzato, testa per testa, delle scene fuori partita: chi non aveva un nome o ne aveva uno senza figurina non chiedeva mai un volto (serata di presentazione, sconfitta nello spogliatoio, eroe della parata senza nome); lo staff del ritiro non lo chiedeva affatto; al tetto dell'attesa chi aspettava ancora si vedeva con la testa generica.

## Correzioni
- **3396** I 1000 volti (figurine dei giocatori e dello staff) sono preparati una volta sola con le funzioni del gioco (`node tools/volti-pronti-3396.mjs`) e messi in `assets/teste470/pronte/` nel deposito privato dei modelli: 79 KB l'uno, 80 MB in tutto, scaricati solo quando servono e tenuti dal service worker. Se il file manca, è di un'altra ricetta o la rete non risponde in 8 s (contati a pagina libera: un blocco del gioco non butta un file già arrivato), il telefono prepara il volto come prima. I file si scaricano a quattro per volta.
- **3397** Chi non ha una figurina ne prende una, sempre la stessa per quel posto; lo staff del ritiro la chiede; chi aspetta ancora il suo volto entra in scena quando è pronto (`_viso3397`: spento solo per la durata del disegno). L'attesa della scena non si allunga. La folla resta com'è.

## Misure (banco, una scena alla volta, nessun volto preparato prima)
| Scena | Prima | Dopo | Visi del pacchetto prima | dopo |
|---|---|---|---|---|
| Autografi | 13,6 s | 8,6 s | 6 | 0 |
| Festa di Natale | 16,2 s | 5,8 s | 2 | 0 |
| Parata | 18,9 s | 14,0 s | 12 | 0 |
| Scuola | 6,3 s | 4,7 s | 0 | 0 |

Una misura per braccio: sono indicazioni, non medie. Otto volti: 10,6 s → 0,2 s. Differenza dai volti di oggi su quattro campioni: trama al massimo 1,2 livelli su 255, forma al massimo 0,0004 mm.

In partita: 27 volti pronti in 1,5 s; nella prima azione da vicino nessun viso del pacchetto. All'ingresso in campo una riserva seduta in panchina, alta 8 punti a schermo, porta ancora il viso del pacchetto con pelle e capelli suoi: scelta del giro 2016 (dodici trame in più costano memoria), personaggio secondario visto da lontano.

Le 67 scene del censimento aperte dal controllo: 0 visi del pacchetto.

## Controlli
- Controlli già esistenti che misurano la preparazione sul telefono: ora la provano come strada di riserva, spegnendo i file pronti (casa-2356, volti-appunti-3083, volti-lenti-3046, volti-casa-3013, volti-nuova-3017, volti-chiusa-3069, chi-conta-3228, viso-sempre-3227, volti-autografi-2715, volti-parata-2716 e il laboratorio `teste-470.html`; solo nel braccio rosso volti-altri-3116 e viso-intero-2622). Nessuna soglia toccata.
- Rossi anche sulla base be09dfbfa: `casa-2356` punto B (teste in memoria 4-5, ne ammette 2; causa probabile, non provata: dal giro 3015 le teste sul disco si leggono insieme).
- `volti-pronti-3396`: ogni figurina ha il suo file, con la ricetta di oggi; quattro volti confrontati; otto persone vestite senza preparare nulla sul telefono. Rosso `__CPM_NO_G3396`.
- `viso-pacchetto-3397`, `-3397b`, `-3397c`: aprono tutte le scene del censimento e guardano ogni testa disegnata di almeno 8 punti. Rosso `__CPM_NO_G3396` + `__CPM_NO_G3397`.

**Regola nuova:** chi cambia la preparazione dei volti (il testo delle funzioni di cottura, gli interruttori o i dati delle teste) rifà i file con `node tools/volti-pronti-3396.mjs` e li mette nel deposito dei modelli, altrimenti `volti-pronti-3396` è rosso.
