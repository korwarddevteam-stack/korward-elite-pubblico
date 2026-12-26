# Giro 3023 · PO-3250 · «Si entra in campo»: cosa si può togliere dal velo e cosa no (solo rapporto)

Antonio, 26/12 14:14: «Il si entra in campo è lento». Coordinatore: preparare prima del tocco tutto ciò che si può, entrare appena il campo è giocabile, togliere le attese fisse.

## Come ho misurato

- Build del sito: `dist-web` della 7.999.742.
- Telefono emulato 412x816, CPU x2, rete 2000 KB/s, cache vuota.
- Percorso del telefono: `__CPM_COMEVERO703`.
- Sonda di prova `_bench3023.mjs`, copia di prova-sito con quattro testimoni:
  - quali posti della panchina sono nell'inquadratura a ogni fotogramma disegnato (proiezione con la camera della scena);
  - i pezzi a fette (`__CPM_W720`) e i passi pesanti (`__CPM_T714`);
  - lo stato dell'attesa dei corpi ogni 50 ms;
  - quanto dura l'attesa dell'indice dei volti (`voltiPronti225`).
- Non è un guardiano: non è nel repo.

## Cosa ho trovato

1. **La panchina non si può costruire dopo il velo.** Entra nell'inquadratura dopo 1,1 s di tempo di scena dell'ingresso e ci resta in 139 fotogrammi su 209. Costruita dopo, la si vedrebbe comparire. Dei suoi 2,3-2,9 s, 1,6 s sono le tute di mister e vice (`_vesti573g`).
2. **Nessuna attesa fissa sul percorso.**
   - L'attesa dell'indice dei volti (tetto 4 s) risponde in 47 ms.
   - L'attesa della copia del mister prima della prova (tetto 2,5 s) non ritarda niente: il velo cade subito dopo la prova.
   - L'attesa dei corpi (giro 196) è già pronta quando la prova finisce.
3. **Sotto il velo tutto è lavoro, in fila:** corpi della formazione 3,6-4,0 s → panchina 2,3-2,9 s → prova del primo fotogramma 5-10 s. La prova è quasi tutta attesa della scheda grafica simulata: sul banco non si giudica (non confermato sul telefono).
4. **Leggere le formazioni aiuta poco con queste misure.** Con 3 s sul pre-partita e 3 s sulle formazioni, dal tocco al velo tolto restano 18,6-22,2 s, contro 19-27 s col tocco subito.
   - I modelli arrivano dalla rete a 7 s.
   - I corpi partono solo a 12 s, perché prima finisce la preparazione dei modelli caricati: catena `_fine1942` di loadGLB in src/11, in mano al thread delle braccia (giro 2977).
   - Prima del tocco si fanno quindi solo ~4 s di corpi.
5. **Dentro i corpi della formazione** (3,6 s):
   - vestire le maglie 1,5 s (calzettoni 0,73 · scritte 0,43 · maglia 0,28);
   - gesti 1,3 s.
   - Le trame delle maglie stanno in una cache della partita: si rifanno a ogni partita.

## Cosa propongo (in ordine)

1. **La preparazione dei modelli prima dei corpi** (catena 1942, 4-5 s fra arrivo e corpi): si chiede al thread delle braccia di misurarla quando il giro 2977 è unito.
2. **Calzettoni e scritte fra una partita e l'altra** (1,2 s a partita): misurato al giro 2357, 8-12 MB per tenerli. Decisione da prendere col coordinatore.
3. **Tute di mister e vice in panchina** (1,6 s): stesso discorso degli abiti dei ruoli. Il riuso del giro 2921 sulla 746 vale poco nelle scene, ma per la panchina va misurato a parte.

Nessuna modifica al gioco in questo giro.
