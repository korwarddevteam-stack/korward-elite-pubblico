# Giro 3025 · PO-3252 · «Si entra in campo»: prova a fette grandi, barra viva, percentuale fino a 100

## Perché

Antonio 26/12: «Il si entra in campo è lento». Il coordinatore chiede un'attesa più corta, non solo leggibile (giro 3024), e una percentuale che arrivi a 100 quando si entra davvero.

## Misura (prima di toccare)

Banco: sito (`dist-web`), CPU x2, COMEVERO + DISCO502. Percorso realistico: 20 s in Home, 3 s sulla pre-partita, 3 s sulle formazioni, poi «Ingresso in campo». Sonda `/tmp/sonde/_bench3023.mjs` (WH/WM/WF), con profilo CPU.

- **Prima del tocco** la pagina è già piena (idle 1%). In coda:
  - la formazione: 3,6-4,5 s di lavoro;
  - i gesti: 1 s;
  - i volti: 1,5-2,3 s;
  - l'inizio della panchina.
- **Dopo il tocco** restano:
  - la fine della panchina;
  - compilazione e trame: 1,5 s;
  - la **prova del primo fotogramma**: 9-10 s di pezzi, più tempo nativo, cioè la scheda grafica simulata che compila i programmi.
- **La prova dopo il tocco** va a fette piccole dal giro 1467: un rappresentante per combinazione, con la parte sul filo sotto 80 ms. Ogni fetta aspetta la scheda grafica con readPixels: 20-25 fette.

Tocco → attesa tolta:

| configurazione | corse | valori | mediana |
|---|---|---|---|
| base 746 + 3024 | 4 | 17,8 · 21,0 · 19,4 · 23,1 s | ~20 s |
| prova tutta in un colpo (`__CPM_NO_G1467`) | 3 | 13,6 · 18,5 · 13,3 s | 13,6 s |

La prova in un colpo è più corta, ma lascia la pagina ferma 7-8 s sotto l'attesa: barra immobile, cioè proprio il «sembra bloccato» del giro 3024.

## Cosa cambia

**src/12: solo con l'attesa a schermo** (quando `presto()` è vero), la prova:
- parte da 6 rappresentanti per fetta;
- regola la fetta su 1,5 s, invece di 300 ms;
- tiene la parte sul filo sotto 1 s.

Risultato: poche attese della scheda grafica, e fra una fetta e l'altra la pagina respira. Prima del tocco nulla cambia. `_FET3025`, `_BUF3025`, `_g3025` stanno accanto a `_g1467`.

**src/12: conto della prova.** `_provaA720b` scrive in `window.__CPM_AV3024` quanti oggetti ha da provare (`pt`) e quanti ne ha già provati (`pf`).

**src/15: percentuale fino a 100.**
- Il passo 4 cresce con `pf/pt` fino al 99%.
- A prova finita va al 100%.
- L'attesa si toglie un fotogramma dopo che il 100% è stato disegnato, al massimo dopo tre giri (750 ms).
- Ogni attesa riparte da zero.

**src/15: riflesso sulla barra.** È un'animazione di sola trasformazione (`cpmRif3025`), che continua anche a pagina occupata: l'attesa non sembra mai ferma. Sulla barra bianca il riflesso è scuro.

**Rosso** `__CPM_NO_G3025`: fette del 1467, percentuale al 97%, niente riflesso.

## Misura dopo (alternata, stessa build, 3 coppie)

| braccio | tocco → ingresso | prova sotto l'attesa | fette | fetta più lunga |
|---|---|---|---|---|
| 3025 | 17,8 · 13,1 · 13,4 s (mediana 13,4) | 7,1 · 6,9 · 8,2 s | 8-9 | 3,5-5,2 s |
| rosso | 16,4 · 17,5 · 12,7 s (mediana 16,4) | 8,6 · 9,2 · 7,4 s | 20-25 | 1,2-2,2 s |

Lettura onesta:
- La prova costa circa 1 s in meno.
- Le mediane del totale differiscono di 3 s, ma gli intervalli si sovrappongono. Il resto dell'attesa varia di 6 s fra le corse: dipende da dove è arrivata la coda (panchina, volti) al momento del tocco.
- Il costo: una fetta può durare 3,5-5 s, contro 1-2 s di prima. In quel tempo la percentuale non si muove (il riflesso sì).

## Guardiano

`npm run attesa-3025`, in testa alla riga src/15 della mappa. Stesso percorso di attesa-3024 (tocco subito).

- **Verde:**
  - riflesso presente e animazione dichiarata (il banco spegne le animazioni, quindi si giudica la dichiarazione);
  - percentuale vista al 100%;
  - fette della prova sotto l'attesa al massimo 2/3 del rosso;
  - nessun errore di pagina.
- **Misurato:** verde 100%, fette 8 contro 21 del rosso; il rosso resta al 96%, senza riflesso.

## Limiti

- **Telefono:** sul banco la prova è la scheda grafica simulata. Sul telefono il costo e la differenza fra fette piccole e grandi non sono confermati. Chrome su Android tiene una cache dei programmi su disco, quindi dalla seconda partita la compilazione potrebbe già essere molto più corta.
- **Restano sotto l'attesa:** i volti cotti (1,4-1,6 s) e la panchina, quando il tocco arriva presto.
- **Prossimo candidato:** il giro 3033 del thread ambienti, che passa il contesto grafico fra le scene fuori partita coi programmi già compilati. Per la partita, il contesto si butta quando nasce il renderer.
