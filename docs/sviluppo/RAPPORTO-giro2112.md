# Giro 2112 · PO-2339 · Teste rasate viste da dietro

Richiesta: «migliora tutti i dettagli 3D» (Antonio, 24/12).

**Difetto.** Da vicino i rasati avevano dietro un riquadro color mattone con gli angoli vivi, strisce verticali e, in cima, una scheggia rosa di pelle (la scheggia c'era anche su altri tagli).

**Cause misurate.**
1. La cima calva si leggeva colonna per colonna dal bordo alto del ritratto: strisce e angoli. Ora e' un ovale solo, morbido (`_cima2112`).
2. Il colore dei «capelli» di un rasato e' la sua pelle in ombra, piu' rossa della pelle. Dove succede, ora e' la carnagione piu' scura e un filo piu' grigia (`_ricrescita2112`).
3. Fra il bordo alto del ritratto e la chioma di dietro il ritratto non ha capelli da leggere: li' ora vale la chioma di dietro; la stempiatura, misurata alla tempia, non sposta piu' la linea sulla cima.

**Misure** (`npm run rasati-2112`, 36 teste): scheggia in cima 23,5 % -> 1,9 % · strisce 0,074 -> 0,008 · nuca piu' rossa della pelle x1,17 -> x0,99. Rosso `__CPM_NO_G2112`.

**Trovato lungo la strada.** La firma delle teste salvate su disco non contava gli interruttori 2089, 2111 e 2112: due bracci dello stesso controllo si passavano le teste gia' fatte e i numeri cambiavano da una corsa all'altra (anche `fili-2111`, 2,6 oppure 23,65). Ora li conta: due corse insieme danno righe identiche.

**Prove.** Verdi: teste-470 (tutti i bracci), teste-502, teste-568, tempia-2089, ricci-2090, fili-2111, rasati-2112, mappa-unica. `attaccatura-414` rosso solo di notte su mister e vice (6,9 e 6,1 contro 5): era gia' cosi' prima di questo giro.
In `teste-502` la prova C misura i fili del giro 502 e ora spegne il 2112, come gia' il 2090: la figurina 9 passa da 0,57 a 0,60 della grana del ritratto, cioe' piu' vicina. Soglie non toccate.

**Non girati:** gate completo, partita-vera, sentinelle, budget-1631. Nessuna variante nuova di shader.

Foto: `giro2112-prima-dopo.jpg`.
