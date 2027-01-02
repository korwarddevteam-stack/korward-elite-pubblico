/* LINGUA INGLESE — motore. Questo file si carica SOLO quando il gioco e' in inglese (src/00-head.html): in italiano non
   esiste. Il gioco continua a ragionare e a salvare in italiano; qui si traduce il testo nel momento in cui va a schermo
   (React.createElement sugli elementi veri, canvas, innerHTML/textContent scritti a mano) e chi rilegge il testo dal DOM
   riceve l'italiano di partenza. Generato in assets/lingua/en.js da tools/lingua-build.mjs: non modificare quello. */
(function(){
  var W=window,D=W.__CPM_EN||{},ES=Object.create(null),NO=Object.create(null),CAPS=Object.create(null),MI=Object.create(null),IDX=Object.create(null),GEN=[];
  var LET=/\p{L}/u,SLOT=/\{(\w+)\}/g;
  /* [giro 4150 · PO-4377] il dizionario si prepara a ogni avvio in inglese (22 mila voci): si guarda segno per segno invece che con le espressioni
     regolari, e le parole solo italiane arrivano gia' pronte dalla build. Stesse tabelle, stesse traduzioni (guardiano lingua-pronta-4150). */
  var SEGNI=Object.create(null);/* 2 lettera, 1 cifra, 0 altro */
  var segno=function(s,i){var c=s.charCodeAt(i);if(c<128)return (c>96&&c<123)||(c>64&&c<91)?2:c>47&&c<58?1:0;
    if(c>=0xD800&&c<=0xDFFF)c=c<0xDC00?s.codePointAt(i):i?s.codePointAt(i-1):c;
    var v=SEGNI[c];if(v===undefined){var x=String.fromCodePoint(c);v=SEGNI[c]=LET.test(x)?2:/\p{N}/u.test(x)?1:0;}return v;};
  var nucleo=function(s){var N=s.length,i=0,j=N;if(N>=4000)return ['',s,''];while(i<N&&s[i]!=='{'&&!segno(s,i))i++;while(j>i&&s[j-1]!=='}'&&!segno(s,j-1))j--;return [s.slice(0,i),s.slice(i,j),s.slice(j)];};
  var esc=function(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');};
  var parole=function(s){return s.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];};
  /* le frasi con valori entrano due volte: intere e senza i segni ai bordi (il gioco a volte toglie la faccina o aggiunge un punto) */
  var voci=[];(function(){for(var k in D){voci.push([k,D[k]]);if(k.indexOf('{')>=0&&/\{\w+\}/.test(k)){var a=nucleo(k),b=nucleo(D[k]);if(a[1]&&b[1]&&(a[0]||a[2]))voci.push([a[1],b[1]]);}}})();
  (function(){for(var z=0;z<voci.length;z++){var k=voci[z][0],v=voci[z][1];
    if(k.indexOf('{')>=0&&/\{\w+\}/.test(k)){
      var lit=k.replace(SLOT,'\u0000'),pz=lit.split('\u0000'),best='',n=0;
      pz.forEach(function(p,i){/* la parola piu' lunga non attaccata a un valore */
        for(var a=0,N=p.length,q;a<N;){if(!segno(p,a)){a++;continue;}q=a;while(a<N){var g=segno(p,a);if(!g)break;if(g===2)n++;a+=p.charCodeAt(a)>>10===54?2:1;}
          if((q===0&&i>0)||(a>=N&&i<pz.length-1))continue;if(a-q>best.length)best=p.slice(q,a);}});
      var nomi=[];k.replace(SLOT,function(_,a){nomi.push(a);return '';});
      var o={k:k,v:v,n:n,nomi:nomi,pz:pz,re:null};
      if(n<2)continue;if(best){best=best.toLowerCase();(IDX[best]=IDX[best]||[]).push(o);}else GEN.push(o);
    }else{ES[k]=v;var a=nucleo(k),b=nucleo(v);if(a[1]&&b[1]){if(!(a[1] in NO))NO[a[1]]=b[1];var l=a[1].toLowerCase();var cap=a[1].length>1&&a[1]===a[1].toUpperCase();if(!(l in MI)||(CAPS[l]&&!cap)){MI[l]=cap?b[1].toLowerCase():b[1];CAPS[l]=cap;}}}
  }})();
  /* parole che nel dizionario stanno solo dalla parte italiana: quante ne restano in una frase tradotta dice quanto la traduzione e' riuscita */
  var ITA=Object.create(null);
  if(W.__CPM_ITA)W.__CPM_ITA.split(' ').forEach(function(w){ITA[w]=1;});/* le prepara tools/lingua-build.mjs */
  else (function(){var en=Object.create(null),k,q=/[a-zà-ùA-ZÀ-Ù]+/g;for(k in D)(D[k].toLowerCase().match(q)||[]).forEach(function(w){en[w]=1;});
    for(k in D)(k.match(q)||[]).forEach(function(w){if(w.length>1&&w===w.toLowerCase()&&!en[w])ITA[w]=1;});})();
  var resti=function(s){var n=0;(s.match(/[a-zà-ùA-ZÀ-Ù]+/g)||[]).forEach(function(w,i){if(ITA[w]||(i===0&&ITA[w.toLowerCase()]))n++;});return n;};
  var rx=function(o){return o.re||(o.re=new RegExp('^'+o.pz.map(function(x,i){return (i?(/\p{L}$/u.test(o.pz[i-1])||/^\p{L}/u.test(x)?'(\\S*?)':'([\\s\\S]*?)'):'')+esc(x);}).join('')+'$'));};
  var ordinale=function(x){var n=parseInt(x,10);if(isNaN(n))return x;var r=n%100,u=n%10;return n+(r>10&&r<14?'th':u===1?'st':u===2?'nd':u===3?'rd':'th');};
  var numeri=function(s){if(!/\d/.test(s)||/\b(?:v|versione|version)\s*\d+\.\d{3}\.\d{3}\b/i.test(s)||/^7\.999\.\d{3}$/.test(s.trim()))return s;
    return s.replace(/(\d),(\d{1,2})(?![\d,])/g,'$1.$2').replace(/(^|[^\d.,])(\d{1,3}(?:\.\d{3})+)(?![\d.,]\d|\d)/g,function(_,a,b){return a+b.replace(/\./g,',');})
      .replace(/([−-]?)(\d[\d.,]*)(?:\s*(mln|mila|[KM])\b)?\s?€(?!\s?\d)/g,function(_,a,b,c){return a+'€'+b+(c?(c==='mln'?'M':c==='mila'?'K':c):'');}).replace(/(\d)\s*mln\b/g,'$1M').replace(/(\d)\s*mila\b/g,'$1K').replace(/(\d+)ª/g,function(_,a){return ordinale(a);});};
  var maiu=function(s){return s===s.toUpperCase()&&s!==s.toLowerCase();};
  /* «{0|goal|goals}» vuole un numero in quel posto: senza, la frase trovata non e' quella */
  var conti=function(o,m){var ok=true;o.v.replace(/\{(\w+)\|/g,function(_,a){var c=m[o.nomi.indexOf(a)+1];if(c==null||c.length>16||!/^\W*(\d|un[oa']?\b|due|tre|quattro|cinque|sei|sette|otto|nove|dieci)/i.test(c))ok=false;return '';});
    o.v.replace(/\{(\w+)#\}/g,function(_,a){var c=m[o.nomi.indexOf(a)+1];if(!/^\D{0,3}\d+\D{0,3}$/.test(c))ok=false;return '';});return ok;};
  var riempi=function(o,m,p){return o.v.replace(/\{(\w+)(?:\|([^{}|]*)\|([^{}|]*))?(#)?\}/g,function(t,a,uno,tanti,ord,off){
    var i=o.nomi.indexOf(a);if(i<0)return t;var c=m[i+1];
    if(uno!==undefined){var q=parseFloat(String(c).replace(',','.'));return (q===1?uno:tanti);}
    if(ord)return ordinale(c.replace(/^\D+/,''));return LET.test(c)?valore(c,o.v.slice(0,off),p):numeri(c);});};
  /* un valore puo' arrivare con la sua preposizione italiana («al Milan», «del Milan»): in inglese la mette la frase se ce l'ha gia', altrimenti si traduce */
  var PREP=/^(?:(a|al|allo|alla|ai|agli|alle|di|del|dello|della|dei|degli|delle|da|dal|dallo|dalla|dai|dagli|dalle|in|nel|nello|nella|nei|negli|nelle|su|sul|sullo|sulla|con|col|contro|per|il|lo|la|i|gli|le) |(all|dell|dall|nell|sull|l)['’])(?=.)/i;
  var PEN={a:'to',d:'of',D:'from',n:'in',s:'on',c:'with',k:'against',p:'for',l:''};
  var valore=function(c,prima,p){if(c==='Rosa')return c;if(c in ES)return ES[c];
    if(c.indexOf(', ')>0){var L=c.split(/, | e (?=\S+$)/);if(L.every(function(x){return x in ES||x in NO;})&&L.length>1)return c.replace(/[^,]+?(?=, | e \S+$|$)/g,function(x){var y=x.replace(/^\s+|^,\s*| e /g,'');return y in ES?x.replace(y,ES[y]):y in NO?x.replace(y,NO[y]):x;}).replace(/ e (?=\S+$)/,' and ');}/* elenco (nazioni, ruoli) */var m=PREP.exec(c);if(!m)return tr(c,p+1);
    var t=c.trim();if(modelli(t,p+1,true)!=null)return tr(c,p+1);
    var w=(m[1]||m[2]).toLowerCase(),q=/^(il|lo|la|i|gli|le|l)$/.test(w)?'l':/^da/.test(w)?'D':w==='contro'?'k':w==='in'?'n':w[0],r=tr(c.slice(m[0].length),p+1);
    var x=PEN[q];if(!x||/\b(to|at|of|from|in|by|for|against|with|the|on|off|into|beat|face|facing|over|join|joining|leave|leaving|than)\s+(the\s+)?$/i.test(prima))return r;return x+' '+r;};
  var FRASE=/(?<![\s(]\p{Lu}|^\p{Lu})[.!?…][»”"')]*\s+[^\s\p{Ll}]/u;/* un valore non contiene la fine di una frase */
  /* una scritta lunghissima non deve fermare il telefono: oltre un tetto di prove ci si accontenta di quel che si e' trovato */
  var SPESA=0,TETTO=6000;
  var modelli=function(s,p,deboli){if(SPESA>TETTO)return null;var c=GEN.slice(),visti={};parole(s).forEach(function(w){if(!visti[w]&&IDX[w]){visti[w]=1;c=c.concat(IDX[w]);}});
    c=c.filter(function(o,i){return c.indexOf(o)===i&&(deboli||o.n>8);}).sort(function(a,b){return b.n-a.n;});
    var best=null,bv=1e9;for(var i=0;i<c.length;i++){SPESA++;var m=rx(c[i]).exec(s);if(!m||!conti(c[i],m)||(!deboli&&m.slice(1).some(function(x){return x&&FRASE.test(x);})))continue;var r=riempi(c[i],m,p),v=resti(r);if(v<bv){best=r;bv=v;if(!v)break;}}return best;};
  /* si divide dal separatore piu' forte al piu' debole; il punto resta attaccato alla sua frase */
  var SEP=[/(\n+)/,/(\s+(?=[«“])|(?<=[»”])\s+)/,/(\s+·\s+|\s+\|\s+)/,/((?<=[.!?…][»”"')]*)(?<![\s(]\p{Lu}\.)(?<!^\p{Lu}\.)\s+(?=[^\p{Ll}\s]))/u,/(\s+[—–→←]\s+)/,/(:\s+)/,/(")/,/(,\s+|\s*[()«»"“”/]\s*|\s+\+\s*)/];
  /* a pezzi, ma prima si cerca il tratto piu' lungo che nel dizionario sta intero */
  var INT=new Map();
  var intero=function(t,p){var c=INT.get(t);if(c!==undefined)return c;c=intero0(t,p);if(INT.size>5000)INT.clear();INT.set(t,c);return c;};
  var intero0=function(t,p){var n=nucleo(t),x;if(t in ES)return ES[t];if(n[1] in NO)return n[0]+NO[n[1]]+n[2];x=modelli(t,p+1);if(x!=null&&!resti(x))return x;x=modelli(n[1],p+1);return x!=null&&!resti(x)?n[0]+x+n[2]:null;};
  var a_pezzi=function(s,sep,p){var q=s.split(sep);if(q.length<3||q.length>80)return null;var ok=false,out='',i=0,N=q.length;
    while(i<N){if(i%2||!LET.test(q[i])){out+=q[i];i++;continue;}
      var fatto=false;for(var j=Math.min(N-1,i+8);j>i&&N>3;j--){if(j%2||(i===0&&j===N-1))continue;var x=intero(q.slice(i,j+1).join(''),p);if(x!=null){out+=x;i=j+1;ok=fatto=true;break;}}
      if(fatto)continue;var y=tr(q[i],p+1);if(y!==q[i])ok=true;out+=y;i++;}
    return ok?out:null;};
  var troncata=function(s){var m=/^(.{12,}?)\s*(…|\.\.\.)$/.exec(s);if(!m)return null;for(var k in ES)if(k.length>m[1].length&&k.lastIndexOf(m[1],0)===0){var v=ES[k];return v.length>s.length?v.slice(0,s.length-1).trim()+'…':v;}return null;};
  var cerca=function(s,p){
    if(s in ES)return ES[s];
    var g;if(/^[VNP](?: [VNP])+$/.test(s))return s.replace(/[VNP]/g,function(c){return {V:'W',N:'D',P:'L'}[c];});
    if(/^\d+V \d+N \d+P$/.test(s))return s.replace('V','W').replace('N','D').replace('P','L');
    if((g=/^([A-Z]{2,4}) · ([tc])$/.exec(s)))return g[1]+' · '+(g[2]==='c'?'h':'a');/* in casa, in trasferta: home, away */
    if((g=/^(\d\d) anni$/.exec(s))&&+g[1]>14)return 'aged '+g[1];
    if((g=/^([^.!?:·]+?)(\s+\d+\s?[-–]\s?\d+\s+)([^.!?:·\d]+)$/.exec(s))&&!/ [a-zà-ù]/.test(s))return tr(g[1],p+1)+g[2]+tr(g[3],p+1);
    var t=s.trim(),pre,post;if(t!==s){pre=s.slice(0,s.indexOf(t));post=s.slice(pre.length+t.length);return pre+tr(t,p)+post;}
    var n=nucleo(s);if(n[1] in NO)return n[0]+NO[n[1]]+n[2];
    var l=n[1].toLowerCase();
    if(l.length>1&&l in MI&&!(n[1].length<5&&maiu(n[1]))){var v=MI[l];if(maiu(n[1]))v=n[1].length>1?v.toUpperCase():v;else if(n[1][0]===l[0]&&!/^(I|[A-Z]{2,})\b/.test(v))v=v[0].toLowerCase()+v.slice(1);else v=v[0].toUpperCase()+v.slice(1);return n[0]+v+n[2];}
    /* si provano le strade in ordine e si tiene quella che lascia meno italiano */
    var q,m,best=null,bv=1e9,prova=function(x){if(x==null||bv===0)return;var y=resti(x);if(y<bv){best=x;bv=y;}};
    prova(modelli(s,p));
    if(bv&&!resti(s)&&/\p{L}+[ ,.'’]+\p{L}+[ ,.'’]+\p{L}+/u.test(s)&&!/[ìòù]|\b(di|il|per|con|del|la|un|una|le|gli|al|alla|dal|nel|su)\b/i.test(s))return best;/* gia' in inglese */
    if(bv&&(n[0]||n[2])){m=modelli(n[1],p);if(m!=null)prova(n[0]+m+n[2]);var u=/^[.!?…]+/.exec(n[2]);if(bv&&u){m=modelli(n[1]+u[0],p);if(m!=null)prova(n[0]+m+n[2].slice(u[0].length));}}
    if(p>7){prova(modelli(s,p,true));return best;}
    prova(troncata(s));q=/^(.*\p{L})(\s+[+−-]?\d[\d.,%]*)$/u.exec(s);if(bv&&q){m=tr(q[1],p+1);if(m!==q[1])prova(m+q[2]);}
    q=/^(\d[\d.,]*\s+)(\p{L}.*)$/u.exec(s);if(bv&&q&&!PREP.test(q[2])&&!maiu(q[2])){m=tr(q[2],p+1);if(q[1].trim()==='1')m=m.replace(/^(goal|assist|point|match|win|draw|defeat|week|season|cap|app|appearance|shot|save|foul|corner)(?:e?s)\b/i,'$1');if(m!==q[2])prova(q[1]+m);}
    for(var i=0;i<SEP.length&&bv;i++)prova(a_pezzi(s,SEP[i],p));
    if(bv)prova(modelli(s,p,true));
    if(bv&&(n[0]||n[2])){m=modelli(n[1],p,true);if(m!=null)prova(n[0]+m+n[2]);}
    return best;
  };
  var MEM=new Map(),REV=new Map();
  function tr(s,p){
    if(typeof s!=='string'||!s)return s;var c=MEM.get(s);if(c!==undefined)return c;if(s.length>12&&REV.has(s.trim()))return s;/* e' gia' una nostra traduzione */
    p=p||0;if(!p)SPESA=0;var r;if(!LET.test(s))r=numeri(s);else{r=cerca(s,p);if(r==null)r=s;r=numeri(r);if(r!==s)r=r.replace(/«\s*/g,'“').replace(/\s*»/g,'”');}
    if(MEM.size>20000)MEM.clear();MEM.set(s,r);
    if(r!==s){if(REV.size>40000)REV.clear();var a=s.trim(),b=r.trim();if(!REV.has(b))REV.set(b,a);var x=nucleo(b)[1],y=nucleo(a)[1];if(x&&!REV.has(x))REV.set(x,y);
      if(!MEM.has(r))MEM.set(r,r);}
    if(!p&&W.__CPM_LINGUA_LOG&&LET.test(s))W.__CPM_LINGUA_LOG[s]=r;
    return r;
  }
  var prim=function(x){var t=typeof x;return t==='string'||t==='number';};
  /* figli: testi e numeri vicini formano una frase sola; la frase tradotta va nel primo posto e gli altri restano vuoti, cosi' la posizione degli elementi non cambia */
  var figli=function(L){var out=null,i=0;while(i<L.length){var x=L[i];
      if(Array.isArray(x)){var y=figli(x);if(y!==x){out=out||L.slice();out[i]=y;}i++;continue;}
      if(!prim(x)){i++;continue;}
      var j=i,s='',str=false,k=0;while(j<L.length&&(prim(L[j])||L[j]==null||typeof L[j]==='boolean')){if(prim(L[j])){s+=L[j];k++;if(typeof L[j]==='string')str=true;}j++;}
      if(str){var r=tr(s);if(r!==s){out=out||L.slice();out[i]=r;for(var q=i+1;q<j;q++)out[q]=null;}}
      i=j;}
    return out||L;};
  var ATT=['title','placeholder','alt','aria-label','label','aria-valuetext','aria-description'],SALTA={style:1,script:1,textarea:1,canvas:1};
  var html=function(h){return typeof h==='string'&&LET.test(h)?h.replace(/(^|>)([^<>]+)(?=<|$)/g,function(t,a,b){return LET.test(b)?a+tr(b):t;}):h;};
  function installa(React){
    var ce=React.createElement;if(ce.__lingua)return;
    var f=function(t,p){
      if(typeof t!=='string'&&t!==React.Fragment)return ce.apply(this,arguments);
      if(SALTA[t])return ce.apply(this,arguments);
      var n=arguments.length,A=null,q=p,i;
      if(p&&p['data-senza-lingua']!=null)return ce.apply(this,arguments);
      if(p){for(i=0;i<ATT.length;i++){var v=p[ATT[i]];if(typeof v==='string'){var w=tr(v);if(w!==v){if(q===p)q=Object.assign({},p);q[ATT[i]]=w;}}}
        if(p.dangerouslySetInnerHTML&&t!=='style'){if(q===p)q=Object.assign({},p);q.dangerouslySetInnerHTML={__html:html(p.dangerouslySetInnerHTML.__html)};}
        if(n<3&&p.children!=null){var c=p.children,d=Array.isArray(c)?figli(c):typeof c==='string'?tr(c):c;if(d!==c){if(q===p)q=Object.assign({},p);q.children=d;}}}
      if(n>2){var L=Array.prototype.slice.call(arguments,2),M=figli(L);if(M!==L)A=M;
        if(t==='option'&&A&&(!p||p.value===undefined)){if(q===p)q=Object.assign({},p);q.value=L.filter(prim).join('');}
        if(!A&&q===p)return ce.apply(this,arguments);return ce.apply(this,[t,q].concat(A||L));}
      return q===p?ce.apply(this,arguments):ce.call(this,t,q);
    };
    f.__lingua=true;React.createElement=f;
  }
  /* canvas */
  /* [giro 3412] dal giro 3981 le tele create dal codice sono OffscreenCanvas: hanno un contesto loro, e palco, tabelloni e striscioni 3D restavano in italiano */
  ['CanvasRenderingContext2D','OffscreenCanvasRenderingContext2D'].forEach(function(K){try{if(!W[K])return;var C=W[K].prototype;['fillText','strokeText','measureText'].forEach(function(k){var o=C[k];C[k]=function(s){if(typeof s==='string'&&s.length>1){var r=tr(s);if(r!==s){var a=Array.prototype.slice.call(arguments);a[0]=r;return o.apply(this,a);}}return o.apply(this,arguments);};});}catch(_e){}});
  /* testo scritto a mano, e testo riletto: chi scrive passa dal dizionario, chi legge riceve l'italiano */
  var indietro=function(t){var a=t.trim();if(!a)return t;var r=REV.get(a);if(r!==undefined)return t.replace(a,function(){return r;});var n=nucleo(a);r=REV.get(n[1]);return r!==undefined?t.replace(n[1],function(){return r;}):t;};
  try{
    var dT=Object.getOwnPropertyDescriptor(Node.prototype,'textContent'),dI=Object.getOwnPropertyDescriptor(HTMLElement.prototype,'innerText'),dH=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');
    var testi=function(n,cb){for(var c=n.firstChild;c;c=c.nextSibling){if(c.nodeType===3)cb(c.nodeValue);else if(c.nodeType===1&&!fuori(c))testi(c,cb);}};
    var fuori=function(e){var g=e.nodeName;return g==='STYLE'||g==='SCRIPT'||g==='TEXTAREA';};
    Object.defineProperty(Node.prototype,'textContent',{configurable:true,enumerable:true,get:function(){if(this.nodeType!==1||fuori(this))return dT.get.call(this);var s='';testi(this,function(x){s+=indietro(x);});return s;},
      set:function(v){dT.set.call(this,this.nodeType===1&&typeof v==='string'&&!fuori(this)?tr(v):v);}});
    /* un componente che restituisce una stringa (EmoText) non passa da createElement: React ne fa un nodo di testo */
    var cT=Document.prototype.createTextNode;Document.prototype.createTextNode=function(v){return cT.call(this,typeof v==='string'&&v.length>1?tr(v):v);};
    var dV=Object.getOwnPropertyDescriptor(Node.prototype,'nodeValue');Object.defineProperty(Node.prototype,'nodeValue',{configurable:true,enumerable:true,get:dV.get,set:function(v){dV.set.call(this,typeof v==='string'&&v.length>1&&!(this.parentNode&&fuori(this.parentNode))?tr(v):v);}});
    /* [giro 3413 · PO-3640] si va nell'ordine della pagina e si cambiano solo pezzi interi: prima ogni «L» della forma (una sconfitta) cambiava la prima L
       di tutto il blocco riletto («Deutsche Siga», «Vorldwide» nella rilettura, mai a schermo) */
    var ALNUM=/[\p{L}\p{N}]/u,nascosto=function(e){try{return e.checkVisibility?!e.checkVisibility({checkVisibilityCSS:true}):false;}catch(_e){return false;}};
    var visti=function(n,cb){for(var c=n.firstChild;c;c=c.nextSibling){if(c.nodeType===3){if(c.nodeValue.trim())cb(c.nodeValue);}else if(c.nodeType===1&&!fuori(c)&&!nascosto(c))visti(c,cb);}};
    var trova=function(s,a,da){for(var i=s.indexOf(a,da);i>=0;i=s.indexOf(a,i+1)){if(!(i&&ALNUM.test(s[i-1])&&ALNUM.test(a[0]))&&!(s[i+a.length]&&ALNUM.test(s[i+a.length])&&ALNUM.test(a[a.length-1])))return i;}return -1;};
    Object.defineProperty(HTMLElement.prototype,'innerText',{configurable:true,enumerable:true,get:function(){var s=dI.get.call(this);if(!LET.test(s))return s;var da=0;visti(this,function(x){
        var a=x.trim().replace(/\s+/g,' '),b=indietro(a),i=trova(s,a,da);if(i<0){a=a.toUpperCase();b=b.toUpperCase();i=trova(s,a,da);}if(i<0)return;
        if(b!==a)s=s.slice(0,i)+b+s.slice(i+a.length);da=i+b.length;});return s;},
      set:function(v){dI.set.call(this,typeof v==='string'?tr(v):v);}});
    Object.defineProperty(Element.prototype,'innerHTML',{configurable:true,enumerable:true,get:dH.get,set:function(v){dH.set.call(this,fuori(this)?v:html(v));}});
    var gA=Element.prototype.getAttribute,sA=Element.prototype.setAttribute;
    Element.prototype.getAttribute=function(k){var v=gA.call(this,k);return v&&(k==='aria-label'||k==='title')?indietro(v):v;};
    Element.prototype.setAttribute=function(k,v){return sA.call(this,k,(k==='aria-label'||k==='title')&&typeof v==='string'?tr(v):v);};
  }catch(_e){}
  /* numeri e date */
  [Number.prototype,Date.prototype].forEach(function(P){['toLocaleString','toLocaleDateString','toLocaleTimeString'].forEach(function(k){var o=P[k];if(!o)return;P[k]=function(l,x){return o.call(this,typeof l==='string'&&/^it/.test(l)?'en-GB':l,x);};});});
  ['alert','confirm'].forEach(function(k){var o=W[k];W[k]=function(m){return o.call(W,typeof m==='string'?tr(m):m);};});
  document.documentElement.lang='en';
  /* [giro 3413 · PO-3640] chi accorcia un testo a mano lo fa dopo la traduzione: un pezzo tagliato non sta nel dizionario */
  var taglia=function(s,n){var r=tr(s).slice(0,n);if(!MEM.has(r))MEM.set(r,r);return r;};
  W.__LINGUA={codice:'en',tr:tr,taglia:taglia,installa:installa,indietro:indietro,resti:resti,messaggi:Object.keys(D).length};
})();
