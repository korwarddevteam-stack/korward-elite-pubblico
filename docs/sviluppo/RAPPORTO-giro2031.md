# Giro 2031 · PO-2258 — Il portiere non va addosso a chi tira dal limite

Rosso `__CPM_NO_G2031`, guardiano `npm run tiro-addosso-2031`. Solo aspetto: esiti e probabilità invariati.

**Come è venuto fuori.** `presa-tenuta-1681` rosso su gi12 (pallone a 1,06 u dalle mani). Rosso uguale anche sulla 7.999.685: c'era già prima dei giri 2027-2030.

**Causa misurata** (gi0, gi10, gi12, tiri dal limite parati). Il portiere aspettava a 7,6-9,6 u dalla linea, l'eroe avanzava di circa 7 u col pallone e al
calcio fra pallone e portiere c'erano 0,6-1,6 u. Il pallone restava a terra davanti al portiere, che faceva la presa a mani alte, e gli saltava in mano.

**Correzione** (`src/12-three-match-view.jsx`)
- Ciclo dei portieri: negli highlight d'attacco il portiere avversario esce al massimo del 35% della distanza fra l'eroe e la porta; mentre l'eroe
  avanza per tirare resta ad almeno 5,2 u da lui, mai oltre la linea.
- Tiro parato con meno di 12 u di volo: l'apice dell'arco segue la distanza (gi12 da 2,8 a 1,4 u di quota; pallonetto gi10 da 5,6 a 2,1).

**Guardiano**: pallone ad almeno 2,3 u dal portiere al calcio; col rosso acceso almeno un tiro sotto 1,8 u. L'apice dell'arco è misurato nei filmati
di questo giro, non dal guardiano.

Non provato sul telefono.
