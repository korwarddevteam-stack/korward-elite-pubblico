#!/usr/bin/env node
/* [giro 3920 · PO-4147] IL MONITOR DEL BATTITO MANDA SOLO LA STRISCIA CHE CAMBIA. Sala del preparatore (club medio e club grande), scena a regime:
   A il quadro del monitor non si rimanda mai intero alla scheda grafica   B la striscia arriva davvero e cambia nel tempo
   C il quadro sulla scheda e' quello giusto: nella fascia la striscia di adesso, fuori niente e' cambiato   E nessun errore di pagina
   CPM_ROSSO=1: __CPM_NO_G3920 (si rimanda tutto il quadro): deve cadere A. */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
import { SCENE } from './zfight-scene-1241.mjs';
const club = { id: 'mer', n: 'FC Merseyside', a: 'MER', c: '#8e1f33', c2: '#f0b33a', lg: 'Premier Division' };
for (const l of [2, 3]) SCENE['prep' + l] = ['StaffStage2576', { tipo: 'prep', liv: l, club, avatarId: 3, nome: 'Marco Bianchi', heroNum: 9 }];
const srv = await startServer(), b = await launchBrowser(), porta = srv.address().port, rosso = process.env.CPM_ROSSO === '1'; let ok = true;
const s = (p, t) => { ok = ok && !!p; console.log(`${p ? '✅' : '❌'} ${t}`); };
const conta = `const P=window.__P1610,r=P.r,G=r.getContext(),o=window.__M3920=window.__M3920||{passi:0,interi:0,strisce:0};o.passi++;
  if(!o.m){P.s.traverse(x=>{if(x.userData&&x.userData.monitor3920)o.m=x;});if(o.m){const M=o.m.material.map.image;o.w=M.width;o.h=M.height;for(const k of ['texImage2D','texSubImage2D']){const v=G[k].bind(G);G[k]=(...a)=>{const q=a[a.length-1];if(o.on&&q&&q.width===o.w){if(q.height!==o.h)o.strisce++;}return v(...a);};}}}
  if(o.passi===60&&o.m){o.on=1;o.v0=o.m.material.map.version;}if(o.on)o.interi=o.m.material.map.version-o.v0;/* il banco a mano salta i disegni: si contano le richieste di rimandare tutto */
  const leggi=()=>{const t=r.properties&&r.properties.get(o.m.material.map).__webglTexture;if(!t)return null;const f=G.createFramebuffer(),q=G.getParameter(G.FRAMEBUFFER_BINDING);G.bindFramebuffer(G.FRAMEBUFFER,f);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_2D,t,0);const D=new Uint8Array(o.w*o.h*4);G.readPixels(0,0,o.w,o.h,G.RGBA,G.UNSIGNED_BYTE,D);G.bindFramebuffer(G.FRAMEBUFFER,q);G.deleteFramebuffer(f);return D;};
  const S=o.m&&o.m.userData.striscia3920;
  if(S&&o.passi===60)o.prima=leggi();
  if(S&&o.passi===150){const D=leggi(),I=S.c2.getContext('2d').getImageData(0,0,S.pw,S.hh).data;let dentro=0,fuori=0,mossi=0;for(let y=0;y<o.h;y++)for(let x=0;x<o.w;x++){const g=((o.h-1-y)*o.w+x)*4,in_=y>=S.y0&&y<S.y0+S.hh;if(in_){const i=((y-S.y0)*o.w+x)*4;for(let c=0;c<3;c++)if(Math.abs(D[g+c]-I[i+c])>3){dentro++;break;}}let d=0;for(let c=0;c<3;c++)if(Math.abs(D[g+c]-o.prima[g+c])>3)d=1;if(d){if(in_)mossi++;else fuori++;}}o.esito={dentro,fuori,mossi};}
  window.__B80.m3920={passi:o.passi,interi:o.interi,strisce:o.strisce,w:o.w,h:o.h,esito:o.esito};`;
try {
  const N = ['prep2', 'prep3'];
  const R = []; for (const n of N) R.push([n, await apri(b, porta, n, { flag: rosso ? ['__CPM_NO_G3920'] : [], sec: 5.2, conta })]);
  for (const [n, r] of R) { const m = r.m3920 || {}, e = m.esito || {};
    s(m.w > 0 && m.interi === 0, `A ${n}: quadro ${m.w}x${m.h}, rimandato intero ${m.interi} volte in ${m.passi - 60} fotogrammi`);
    if (!rosso) { s(m.strisce > 20 && e.mossi > 200, `B ${n}: strisce ${m.strisce}, punti cambiati nella fascia ${e.mossi}`);
      s(e.dentro === 0 && e.fuori === 0, `C ${n}: punti diversi nella fascia ${e.dentro}, fuori ${e.fuori}`); }
    s(!(r.pe || []).length, `E ${n}: errori ${JSON.stringify(r.pe)}`); }
} catch (e) { s(false, 'caduto: ' + String(e && e.message || e).slice(0, 200)); }
await b.close(); srv.close(); console.log('ESITO striscia-3920' + (rosso ? ' (rosso)' : '') + ': ' + (ok ? 'VERDE' : 'ROSSO')); process.exit(ok ? 0 : 1);
