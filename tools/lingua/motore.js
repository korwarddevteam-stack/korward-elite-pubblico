/* LINGUA INGLESE — motore. Questo file si carica SOLO quando il gioco e' in inglese (src/00-head.html): in italiano non
   esiste. Il gioco continua a ragionare e a salvare in italiano; qui si traduce il testo nel momento in cui va a schermo
   (React.createElement sugli elementi veri, canvas, innerHTML/textContent scritti a mano) e chi rilegge il testo dal DOM
   riceve l'italiano di partenza. Generato in assets/lingua/en.js da tools/lingua-build.mjs: non modificare quello. */
(function(){
  var W=window,D=W.__CPM_EN||{},ES=Object.create(null),NO=Object.create(null),MI=Object.create(null),IDX=Object.create(null),GEN=[];
  var LET=/\p{L}/u,SLOT=/\{(\w+)\}/g,CORE=/^([^\p{L}\p{N}{]*)([\s\S]*?)([^\p{L}\p{N}}]*)$/u;
  var nucleo=function(s){var m=s.length<4000?CORE.exec(s):null;return m?[m[1],m[2],m[3]]:['',s,''];};
  var esc=function(s){return s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');};
  var parole=function(s){return s.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[];};
  (function(){for(var k in D){var v=D[k];
    if(/\{\w+\}/.test(k)){
      var lit=k.replace(SLOT,'\u0000'),pz=lit.split('\u0000'),best='',n=0;
      pz.forEach(function(p,i){n+=(p.match(/\p{L}/gu)||[]).length;var ws=p.match(/[\p{L}\p{N}]+/gu)||[];ws.forEach(function(w,j){
        if(j===0&&i>0&&/^[\p{L}\p{N}]/u.test(p))return;if(j===ws.length-1&&i<pz.length-1&&/[\p{L}\p{N}]$/u.test(p))return;
        if(w.length>best.length)best=w;});});
      var nomi=[];k.replace(SLOT,function(_,a){nomi.push(a);return '';});
      var o={k:k,v:v,n:n,nomi:nomi,pz:pz,re:null};
      if(n<2)continue;if(best){best=best.toLowerCase();(IDX[best]=IDX[best]||[]).push(o);}else GEN.push(o);
    }else{ES[k]=v;var a=nucleo(k),b=nucleo(v);if(a[1]&&b[1]){if(!(a[1] in NO))NO[a[1]]=b[1];var l=a[1].toLowerCase();if(!(l in MI))MI[l]=b[1];}}
  }})();
  /* parole che nel dizionario stanno solo dalla parte italiana: quante ne restano in una frase tradotta dice quanto la traduzione e' riuscita */
  var ITA=Object.create(null);
  (function(){var en=Object.create(null),k,q=/[a-zà-ùA-ZÀ-Ù]+/g;for(k in D)(D[k].toLowerCase().match(q)||[]).forEach(function(w){en[w]=1;});
    for(k in D)(k.match(q)||[]).forEach(function(w){if(w.length>1&&w===w.toLowerCase()&&!en[w])ITA[w]=1;});})();
  var resti=function(s){var n=0;(s.match(/[a-zà-ùA-ZÀ-Ù]+/g)||[]).forEach(function(w,i){if(ITA[w]||(i===0&&ITA[w.toLowerCase()]))n++;});return n;};
  var rx=function(o){return o.re||(o.re=new RegExp('^'+o.pz.map(function(x,i){return (i?(/\p{L}$/u.test(o.pz[i-1])||/^\p{L}/u.test(x)?'(\\S*?)':'([\\s\\S]*?)'):'')+esc(x);}).join('')+'$'));};
  var ordinale=function(x){var n=parseInt(x,10);if(isNaN(n))return x;var r=n%100,u=n%10;return n+(r>10&&r<14?'th':u===1?'st':u===2?'nd':u===3?'rd':'th');};
  var numeri=function(s){if(!/\d/.test(s)||/\bv\s*\d+\.\d{3}\.\d{3}\b/i.test(s)||/^7\.999\.\d{3}$/.test(s.trim()))return s;
    return s.replace(/(\d),(\d{1,2})(?![\d,])/g,'$1.$2').replace(/(^|[^\d.,])(\d{1,3}(?:\.\d{3})+)(?![\d.,]\d|\d)/g,function(_,a,b){return a+b.replace(/\./g,',');})
      .replace(/(\d)\s*mln\b/g,'$1M').replace(/(\d)\s*mila\b/g,'$1k').replace(/(\d+)ª/g,function(_,a){return ordinale(a);});};
  var maiu=function(s){return s===s.toUpperCase()&&s!==s.toLowerCase();};
  /* «{0|goal|goals}» vuole un numero in quel posto: senza, la frase trovata non e' quella */
  var conti=function(o,m){var ok=true;o.v.replace(/\{(\w+)\|/g,function(_,a){var c=m[o.nomi.indexOf(a)+1];if(c==null||!/^\W*(\d|un[oa']?\b|due|tre|quattro|cinque|sei|sette|otto|nove|dieci)/i.test(c))ok=false;return '';});return ok;};
  var riempi=function(o,m,p){return o.v.replace(/\{(\w+)(?:\|([^{}|]*)\|([^{}|]*))?(#)?\}/g,function(t,a,uno,tanti,ord,off){
    var i=o.nomi.indexOf(a);if(i<0)return t;var c=m[i+1];
    if(uno!==undefined){var q=parseFloat(String(c).replace(',','.'));return (q===1?uno:tanti);}
    if(ord)return ordinale(c.replace(/^\D+/,''));return LET.test(c)?valore(c,o.v.slice(0,off),p):numeri(c);});};
  /* un valore puo' arrivare con la sua preposizione italiana («al Milan», «del Milan»): in inglese la mette la frase se ce l'ha gia', altrimenti si traduce */
  var PREP=/^(?:(a|al|allo|alla|ai|agli|alle|di|del|dello|della|dei|degli|delle|da|dal|dallo|dalla|dai|dagli|dalle|in|nel|nello|nella|nei|negli|nelle|su|sul|sullo|sulla|con|col|contro|per|il|lo|la|i|gli|le) |(all|dell|dall|nell|sull|l)['’])(?=.)/i;
  var PEN={a:'to',d:'of',D:'from',n:'in',s:'on',c:'with',k:'against',p:'for',l:''};
  var valore=function(c,prima,p){if(c in ES)return ES[c];var m=PREP.exec(c);if(!m)return tr(c,p+1);
    var t=c.trim();if(modelli(t,p+1,true)!=null)return tr(c,p+1);
    var w=(m[1]||m[2]).toLowerCase(),q=/^(il|lo|la|i|gli|le|l)$/.test(w)?'l':/^da/.test(w)?'D':w==='contro'?'k':w==='in'?'n':w[0],r=tr(c.slice(m[0].length),p+1);
    var x=PEN[q];if(!x||/\b(to|at|of|from|in|by|for|against|with|the|on|off|into|beat|face|facing|over|join|joining|leave|leaving|than)\s+(the\s+)?$/i.test(prima))return r;return x+' '+r;};
  var modelli=function(s,p,deboli){var c=GEN.slice(),visti={};parole(s).forEach(function(w){if(!visti[w]&&IDX[w]){visti[w]=1;c=c.concat(IDX[w]);}});
    c=c.filter(function(o,i){return c.indexOf(o)===i&&(deboli||o.n>8);}).sort(function(a,b){return b.n-a.n;});
    var best=null,bv=1e9;for(var i=0;i<c.length;i++){var m=rx(c[i]).exec(s);if(!m)continue;if(!conti(c[i],m))continue;var r=riempi(c[i],m,p),v=resti(r);if(v<bv){best=r;bv=v;if(!v)break;}}return best;};
  /* si divide dal separatore piu' forte al piu' debole; il punto resta attaccato alla sua frase */
  var SEP=[/(\n+)/,/(\s+·\s+|\s+\|\s+)/,/((?<=[.!?…][»”"')]*)\s+(?=[^\p{Ll}\s]))/u,/(\s+[—–→←]\s+)/,/(:\s+)/,/(,\s+|\s*[()«»"“”/]\s*|\s+\+\s*)/];
  var a_pezzi=function(s,sep,p){var q=s.split(sep);if(q.length<3||q.length>80)return null;var ok=false;
    var r=q.map(function(x,i){if(i%2||!LET.test(x))return x;var y=tr(x,p+1);if(y!==x)ok=true;return y;});return ok?r.join(''):null;};
  var cerca=function(s,p){
    if(s in ES)return ES[s];
    var t=s.trim(),pre,post;if(t!==s){pre=s.slice(0,s.indexOf(t));post=s.slice(pre.length+t.length);return pre+tr(t,p)+post;}
    var n=nucleo(s);if(n[1] in NO)return n[0]+NO[n[1]]+n[2];
    var l=n[1].toLowerCase();
    if(l in MI){var v=MI[l];if(maiu(n[1]))v=n[1].length>1?v.toUpperCase():v;else if(n[1][0]===l[0]&&!/^(I|[A-Z]{2,})\b/.test(v))v=v[0].toLowerCase()+v.slice(1);else v=v[0].toUpperCase()+v.slice(1);return n[0]+v+n[2];}
    /* si provano le strade in ordine e si tiene quella che lascia meno italiano */
    var m,best=null,bv=1e9,prova=function(x){if(x==null||bv===0)return;var y=resti(x);if(y<bv){best=x;bv=y;}};
    prova(modelli(s,p));
    if(bv&&(n[0]||n[2])){m=modelli(n[1],p);if(m!=null)prova(n[0]+m+n[2]);var u=/^[.!?…]+/.exec(n[2]);if(bv&&u){m=modelli(n[1]+u[0],p);if(m!=null)prova(n[0]+m+n[2].slice(u[0].length));}}
    if(p>7){prova(modelli(s,p,true));return best;}
    var q=/^(\d[\d.,]*\s+)(\p{L}.*)$/u.exec(s);if(bv&&q&&!PREP.test(q[2])){m=tr(q[2],p+1);if(m!==q[2])prova(q[1]+m);}
    for(var i=0;i<SEP.length&&bv;i++)prova(a_pezzi(s,SEP[i],p));
    if(bv)prova(modelli(s,p,true));
    return best;
  };
  var MEM=new Map(),REV=new Map();
  function tr(s,p){
    if(typeof s!=='string'||!s)return s;var c=MEM.get(s);if(c!==undefined)return c;
    p=p||0;var r;if(!LET.test(s))r=numeri(s);else{r=cerca(s,p);if(r==null)r=s;r=numeri(r);}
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
  try{var C=W.CanvasRenderingContext2D.prototype;['fillText','strokeText','measureText'].forEach(function(k){var o=C[k];C[k]=function(s){if(typeof s==='string'&&s.length>1){var r=tr(s);if(r!==s){var a=Array.prototype.slice.call(arguments);a[0]=r;return o.apply(this,a);}}return o.apply(this,arguments);};});}catch(_e){}
  /* testo scritto a mano, e testo riletto: chi scrive passa dal dizionario, chi legge riceve l'italiano */
  var indietro=function(t){var a=t.trim();if(!a)return t;var r=REV.get(a);if(r!==undefined)return t.replace(a,function(){return r;});var n=nucleo(a);r=REV.get(n[1]);return r!==undefined?t.replace(n[1],function(){return r;}):t;};
  try{
    var dT=Object.getOwnPropertyDescriptor(Node.prototype,'textContent'),dI=Object.getOwnPropertyDescriptor(HTMLElement.prototype,'innerText'),dH=Object.getOwnPropertyDescriptor(Element.prototype,'innerHTML');
    var testi=function(n,cb){for(var c=n.firstChild;c;c=c.nextSibling){if(c.nodeType===3)cb(c.nodeValue);else if(c.nodeType===1&&!fuori(c))testi(c,cb);}};
    var fuori=function(e){var g=e.nodeName;return g==='STYLE'||g==='SCRIPT'||g==='TEXTAREA';};
    Object.defineProperty(Node.prototype,'textContent',{configurable:true,enumerable:true,get:function(){if(this.nodeType!==1||fuori(this))return dT.get.call(this);var s='';testi(this,function(x){s+=indietro(x);});return s;},
      set:function(v){dT.set.call(this,this.nodeType===1&&typeof v==='string'&&!fuori(this)?tr(v):v);}});
    Object.defineProperty(HTMLElement.prototype,'innerText',{configurable:true,enumerable:true,get:function(){var s=dI.get.call(this);if(!LET.test(s))return s;testi(this,function(x){var a=x.trim(),b=a&&indietro(a);if(b&&b!==a){if(s.indexOf(a)>=0)s=s.replace(a,function(){return b;});else if(s.indexOf(a.toUpperCase())>=0)s=s.replace(a.toUpperCase(),function(){return b.toUpperCase();});}});return s;},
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
  W.__LINGUA={codice:'en',tr:tr,installa:installa,indietro:indietro,resti:resti,messaggi:Object.keys(D).length};
})();
