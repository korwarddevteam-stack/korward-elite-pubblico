# Giro 1115 · PO-1346 (provvisorio) · volo-482 rosso (noto del runner) — causa trovata, correzione proposta

## Causa misurata
- Runner: «punta — non giudicato: 49 fotogrammi della scena del tiro, 1 della corsa (servono 6 · 3)».
- Riprodotto sul banco con CPU ×3 (`CPM_CPU_LENTO=3 node volo-482.mjs`): verde «pallonetto: 34 fotogrammi, 2 della corsa»; rosso corsa 2,
  punta 1, pallonetto … → «❌ volo-482 ROSSO» per «non giudicato», non per un difetto del gioco (nessuna quota sopra soglia nei verdi).
- La sonda (`misura-482.mjs`) campiona da FUORI ogni 200 ms di parete. La corsa prima del contatto dura poche decine di centesimi di scena:
  con fotogrammi da 300+ ms (runner, CPU ×3) cade in 1-2 campioni. Il conto dei fotogrammi della corsa misura lo scheduler della sonda.

## Proposta (non fatta stanotte)
- Registratore DENTRO la pagina, un campione per fotogramma disegnato (come walkout-fermi-197 al giro 331 e ingresso-285): il testimone
  `__CPM_VOLA366` letto nel ciclo di disegno e accumulato in un array, la sonda lo svuota. Soglie (6 · 3) invariate.
- Costo: il testimone legge i vertici dei piedi a ogni chiamata; va misurato che non rallenti la scena. Lavoro da Opus, ~1 giro.

## Prova fatta dopo (non tenuta)
- Il passo di scena alterno del giro 503 (`__CPM_DTALT503`, 1/60 e 0,1), aggiunto alla sonda e provato con CPU ×3: le scelte non
  giudicate scendono da 3-4 a una sola («scarico»: 2 fotogrammi della corsa su 3). Aiuta ma non basta: la corsa dello scarico dura
  meno di 0,15 s di scena. Modifica tolta. La strada resta il registratore per fotogramma, con il passo alterno per renderlo uguale
  su ogni macchina.
