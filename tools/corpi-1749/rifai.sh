#!/usr/bin/env bash
# [giro 1749 PO-1976] rifai.sh <cartella assets coi corpi ORIGINALI> <cartella uscita>: i tre corpi del gioco, sempre uguali a parita' di ingressi.
# Serve: npm i meshoptimizer@1.3.0 @gltf-transform/core @gltf-transform/extensions @gltf-transform/functions (accanto a questi file) e python3 con numpy, pillow, scipy.
# I modelli escono nella cartella data: vanno nel repository privato degli asset, mai qui.
set -e
QUI=$(cd "$(dirname "$0")" && pwd); DA=$1; A=$2; T=$(mktemp -d); mkdir -p "$A"; B=cgtrader-review
node "$QUI/rifai.mjs" "$DA" "$A"; cp "$DA/$B-lod0-kit-adapter.glb" "$A/"
node "$QUI/trame.mjs" leggi "$A" "$T" lod0
python3 -I "$QUI/braccio.py" "$DA/$B-lod0-kit-adapter.glb" "$T/lod0.webp" "$T/braccio.webp"
python3 -I -c "import sys
from PIL import Image
i=Image.open(sys.argv[1]+'/braccio.webp')
for l,s in (('lod0',2048),('lod1',1024),('lod2',512)): i.resize((s,s),Image.LANCZOS).save(f'{sys.argv[1]}/{l}.webp',quality=90)" "$T"
python3 -I "$QUI/largo.py" "$DA/$B-lod0-kit-adapter.glb" "$A" "$T"
node "$QUI/trame.mjs" scrivi "$A" "$T" lod0,lod1,lod2
# le gambe: solo i due corpi leggeri (sul telefono il pieno non si carica e il gioco non sa dove finisce il disegno)
node "$QUI/trame.mjs" leggi "$A" "$T" lod0,lod1,lod2 HyperLeg
python3 -I "$QUI/largo.py" "$DA/$B-lod0-kit-adapter.glb" "$A" "$T" HyperLeg
node "$QUI/trame.mjs" scrivi "$A" "$T" lod1,lod2 HyperLeg
echo "trame in $T"
