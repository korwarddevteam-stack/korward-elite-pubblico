# Giro 1798 · PO-2025 — L'attaccatura dei capelli

Richiesta di Antonio (24/12): «migliora tutti i dettagli 3D».

**Prima** (`giro1798-capelli.jpg`, riga sopra): bordo dei capelli a puntini alle tempie, gocce color pelle nel ciuffo e nella nuca, puntini neri in cima, capelli dipinti sul collo dietro l'orecchio destro, macchie nere nell'orecchio.

**Causa**: le quattro trame della testa erano state ricolorate con un taglio netto «scuro = capello, chiaro = pelle», pixel per pixel. Misurato: 11-24 gocce di pelle e 650-1066 pixel spenti per trama.

**Dopo** (riga sotto): `tools/capelli-1798/rifai.py` riapplica la stessa tinta alla trama originale con un bordo che segue le ciocche, riempie i pixel spenti e allarga il bordo delle isole. Restano 1-3 gocce e 3-6 pixel. File più leggeri (circa 30 KB in meno per ogni webp). Nessuna riga del gioco è cambiata: il giro sta tutto nelle trame del repo degli asset.

La prima stesura, con un bordo più morbido, faceva tornare l'orlo chiaro sulle pelli scure di notte (attaccatura-414 rosso, 5,3 punti su 5): bordo stretto e miscela in logaritmo. Ora 3,5 punti; con le trame di prima era 1,0.

**Controlli**
- nuovo `capelli-1798`, verde e rosso come attesi, nella MAPPA; rosso anche sulle trame vecchie, e lo dice
- verdi: attaccatura-414 (notte e giorno), mappa-unica. occhi-1796. capelli-1035 verde sulla prima stesura
- guardati a occhio: portiere e capitano da vicino di giorno e di notte, spogliatoio, ufficio, autografi, festa
- NON girati: gate completo, partita-vera, sentinelle
- pelle-240: tutte le misure verdi passano; esce rosso solo perché il suo braccio di prova `rosso630` misura 11,8 contro 12, sul filo della soglia come già annotato dal giro 1749
