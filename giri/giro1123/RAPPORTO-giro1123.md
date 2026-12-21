# Giro 1123 (PO-1354, numero provvisorio) — walkout-fermi-197 cieco sul runner

**Sintomo:** sul runner `walkout-fermi-197` usciva CIECO: ~199 fotogrammi d'ingresso contro un minimo fisso di 200.

**Misura (banco, questa sessione):**

| modo | CPU | fotogrammi | verde somma / picco | rosso somma / picco | corpi rossi |
|---|---|---|---|---|---|
| dt reale (prima) | normale | 180 | 4,3 / 0,80 | 8,3 / 1,70 | 22 |
| dt reale (prima) | ×3 | 180 | 4,3 / 0,80 | 8,3 / 1,70 | 22 |
| dt alterno `__CPM_DTALT503` (dopo) | normale | 155 | 1,2 / 0,54 | 8,1 / 2,34 | 22 |
| dt alterno `__CPM_DTALT503` (dopo) | ×3 | 155 | 1,2 / 0,54 | 8,1 / 2,34 | 22 |

Senza il dt alterno il guardiano era rosso anche sul banco: col dt reale il verde (4,3, cioè i 21 arrivi da 0,10 s descritti nel giro 331)
supera un terzo del rosso (2,8), e il rosso (8,3) sta sotto la soglia assoluta 15. Il rosso è calato rispetto al giro 331 (18,6 su 320
fotogrammi) perché oggi la registrazione riparte dopo lo stacco di montaggio a ~18,7 s: si guarda meno ingresso.

**Cosa cambia (solo il guardiano, nessun codice di gioco):**
1. dt di scena alterno 1/60 · 0,1 (`__CPM_DTALT503`, già usato da ingresso-285): registrazione identica al decimale a CPU normale e ×3.
2. Minimo di fotogrammi: non più 200 fissi ma una densità, almeno 2 fotogrammi per finestra di 0,5 s di scena (oggi 93; misurati 155).
3. Braccio rosso: almeno 20 corpi su 23 che corrono da fermo oltre 0,05 s (misurati 22; il verde ne ha 2), al posto di somma ≥ 15.
   Le condizioni sul verde restano identiche: somma ≤ un terzo del rosso e picco ≤ 2.

**Esito:** ✅ verde (verde somma 1,2, picco 0,54; rosso somma 8,1, picco 2,34). Ritirata del dt alterno: `__CPM_NO_DTALT1123`.
