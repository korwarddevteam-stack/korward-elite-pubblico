# Giro 4058 · PO-4285 · L'ingresso in campo sui telefoni lenti

Antonio, 1/1: «con A21s, ingresso in campo scatta sempre» · «tutte le scene 3D con A21s sono un po' scattose» (versione 844, Galaxy A21s).

## Causa misurata
Processore rallentato di 6 volte (stima della distanza fra il banco e l'Exynos 850), scheda grafica finta, qualita' ridotta. L'ingresso costa circa 570 ms di conto a
fotogramma contro i 94 di un'azione: i venti bambini per mano ne prendono circa la meta' (pose 159, mano nella mano 54, disegno circa 68). Fiamme, flash e fuochi del giro
3807: circa zero. Con 1,5 fotogrammi al secondo e il passo massimo di 0,12 s, i dieci secondi di scena ne duravano 50.

## Che cosa cambia
1. Solo quando il telefono e' lento (mediana di sei fotogrammi sopra 90 ms, o qualita' ridotta gia' ricordata) il primo bambino che cammina e il primo fermo si calcolano come
   sempre, gli altri nello stesso stato ne copiano le ossa sul proprio corpo. Viso, taglia, divisa e mano nella mano restano di ognuno. Rosso `__CPM_NO_G4058G`.
2. Nello stesso caso il passo massimo dell'ingresso e' 0,2 s: la scena non dura il triplo.
3. Un ingresso sotto 3,5 fotogrammi al secondo (mediana di dodici) fa partire la qualita' ridotta dalla PRIMA azione, ricordata con le regole 1632/3043, che la riportano piena
   se il telefono regge. Ritirata `__CPM_NO_G4058Q`.
Sui telefoni buoni non cambia niente: nessuna copia, stesso passo.

## Misure (CPU x6, due coppie prima/dopo; il banco era piu' carico nella prima)
| | prima | dopo |
|---|---|---|
| conto per fotogramma, mediana | 659 · 437 ms | 513 · 337 ms (-22 · -23 %) |
| fotogrammi al secondo | 1,5 · 2,2 | 1,8 · 2,8 |
| durata dell'ingresso | 53,8 · 38,9 s | 26,8 · 17,7 s |
Meglio, NON fluido: resta il disegno di circa 540 pezzi. Vale il conto del processore; il tempo della scheda grafica del telefono vero non si misura qui.

## Provato e scartato
- Saltare le ossa nella visita della scena, in tutte le scene 3D: guadagno dentro il rumore. Tolto.
- Un materiale solo per maglie uguali: nessuna coppia davvero uguale (ognuna ha i suoi ritocchi allo shader). Tolto.

## Definizione sotto 1,0 (solo misura, NON attivata)
Stesso fotogramma di un'azione, qualita' ridotta: il conto del processore non cambia (10,4 ms a 1,0 e 9,6 a 0,75), il tempo totale col disegno fatto dal processore del banco
scende da 301 a 271 ms. Questo secondo numero NON vale per un telefono vero. Sull'A21s pesa soprattutto il conto: guadagno atteso piccolo. Foto in project-files giri/giro4058.

## Dopo la produzione
Corpi lontani in un solo pezzo, materiali condivisi, pezzi fermi dello stadio uniti.

## Guardiano
`npm run ingresso-lento-4058` (verde, telefono buono, rosso).

## Prove
Verdi: ingresso-lento-4058, mappa-unica, test:logic, save-compat, ingresso-3283, ingresso-294, ingresso-285, ingresso-3807, bimbo-1108, bimbi-3976, qualita-1632, qualita-3043,
definizione-3216, tunnel-285, lento-4054.
- quick-gate: rosso due volte, verde la terza; i due rossi erano diversi fra loro (scena 0 firma dell'eroe, scena 28 pallone lontano). Sulla 844 verde due volte su due.
- ingresso-2149: «verde non giudicato» (la fila finisce prima delle letture) in ogni corsa di questo ramo e in tre su quattro della 844, stesso banco. Con letture ogni 0,2 s invece
  di 1,5 e' verde due volte su due su questo ramo, rosso confermato, stesse misure della 844. La sonda del repository non e' cambiata.
- NON girati: gate completo, partita-vera, tunnel-245, prova-sito.
- Dopo l'unione della 846: ingresso-lento-4058, mappa-unica, test:logic, quick-gate verdi.
