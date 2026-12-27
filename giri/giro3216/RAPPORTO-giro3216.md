# Giro 3216 · PO-3443 — nitidezza del 3D sui telefoni: antialias e definizione piena nelle scene ferme

Antonio 27/12 10:49: «tendi sempre alla nitidezza!». Foto delle 13:34 (festa finale, telefono 1220x2712): bordi a scalini.
Scelta del coordinatore (12:45): opzione a), due bandiere separate, costo sul telefono da dichiarare non confermato.

## 1. Misura

- **Foto**: gradini della traversa misurati sull'immagine originale, un punto del 3D = **circa 2,65 punti dello schermo**. Su quel
  telefono (circa 2,7 punti dello schermo per punto CSS) vuol dire definizione **1,0**, il minimo. A 1,5 sarebbe 1,8.
- **Codice prima**: sui telefoni (schermo stretto) definizione di partenza min(dpr, 1,5), **antialias spento** (acceso solo su schermo
  largo). La definizione scende quando il fotogramma supera 1/24 s per 1,5 s, **in ogni fase** (ingresso e festa compresi), e cambia
  anche a metà azione. Dal 3045 la partita dopo riparte dal valore dell'ultima: può restare a 1,0 per tutta la seduta.
- **Banco** (scheda simulata, il costo cresce coi punti: sul telefono vero NON confermato), stesso highlight, fotogramma mediano:

| Definizione | senza antialias | con antialias |
|---|---|---|
| 1,0 | 117 ms | 133 ms |
| 1,5 | 167 ms | 200 ms |
| 2,0 | 250 ms | 300 ms |
| 2,75 | 400 ms | 483 ms |

- **Immagini** a piena risoluzione del telefono (443x985 CSS, densità 2,75), stesso istante, sopra senza e sotto con antialias:
  /mnt/project-files/misure/giro3216/giro3216-def-linee.png e giro3216-def.png. A occhio: 1,0 e 1,5 senza antialias a scalini,
  2,0 ancora un po'; **1,5 con antialias liscio**, vicino a 2,75 senza.

## 2. Correzione (src/12)

**A — antialias anche sui telefoni** (bandiera `__CPM_NO_G3216A`): `antialias:true` nella creazione del renderer della partita.
Prudenze contro la perdita del contesto sui telefoni deboli:
- niente antialias se il telefono dichiara meno di 3 GB (`navigator.deviceMemory`);
- se un contesto creato con antialias si perde durante la partita (ascolto del giro 7.535; la perdita forzata dello smontaggio non conta,
  l'ascolto è già tolto), `localStorage 'cpm-aa3216' = 'no'` e dalla partita dopo niente antialias;
- se la creazione con antialias fallisce si riprova senza.
Sotto ?cpmtest=1 è spenta come ogni regola di presentazione: la arma `__CPM_AA3216`. Testimone `__CPM_AA3216V` {chiesto, mem, attivo, campioni}.
**Memoria grafica in più** (stima, la tela a più campioni non è misurabile da WebGL): 4 campioni × (colore 4 B + profondità 4 B) per punto
disegnato, cioè circa 32 B per punto. Sul telefono della foto, area 3D circa 443x600 CSS: a 1,5 circa 0,6 milioni di punti, quindi **circa
19 MB**; a 1,0 circa 8,5 MB.

**D — definizione** (bandiera `__CPM_NO_G3216D`), dentro `_adatta547`:
1. ingresso e scene fuori dagli highlight (festa, cerimonie: matchPhase `walkout` o `match`) sempre alla definizione di partenza (1,5);
   l'highlight ritrova il suo valore quando torna;
2. un passo deciso dentro un highlight si applica allo stacco successivo (hl_intro o scena nuova, `hlSitKey`), mai a metà azione;
3. ogni partita nuova riparte un gradino (0,25) sopra l'ultima: un telefono che è tornato fluido risale in poche partite senza su e giù
   durante l'azione.

## 3. Guardiani

- Nuovo `npm run definizione-3216` (riga src/12-13): D1 partenza 1,25 dopo una partita a 1,0 · D2 lento a metà scena: resta 1,25 col passo in
  attesa · D3 scena dopo: 1,0 · D4 ingresso: 1,5 · D5 highlight dopo: di nuovo 1,0 · A1 armato: antialias attivo, 4 campioni · A2 telefono da
  2 GB: niente antialias · A3 contesto già perso: niente antialias. Rosso (`CPM_ROSSO3216=1` → entrambe le bandiere): definizione ferma a 1,0
  in tutte le tappe, antialias spento. Verde e rosso PASS.
- `pixel-3142`, `pixel-3045`, `fluidita-547` provano la regola del 547/3045/3142 da sola: ora girano con `__CPM_NO_G3216D` (come il 3045 gira
  con `__CPM_NO_G3142`). pixel-3142 e pixel-3045 verdi.

## 4. Catena

`node ci-runner.mjs giro definizione-3216` su 7.999.768: **18/18 verdi**; `fluidita-547` verde (con `__CPM_NO_G3216D`).

**Non confermato sul telefono**: costo in fotogrammi e in memoria dell'antialias e della definizione piena nelle scene ferme.
Se sul telefono scatta, si spegne solo la bandiera che pesa.
