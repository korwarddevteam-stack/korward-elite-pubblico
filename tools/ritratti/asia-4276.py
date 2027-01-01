#!/usr/bin/env python3
# Scrive lotti/lotto-asia.json: 48 calciatori inventati per Giappone e Corea del Sud (12 fogli 2x2).
# Poi: node tools/ritratti/genera.mjs tools/ritratti/lotti/lotto-asia.json --execute
import json, pathlib
V = '''19|chiara|neri corti lisci con ciuffo sulla fronte|rasato|ovale|occhi sottili e naso piccolo
24|media dorata|neri corti ai lati e testurizzati sopra|rasato|quadrato|mascella larga
28|olivastra|neri medi mossi pettinati indietro|pizzetto corto|allungato|zigomi alti
33|abbronzata|neri rasati|barba di tre giorni|largo|collo robusto e naso largo
21|chiara|castano scuro tinti a ciuffo lungo|rasato|triangolare|mento sottile
26|media dorata|neri con riga laterale|rasato|tondo|guance piene
30|abbronzata|neri corti spettinati|baffi e pizzetto leggeri|ovale|naso dritto e sopracciglia folte
23|olivastra|neri lunghi raccolti dietro|rasato|allungato|occhi grandi a mandorla
20|media dorata|neri a caschetto corto con frangia|rasato|tondo|orecchie un po' sporgenti
27|chiara|neri rasati ai lati con cresta bassa|rasato|quadrato|palpebra liscia senza piega
31|abbronzata|neri cortissimi|barba corta rada sul mento|ovale|occhi infossati
35|olivastra|neri brizzolati corti|barba di tre giorni|allungato|lievi rughe sulla fronte
22|abbronzata|neri ricci per permanente, corti|rasato|ovale|labbra piene
25|chiara|neri medi con riga in mezzo|rasato|a cuore|sopracciglia dritte
29|media dorata|neri pettinati all'indietro|rasato|largo|naso ampio e zigomi larghi
32|olivastra|neri corti lisci|baffi sottili|triangolare|sguardo severo
18|chiara|neri corti a spazzola|rasato|tondo|viso da ragazzo, piccole lentiggini
24|abbronzata|biondo cenere tinti, radice nera, corti|rasato|quadrato|mento pronunciato
27|olivastra|neri mossi medi fino alle orecchie|barba rada|ovale|naso leggermente aquilino
30|media dorata|neri rasati quasi a zero|rasato|ovale|testa rotonda e orecchie piccole
21|olivastra|neri folti dritti verso l'alto|rasato|allungato|collo lungo
26|abbronzata|neri corti sfumati|pizzetto|largo|fronte bassa e sopracciglia folte
28|chiara|castano scuro mossi corti|rasato|quadrato|zigomi alti e occhi sottili
34|media dorata|neri radi sulle tempie, corti|barba corta|tondo|mascella piena'''.split('\n')
W = '''20|molto chiara|neri lisci con frangia pettinata in avanti|rasato|ovale|naso sottile e mento delicato
25|media dorata|neri corti con riga laterale netta|rasato|largo|zigomi larghi e occhi stretti
29|chiara|neri medi mossi divisi in mezzo|rasato|allungato|ponte del naso alto
32|abbronzata|neri cortissimi|barba di tre giorni|quadrato|mascella forte
22|media dorata|neri ricci per permanente|rasato|tondo|guance piene, palpebra singola
27|chiara|castano caldo tinti corti|rasato|quadrato|sopracciglia dritte e folte
24|abbronzata|neri rasati ai lati, lisci sopra|rasato|triangolare|naso piccolo
36|olivastra|neri brizzolati sulle tempie, corti|barba corta rada|largo|rughe leggere agli occhi
19|chiara|neri a scodella corta|rasato|ovale|palpebra singola e labbra sottili
26|olivastra|neri lunghi a mezza coda|pizzetto leggero|allungato|zigomi scavati
30|media dorata|neri pettinati di lato con volume|rasato|ovale|naso largo in punta
23|abbronzata|neri a spazzola|rasato|quadrato|orecchie sporgenti
21|media dorata|neri medi spettinati|rasato|a cuore|occhi grandi
28|chiara|neri corti sfumati alti|rasato|largo|viso piatto e mento largo
31|abbronzata|neri rasati a zero|baffi e barba corti|tondo|sopracciglia rade
33|chiara|neri corti ordinati|rasato|allungato|fronte alta
18|olivastra|neri folti corti|rasato|tondo|viso da ragazzo
25|chiara|grigio argento tinti corti, radice nera|rasato|triangolare|mento sottile e naso dritto
27|abbronzata|neri mossi corti|barba rada|quadrato|naso schiacciato da contrasti di gioco
29|olivastra|neri con ciuffo alzato|rasato|ovale|sopracciglia arcuate
22|chiara|neri lisci lunghi fino agli occhi aperti ai lati|rasato|allungato|collo sottile
24|media dorata|neri cortissimi a pelle sui lati|rasato|largo|collo taurino
30|chiara|castano scuro con riga laterale|barba di tre giorni|ovale|occhi sottili e sorriso accennato
34|abbronzata|neri stempiati corti|rasato|quadrato|zigomi alti'''.split('\n')
R = ("Crea un'unica immagine quadrata 1024×1024 divisa in una griglia 2×2 di quattro ritratti fotografici realistici, senza bordi né spazi tra i riquadri. Regole uguali per tutti e quattro i ritratti: persona adulta inventata, calciatore professionista, non somigliante a nessuna persona reale o famosa; inquadratura a mezzo busto, testa e spalle, viso centrato, sguardo in camera, espressione neutra o leggero sorriso; fondale bianco pieno e uniforme, nessuna ombra sullo sfondo; maglietta sportiva grigio chiaro identica per tutti, girocollo, senza loghi, numeri, scritte, stemmi o sponsor; luce morbida frontale da studio, stessa luce, stessa distanza e stessa altezza di camera nei quattro riquadri; stile fotografico naturale, pelle realistica, niente filtri, niente effetto illustrazione; nessun testo, cornice o filigrana. I quattro volti (alto sinistra, alto destra, basso sinistra, basso destra): ")
def volto(r, i, paese):
    e, c, h, b, v, t = r.split('|')
    return dict(id=f'ai-{1101+i:04d}', categoria='giocatore', eta=int(e), carnagione=c, capelli=h, barba=b, viso=v, tratto=t, paese=paese)
tutti = [volto(r, i, 'giapponese') for i, r in enumerate(V)] + [volto(r, i + 24, 'coreano') for i, r in enumerate(W)]
assert len(tutti) == 48
fogli = []
for f in range(12):
    q = tutti[f*4:f*4+4]
    d = ' '.join(f"{n+1}. Uomo {x['paese']} di {x['eta']} anni, carnagione {x['carnagione']}, capelli {x['capelli']}, {x['barba'] if x['barba']=='rasato' else 'barba: '+x['barba']}, viso {x['viso']}, {x['tratto']}." for n, x in enumerate(q))
    fogli.append(dict(numero=f+1, prompt=R + d + " I quattro volti devono essere chiaramente diversi per tratti del viso, naso, occhi, sopracciglia e forma della testa.", volti=q))
p = pathlib.Path(__file__).parent / 'lotti/lotto-asia.json'
p.write_text(json.dumps(dict(lotto='lotto-asia', modello='gpt-image-1-mini', qualita='medium', dimensione='1024x1024', fogli=fogli), ensure_ascii=False, indent=2) + '\n')
