# Giro 3047 · PO-3274 — scatto al primo finale di un'azione

**Richiesta (Antonio, 26/12):** «spingi sulle ottimizzazioni».

**Causa misurata.** Alla prima conclusione, per ogni corpo il gioco cercava lo scheletro di riposo (`_riposo1875`, regola di gomito e polso) partendo dalla radice della scena: circa 15.000 oggetti per ognuno dei corpi, quasi tutti nello stesso fotogramma. A processore ×4: 176-195 ms fermi.

**Correzione** (`src/12`, `_riposo1875`). Si cerca prima nel corpo stesso e si sale di un genitore solo se non si trova.

**Misura sul banco (processore normale, 41 corpi).** 62 ms prima, 0,2 ms dopo. Lo scheletro trovato è lo stesso per 41 corpi su 41: le pose non cambiano. Lo scatto a processore ×4 non è stato rimisurato dopo la correzione.

**Guardiano** `scheletro-3047`, verde e rosso. Rosso `__CPM_NO_G3047`.
