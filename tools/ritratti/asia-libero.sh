#!/usr/bin/env bash
# [giro 4049] Ritratti inventati con un modello aperto (Z-Image-Turbo, Apache-2.0) su una macchina di GitHub Actions: nessuna chiave, nessun costo.
# Uso: asia-libero.sh <cartella di uscita> <numeri separati da spazio>
set -euo pipefail
OUT=$(realpath -m "$1"); NUM=$2; QUI=$(cd "$(dirname "$0")" && pwd); mkdir -p "$OUT" /tmp/zi; cd /tmp/zi
H=https://huggingface.co
prendi(){ [ -s "$1" ] || curl -fsSL --retry 4 -o "$1" "$2"; sha256sum "$1"; }
prendi dit.gguf $H/leejet/Z-Image-Turbo-GGUF/resolve/main/z_image_turbo-Q4_0.gguf
prendi llm.gguf $H/unsloth/Qwen3-4B-Instruct-2507-GGUF/resolve/main/Qwen3-4B-Instruct-2507-Q4_K_M.gguf || prendi llm.gguf $H/unsloth/Qwen3-4B-GGUF/resolve/main/Qwen3-4B-Q4_K_M.gguf
prendi vae.safetensors $H/Comfy-Org/z_image_turbo/resolve/main/split_files/vae/ae.safetensors
if [ ! -x sd/build/bin/sd-cli ]; then git clone -q --depth 1 --recursive https://github.com/leejet/stable-diffusion.cpp sd; cmake -S sd -B sd/build -DCMAKE_BUILD_TYPE=Release >/dev/null; cmake --build sd/build -j"$(nproc)" --target sd-cli 2>&1 | tail -2; fi
for n in $NUM; do
  IFS='|' read -r id eta paese pelle capelli barba viso < <(grep "^$n|" "$QUI/lotti/asia-libero.txt")
  P="Photorealistic studio ID portrait of a fictional $eta-year-old $paese professional footballer, an ordinary invented man. $viso. $pelle skin tone. $capelli. $barba. Head and shoulders, face centered and looking straight at the camera, whole head visible with some space above the hair, neutral relaxed expression. Plain light grey crew-neck t-shirt without logos or text. Pure white seamless background, soft even frontal studio light. Natural skin texture with pores and small imperfections, real photograph, 85mm lens."
  s=$(date +%s); sd/build/bin/sd-cli --diffusion-model dit.gguf --vae vae.safetensors --llm llm.gguf -p "$P" --cfg-scale 1.0 --steps 8 -H 512 -W 512 -s $((n*7+3)) -t "$(nproc)" -o "$OUT/volto-$n.png" 2>&1 | tail -3
  echo "volto $n: $(( $(date +%s)-s )) s"
done
