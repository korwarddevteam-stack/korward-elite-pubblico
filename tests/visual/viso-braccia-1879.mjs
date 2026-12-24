/* [giro 1879] SONDA: colore reso di viso, avambraccio, mano e gamba nudi di ogni corpo, dalla camera vera della scena. node viso-braccia-1879.mjs scena[,scena] */
import { startServer, launchBrowser } from './lib/harness.mjs';
import { apri } from './braccia-passi-1610.mjs';
export const CONTA = passi => `const P=window.__P1610,B=window.__B80;if(!P.s||!P.r||!P.c)return;B.n78=(B.n78||0)+1;if(!${JSON.stringify(passi)}.includes(B.n78))return;const T=THREE,G=B.g1878=B.g1878||{c:[]};
const sal=P.salta;P.salta=false;const R=P.r,S=P.s,CM=P.c;S.updateMatrixWorld(true);const gl=R.getContext(),W=gl.drawingBufferWidth,H=gl.drawingBufferHeight,oe=R.outputEncoding;const leggi=()=>{const q=new Uint8Array(W*H*4);gl.readPixels(0,0,W,H,gl.RGBA,gl.UNSIGNED_BYTE,q);return q;};
try{R.setRenderTarget(null);R.render(S,CM);const a=leggi();
const NN={},ne=(sk,m)=>NN[sk+'|'+m.side+'|'+!!m.alphaTest]||(NN[sk+'|'+m.side+'|'+!!m.alphaTest]=new T.MeshBasicMaterial({color:0,skinning:sk,side:m.side})),old=[],MM=[],vis=[],chi=[],bg=S.background,fg=S.fog;S.background=null;S.fog=null;
S.traverseVisible(o=>{if(o.isMesh||o.isSprite||o.isPoints||o.isLine){let m=null;for(let z=o;z;z=z.parent)if(z.userData&&z.userData.chi240){m=z;break;}
 if(!o.isMesh){vis.push(o);return;}const mt=[].concat(o.material)[0];if(!(o.isSkinnedMesh&&m)){if(mt&&(mt.transparent||mt.visible===false)){vis.push(o);return;}old.push([o,o.material,null]);o.material=Array.isArray(o.material)?o.material.map(q=>ne(!!o.isSkinnedMesh,q)):ne(!!o.isSkinnedMesh,o.material);return;}
 let id=chi.indexOf(m);if(id<0){chi.push(m);id=chi.length-1;}const g=o.geometry;if(!g._z78){const si=g.attributes.skinIndex,sw=g.attributes.skinWeight,c=new Float32Array(si.count*3);for(let i=0;i<si.count;i++){let z=[0,0,0,0];[[si.getX(i),sw.getX(i)],[si.getY(i),sw.getY(i)],[si.getZ(i),sw.getZ(i)],[si.getW(i),sw.getW(i)]].forEach(([b,w])=>{const n=(o.skeleton.bones[b]||{name:''}).name;z[/^(hand|index|middle|ring|pinky|thumb)/.test(n)?0:/^lowerarm/.test(n)?1:n==='head'?2:/^calf/.test(n)?3:0]+=/^(hand|index|middle|ring|pinky|thumb|lowerarm|calf)|^head$/.test(n)?w:0;});const k=z.findIndex(q=>q>0.95);if(k>=0){c[i*3]=k===0||k===3?1:0;c[i*3+1]=k===1||k===3?1:0;c[i*3+2]=k===2?1:0;}}g._z78=new T.BufferAttribute(c,3);}
 const mm=new T.MeshBasicMaterial({vertexColors:true,skinning:true,color:0xffffff});mm._id=id;MM.push(mm);mm.toneMapped=false;mm.fog=false;old.push([o,o.material,g.attributes.color||0]);g.setAttribute('color',g._z78);o.material=Array.isArray(o.material)?o.material.map(()=>mm):mm;}});
for(const o of vis)o.visible=false;const cc=new T.Color();R.getClearColor(cc);const ca=R.getClearAlpha();R.setClearColor(0,1);R.outputEncoding=T.LinearEncoding;const Z=chi.map(()=>[[],[],[],[]]);chi.forEach((_,id)=>{for(const x of MM)x.color.set(x._id===id?0xffffff:0);R.render(S,CM);const z=leggi();for(let i=0;i<z.length;i+=4){const A=z[i]>200,B2=z[i+1]>200,C2=z[i+2]>200;const k=A&&B2&&!C2?3:A&&!B2&&!C2&&z[i+1]<60?0:B2&&!A&&!C2&&z[i]<60?1:C2&&!A&&!B2?2:-1;if(k<0)continue;const r=a[i],g=a[i+1],b=a[i+2];if(!(r>g&&g>b*0.95&&r>40))continue;Z[id][k].push([r,g,b]);}});R.outputEncoding=oe;for(const [o,m,c] of old){o.material=m;if(c!==null){if(c)o.geometry.setAttribute('color',c);else o.geometry.deleteAttribute('color');}}for(const o of vis)o.visible=true;S.background=bg;S.fog=fg;R.setClearColor(cc,ca);
const med=q=>q.length<60?null:(q=>{q.sort((x,y)=>x[0]*.3+x[1]*.6+x[2]*.1-y[0]*.3-y[1]*.6-y[2]*.1);const h=q.slice(Math.floor(q.length*.6),Math.floor(q.length*.85));return [0,1,2].map(j=>Math.round(h.reduce((t,x)=>t+x[j],0)/h.length));})(q);
chi.forEach((m,i)=>G.c.push([B.n78,(m.userData.chi240.ruolo||'')+' '+(m.userData.chi240.nome||'').slice(0,16)+(m.userData.fig240?' #'+m.userData.fig240.n+'/'+m.userData.fig240.k+'/'+m.userData.fig240.p:''),...Z[i].map(med)]));}catch(e){G.err=String(e&&e.stack||e).slice(0,300);}R.setRenderTarget(null);P.salta=sal;P.r=R;P.s=S;P.c=CM;`;
const lab = c => { const l = c.map(v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }); const f = t => t > 0.008856 ? Math.cbrt(t) : 7.787 * t + 16 / 116; const X = f((0.4124 * l[0] + 0.3576 * l[1] + 0.1805 * l[2]) / 0.95047), Y = f(0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2]), Z = f((0.0193 * l[0] + 0.1192 * l[1] + 0.9505 * l[2]) / 1.08883); return [116 * Y - 16, 500 * (X - Y), 200 * (Y - Z)]; };
export const dE = (a, b) => a && b ? Math.round(Math.hypot(...lab(a).map((v, i) => v - lab(b)[i]))) : null; export const dL = (a, b) => a && b ? Math.round(lab(a)[0] - lab(b)[0]) : null;

const lin = v => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; }, mediana = a => { a = [...a].sort((x, y) => x - y); return a.length ? a[a.length >> 1] : null; };
/* come in gioco: ognuno col suo nome, quindi col colore della sua figurina */
const ROSA = [['Luca Ferri', 1], ['Marco Bassi', 2], ['Davide Conti', 4], ['Paolo Greco', 5], ['Andrea Riva', 3], ['Simone Leone', 8], ['Matteo Sala', 6], ['Nicola Testa', 7], ['Fabio Neri', 11], ['Enrico Villa', 10]].map(([name, num]) => ({ name, num }));
const PROPS = { ritiro: { nomi: { eroe: 'Marco Ferrante', mister: 'Carlo Bruni', compagni: ROSA.map(x => x.name) } }, spogliatoio: { compagni: ROSA, mister: { name: 'Carlo Bruni', style: 'Offensivo' } } };
/* per scena: { ruolo: { n, dE, dL, f:[rapporto viso/avambraccio in lineare] } } */
export async function misura(b, porta, s0, { passi = [60, 120, 200], flag = [], corpo = null, foto = [], eti = '-v79' } = {}) {
  const [s, tod] = s0.split('@');/* ritiro@day, ritiro@dusk */
  const r = await apri(b, porta, s, { props: PROPS[s] || {}, dsf: 2, sec: Math.max(...passi) / 30 + 0.2, foto, eti, flag, conta: CONTA(passi), pagina: p => p.addInitScript(([v, t]) => { if (v) window.__CPM_CORPO1879 = v; if (t) window.__CPM_TOD = t; }, [corpo, tod]) });
  const G = r.g1878 || { c: [] }, o = {}; for (const [n, c, mano, avb, viso, gamba] of G.c) { if (process.env.DETT && viso && (avb || mano)) console.log(s, n, c, 'viso', String(viso), 'avb', String(avb), dE(avb, viso), 'mano', String(mano), dE(mano, viso));
    if (!viso || !avb) continue; const k = c.split(' ')[0], q = o[k] = o[k] || { dE: [], dL: [], r: [[], [], []] }; q.dE.push(dE(avb, viso)); q.dL.push(dL(avb, viso)); for (const j of [0, 1, 2]) q.r[j].push(lin(viso[j]) / lin(avb[j])); }
  const out = {}; for (const k in o) out[k] = { n: o[k].dE.length, dE: mediana(o[k].dE), dL: mediana(o[k].dL), f: o[k].r.map(x => +mediana(x).toFixed(3)) }; if (G.err || r.err1610) out.err = G.err || r.err1610; return out;
}
if ((process.argv[1] || '').endsWith('viso-braccia-1879.mjs')) {
  const srv = await startServer(), b = await launchBrowser(), P = process.env, porta = srv.address().port;
  if (process.argv[2]) await Promise.all(process.argv[2].split(',').map(async s => console.log(s, JSON.stringify(await misura(b, porta, s, { passi: P.PASSI ? P.PASSI.split(',').map(Number) : undefined, flag: (P.FL || '').split(',').filter(Boolean), corpo: P.CORPO ? JSON.parse(P.CORPO) : null, foto: P.FT ? P.FT.split(',').map(Number) : [], eti: P.ETI || '-v79' })))));
  else {
    /* GUARDIANO giro 1879 PO-2106: avambraccio e viso dello stesso corpo hanno lo stesso colore. Mediana CIE76 per scena: VERDE <= 10 in ogni scena, ROSSO (__CPM_NO_G1879) >= 14
       in ogni scena. Una scena senza coppie viso/avambraccio = non giudicata = rosso. (Fuori: festa e spogliatoio, tarati ma con acqua e teste chine sul viso.) */
    const S = [['infermeria', 'eroe'], ['spot', 'eroe'], ['scuola', 'eroe'], ['autografi', 'eroe'], ['ritiro@day', 'compagno']], er = [];
    for (const rosso of [false, true]) { const q = [...S], uno = async () => { while (q.length) { const [s, r] = q.shift(); let m = null; for (let i = 0; i < 2 && !(m && m[r]); i++) m = await misura(b, porta, s, { passi: [60, 125, 200], flag: rosso ? ['__CPM_NO_G1879'] : [] });
        const v = m[r]; console.log(rosso ? 'rosso' : 'verde', s, JSON.stringify(v || m)); if (!v) er.push((rosso ? 'rosso ' : 'verde ') + s + ' non giudicata'); else if (rosso ? v.dE < 14 : v.dE > 10) er.push((rosso ? 'rosso ' : 'verde ') + s + ' dE ' + v.dE); } }; await Promise.all([uno(), uno()]); }
    console.log(er.length ? '❌ viso-braccia-1879: ' + er.join(' · ') : '✅ viso-braccia-1879: braccia del colore del viso in cinque scene (rosso confermato)'); process.exitCode = er.length ? 1 : 0;
  }
  await b.close(); srv.close();
}
