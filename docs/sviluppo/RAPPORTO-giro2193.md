# Giro 2193 · PO-2420 — il controllo delle texture non riscorre i materiali già visti

Ramo `claude/project-thread-f035q9`, base 7.999.694 + 1958 + 2192. Il banco non ha scheda grafica: i tempi sono indicativi.

## Misura di partenza (gi14 in scelta, corpi accesi, CPU x4)
- Profilo per funzione: `_un` 1,47 ms per fotogramma e `_un1338` 0,70 ms. È il controllo delle texture (src/12, intervallo di 250 ms
  dei giri 7.999.16/219/1338), che scorre 1.293 materiali (2.512 oggetti) per 18 caselle quattro volte al secondo: 6-8 ms per giro.
- Ogni otto giri l'elenco degli oggetti si rifà visitando tutta la scena (13.508 nodi): ~18-25 ms. Non toccato.

## Correzione
Dopo un giro senza texture nuove, ogni materiale ricorda la sua versione e le texture delle caselle piene (WeakMap su `sr.current`).
Se la versione è la stessa e quelle texture sono ancora al loro posto, il materiale non si riscorre. Una casella vuota che si riempie
cambia lo shader, quindi anche la versione. La firma dei materiali si somma come prima, perché decide le ricompilazioni del giro 1637.
Rosso `__CPM_NO_G2193`.

## Misure (stessa pagina, giri alternati acceso/spento, mediana, scartati i giri con l'elenco rifatto)
- Durata del giro 6,3-6,4 → 4,6-4,8 ms (dal 24 al 28% in meno). Rosso `CPM_ROSSO2193=1`: dal -7 al +7%.
- La firma dei materiali è uguale nei due lati.
- Una texture nuova messa in un materiale già visto si carica in 0,2-0,27 s.
- Guadagno sul totale: circa 7 ms al secondo con CPU x4 (~0,7% del JS). È piccolo, ma il compito lungo fra due fotogrammi si accorcia.
- Vicini verdi: trame-1338 (verde, e il suo rosso cade) e compila-1637.

## Provato e scartato in questo giro
- **Rami nascosti dentro i corpi visibili** (estendere il giro 1950 in profondità). Il censimento contava 2.647 nodi nascosti, ma il
  giro 1331 li salta già (vecchie scene CH38 avvolte da `dorme1331`). Misura: -0,3% di matrici. Tolto.
- **Materiali dei corpi uniti** (calzoncini e calzettoni uguali fra compagni). Ci sono 84 chiamate per i corpi, ognuna col suo materiale
  (85 diversi), per 9-11 ms. Calzoncini: 13 materiali e 4 firme. Il guadagno stimato è sotto 1 ms, con rischio sull'aspetto. Non fatto.

## Guardiano
`npm run texture-2193` (verde + rosso), riga src/12-13 e riga del file nella MAPPA; mappa-unica verde.
La sonda `profilo-1950.mjs` accetta ora `CPM_CHI_SALTA` (regex di chiamanti da attraversare, per esempio gli involucri del gelo).
