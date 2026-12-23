# Giro 1419 · PO-1646 — l'attesa da «Gioca» al fischio d'inizio, misurata a pezzi (1ª e 2ª partita)

**Voce (blocco 1415-1424):** rimisurare l'attesa dal tocco su «Gioca» al fischio d'inizio, prima e seconda partita, e tagliare il pezzo
più lungo senza cambiare l'aspetto. **Esito: solo misura.** Il pezzo più lungo è la prova del primo fotogramma sulla scheda grafica, che il
banco simula in software e non può giudicare; i pezzi sul processore sono già spezzati o già in memoria dalla seconda partita.

## Misura (banco v2 412x915, CPU x2, corpi accesi, percorso vero, tocchi appena il tasto compare; sonda /tmp/sonde/p1419.mjs, 3 giri)
| | 1ª partita | 2ª partita |
|---|---|---|
| Gioca → partita in campo | 16,3-24,5 s | 16,9-19,8 s |
| corpi della formazione | 2,7-3,1 s (un pezzo: col tocco già arrivato si fa in un colpo) | 1,5-1,7 s |
| panchina | 1,1-1,6 s | 1,0-1,2 s |
| trame + compilazione | 1,6-1,9 s | 0,8-1,1 s |
| **prova del primo fotogramma** | **5,1-6,8 s** | **6,4-9,1 s** |

Profilo del processore dopo «Ingresso in campo» (2ª partita): 16,7 s in tutto, di cui **6,0 s dentro `readPixels`**, cioè in attesa
della scheda grafica simulata (SwiftShader, sullo stesso processore), e 4,0 s di «(program)», cioè lavoro nativo del motore grafico.
Il JavaScript del gioco vero e proprio: formazione 1,3 s, panchina 0,7 s, maglie 0,6 s.

**Prima partita contro seconda:** nella prima, i gesti dei corpi (`_mkGestures`: sterzate, dribbling, passaggi derivati dalle clip)
costano 1,6 s la prima volta, poi restano in memoria sulle clip: nella seconda partita non compaiono più nel profilo.

## Perché non ho tagliato
- La prova (giro 720b) compila i programmi grafici e carica geometrie e trame prima del primo fotogramma. Toglierla sposta lo stesso
  lavoro sul primo fotogramma vero (misurato al giro 720b: 2,3-2,9 s di scatto). Sul telefono gira su una scheda grafica vera: il suo
  tempo lo dice solo il riepilogo «📊 Misura» (righe «avvio partita», fase «partita · walkout»).
- La preparazione nascosta parte già sul pre-partita (giro 1251): chi resta qualche secondo sul pre-partita o sulle formazioni ha corpi,
  panchina e compilazione già fatti al tocco (misurato al giro 1251: 8,6 → 4,1 s di attesa).
- Panchina e maglie: le divise cambiano da partita a partita (giro 1252: 2 su 6 ripetute), una memoria fra partite non rende.
- Il controllo «errori dei programmi», che blocca la compilazione, è già spento dal 7.769.

## Prossimi passi possibili (da decidere)
1. Leggere i numeri del telefono di Antonio (riepilogo «📊 Misura» dopo due partite): se la prova sul telefono resta sopra 2-3 s, provare
   la compilazione in parallelo dei programmi (estensione `KHR_parallel_shader_compile`) dentro la prova. Lavoro da Opus.
2. Prima partita della sessione: calcolare i gesti dei corpi (1,6 s a CPU x2) mentre si è sul pre-partita, a pezzi, invece che dentro il
   primo corpo della formazione. Stesse funzioni e stessi ingressi, quindi gesti identici.
