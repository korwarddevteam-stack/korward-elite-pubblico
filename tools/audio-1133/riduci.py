#!/usr/bin/env python3
"""[giro 1133] Riduce il peso della musica del registro (tetto 6 MB del giro 149, NON alzato):
ogg Opus a 64 kbps, mp3 di riserva a 96 kbps. Ricodifica i file gia' nel repo (le sorgenti OpenGameArt
sono la stessa musica gia' tagliata e normalizzata dal giro 149) con gli stessi flag di prepara-audio.py,
poi aggiorna i byte nel registro assets/audio/LICENZE.json. Requisiti: ffmpeg con libopus e libmp3lame."""
import json, os, subprocess, sys, tempfile
R = os.path.dirname(os.path.abspath(__file__)) + '/../../assets/audio'
MUS = ['music/ceremony/cacciatori-di-tempeste','music/ceremony/il-mondo-e-nostro','music/career/avventura-loop','music/menu/spiaggia-loop','music/awards/trionfo','music/awards/fanfara-1']
OGG, MP3 = sys.argv[1] if len(sys.argv) > 1 else '64k', sys.argv[2] if len(sys.argv) > 2 else '96k'
reg = json.load(open(R + '/LICENZE.json'))
for n in MUS:
    tmp = tempfile.mktemp(suffix='.wav')
    subprocess.run(['ffmpeg','-v','error','-y','-i',f'{R}/{n}.ogg','-ar','48000',tmp],check=True)
    subprocess.run(['ffmpeg','-v','error','-y','-i',tmp,'-c:a','libopus','-b:a',OGG,'-vbr','on','-map_metadata','-1','-fflags','+bitexact','-flags:a','+bitexact','-serial_offset','149',f'{R}/{n}.ogg'],check=True)
    subprocess.run(['ffmpeg','-v','error','-y','-i',tmp,'-c:a','libmp3lame','-b:a',MP3,'-map_metadata','-1','-fflags','+bitexact','-flags:a','+bitexact',f'{R}/{n}.mp3'],check=True)
    os.remove(tmp)
    reg['file'][n]['byte'] = {f: os.path.getsize(f'{R}/{n}.{f}') for f in reg['file'][n]['formati']}
json.dump(reg, open(R + '/LICENZE.json', 'w'), indent=1, ensure_ascii=False); open(R + '/LICENZE.json','a').write('\n')
print(sum(sum(v['byte'].values()) for v in reg['file'].values()) / 1048576, 'MB')
