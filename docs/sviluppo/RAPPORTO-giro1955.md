# Giro 1955 (PO-2182) · qualità ridotta automatica: in tempo, mai a metà azione, niente altalena

Misura usata: la regola del giro 1632 (src/11, `passo1632`) fatta girare in node su telefoni simulati (fps dichiarati per livello,
highlight da 4 e 8 s di scena, 20 s di gioco fluido fra due highlight, 30 highlight) + profilo CPU x4 sul banco (highlight forzato 50)
per sapere quanto pesano oggi gli effetti cari. Il banco non ha scheda grafica: i millisecondi sono indicativi.

| telefono simulato (piena/ridotta fps) | prima riduzione | cambi in 30 highlight | cambi a metà azione |
|---|---|---|---|
| 15/20 (lento) | dopo 16 s di highlight (2°-4° highlight) | 1 | 0 |
| 28/60 (buono) | mai | 0 | 0 |
| 22/48 regola 1632 | 16 s | **12** (altalena ogni 4-6 highlight) | 0 |
| 22/48 con 1955 | 16 s | 3 (giù, su, giù e resta) | 0 |

- **In tempo:** sì, dopo 15-16 s di highlight (la prima finestra di 5 s si butta per le compilazioni), e la scelta si ricorda per le partite dopo.
- **Mai a metà azione:** sì, per costruzione (il cambio entra solo quando cambia l'azione); 0 cambi dentro un highlight in tutte le corse.
- **Altalena:** possibile con la regola del 1632 se «ridotta» supera 45 fps dove «piena» sta sotto 24. Oggi gli effetti cari pesano ~15-20%
  (banco CPU x4, highlight: JS 60,5 → 50,9 ms per fotogramma in conclusione, 50,5 → 45,5 in scelta), quindi oggi non succede; con gli
  effetti cari che crescono (stadi, highlights WOW) diventa possibile. Correzione: se la qualità risale e poi deve riscendere, resta
  ridotta per il resto della sessione (`Q1632.blocco`). Rosso `__CPM_NO_G1955`.

Guardiani: `npm run qualita-1955` (nuovo, node, ~1 s; verde PASS, rosso 12 cambi) · `qualita-1632` PASS (statico, verde, rosso).

## Il buco peggiore da 150-183 ms negli highlight (percorso vero, CPU x1)
Profilo CPU campionato + traccia del browser nelle stesse finestre: nel buco il JS del gioco pesa pochi ms, 131-152 ms sono «(program)»;
la traccia mostra Commit e GPUTask fino a 151-153 ms, mentre i richiami del fotogramma (rAF) arrivano al massimo a 73 ms. È il disegno
della scheda grafica simulata del banco (niente GPU): niente da spezzare o anticipare nel codice del gioco. Su un telefono vero quel tempo
lo fa la GPU e si giudica solo lì.

## Grafica entrata oggi: 682 (3158da31) contro 687 (2e358214), banco, CPU x4, budget-1631 in misura
Prima corsa, in sequenza: JS +15-35% sulla 687. Bracci ALTERNATI sulla stessa macchina (gi14, giorno): scelta 682 86 / 78,4 ms, 687
70,9 / 79,2 ms; conclusione 682 74,6 / 74,5, 687 78,8 / 77,1 ms. Profilo gi14: 682 112-116 ms JS per fotogramma, 687 101-106. Le due
versioni si mescolano: la prima differenza era la macchina che rallentava fra corse in sequenza. Il resto (tutte e tre le condizioni):
chiamate di disegno +2-7, triangoli +2-5%, programmi +1-3, trame +0,6 MB, memoria JS +1-3 MB. **Nessun peggioramento**; la 686 sta in mezzo.
Regola: due versioni si confrontano solo a bracci alternati, mai con corse in sequenza.
