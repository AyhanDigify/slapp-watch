(()=>{const $=(s,k=document)=>k.querySelector(s),$$=(s,k=document)=>[...k.querySelectorAll(s)];
const S=window.SW,tr=document.body.dataset.dil==='tr',i=tr?0:1,T=(a,b)=>tr?a:b,et=(g,k)=>S.et[g][k][i];
// menü
const menu=$('#menu'),bur=$('.burger');bur.onclick=()=>bur.setAttribute('aria-expanded',menu.classList.toggle('acik'));
const kapat=()=>$$('#menu li.acik').forEach(l=>{l.classList.remove('acik');$('.ac',l).setAttribute('aria-expanded',false)});
$$('.ac').forEach(b=>b.onclick=()=>{const l=b.parentNode,a=!l.classList.contains('acik');kapat();l.classList.toggle('acik',a);b.setAttribute('aria-expanded',a)});
$$('#menu a').forEach(a=>a.addEventListener('click',()=>{kapat();menu.classList.remove('acik');bur.setAttribute('aria-expanded',false)}));
document.addEventListener('click',e=>{if(!e.target.closest('#menu'))kapat()});document.addEventListener('keydown',e=>{if(e.key==='Escape'){kapat();$$('.h-kart').forEach(k=>k.hidden=true)}});
// arama
const dlg=$('dialog.ara'),gir=$('input',dlg),bul=$('.bulgu',dlg),sade=s=>s.toLocaleLowerCase('tr').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
$('[data-ara]').onclick=()=>{dlg.showModal();gir.focus()};dlg.onclick=e=>{if(e.target===dlg||e.target.closest('.bulgu a'))dlg.close()};
gir.onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();const a=$('a',bul);if(a)a.click()}};
gir.oninput=()=>{const q=sade(gir.value.trim());bul.textContent='';if(q.length<2)return;
 const r=S.ara[i].map(([b,u,x])=>{const p=sade(x).indexOf(q);return{b,u,x,p,s:sade(b).includes(q)?2:p>=0?1:0}}).filter(r=>r.s).sort((a,b)=>b.s-a.s).slice(0,8);
 if(!r.length){const p=document.createElement('p');p.textContent=T('Sonuç bulunamadı.','No results found.');bul.append(p)}
 r.forEach(o=>{const a=document.createElement('a'),b=document.createElement('b'),k=Math.max(0,o.p-50);a.href=o.u;b.textContent=o.b;a.append(b,(k?'…':'')+o.x.slice(k,k+130)+(o.x.length>k+130?'…':''));bul.append(a)})};
// yayın sekmeleri
const sek=$('[data-sekme]');if(sek){const sec=t=>{const b=$$('button',sek);if(!b.some(x=>x.dataset.t===t))t='';b.forEach(x=>x.setAttribute('aria-pressed',x.dataset.t===t));$$('.yayin').forEach(y=>y.hidden=t&&y.dataset.tur!==t)};
 sek.onclick=e=>{if(e.target.dataset.t!==undefined){sec(e.target.dataset.t);history.replaceState(null,'',e.target.dataset.t?'#'+e.target.dataset.t:location.pathname)}};const h=()=>sec(location.hash.slice(1));addEventListener('hashchange',h);h()}
// harita
const kut=$('[data-harita]');if(!kut)return;
const NS='http://www.w3.org/2000/svg',el=(n,a)=>{const e=document.createElementNS(NS,n);for(const k in a)e.setAttribute(k,a[k]);return e};
const svg=$('.h-alan svg',kut),W=1000,H=S.harita.h,ip=$('.h-ipucu',kut),kart=$('.h-kart',kut),alan=$('.h-alan',kut),f=$('form',kut),tem=$('.temiz',kut);
const V=S.vakalar.map((v,n)=>({no:(S.ornek?T('ÖRNEK-','SAMPLE-'):'SW-')+String(n+1).padStart(2,'0'),il:v[0],kat:v[1],tur:v[2],dur:v[3],dog:v[4]}));
const gI=el('g'),gN=el('g');svg.append(gI,gN);const iller=Object.keys(S.harita.p).sort((a,b)=>a.localeCompare(b,'tr'));
for(const n of iller){const p=el('path',{d:S.harita.p[n][0],class:'il'});p.dataset.il=n;gI.append(p);f.il.add(new Option(n,n))}
for(const g of['kat','tur','dur'])for(const k in S.et[g])f[g].add(new Option(et(g,k),k));
const oran=()=>svg.getBoundingClientRect(),konum=(x,y)=>{const r=oran();return[(x-vb.x)/vb.w*r.width,(y-vb.y)/vb.h*r.height]};
let vb={x:0,y:0,w:W,h:H};const boy=n=>(n>1?11+n*1.5:9)*(vb.w/W)*(oran().width<600?1.9:1);
const uygula=()=>{vb.x=Math.min(Math.max(vb.x,0),W-vb.w);vb.y=Math.min(Math.max(vb.y,0),H-vb.h);svg.setAttribute('viewBox',`${vb.x} ${vb.y} ${vb.w} ${vb.h}`);svg.classList.toggle('yakin',vb.w<W);$$('.nokta',gN).forEach(c=>c.setAttribute('r',boy(+c.dataset.n)))};
const kapa=()=>{kart.hidden=true;$$('.il.sec',gI).forEach(p=>p.classList.remove('sec'))};
$('.h-zoom',kut).onclick=e=>{const z=+e.target.dataset.z;if(!z)return;kapa();const w=Math.min(W,Math.max(W/6,vb.w*(z>0?.62:1/.62))),h=w*H/W;vb={x:vb.x+(vb.w-w)/2,y:vb.y+(vb.h-h)/2,w,h};uygula()};
let s=null;svg.onpointerdown=e=>{if(vb.w<W&&!e.target.closest('.nokta')){s={x:e.clientX,y:e.clientY,v:{...vb}};svg.setPointerCapture(e.pointerId)}};
svg.onpointermove=e=>{if(s){const r=oran();kapa();vb.x=s.v.x-(e.clientX-s.x)/r.width*vb.w;vb.y=s.v.y-(e.clientY-s.y)/r.height*vb.h;uygula();ip.hidden=true;return}
 const n=e.target.dataset?.il;ip.hidden=!n||e.pointerType==='touch';if(n){const r=oran();ip.textContent=n;ip.style.left=e.clientX-r.left+'px';ip.style.top=e.clientY-r.top+'px'}};
svg.onpointerup=svg.onpointercancel=()=>s=null;svg.onpointerleave=()=>ip.hidden=true;
const yaz=(n,t,c)=>{const e=document.createElement(n);if(t)e.textContent=t;if(c)e.className=c;return e};
const ac=(il,l,c)=>{kapa();ip.hidden=true;kart.textContent='';const h=yaz('header'),x=yaz('button','×','simge');x.type='button';x.setAttribute('aria-label',T('Kapat','Close'));x.onclick=()=>{kapa();c.focus()};h.append(yaz('h3',il),x);const u=yaz('ul');
 l.forEach(v=>{const li=yaz('li');li.append(yaz('b',v.no),`${et('kat',v.kat)}, ${et('tur',v.tur).toLocaleLowerCase(tr?'tr':'en')}`,yaz('br'),`${et('dur',v.dur)} · ${et('dog',v.dog)}`);u.append(li)});kart.append(h,u);kart.hidden=false;
 $$('.il',gI).find(p=>p.dataset.il===il).classList.add('sec');const[px,py]=konum(S.harita.p[il][1],S.harita.p[il][2]),r=oran();kart.style.left=(px>r.width/2?px-310:px+20)+'px';kart.style.top=Math.max(0,Math.min(py-40,r.height-kart.offsetHeight))+'px';x.focus({preventScroll:true})};
const ciz=()=>{kapa();const q={il:f.il.value,kat:f.kat.value,tur:f.tur.value,dur:f.dur.value},L=V.filter(v=>Object.keys(q).every(k=>!q[k]||v[k]===q[k]));gN.textContent='';tem.hidden=!Object.values(q).some(Boolean);
 const G={};L.forEach(v=>(G[v.il]??=[]).push(v));for(const il in G){const l=G[il],p=S.harita.p[il],c=el('circle',{cx:p[1],cy:p[2],r:boy(l.length),class:'nokta '+(l.some(v=>v.dog==='dogrulandi')?'d1':'d2'),tabindex:0,role:'button','aria-label':`${il}: ${l.length} ${S.ornek?T('örnek kayıt','sample record(s)'):T('vaka','case(s)')}`});c.dataset.n=l.length;c.dataset.il=il;c.onclick=()=>ac(il,l,c);c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();ac(il,l,c)}};gN.append(c)}
 $('.sonuc',kut).textContent=L.length?`${L.length} ${S.ornek?T('örnek kayıt gösteriliyor.','sample records shown.'):T('vaka gösteriliyor.','cases shown.')}`:T('Bu filtrelere uyan kayıt yok. Filtreleri değiştirin veya temizleyin.','No records match these filters. Change or clear them.');
 const tb=$('[data-tablo] tbody');if(tb){tb.textContent='';L.forEach(v=>{const r=tb.insertRow();[v.no,v.il,et('kat',v.kat),et('tur',v.tur),et('dur',v.dur)].forEach(x=>r.insertCell().textContent=x);r.insertCell().append(yaz('i','',v.dog==='dogrulandi'?'d1':'d2'),et('dog',v.dog))})}
 $$('[data-grafik]').forEach(g=>{const k=g.dataset.grafik;g.textContent='';const n=Object.keys(S.et[k]).map(a=>[a,L.filter(v=>v[k]===a).length]).sort((a,b)=>b[1]-a[1]),m=Math.max(1,...n.map(x=>x[1]));n.forEach(([a,c])=>{const d=yaz('div','','cubuk'),h=yaz('div'),b=yaz('i');h.append(yaz('span',et(k,a)),yaz('span',String(c)));b.style.width=c/m*100+'%';d.append(h,b);g.append(d)})})};
f.onsubmit=e=>{e.preventDefault();ciz()};f.onreset=()=>setTimeout(ciz);addEventListener('resize',()=>{kapa();uygula()});ciz();
})();
