# Giro 3505 · PO-3732 — la conferenza stampa prima della partita si apre subito

Richiesta (Antonio, 28/12): «Spingi tanto sull'ottimizzazione delle scene 3D perché il caricamento è molto lento».

## Cosa cambia
- La sala stampa della conferenza pre-partita, e quella della presentazione al club nuovo, si monta di nascosto nella Home (chiave `stampa`).
  Se prima c'è la riunione tecnica, si monta mentre il mister parla.
- Domanda, testata e avversario sono scritti sopra la scena e non entrano nella firma: `ScenaPronta3441` li aggiorna quando la scena passa davanti.
- Il ciclo della sala sta fermo mentre aspetta; al cambio di misura la sala si ridisegna subito (prima un fotogramma vuoto).
- Rosso unico `__CPM_NO_G3505`. Nessuna scena nuova, nessun campo di salvataggio.

## Misure (banco, processore ×2, scheda grafica simulata; telefono vero non misurato)
| | rosso | verde |
|---|---|---|
| da «Gioca» alla sala visibile | 4,9 s | 0,42-0,55 s |
| dopo la riunione tecnica, dalla domanda alla sala | 3,9 s | 0,41 s |
| pronta dopo | — | 5,8-6,8 s di Home · 12 s dall'apertura della riunione |
| fermo più lungo della Home | — | 0,96-1,16 s |

## Controlli
- `pronta-3505` verde e `:rosso` (cadono A e R, come atteso).
- `pronta-3504`: la prova D contava anche la sala stampa ora pronta; esclusa, verde.
- `subito-3236`, `prematch-3235`, `sala-1360`, `sala-1187`, `conferenza-192`, `apertura-3d-3341`, `mappa-unica` verdi; check-src eseguito.

## Non fatto
Interviste dopo la partita e della settimana: si aprono come prima. Gate completo, partita-vera, memoria-2483 e mappa intera li fa il treno.
