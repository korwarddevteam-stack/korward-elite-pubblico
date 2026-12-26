# Giro 3025b · PO-3252 (seguito) — la fetta che fermava la percentuale, spezzata

**Perché** (coordinatore 26/12 17:49): il 3025 restava fuori dalla 749. Le misure si sovrapponevano (13,4 contro 16,4 s di mediana) e
una fetta della prova del primo fotogramma poteva fermare la percentuale per 3,5-5 s.

## Causa misurata
Il pezzo lungo non era il disegno (tf) né la lettura (tg), che restavano sotto i 20 ms: era l'attesa della compilazione dei programmi
NUOVI, che cade su `getUniforms` dentro la fetta. Con la crescita di k fino a 1500 ms di bersaglio, la 4ª fetta portava 16-32 programmi
nuovi insieme e durava 3,5-5,2 s (testimone pz, 5° campo = durata della fetta).

## Cosa cambia (src/12, `_provaA720b`, solo sotto l'attesa)
- sotto l'attesa, al massimo `_REP3025` = 8 rappresentanti nuovi per fetta (manopola solo-banco `window.__CPM_REP3025`);
- si parte da 4 invece che da 6; bersaglio 1200 ms (era 1500) e tetto per il disegno 800 ms (era 1000);
- il testimone pz registra anche la durata della fetta.
Fuori dall'attesa e col rosso `__CPM_NO_G3025` nulla cambia.

## Misura (percorso realistico: Home 20 s, pre-partita 3 s, formazioni 3 s, CPU x2, COMEVERO + DISCO502; dist-web 746 + 3025b)
Sei coppie alternate, stessa build, `__CPM_NO_G3025` nel rosso:

| coppia | 3025b tocco→ingresso | rosso | prova sotto l'attesa (3025b / rosso) | fette | fetta più lunga |
|---|---|---|---|---|---|
| 1 | 13,0 s | 17,2 s | 6,8 / 8,6 s | 12 / 24 | 1,7 / 1,0 s |
| 2 | 11,6 | 17,3 | 6,9 / 8,5 | 12 / 21 | 1,8 / 0,9 |
| 3 | 10,4 | 16,3 | 6,7 / 8,1 | 12 / 23 | 1,7 / 1,0 |
| 4 | 13,1 | 16,2 | 6,8 / 7,6 | 12 / 21 | 1,9 / 0,9 |
| 5 | 13,4 | 18,6 | 6,8 / 9,5 | 12 / 24 | 1,7 / 1,1 |
| 6 | 12,6 | 16,5 | 6,7 / 8,3 | 12 / 22 | 1,7 / 1,0 |

3025b 10,4-13,4 s (mediana 12,8) contro 16,2-18,6 s (mediana 17,0): **nessuna sovrapposizione**, circa 4 s in meno.
La fetta più lunga sotto l'attesa scende da 3,5-5,2 s (3025) a 1,7-1,9 s; la percentuale si ferma al massimo per quel tempo.
Banco con scheda grafica simulata: non confermato sul telefono.

## Guardiano
`attesa-3025` invariato (verde: riflesso vivo, percentuale fino a 100, fette ≤ 2/3 del rosso). Catena `giro attesa-3025` sulla 7.999.746 con il 3025b: **18/18 verdi** (attesa-3025 verde in 99 s).

## Limiti
La fetta da 1,7-1,9 s resta: sono 8 programmi nuovi compilati insieme dalla scheda simulata. Scendere a 4 allunga il totale.
Il guadagno più grande resta preparare i modelli prima del tocco (prossimo lavoro).
