# Giro 3761 (PO-3988): prove rosse su tiri, punizioni, parate e passi sul posto

## passi-1029
- Il braccio rosso non separava più (5-10% contro il 12% atteso): oggi molti avversari aspettano in guardia, dove la regola 1029 non agisce, e l'eroe respira a metà velocità.
- Ora si misura la strada dei piedi di chi sta fermo nella clip d'attesa: verde 0,000-0,001, rosso 0,112-0,141 in 1,5 s.
- Il verde stava al 4,9-5,4% (limite 5%) per un avversario che si voltava di 140 gradi in 1,2 s: sono passi veri. Chi si gira di più di mezzo radiante nella finestra non è «sul posto»: verde 2,0%.
- Visto e non toccato: all'apertura della scena alcuni corpi fanno un passetto di assestamento per piede dopo essere stati messi al loro posto.

## Le altre prove rosse su GitHub (corsa 52587796295): nessun difetto nel gioco
| Prova | Perché era rossa | Ora |
|---|---|---|
| `presa-2112` | sul runner la prima pagina superava i 120 s veri e le mani si misuravano appena preso il pallone (peso 0,1) | tetto 240 s, scena rifatta una volta se le mani stanno ancora arrivando. Seguite 6 scene per fotogramma: mani a 0,17 u per tutta la presa |
| `filtrante-intercetto` | sceglieva dopo 0,8 s veri, col pallone ancora altrove (x 88,9 invece di 69) | aspetta il pallone fermo sulla scena e guarda 3 s di scena. Verde e rosso rifatti |
| `rialzata-2726` | gi58 oggi ha un tuffo corto che non arriva dove la regola lavora: bracci uguali anche in locale | gi53, gi62, gi55. Verde 0,79-0,96 s a terra, rosso 1,09-1,22 in tutte e tre (due giri uguali). Limite 0,9 sulla mediana |
| `tiri-367` | gi17 a giro naturale «in rete» una volta | NON riprodotto: circa 40 tiri a passi di 33, 50 e 120 ms, il pallone batte sull'esterno della rete (z 3,95) e non entra. La prova ora stampa i fotogrammi dentro la porta |
| `raccolta-1687` (locale) | contava solo i palloni fermi entro 2,3 u dal portiere; dal giro 2660 ci va anche oltre, e in gi10 il pallone muore a 2,6-3,1 u | giudica fino a 6 u se nessun attaccante arriva prima. Verde: in mano dopo 2,1 s; rosso: mai |
| `salti-691` (locale) | tiro alto fra i tifosi: il volo oltre la linea di fondo giudicato col tetto degli esiti in campo (15 u/s), e il pallone preso dal pubblico letto come salto | oltre la linea vale la velocità del tiro; la presa del pubblico è dichiarata dal gioco (`trib`) e contata a parte |
| `portiere-410` (locale) | sceglieva 0,3 s veri dopo lo stacco: sulla macchina carica gi90 partiva con la scena non ancora a posto (2 casi su 30) | sceglie dopo 1,2 s di scena e legge solo la conclusione, non i passaggi della costruzione |

Rigiocate e verdi in locale: scatti-2212, tuffo-740, tuffo-719, reazione-portiere-2326, punizione-1272, punizione-tuffo-2403, volo-1703, pallone-naturale-2543,
volo-lontano-2818, passi-rasoterra-1568, testa-distanza-2931. Verdi su GitHub: calcio-serie-1767, respinta-1686, tiro-subito-3697, salti-274, corpo-tiro-2314, punizione-1272, tiro-vero-2129.
