# Giro 1007 · PO-1165 — Chiedi al procuratore: le idee più semplici

Scelta di Antonio sulla scheda (15/12 20:02 UTC): «Quella + le idee più semplici».

## Cosa c'era già (verificato su main)
La richiesta del 14/12 («chiedere se fattibile andare nella squadra del cuore») e quella dell'11/12 («esperienza all'estero, cercami
squadre») sono **già su main** (tab Agente → «Chiedi al procuratore», funzioni `valutaClubAgente`/`proposteEsteroAg`/`contattoClubAgente`
in src/06, guardiano `agente-cuore`). Non le ho rifatte: il guardiano `agente-cuore` resta verde.

## Le idee semplici aggiunte (dalle 6 del rapporto agente-cuore)
1. **«🏆 Voglio giocare le coppe europee»** (idea 3), terzo tasto del riquadro: il procuratore propone al massimo 3 club che oggi stanno
   in zona Europa nel loro campionato, fattibili prima, mai il tuo club. Nel tuo campionato legge la **classifica vera** (appena c'è una
   giornata giocata: «1° in classifica»); gli altri campionati il gioco non li simula giornata per giornata, quindi li ordina per prestigio
   e lo dice («di solito da 2° posto»). Posti europei = `postiEuropa530` (la regola del rollover), coppa = `coppaPerPosto763`. Se il tuo
   club è già in coppa quest'anno lo dice. Esito e contatto sono quelli di sempre (`valutaClubAgente`, `contattoClubAgente`, pista
   `europa` con 🏆 nel riquadro).
2. **«🏠 Tornare a casa»** (idea 2, versione semplice): dai 30 anni, con la squadra del cuore altrove, il procuratore lo propone lui nel
   riquadro («Parliamone» apre la valutazione del cuore). Senza cuore scelto ti chiede quale sia («Te lo dico»). Se già giochi nel club
   del cuore: una riga di nostalgia («Indossi la maglia della tua squadra del cuore»).

Campi nuovi: nessuno (nessun SAVE bump). Rosso `window.__CPM_NO_G1007` = com'era.

## Non fatte (non sono «semplici»)
Idea 1 rinnovo a vita con clausola bandiera (tocca i contratti), 4 prestito mirato per giocare di più (tocca i prestiti), 5 avvisi sul club
del cuore nel tempo (eventi nuovi), 6 rinuncia a parte dello stipendio (trattativa). Restano proposte.

## Controlli
| Controllo | Esito |
|---|---|
| `npm run agente-1007` (nuovo, riga src/18 della MAPPA) | ✅ verde: 3 proposte fattibili dalla zona Europa, zona dalla classifica vera (club più debole in testa → 1°) o dal prestigio (7 in Lega A), ritorno 31 anni cuore→proposta / 25 anni→niente / senza cuore→te lo chiede / già nel cuore→niente; schermata fino all'esito «si», errori 0. Rosso `__CPM_NO_G1007` bocciato |
| `agente-cuore` · `agente-198` | ✅ |
| `test:logic` · `save-compat` 15/15 · `design-system` · `mappa-unica` · `career-critical` | ✅ |
| `build-src` + `check-src` | ✅ IDENTICO |
| Gate 14/14, `partita-vera`, catena completa | **non girati**: nessun tocco a motore o partita; src/06 non ha riga nella MAPPA → il treno gira la mappa completa |

Foto 412×915 (project-files `giri/giro1007/`): `agente-1007-ritorno.png`, `agente-1007-coppe.png`, `agente-1007-esito.png`.

## Da notare
- Fuori dal tuo campionato «zona Europa» è una stima per prestigio, non una classifica: il testo lo dichiara.
- `GAME_VERSION` non toccata (rilascio automatico/treno).
