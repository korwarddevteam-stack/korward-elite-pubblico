# Giro 1004 · PO-1197 · `renew-click-blocked` instabile sotto carico

**Esito:** causa trovata, sonda stabilizzata, nessun difetto del gioco. Modello: Sonnet (è una sonda, `tests/codex/career-matrix.mjs`, non un guardiano di `npm run`).

## Osservazione
- Seed 30, 5 stagioni, 4 copie in parallelo su 4 core: **1 fallimento su 4** (le altre 3: 0 fallimenti, 80 s ciascuna).
- Il fallimento non era nel clic finale su «Negozia rinnovo», ma nel ciclo che chiude i riquadri prima: `locator.click: Timeout 8000ms` sul bottone scelto, con «`<button data-cpm="svincolato198-agente">` from `<div data-cpm="svincolato198" class="cpm-fade cpm-velo150">` subtree intercepts pointer events».

## Causa
Corsa della sonda: fra la lettura (il bottone scelto passa `elementFromPoint`) e il clic, un altro riquadro (qui «svincolato», contratto scaduto) si apre con la dissolvenza `cpm-fade/cpm-velo150` sopra il bottone. Sotto carico la dissolvenza dura abbastanza da far scadere il clic da 8 s, e la sonda moriva invece di rileggere. Stessa famiglia per il clic finale di rinnovo (nota del giro 995). Non è un difetto del gioco: il riquadro è quello atteso, la sonda ne sceglieva uno già coperto.

## Correzione (nessun controllo allentato)
- Ciclo dei riquadri: clic da 1,5 s; se scade si rilegge lo stato (il riquadro in cima ora è un altro) e si continua; giri da 12 a 16 per compensare i riletti.
- Clic finale su «Negozia rinnovo»: fino a 3 tentativi, fra l'uno e l'altro si chiude un eventuale riquadro apertosi sopra; dopo il terzo fallimento lancia lo stesso `renew-click-blocked` con lo stesso blocco diagnostico.
- Il bottone di rinnovo resta obbligatorio e cliccabile; gli intervalli e le soglie di verifica sono invariati.

## Misura dopo
6 copie in parallelo su 4 core (carico più duro delle 4 di prima): **6/6 con 0 fallimenti**; in una il nuovo riletto è scattato (`click covered by a newer modal`) e ha evitato il fallimento.

## Non girato
Solo la sonda (seed 30, 5 stagioni); non il gate né la catena (non toccato il gioco). Non girata su GitHub Actions: nessun workflow per questa sonda, la ripetizione è stata fatta in sessione con carico parallelo.

## Voci nuove
Nessuna.
