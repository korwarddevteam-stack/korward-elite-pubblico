# Giri 1761-1764 (PO-1988..1991): gol, palo e barriera sui calci piazzati dell'eroe

Metodo: scene forzate (gi5, gi13, gi15, gi58, gi78, gi161), esito forzato, corpi accesi, telefono 412×915, orologio della pagina a passi di 50-80 ms.

| Giro | Difetto misurato | Causa | Ora | Rosso |
|---|---|---|---|---|
| 1761 | rigore all'angolo segnato: il pallone entrava a z 2,77 e in 0,25 s scivolava a z 0,68, sotto il portiere | il lucchetto dell'affermazione (`ballLock811`, 14 u/s) e poi l'inseguitore lo tiravano verso il punto logico (99, 51) | resta dov'è entrato (0,00 u di lato) e la rete si gonfia per intero | `__CPM_NO_G1761` (2,09 u) |
| 1762 | tiro in attesa per sempre col pallone fermo a terra | il volo verso il piede (giro 274) avanza solo a clip in corso, e il suo tetto contava negli stessi fotogrammi | se il volo non avanza da 0,3 s l'attesa finisce | `__CPM_NO_G1762` |
| 1763 | palo: quota da 1,49 a 0,39 in un fotogramma, frenata in aria, rimbalzo 0,8 u prima del legno | il post-arco avvicinava il pallone in modo asintotico con una quota propria | velocità del tiro e gravità fino al legno, poi rimbalzo in area (zona del giro 346) | `__CPM_NO_G1763` (0,78 u, caduta 1,14 u) |
| 1764 | punizioni larghe: un uomo della barriera usciva e finiva addosso a chi aveva tirato (6,9 u) | la reazione di reparto (519/42) prende il difensore più vicino al tiro, che lì è in barriera | la barriera salta e basta; il tiro respinto resta com'era | `__CPM_NO_G1764` |

Il 1762 si è visto solo saltando l'apertura della scena sul banco: con l'apertura vera il tiro parte. È una rete di sicurezza, non un difetto osservato in partita.

Guardiano: `npm run legno-rete-1761` (verde e rosso, quattro casi). Le probabilità di gol non cambiano: si tocca solo il 3D.
