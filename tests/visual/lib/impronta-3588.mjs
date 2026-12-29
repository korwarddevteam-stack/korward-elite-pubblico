/* [giro 3588] impronta di una scena di stadio: ogni oggetto (tipo, nome, posa, visibilita'), la sua geometria (attributi e
   indici sommati con pesi) e i materiali (colori, opacita', tele: misura + pixel a campione). Due stadi «identici a vista»
   hanno la stessa impronta. Gira nella pagina (THREE globale). */
export const IMPRONTA_3588 = `(function(scene){
  const h=(acc,v)=>{acc.a=(acc.a*31+(Math.round(v*1e4)|0))>>>0;acc.b=(acc.b+Math.round(v*1e3))%2147483647;};
  const out={ogg:0,mesh:0,tele:0},acc={a:7,b:0};const tele=new Map();
  scene.updateMatrixWorld(true);
  scene.traverse(o=>{out.ogg++;const e=o.matrixWorld.elements;for(let i=0;i<16;i++)h(acc,e[i]);h(acc,o.visible?1:0);
    for(const c of String(o.type)+'|'+String(o.name))h(acc,c.charCodeAt(0));
    if(o.count!=null)h(acc,o.count);
    if(o.instanceMatrix){const a=o.instanceMatrix.array;for(let i=0;i<a.length;i+=7)h(acc,a[i]);}
    const g=o.geometry;if(g&&g.attributes){out.mesh++;for(const k of Object.keys(g.attributes).sort()){const a=g.attributes[k].array;h(acc,a.length);const st=Math.max(1,Math.floor(a.length/4000));for(let i=0;i<a.length;i+=st)h(acc,a[i]);}
      if(g.index){const a=g.index.array;h(acc,a.length);const st=Math.max(1,Math.floor(a.length/2000));for(let i=0;i<a.length;i+=st)h(acc,a[i]);}}
    const ms=o.material?(Array.isArray(o.material)?o.material:[o.material]):[];
    for(const m of ms){for(const c of String(m.type))h(acc,c.charCodeAt(0));if(m.color)h(acc,m.color.getHex());if(m.emissive)h(acc,m.emissive.getHex());h(acc,m.opacity==null?1:m.opacity);h(acc,m.transparent?1:0);
      for(const k of ['map','emissiveMap','alphaMap']){const t=m[k];if(!t||!t.image)continue;const im=t.image;h(acc,im.width||0);h(acc,im.height||0);
        if(im.getContext&&!tele.has(im)){out.tele++;let p=0;try{const d=im.getContext('2d').getImageData(0,0,im.width,im.height).data;const st=Math.max(4,(Math.floor(d.length/20000)>>2)<<2);let s1=0,s2=0;for(let i=0;i<d.length;i+=st){s1=(s1*33+d[i]+d[i+1]*3+d[i+2]*7+d[i+3]*11)>>>0;s2+=d[i];}p=s1+'.'+s2;}catch(_e){p='x';}tele.set(im,p);}
        if(tele.has(im))for(const c of tele.get(im))h(acc,c.charCodeAt(0));}}});
  out.firma=acc.a.toString(36)+'-'+acc.b.toString(36);return out;})`;
