# Giro 1105 (PO-1335/1336) rifatto sopra main

I due commit dei polsini (c496189, dba83a1, ramo claude/project-thread-quitwa) erano rimasti fuori dal treno per il conflitto con il
giro 1087 (le due gambe condividono una trama: `_trama573` gira su piu' maglie, `_mms`, con una tela sola per la mano).

**Come:** il piano del polsino si calcola per ogni maglia sul suo scheletro (`_m1087.skeleton`, `_m1087.bindMatrix`); la maschera
`MB1105` e i contatori dei 4x4 campioni (`_hS1105`/`_hT1105`) sono uno per trama, la quota di bordo `FR1105` si calcola dopo il ciclo.
Il ritaglio della tela non si fa piu' (`clearRect`): i triangoli interi si disegnano gia' con la regola del piano quando c'e', con le
ossa della mano quando non c'e'. Nessun altro cambiamento.

**Misure (banco, sopra main con i giri 1087 e 1121):**
- polsini-1105: verde denti 0,013 (come l'originale), rosso `__CPM_NO_G1105` 0,073; bordo morbido verde 0,422, rosso B 0 → ✅
- tifosi-1029: 12 trame per 72 tifosi, rosso 40, rosso 1087 18 → ✅
- infermiera-1049: verde, braccio rosso cade come deve → ✅
- abito-573: verde
- test:logic 51/51, check-src identico, mappa-unica esce 0.
