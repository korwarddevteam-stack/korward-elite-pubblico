# Giro 3246 · PO-3473 — La convocazione dal divano di casa

Richiesta di Antonio (27/12): «le convocazioni in nazionale delle fasi finali devono essere epiche» · «tipo sono a casa con la famiglia
davanti alla TV e il mister mi convoca». È un'eccezione voluta da lui al fermo delle novità: **esce da sola, in una versione separata**.

## Cosa cambia
- Alla prima gara di ogni Mondiale o Europeo (fase finale) si apre un salotto 3D di sera: la famiglia sul divano, il CT in tuta coi colori e
  lo stemma della Nazionale legge la lista in TV reparto per reparto, silenzio, il tuo nome, mani nei capelli, salto, abbraccio, messaggi.
  Circa 20 s; «Salta» chiude, un tocco passa allo stacco dopo. Poi la lista intera, la maglia e il girone (scena 2461, accorciata).
- La famiglia è quella vera (`player.life`): compagna, neonato in carrozzina o figlio cresciuto; senza compagna, mamma e papà.
- **Difetto trovato e corretto:** chi simulava la prima gara non vedeva mai la convocazione, perché la scena stava solo sulla strada di
  «Gioca». Ora arriva anche con «Simula» (`simulaEM3246`), una volta per edizione. «Vai al prossimo momento» si fermava già sul torneo.
- Qualificazioni e amichevoli restano com'erano; da infortunato non sei convocato e la scena non c'è. Senza 3D resta la scena 2461 intera.
- I volti di CT e papà si preparano dalla Home (`scaldaSala3246`). In salotto la musica della cerimonia tace.
- `sc.compagni` ([{n,tipo,club,frase}]) è letto se c'è: nella lista in TV e nella riga «Con te in Nazionale». Lo riempie il ramo
  `claude/project-thread-asv44m`; senza quel ramo non compare niente.

## Dove
`src/16` in fondo (salotto), `src/17` `Convocati2461` (`S.dopoSalotto`), `src/18` (`festa848.sala3246`, `simulaEM3246`, precottura).
Nessun campo nuovo nel salvataggio. Ritirata: `__CPM_NO_G3246`.

## Misure
Guardiano `npm run salotto-3246` (verde + rosso, ~8 min): Mondiale simulato, giocato, saltato, 3D rotto, infortunato, qualificazioni.
Durata a schermo 19-20 s. Sul banco (senza scheda grafica) il velo dura 11-12 s; coi volti preparati 8 s; se si preme mentre li sta ancora
preparando 20 s (prima dell'unione coi giri 3227-3228 erano 94). Sul telefono non misurato.
Foto: 384x758, 360x640, 1280x720; Italia, Brasile, Germania; cinque carnagioni (`tara-3246.mjs`). Sonda `foto-3246.mjs`.

## Limiti
I volti di oggi non aprono la bocca; il figlio ha un'espressione un po' seria. Non provato sul telefono vero.

## Seconda versione: il momento dopo il nome
- Silenzio sul nome (mani in testa), poi boato dalla strada e fuochi alla finestra; salto dal divano in 0,4 s con la camera a mano; padre con le braccia al cielo, madre con le mani al viso; abbraccio petto a petto con le mani sulla schiena (genitori, compagna, neonato, figlio).
- La madre ha capelli grigi e rughe sulla trama del viso; la vita della gonna lunga e' stretta sul busto; la gonna da seduta non resta piu' sul divano quando ci si alza.
- La lista a due colonne ha un fondo scuro (solo dopo il salotto).
- Filmato: `video-3246.mjs` (orologio finto, un passo per fotogramma: i movimenti hanno la velocita' vera anche sul banco lento).
- Suono non ascoltato sul banco (nessun audio nelle prove): si giudica sul telefono.
- Ritocchi: con i genitori l'abbraccio sta davanti al divano (le gambe del padre non ci entrano piu'), il padre e' di fianco e i tre visi si vedono sempre; pelle della madre tarata per il suo modello (`resa3246`): guance da 166,111,96 (grigia) a circa quelle del padre.
