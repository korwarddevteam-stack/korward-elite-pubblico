# Giro 3218 · PO-3445 — Tre tagli provati sui tempi di comparsa delle scene 3D, nessuno tenuto (solo misura)

Seguito del giro 3217 (richiesta di Antonio 27/12 14:31: «ottimizza le prestazioni di caricamento delle scene 3D, ci vuole un pò prima che compaiano»).
Nessuna riga di gioco cambiata: le tre correzioni provate non hanno dato un guadagno misurabile sul percorso vero e sono state tolte.

## Correzione del giro 3217
Il 3217 diceva che i volti dei tifosi si ricuociono alla seconda apertura. Il thread dei volti ha verificato che non è così: il banco apre le
scene senza la preparazione che fa la Home, quindi quei secondi di volti sono del banco, non del gioco.

## 1. Una scatola di vestiti per tutta la sessione
Trame dipinte di braccia, gambe, calzettoni e maglie tenute fra una scena e l'altra (tetto 48), invece di ridipingerle a ogni scena.
- Vestiti più svelti solo dove le persone si ripetono: bordocampo 0,57 → 0,01 s, sala 0,58 → 0,07, zona mista 2,4 → 1,7, firma 4,3 → 3,3 (x4).
- Tempo di comparsa: dentro il rumore del banco.
- Memoria: 21,9 Mpx di tele tenute dopo 12 scene (circa 88 MB), quasi tutte giacche a 1024.
- **Scartato**: poco guadagno per tanta memoria.

## 2. Pittore degli abiti più svelto, pixel identici
Il bordo sfumato degli abiti (giro 1106) chiedeva la distanza di ogni texel 5-6 volte e creava due coppie nuove per texel. Riscritto con la
distanza passata da fuori, quattro `if` e un anello di 2S+2 caselle per strato.
- Impronta dei pixel: **identica** su 14 abiti (tuta, 6 tifosi, giacca, polo, camice, felpa, maglione, giubbotto, giacca vera), 4 bracci alternati.
- Tempo (x4, somma dei 14 abiti): 23,9 / 20,4 s acceso, 21,3 / 20,9 s spento. **Nessuna differenza**: il profilo campionato gonfiava quella
  funzione, che nel tempo vero pesa poco. Il costo è spalmato su tutto il pittore (giacca 2,8-4,3 s, camice 3,0-4,6, polo 1,9-2,6).
- **Scartato**.

## 3. Riscaldo nascosto nella Home
La prima scena di una sessione ci mette molto più della seconda, e sul banco una scena qualunque aperta prima per 3-4 s accorciava la
successiva (app riaperta, volti sul disco, x4): sala 11-12 → 6-8 s, infermeria 15-17 → 10-12, ufficio 9,5 → 7-8. L'idea: aprire di nascosto
lo spot sulla Home, una volta per sessione, fermandosi al primo tocco.
- Sul **percorso vero** (salvataggio caricato, «Continua», Home 25 s, poi la scena), 2 giri x 3 scene a bracci alternati:

| Scena | Con riscaldo | Senza |
|---|---|---|
| sala | 12,8 · 12,4 s | 11,4 · 12,9 s |
| infermeria | 9,5 · 13,0 s | 8,2 · 10,1 s |
| ufficio | 11,3 · 8,7 s | 8,3 · 11,4 s |

- Media 11,3 contro 10,4 s: **nessun guadagno**. Entrando in carriera la Home fa già quel lavoro (modelli preparati dal giro 233, codice
  già usato): il guadagno del banco nudo era del banco, che apre le scene senza passare dalla Home.
- **Scartato**.

## Cosa resta nella prima scena, sul percorso vero (x4)
Su 8-13 s: disegno (attesa dei programmi grafici) 0,9-4,8 s, lavoro nativo 1,4-3,6 s, vestiti 1,5-3,1 s, il resto sotto il secondo ciascuno.
Disegno e nativo sono in gran parte la scheda grafica simulata del banco: **non confermato sul telefono**. I vestiti sono lavoro vero del
processore ma spalmato su tutto il pittore, senza un punto singolo da tagliare a immagine identica.

## Programmi grafici fra una scena e l'altra (sequenza su una pagina sola)
Ogni scena ne compila 8-26 nuovi e ne ritrova pronti 0-22; la stessa scena riaperta ne ritrova quasi tutti (ufficio: 26 nuovi la prima volta,
2 la seconda). Le scene hanno luci e materiali diversi, quindi i programmi non si condividono senza cambiare l'immagine.

## File
`/mnt/project-files/misure/giro3218/`: `sonda-x3218.mjs` (carico-3033 con `CPM_SEQ`, `CPM_RISCALDA`, `CPM_RISC_PRIMO`, `CPM_HOME`), `pittore-3218.mjs`
(tempo e impronta del pittore per abito, `CPM_BRACCI`), esiti `risc.out`, `risc2.out`, `home.out`, `r1.txt`.

Voce nuova: nessuna dal pittore. Prossimo pezzo del blocco: stacchi neri quando la scena della partita non è pronta entro il tetto di 12 s (giro 2986, segnalato dal thread dei volti).
