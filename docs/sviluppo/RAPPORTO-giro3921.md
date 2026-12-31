# Giri 3921 e 3922 · PO-4148 e PO-4149 · Festa nello spogliatoio: mister senza volto e scatti

Antonio, 30/12: «La scena dello spogliatoio in festa, ha mostrato per un attimo il mister senza volto e le scene scattavano».

## Cosa si e' riprodotto (sito `dist-web` della 828, scheda grafica simulata)
1. **Volti in ritardo.** Processore x6 e teste da cuocere sul telefono: a 20 s l'attesa si toglieva comunque (21,4 s) con il mister e tre compagni non pronti. Nel primo piano del mister il posto era
   vuoto, e i volti arrivati a scena aperta la fermavano 0,3-0,8 s l'uno. Uguale coi giri 3863 e 3864 spenti: il difetto c'era gia'.
2. **Scheda grafica persa.** Se il telefono la toglie alla pagina (passando da un'app all'altra), al ritorno 4-5 fermi da 0,3 a 2,8 s sotto gli occhi. Anche questo uguale coi due giri spenti.

Quale dei due sia capitato ad Antonio non si puo' confermare: il telefono non lascia traccia. Non rifatto: un corpo visibile a cui manca solo la testa.

## Correzione (src/16)
- **3921** `_ancora3921`: passati i 20 s l'attesa resta finche' i volti stanno davvero arrivando (la cottura va avanti, o al piu' 10 s di silenzio): fino a 30 s per tutti quelli del quadro, fino a 45 s per eroe,
  mister, presidente e capitano. Se non arriva piu' niente si apre come prima. «Salta» resta. Vale per tutte le scene con l'attesa. Rosso `__CPM_NO_G3921`.
- **3922** `_persa3922`: scheda grafica persa a scena aperta, la scena torna sotto l'attesa con l'orologio fermo, rifa' li' i materiali e riprende da dov'era. Vale anche per il gala; mai in partita.
  Se la scheda non torna entro 8 s l'attesa si toglie. Rosso `__CPM_NO_G3922`.

## Misure (stesso banco)
| | prima | dopo |
|---|---|---|
| festa x6, volti da cuocere | apre a 21,4 s, mister assente | apre a 34,6 s, mister presente; fermi al massimo 0,3 s |
| scheda persa durante la festa (x3) | 0,76 + 1,60 + 0,26 + 0,82 s di fermi visibili | nessun fermo visibile dopo la ripresa; 7 s coperti (scheda simulata) |
| festa x4, teste gia' pronte | 8,6 s | non cambia strada: la proroga scatta solo dopo i 20 s |

Costo: su un telefono molto lento e con volti mai visti l'attesa e' piu' lunga. Le teste dei nomi noti arrivano gia' pronte e non passano di qui.

## Guardiano
`npm run festa-volti-3921` (F festa, A accademia, N volti che non arrivano mai, K festa e L gala con scheda persa, E errori). Verde; col rosso falliscono F, A, K e L. Il dopo partita usa lo stesso spogliatoio
della festa: non ha una prova sua qui, il suo percorso vero lo fa `pronta-3604`.

Le maglie e i volti neri dopo la perdita della scheda sono del giro 3981, altro lavoro.

## Rosso che c'era gia'
`corpi-apertura-3553`, parte A primavera2 (modello dei corpi in ritardo di 7,5 s, tetto accorciato a 6 s): la scena si apre senza persone a 12 s. Rosso allo stesso modo sulla 828 (2 volte su 2).
Provato ad aspettare anche i corpi appena arrivati: non lo cura e allunga la presentazione, quindi tolto.

`fuori-quadro-3256`, parte B dello spogliatoio: tolti il 18 % dei disegni contro il minimo richiesto; uguale sulla 828. Nella scena rifatta ci sono piu' persone nel quadro.

## Guardiano sistemato
`sala-subito-3863` era rosso anche sulla 828: a processore x2 le sale oggi si costruiscono in circa 0,2 s, quindi in due soli pezzi e niente da giudicare. Ora gira a x5, stesse soglie: verde, e il suo rosso resta rosso.

## Insieme al giro 3981-3982 (ramo aqxl9a, 1c1f40346 e seguenti)
Uniti in locale e provati sulla festa buttando il processo grafico, prima e durante la scena: niente di nero, il mister col suo volto, la scena riprende da dov'era. Conflitto in `_velo1029`: tenere tutte e
due le condizioni (`&&!_ancora3921(V,s,c,r)` prima del loro `{if(!_vuote3982(V,s,r))V.ok=2;}`).
