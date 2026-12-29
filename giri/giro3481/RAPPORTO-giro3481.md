# Giro 3481 · PO-3708 — l'attesa «Si entra in campo» mostra la sfida

Richiesta di Antonio, 28/12: «Si rendi anche meno vuota l'attesa».

## Cosa cambia (src/15, velo att703)
- Prima c'erano l'icona 🏟️ e la curiosità. Ora, al loro posto, ci sono:
  - competizione e giornata (`_compLabel` · `_roundLabel`);
  - i due stemmi (`TeamBadge` 52) con `NomeSquadra182`;
  - i due undici (`_rosaVista112`, numero + cognome), con l'eroe in ambra.
- Sotto restano titolo, passo 3024 e barra.
- Il riquadro è un disegno fermo, senza cicli. Compare solo dopo 3 passi del contatore dell'attesa (>= 0,75 s), con una dissolvenza di 0,35 s. Così un'attesa breve non lampeggia, anche con «Riduci animazioni».
- Il fondo è `TINTE.bg`. Il riquadro delle formazioni è vetro scuro con bordo chiaro, mai a tinta piena del club.
- Interruttore: `__CPM_NO_G3481` riporta la schermata di prima. Testimone: `__CPM_W3481` {n, righe}.

## Misure (banco, CPU x4, 412 px, tocco subito, bracci alternati ABBA x2)
| | corse (s) |
|---|---|
| nuova | 21,6 · 24,6 · 23,6 · 24,8 |
| di prima (`__CPM_NO_G3481`) | 20,2 · 24,3 · 25,4 · 23,3 |

Gli intervalli si sovrappongono, quindi l'attesa non si allunga. La partita non parte in 2D: il velo si toglie quando il 3D è pronto, come prima.

Immagini a 360, a 412 e a 360 col testo grande (+30%): niente fuori schermo. Le immagini e il video sono in /mnt/project-files/misure/giro3481/.

Non confermato sul telefono.

## Guardiano `npm run attesa-3481` (riga src/15)
Banco v2 412x915, corpi accesi, `__CPM_COMEVERO703`, CPU x2, un campione ogni 100 ms.

**Braccio verde.** Deve risultare che:
- la sfida non c'è nei primi 0,7 s dal tocco;
- compare entro 3 s e poi non sparisce più;
- dopo 1,4 s ha opacità piena;
- il testo è fermo;
- le righe sono 11+11, con l'eroe in ambra;
- niente esce dallo schermo;
- la curiosità è assente e il passo 3024 è presente.

**Braccio rosso.** Con `__CPM_NO_G3481` non c'è la sfida e torna la curiosità.

Ultima corsa:
- verde: attesa 18,9 s, prima comparsa a 1187 ms dal tocco, 11+11 righe;
- rosso: attesa 17,9 s, curiosità in 47 campioni su 47.

Trappola: il banco v2 spegne le animazioni CSS (`animation:none!important`). Un ritardo messo solo nella CSS non vale lì, e non varrebbe nemmeno con «Riduci animazioni». Per questo la comparsa è legata al contatore `att703T`.

Il giro chiude il numero 3481 / PO-3708, che prima era stato restituito: ora è riusato per questa voce.

## Seconda versione (stessa sera, dopo la revisione del coordinatore)
- La revisione ha chiesto: niente nero e niente vuoto, sfida più grande, eroe ben riconoscibile e un nome credibile nel video.
- TRAPPOLA: `startServer`/`installCdnRoutes` del banco mettono `__CPM_G2794=0`, cioè spengono il «filo», che è l'interfaccia vera di tutti (`ACCESO2794=true`). Le prime immagini mostravano quindi un fondo che il giocatore non vede. Le immagini e il video vanno fatti con `CPM_FILO=1`.
- Col filo il fondo resta `sfondo2797("stadio")`, il disegno dello stadio con le luci. Senza filo il fondo è `_fondo2756` (luci e prato del giro 2756), non più il nero.
- La sfida è un solo riquadro scuro (`rgba(8,12,22,0.88)`, `RAD.lg`) con:
  - la giornata;
  - gli stemmi a 80 px (68 sotto i 400 px di larghezza) e i nomi a `FS.subhead`;
  - gli undici, separati da un filo;
  - l'eroe in una pillola ambra (`#fbbf24`) con testo `FS.body`.
- Gli stemmi entrano dai lati in 0,45 s. Il moto è solo CSS, una volta.
- Il guardiano ora controlla che:
  - la comparsa avvenga al 3° passo del contatore (testimone `__CPM_W3481.passo`, non più un tempo di parete);
  - il fondo non sia un colore piatto.
- Attesa con il filo acceso (CPU x4, 412 px, bracci alternati ABBA BAAB, 10 corse):

| | corse (s) |
|---|---|
| nuova | 26,6 · 23,1 · 24,6 · 23,8 · 22,8 |
| di prima (`__CPM_NO_G3481`) | 24,2 · 23,6 · 22,9 · 21,4 · 25,3 |

Le corse si sovrappongono: mediana 23,8 contro 23,6 s.
- Il video `attesa3481-v2.mp4` e le immagini `attesa-v2-*.jpg` sono in /mnt/project-files/misure/giro3481/. L'eroe è «Marco Ferretti» (copia del salvataggio di prova col nome cambiato).
