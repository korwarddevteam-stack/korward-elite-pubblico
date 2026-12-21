/* GUARDIANO sala-1187 (giro 1187 · PO-1413, Antonio 21/12 20:32 «La scena dell'intervista in 3D manca... fallo davvero bello»).
   La sala stampa in 3D al posto della sala disegnata, aperta dal percorso vero (forceInterview('win'), telefono 412x915):
   - VERDE (senza bandiere: dal giro 1187b, Antonio 21/12 «Sì, usa la 3D», e' la sala di tutti): la scena 3D c'e' (tela dentro
     [data-cpm-scena="intervista1187"]), l'eroe e' seduto col VOLTO della figurina (figurina240), le mani sul piano, lo sguardo
     va al giornalista (errore < 5 gradi), la regia stacca almeno due volte in 12 s, il costo resta sotto il tetto (chiamate <= 70);
     nessun errore di pagina.
   - ROSSO (__CPM_NO_G1187): torna la sala disegnata, quindi nessuna tela della 1187: il guardiano DEVE dirlo rosso.
   Uscita 0 solo se il verde passa e il rosso fallisce. */
import { startServer, launchBrowser, installCdnRoutes, sleep } from './lib/harness.mjs';
const server = await startServer(); const port = server.address().port;
const browser = await launchBrowser();
async function braccio(rosso){
  const ctx = await browser.newContext({ viewport:{width:412,height:915}, deviceScaleFactor:1 });
  await installCdnRoutes(ctx);
  const page = await ctx.newPage();const err=[]; page.on('pageerror',e=>err.push(String(e).slice(0,160)));
  await page.addInitScript((rosso)=>{ /* [giro 1187b] accesa di default: il verde non alza bandiere */ if(rosso) window.__CPM_NO_G1187=true;
    const save={phase:'career',player:{name:'Carrascito',nation:'Italia',avatarId:3,proStatus:'pro',season:11,week:20,age:28,ovr:93,
      club:{id:'mer',n:'FC Merseyside',a:'MER',p:88,c:'#8e1f33',c2:'#f0b33a',nat:'🏴',lg:'Premier Division'},
      stats:{'velocità':92,tecnica:93,fisico:88,'mentalità':92,tiro:94,passaggio:90,dribbling:92,posizionamento:93},
      form:95,morale:100,fatigue:37,popularity:90,value:120,bankBalance:2000000,contract:{duration:3,wage:120000,expiresAtSeason:14}}};
    try{localStorage.setItem('cpm-v3',JSON.stringify(save));}catch(_e){} }, rosso);
  await page.goto(`http://127.0.0.1:${port}/CARRIER-MANAGER-AV.html?cpmtest=1`, { waitUntil:'load', timeout:90000 });
  await page.waitForFunction(()=>{const r=document.getElementById('root');return r&&r.children.length>0;},{timeout:60000}).catch(()=>{});
  await sleep(1500);
  try{ await page.getByText('CONTINUA',{exact:false}).first().click({timeout:8000}); }catch(_e){}
  await page.waitForFunction(()=>!!(window.__CPM_CAREER&&window.__CPM_CAREER.forceInterview),{timeout:25000}).catch(()=>{});
  const apri = await page.evaluate(()=>{ try{ return window.__CPM_CAREER.forceInterview('win'); }catch(e){ return 'error:'+e; } });
  await page.waitForFunction(()=>{const s=window.__CPM_SALA1187;return s&&s.pronta&&s.t>=12;},{timeout:150000}).catch(()=>{});
  const R = await page.evaluate(()=>{const s=window.__CPM_SALA1187,el=document.querySelector('[data-cpm-scena="intervista1187"]');
    const r=window.__R1187;return {scena:!!el,tela:el?el.querySelectorAll('canvas').length:0,disegnata:!!document.querySelector('[data-cpm-scena="intervista2d"]'),
      s:s?{pronta:s.pronta,corpi:s.corpi,figurina:s.figurina,t:s.t,stacchi:s.stacchi,mani:!!(s.mani&&!s.mani.errore),sguardo:s.sguardo,errore:s.errore,stemma:s.stemma}:null,
      calls:r?r.info.render.calls:null};});
  await ctx.close();
  return {apri,err,...R};
}
const giudica=(R)=>{const s=R.s||{};const M=[];
  if(!R.scena||R.tela<1)M.push('nessuna scena 3D');
  if(!s.figurina)M.push('eroe senza volto della figurina');if(s.corpi!==1)M.push('corpo dell\'eroe assente');
  if(!s.mani)M.push('mani non appoggiate');if(!(s.sguardo&&s.sguardo.err!=null&&s.sguardo.err<5))M.push('sguardo fuori bersaglio');
  if(!(s.stacchi>=2))M.push('regia senza stacchi');if(!(R.calls!=null&&R.calls<=70))M.push('chiamate '+R.calls+' > 70');
  if(s.errore)M.push('errore '+s.errore);if(R.err.length)M.push('errori di pagina: '+R.err[0]);return M;};
const V=await braccio(false), Rr=await braccio(true);
await browser.close(); await new Promise(r=>server.close(r));
const mv=giudica(V), mr=giudica(Rr);
console.log(`\n=== SALA STAMPA 3D (giro 1187) ===`);
console.log(`  VERDE: scena ${V.scena?'SI':'no'} · tela ${V.tela} · volto ${V.s&&V.s.figurina} · stacchi ${V.s&&V.s.stacchi} · sguardo ${JSON.stringify(V.s&&V.s.sguardo)} · chiamate ${V.calls}`);
console.log(`  ROSSO (__CPM_NO_G1187): scena ${Rr.scena?'SI':'no'} · sala disegnata ${Rr.disegnata?'SI':'no'}`);
const ok = mv.length===0 && mr.length>0 && Rr.disegnata;
console.log(ok?'\n✅ VERDE: la sala stampa 3D c\'e\' col volto vero e il rosso la toglie':'\n❌ ROSSO: '+(mv.length?mv.join(' · '):'il braccio rosso non e\' distinguibile'));
process.exit(ok?0:1);
