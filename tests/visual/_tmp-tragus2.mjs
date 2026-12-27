#!/usr/bin/env node
/* [giro 2766 · PO-2993 «migliora tutti i dettagli 3D»] GUARDIANO: LA CIMA DEI RASATI E' UNIFORME, SENZA STRISCE COLOR PELLE (banco teste-470.html, cottura vera, due bracci).
   Teste rasate con la cima coperta. Sulla cima e sulla nuca, dove il ritratto non arriva, si misura quanto cambia la luce della ricrescita: scarto fra il 90° e il 10° percentile, in percento
   della luce mediana. Verde: mediana <= 5 e nessuna testa oltre 7. Rosso (__CPM_NO_G2766): mediana >= 10. «Non giudicato» (teste non cotte, meno di 8 casi, errori di pagina) = rosso. */
import fs from 'node:fs';
if (!process.env.CPM_CHROME && fs.existsSync('/opt/pw-browsers/chromium')) process.env.CPM_CHROME = '/opt/pw-browsers/chromium';
const { startServer, launchBrowser, installCdnRoutes } = await import('./lib/harness.mjs');
const J = f => JSON.parse(fs.readFileSync(new URL(f, import.meta.url))), num = m => +m.id.replace(/\D/g, '');
const FIG = J('../../assets/teste470/figurine.json').t, PELLE = J('../../tools/ritratti/pelle-225.json'), tutti = J('../../assets/portraits/ai/manifest.json').filter(m => m.categoria === 'giocatore' && FIG[num(m) + '']);
const R0=[],camp = [...new Set([...[807,609,299,990].map(n => tutti.find(m => num(m) === n)).filter(Boolean), ...R0.filter((_, i) => i % 6 === 2)])];
const srv = await startServer(), b = await launchBrowser();
const gira = async rosso => { const ctx = await b.newContext({ viewport: { width: 400, height: 400 } }); await installCdnRoutes(ctx); const p = await ctx.newPage(), err = [], out = []; p.on('pageerror', e => err.push(e.message));
  await p.addInitScript(r => { if (r) window.__CPM_NO_G2766 = 1; }, rosso); await p.goto(`http://localhost:${srv.address().port}/tests/visual/teste-470.html`);
  await p.waitForFunction(() => window.LAB_PRONTO || window.LAB_ERR, null, { timeout: 60000 }); await p.evaluate(() => new Promise(r => _prep470(r)));
  for (const m of camp) out.push(await p.evaluate(async ([n, file, pelle]) => { const S = TESTE470, c = await LAB.corpo('lod0'); LAB.mostra('lod0'); via470(c.av); testa470(c.av, { n, file, p: pelle }); const t0 = performance.now();
    while (!(c.av.userData.testa470 && c.av.userData.testa470.pronta && c.av.userData.testa470.geo) && performance.now() - t0 < 15000) await new Promise(r => setTimeout(r, 30));
    const U = c.av.userData.testa470; if (!U || !U.pronta) return { n, manca: 1 };
const N=S.S,A=S.atl,t=Object.assign(document.createElement('canvas'),{width:N,height:N}),g=t.getContext('2d');g.drawImage(U.rit.tex.image,0,0,N,N);const d=g.getImageData(0,0,N,N).data,B={};
const V=[];for(const i of A.lista){const x=A.pos[i*3]-S.CX,y=A.pos[i*3+1]-S.EY,z=A.pos[i*3+2]-S.CZ;if(x<0||y<-.03||y>.02)continue;const az=Math.atan2(x,z)*57.3;if(az>105||az<68)continue;V.push([Math.round(d[i*4]*.3+d[i*4+1]*.59+d[i*4+2]*.11),Math.round(az),Math.round(y*1000),+A.or[i].toFixed(2),[d[i*4],d[i*4+1],d[i*4+2]].join('/'),Math.round(x*1000)]);}V.sort((a,b)=>a[0]-b[0]);
return {n,ca:U.rit.ca,tot:V.length,B:V.filter((_,i)=>i%Math.ceil(V.length/40)===0).slice(0,14).map(v=>v.join(' '))}; }, [num(m), '../../' + m.file, PELLE[num(m)] || null]));
  await ctx.close(); return { out, err }; };
const V=await gira(false);await b.close();srv.close();console.log(JSON.stringify(V,null,1));process.exit(0)