# Giro 1160 · PO-1386: memoria-1076 (sonda)

**Voce:** un rosso vero di stabilità segnalato dal treno. `memoria-1076` usciva rosso anche su main con «voci registrate 0», cioè non giudicato.

## Misura prima
- Banco a velocità normale: verde, con 4 voci registrate e 0 corpi vivi.
- `CPM_CPU_LENTO=6`: 9 voci e 9 corpi vivi, ROSSO.
- `CPM_CPU_LENTO=12`: stesso risultato, ROSSO.
- Sul runner, più lento ancora, a 20 s la scena non aveva ancora registrato volti, da cui «voci registrate 0».

## Causa (strumento)
La sonda aspettava tempi fissi: 20 s prima di smontare e 4 s dopo.
- Se la macchina è lenta, la scena a 20 s non ha ancora registrato i volti.
- Una cottura di volto già partita si completa anche dopo lo smontaggio, e fino ad allora tiene vivo il suo corpo. È un riferimento di passaggio, non la tabella: con CPU ×6 i corpi vivi sono 9 dopo 4 s e 0 dopo 40 s.

Il gioco è a posto: la tabella con WeakRef non trattiene le scene.

## Correzione (solo `tests/visual/memoria-1076.mjs`)
- Prima di smontare, la sonda aspetta l'evento «almeno una voce registrata», con un tetto di 180 s.
- Dopo lo smontaggio aspetta che nessuna voce sia più in cottura, con un tetto di 150 s, e solo allora forza il GC e conta.
- `CPM_NO_ATTESA1160=1` rimette le attese fisse di prima.

## Misura dopo
| prova | voci | vivi | esito |
|---|---|---|---|
| verde, velocità normale | 4 | 0 | ✅ |
| verde, CPU ×6 | 9 | 0 | ✅ |
| verde, CPU ×12 | 9 | 0 | ✅ |
| rosso (`CPM_PROVA_ROSSO=1`), velocità normale | 5 | 5 | ✅ |
| rosso, CPU ×12 | – | – | ✅ |
| `CPM_NO_ATTESA1160=1` con CPU ×12 | 9 | 9 | ❌, come prima |

## Nota per dopo (non fatta)
Una cottura di volto continua anche dopo che la scena è stata smontata: è lavoro di CPU sprecato sul telefono. Si potrebbe interromperla, ma è un'idea di prestazioni e non tocca questa voce.
