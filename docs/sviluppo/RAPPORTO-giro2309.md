# Giro 2309 · PO-2536 — Le teste rasate hanno la ricrescita della figurina

**Richiesta (Antonio, 24/12):** «migliora tutti i dettagli 3D».

**Difetto.** Su 117 giocatori rasati (di 930), quelli con la cima coperta avevano i lati e la nuca molto piu' chiari della figurina e spenti di colore: la densita' era fissa (0,55) e il colore
veniva riportato verso la pelle. Davanti restava la ricrescita vera del ritratto, che cosi' sembrava un ciuffetto staccato. I rossi avevano la nuca marrone-rosa.

**Correzione** (src/16, rosso `window.__CPM_NO_G2309`):
- il colore dei lati e della nuca e' quello letto dalla figurina appena sotto la cima (`R.ca2309`), densita' 0,92;
- la linea della tempia (giro 2158) vale anche in alto e i due lati non si scostano piu' di 8 mm;
- l'ombra di studio sul lato della fronte non e' piu' letta come ricrescita (681, 699);
- il margine della maschera (giro 2111) vale anche per i rasati: col tono nuovo si sarebbe vista la riga di giunzione dietro la testa.
Volti, pelle e teste a cima calva non cambiano. Nessun disegno o trama in piu'.

**Misure** (guardiano nuovo `rasati-2309`, stampa sotto, 20 teste con la cima coperta).
| | prima | dopo |
|---|---|---|
| distanza del tono dalla figurina (mediana, % della pelle) | 18,5 | 4,1 |
| macchie sulla fronte (testa peggiore) | 11,8 % | 0 % |

Guardate a occhio tutte le 117 teste, di fronte e a 45 gradi.

**Controlli rifatti, verdi:** rasati-2309, rasati-2112, fili-2111, teste-470, teste-568, teste-502, visi-493, barba-589, basetta-620, pizzetto-667, nuca-2087, tempia-2089, ricci-2090, tempia-2158,
guance-2159, mandibola-2160, barba-bordo-2161, tondo-2186, capelli-2230, barba-2231, neutro-2196, mappa-unica.
**Rosso da prima:** attaccatura-414 di notte (mister 6,8 contro 5, stesso numero su main).
**Non girati:** gate completo, partita-vera, sentinelle.

**Resta:** i rasati a cima calva con un'ombra leggera in cima (per esempio 72) non hanno ancora quell'ombra; lo spigolo in alto alla tempia e' ancora un po' netto.

Foto: `giro2309-prima-dopo.jpg`.
