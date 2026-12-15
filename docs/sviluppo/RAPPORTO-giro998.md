# Rapporto · giro 998 (PO-1193) · picco di velocità dello scrittore «vincitore»

Base: main 6e09b44 (7.999.349). Ramo `claude/project-thread-b84opq`. GAME_VERSION non toccata (la mette il treno).

## La domanda
Il censimento del giro 994 ha misurato, nella voce `vincitore` (il giocatore che vince il contrasto difensivo e porta via il
pallone, giro 31), un picco di **36 u/s** contro un tetto di 20 (p95 8). Salto vero o artefatto della misura?

## Cosa ho misurato
1. **Censimento ripetuto** (`CPM_TETTI825=1 CPM_SCENES=26`, 26/26 scene, 4 partite, 843 s, corpi accesi): `vincitore` n 39,
   p95 8,5, **max 10,2 u/s**. Il picco del 994 **non si è ripresentato**: è raro.
2. **Ipotesi A: ritardo di un fotogramma** (pallone scritto prima del passo del corpo, quindi spostamento del fotogramma lungo
   diviso per il tempo del fotogramma corto). Provata col tempo di scena alterno del giro 503 (`__CPM_DTALT503`, 1/60 · 0,1 s),
   scene 31 e 45, 294 fotogrammi: 11,8 u/s sui fotogrammi corti, 9,0 su quelli lunghi. **Bocciata**: nessun picco.
3. **Ipotesi B: l'aggancio della presa.** Lettura del codice (src/12, blocco del giro 31): la presa scatta col pallone a 1,2 u
   dal corpo e il pallone viene messo in un colpo sul punto del piede, 0,6 u **davanti** nel verso di conduzione. Se il
   vincitore arriva dal lato sbagliato il pallone gli sta dietro e salta fino a 1,2 + 0,6 = **1,8 u in un fotogramma = 36 u/s**
   a 0,05 s: lo stesso numero del 994. È un salto vero, visibile (circa 1,8 m attraverso le gambe in un fotogramma).

## Correzione (src/12, solo il ramo della presa)
Allo scatto della presa si conserva lo scarto fra pallone e punto del piede, poi si chiude a 6 u/s (al massimo 0,3 s): il
pallone segue il corpo e lo raggiunge, mai uno spostamento secco. Nient'altro cambia (elezione del vincitore, corsa, verso).
Rosso `__CPM_NO_G998` = vecchio aggancio. Testimone `__CPM_P998` (solo collaudo). Provocazione `__CPM_PRESA998` (solo banco):
pallone 1,15 u dietro il corpo nel fotogramma della presa, il caso peggiore, che le scene forzate da sole non danno (presa
naturale a 0,4-0,5 u dal piede).

## Guardiano `npm run presa-998` (verde + rosso), nella riga della MAPPA di src/12 accanto a fine-arco-711
Scene 31 e 45 riuscite, pagina nuova, corpi accesi, CPU 3x, giro naturale + giro provocato.

| scena | braccio verde (max u/s) | braccio rosso `__CPM_NO_G998` (max u/s) |
|---|---|---|
| gi31 naturale (presa 0,39 u) | 9,2 | 9,3 |
| gi31 provocato (presa 1,75 u) | **10,9** | **41,5** |
| gi45 naturale (presa 0,48 u) | 9,2 | 15,2 |
| gi45 provocato (presa 1,75 u) | **11,4** | **54,7** |

Verde esce 0, rosso esce 1. Anche senza provocazione la presa naturale di gi45 passa da 15,2 a 9,2 u/s.

## Altri controlli girati
- `fine-arco-711`: verde (max 10,3 u/s); rosso `CPM_NO_G711=1` esce 1 (52,4 u/s), come deve.
- `quick-gate`: QUICK PASS (141 s).

## Non girati
Gate completo `validate-situations`, `partita-vera`, catena completa e sentinelle: li giudica il treno. Il picco del 994 non è
stato rivisto in una partita vera dopo la correzione (è raro: 1 voce su 114 nel 994, 0 su 39 nel mio censimento); la prova è
il caso peggiore provocato.

Nessuna foto: il difetto è uno spostamento di un fotogramma, i numeri sopra sono la misura.
