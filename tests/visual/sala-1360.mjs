/* GUARDIANO sala-1360 (giro 1360 · PO-1587, Antonio 22/12 20:47 «Occhio alle interviste fuori casa. Lo sponsor, il pannello dietro con lo
   scudetto della squadra devono essere della squadra di casa e non della squadra dell'eroe … e in più il logo della competizione, importante»).
   La sala stampa 3D (giro 1187) aperta dal percorso del banco (forceInterview con chi ospita), telefono 412x915. Bracci:
   - TRASFERTA: l'eroe (FC Merseyside) gioca fuori contro un altro club della Premier Division: pannello e tavolo col nome, lo stemma e lo
     sponsor di maglia (sponsorMaglia1090) del club di casa, logo della Premier Division; tuta dell'eroe del SUO club.
   - CASA: la sala e' del club dell'eroe, sponsor = quello firmato dal club (player.clubSponsor), logo del campionato.
   - NEUTRO: finale di Coppa (chi ospita = null): sala della competizione, nessun club.
   - ROSSO (__CPM_NO_G1360) in trasferta: la sala torna del club dell'eroe e senza logo: il guardiano DEVE dirlo rosso.
   Foto della scena (inquadratura larga) in out/sala-1360/. Uscita 0 solo se i tre verdi passano e il rosso fallisce. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
import fs from 'node:fs';
const OUT='out/sala-1360';fs.mkdirSync(OUT,{recursive:true});
const server = await startServer(); const port = server.address().port;
const browser = await launchBrowser();
async function braccio(nome,{rosso=false,dove='fuori'}={}){
  const ctx = await browser.newContext({ viewport:{width:412,height:915}, deviceScaleFactor:1 });
  await installCdnRoutes(ctx);
  const page = await ctx.newPage();const err=[]; page.on('pageerror',e=>err.push(String(e).slice(0,160)));
  await page.addInitScript((rosso)=>{ if(rosso) window.__CPM_NO_G1360=true;
    const save={phase:'career',player:{name:'Carrascito',nation:'Italia',avatarId:3,proStatus:'pro',season:11,week:20,age:28,ovr:93,
      club:{id:'mer',n:'FC Merseyside',a:'MER',p:88,c:'#8e1f33',c2:'#f0b33a',nat:'🏴',lg:'Premier Division'},
      clubSponsor:{name:'Fondo Aurora',annual:9000000,since:10,until:14,clubId:'mer',kind:'sicuro'},
      stats:{'velocità':92,tecnica:93,fisico:88,'mentalità':92,tiro:94,passaggio:90,dribbling:92,posizionamento:93},
      form:95,morale:100,fatigue:37,popularity:90,value:120,bankBalance:2000000,contract:{duration:3,wage:120000,expiresAtSeason:14}}};
    try{localStorage.setItem('cpm-v3',JSON.stringify(save));}catch(_e){} }, rosso);
  await page.goto(`http://127.0.0.1:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil:'load', timeout:90000 });
  await page.waitForFunction(()=>{const r=document.getElementById('root');return r&&r.children.length>0;},{timeout:60000}).catch(()=>{});
  await sleep(1500);
  try{ await page.getByText('CONTINUA',{exact:false}).first().click({timeout:8000}); }catch(_e){}
  await page.waitForFunction(()=>!!(window.__CPM_CAREER&&window.__CPM_CAREER.forceInterview),{timeout:25000}).catch(()=>{});
  const atteso = await page.evaluate((dove)=>{ try{
      const eroe={id:'mer',n:'FC Merseyside',a:'MER',p:88,c:'#8e1f33',c2:'#f0b33a',nat:'🏴',lg:'Premier Division'};
      const h=(dove==='fuori')?CLUBS.find(c=>c.lg==='Premier Division'&&c.id!=='mer'&&c.c&&c.c.toLowerCase()!=='#8e1f33'):(dove==='casa'?eroe:null);
      const x=dove==='neutro'?{casa:null,context:'cup'}:{casa:h,context:'league'};
      window.__CPM_CAREER.forceInterview('loss',dove==='fuori',x);
      return {casa:h?h.n:null,sponsor:h?sponsorMaglia1090(h):null};
    }catch(e){ return {errore:String(e)}; } }, dove);
  await page.waitForFunction(()=>{const s=window.__CPM_SALA1187;return s&&s.pronta&&s.stemma!==undefined&&s.t>=1.6;},{timeout:150000}).catch(()=>{});
  await sleep(600);
  const el=await page.$('[data-cpm-scena="intervista1187"]');let foto=null;
  if(el){foto=`${OUT}/${nome}.png`;await el.screenshot({path:foto});}
  const R = await page.evaluate(()=>{const s=window.__CPM_SALA1187;return s?{casa1360:s.casa1360,stemma:s.stemma,errore:s.errore,pronta:s.pronta}:null;});
  await ctx.close();
  return {atteso,err,R,foto};
}
const SOLO=process.env.CPM_SOLO;const F=await braccio('trasferta',{dove:'fuori'}), C=SOLO?F:await braccio('casa',{dove:'casa'}), N=SOLO?F:await braccio('neutro',{dove:'neutro'}), Rr=SOLO?F:await braccio('rosso-trasferta',{rosso:true,dove:'fuori'});
await browser.close(); await new Promise(r=>server.close(r));
const c=(B)=>(B.R&&B.R.casa1360)||{};
const M=[];
{const k=c(F);if(!k.on)M.push('trasferta: sala 1360 spenta');if(k.casa!==F.atteso.casa)M.push(`trasferta: pannello di «${k.casa}» invece di «${F.atteso.casa}»`);
  if(k.sponsor!==F.atteso.sponsor)M.push(`trasferta: sponsor «${k.sponsor}» invece di «${F.atteso.sponsor}»`);if(k.comp!=='Premier Division')M.push('trasferta: logo competizione '+k.comp);if(k.eroe!=='FC Merseyside')M.push('trasferta: eroe non del suo club');}
{const k=c(C);if(k.casa!=='FC Merseyside')M.push('casa: pannello di '+k.casa);if(k.sponsor!=='Fondo Aurora')M.push('casa: sponsor '+k.sponsor+' invece di quello firmato');if(k.comp!=='Premier Division')M.push('casa: competizione '+k.comp);}
{const k=c(N);if(!k.neutro)M.push('neutro: sala non neutra');if(k.comp!=='Coppa Nazionale')M.push('neutro: competizione '+k.comp);}
for(const [n,B] of [['trasferta',F],['casa',C],['neutro',N]]){if(!B.R||!B.R.pronta)M.push(n+': scena non pronta');if(B.R&&B.R.errore)M.push(n+': errore '+B.R.errore);if(B.err.length)M.push(n+': errore di pagina '+B.err[0]);}
const kr=c(Rr);const rossoVisto=!kr.on&&kr.casa==='FC Merseyside'&&!kr.comp;
for(const B of [F,C,N,Rr])if(B.err.length||(B.atteso&&B.atteso.errore))console.log('  ',JSON.stringify(B.atteso),B.err.slice(0,2).join(' | '));
console.log(`\n=== SALA STAMPA DI CHI OSPITA (giro 1360) ===`);
for(const [n,B] of [['TRASFERTA',F],['CASA',C],['NEUTRO',N],['ROSSO',Rr]])console.log(`  ${n}: ${JSON.stringify(c(B))} · stemma ${B.R&&B.R.stemma} · foto ${B.foto}`);
const ok=M.length===0&&rossoVisto;
console.log(ok?'\n✅ VERDE: in trasferta la sala e\' del club di casa col suo sponsor e il logo della competizione; il rosso torna al club dell\'eroe':'\n❌ ROSSO: '+(M.length?M.join(' · '):'il braccio rosso non e\' distinguibile'));
process.exit(ok?0:1);
