# Giro 1521 · PO-1748 — scene 3D fuori partita: i corpi si preparano a pezzi

Richiesta (coordinatore 23/12 09:59): il galà di fine stagione, 8 s a processore lento; preparare il disegno a pezzi o prima
della schermata, a immagine identica, e fare lo stesso per le altre scene 3D fuori partita sopra i 3 s.

## Misura (prima)
Sonda: ogni scena delle 17 di `scene-sito-1202` montata da sola, 412x816, corpi accesi, notte, processore x4 (CDP),
fermo = buco fra due fotogrammi (rAF > 50 ms), una scena per pagina, in serie.

| scena | fermo max prima | causa (profilo CPU) |
|---|---|---|
| parata | 6,9-7,9 s | vestiti in tuta: 72 tifosi + mister (`_vesti573`, trame disegnate pixel per pixel) |
| autografi | 6,4-7,1 s | vestiti degli 8 tifosi (5 s su un compito solo) |
| ritiro | 3,6 s | vestiti + disegno |
| presentazione | 3,4 s | disegno (tick/render) |
| ospedale, firma | 3,3 s | vestiti + cottura delle teste |
| pullman | 3,1 s | disegno |
| galà | **1,4 s** | i fermi sono piccoli (pelle `tingiAttoreFigura948` 2,6 s in totale, gia' spezzata) |

Il galà, montato da solo, non ha un fermo lungo: gli «8 s» della carriera sono il totale bloccato, a pezzi di 1-1,4 s.
La cassa delle trame non basta: i colori delle tute sono davvero diversi corpo per corpo (misurato contando le chiavi mancate).

## Correzione
- `_pezzi1521` (src/16): il generatore della scena cede dopo ogni corpo, e dentro il corpo dopo ogni trama nuova
  (`yield* K._vesti573g`, giro 1252); pezzi da 40 ms con `setTimeout`. Finche' gira, `_TIENI1521` tiene su il velo dei volti
  (giro 1029) come un volto in arrivo: la scena non si vede a meta' (tetto del velo invariato, 10 s).
- **Autografi**: `tifosi1023` diventa generatore; il resto della preparazione (testimoni, `stato.pronta`) parte a corpi fatti.
- **Parata**: i 72 tifosi in un generatore, entrano in scena tutti insieme alla fine (come prima, quando entravano in un colpo);
  la tuta del mister si disegna PRIMA della costruzione su un corpo di prova uguale nella stessa cassa (`_Kmi1521`), e il
  corpo vero la trova pronta (misurato: secondo corpo uguale 0 trame nuove, 0 ms).
- Rosso `__CPM_NO_G1521`: tutto in un colpo, come prima.

## Dopo (guardiano `npm run vesti-1521`, due bracci sulla stessa macchina)
| scena | verde | rosso | trame dei vestiti |
|---|---|---|---|
| autografi | 1,0-1,07 s | 6,4-7,1 s | 44/44, impronta dei pixel uguale |
| parata | 2,4-2,8 s | 5,8-7,5 s | 365/365, impronta uguale |

Braccio `CPM_PROVA_ROSSO=1`: rosso (fermo 5,6/7,6 s, 0 pezzi). Il confronto delle trame esclude le copie a 1024 dei capelli
(giro 1029): nascono solo per i corpi nel quadro e cambiano col momento della foto (prima stesura del guardiano: 24 di
differenza sulla parata, in entrambe le direzioni a seconda del fotogramma).

## Altri controlli
autografi-883, autografi-1023, parata-705 verdi; parata-1163 1 rosso su 3 (una suola su 51 a 5,388 contro 5,39), verde 2/2
dopo, e sulla base 5,392: soglia al limite, non legato a questo giro. test:logic verde.

## Resta
Sopra i 3 s: ritiro 3,6 · presentazione 3,4 · ospedale 3,3 · firma 3,3 · pullman 3,1 (prossimo giro). Il resto della parata
(2,4 s) e' il primo disegno della scena con 90 corpi.
