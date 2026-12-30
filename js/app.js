"use strict";
const ICONS={"log-out":"<path d=\"m16 17 5-5-5-5\" /><path d=\"M21 12H9\" /><path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\" />","layout-list":"<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\" /><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\" /><path d=\"M14 4h7\" /><path d=\"M14 9h7\" /><path d=\"M14 15h7\" /><path d=\"M14 20h7\" />","layout-grid":"<rect width=\"7\" height=\"7\" x=\"3\" y=\"3\" rx=\"1\" /><rect width=\"7\" height=\"7\" x=\"14\" y=\"3\" rx=\"1\" /><rect width=\"7\" height=\"7\" x=\"14\" y=\"14\" rx=\"1\" /><rect width=\"7\" height=\"7\" x=\"3\" y=\"14\" rx=\"1\" />","square":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />","panel-right":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /><path d=\"M15 3v18\" />","x":"<path d=\"M18 6 6 18\" /><path d=\"m6 6 12 12\" />","moon":"<path d=\"M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.46.402.803a6 6 0 0 0 8.268 8.268c.344-.215.825-.004.803.401\" />","sun":"<circle cx=\"12\" cy=\"12\" r=\"4\" /><path d=\"M12 2v2\" /><path d=\"M12 20v2\" /><path d=\"m4.93 4.93 1.41 1.41\" /><path d=\"m17.66 17.66 1.41 1.41\" /><path d=\"M2 12h2\" /><path d=\"M20 12h2\" /><path d=\"m6.34 17.66-1.41 1.41\" /><path d=\"m19.07 4.93-1.41 1.41\" />","panel-left":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /><path d=\"M9 3v18\" />","undo-2":"<path d=\"M9 14 4 9l5-5\" /><path d=\"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5 5.5 5.5 0 0 1-5.5 5.5H11\" />","redo-2":"<path d=\"m15 14 5-5-5-5\" /><path d=\"M20 9H9.5A5.5 5.5 0 0 0 4 14.5 5.5 5.5 0 0 0 9.5 20H13\" />","minus":"<path d=\"M5 12h14\" />","plus":"<path d=\"M5 12h14\" /><path d=\"M12 5v14\" />","maximize":"<path d=\"M8 3H5a2 2 0 0 0-2 2v3\" /><path d=\"M21 8V5a2 2 0 0 0-2-2h-3\" /><path d=\"M3 16v3a2 2 0 0 0 2 2h3\" /><path d=\"M16 21h3a2 2 0 0 0 2-2v-3\" />","grid-3x3":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /><path d=\"M3 9h18\" /><path d=\"M3 15h18\" /><path d=\"M9 3v18\" /><path d=\"M15 3v18\" />","download":"<path d=\"M12 15V3\" /><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /><path d=\"m7 10 5 5 5-5\" />","upload":"<path d=\"M12 3v12\" /><path d=\"m17 8-5-5-5 5\" /><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" />","sparkles":"<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" /><path d=\"M20 2v4\" /><path d=\"M22 4h-4\" /><circle cx=\"4\" cy=\"20\" r=\"2\" />","corner-up-right":"<path d=\"m15 14 5-5-5-5\" /><path d=\"M4 20v-7a4 4 0 0 1 4-4h12\" />","trash-2":"<path d=\"M10 11v6\" /><path d=\"M14 11v6\" /><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" /><path d=\"M3 6h18\" /><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" />","image":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\" /><circle cx=\"9\" cy=\"9\" r=\"2\" /><path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\" />","star":"<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.12 2.12 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.12 2.12 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.12 2.12 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.12 2.12 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.12 2.12 0 0 0 1.597-1.16z\" />","zoom-in":"<circle cx=\"11\" cy=\"11\" r=\"8\" /><line x1=\"21\" x2=\"16.65\" y1=\"21\" y2=\"16.65\" /><line x1=\"11\" x2=\"11\" y1=\"8\" y2=\"14\" /><line x1=\"8\" x2=\"14\" y1=\"11\" y2=\"11\" />","external-link":"<path d=\"M15 3h6v6\" /><path d=\"M10 14 21 3\" /><path d=\"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6\" />","layout-dashboard":"<rect width=\"7\" height=\"9\" x=\"3\" y=\"3\" rx=\"1\" /><rect width=\"7\" height=\"5\" x=\"14\" y=\"3\" rx=\"1\" /><rect width=\"7\" height=\"9\" x=\"14\" y=\"12\" rx=\"1\" /><rect width=\"7\" height=\"5\" x=\"3\" y=\"16\" rx=\"1\" />","mountain":"<path d=\"M9.895 2.553a1 1 0 0 0-1.777-.021l-.061.135-6 17A1 1 0 0 0 3 21h18a1 1 0 0 0 .942-1.336l-5-14a1 1 0 0 0-1.717-.296l-1.208 1.993a1 1 0 0 1-1.752-.067z\" />","shirt":"<path d=\"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23\" />","utensils":"<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\" /><path d=\"M7 2v20\" /><path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2zm0 0v7\" />","shopping-bag":"<path d=\"M16 10a4 4 0 0 1-8 0\" /><path d=\"M3.103 6.034h17.794\" /><path d=\"M3.4 5.467a2 2 0 0 0-.4 1.2V20a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6.667a2 2 0 0 0-.4-1.2l-2-2.667A2 2 0 0 0 17 2H7a2 2 0 0 0-1.6.8z\" />","plane":"<path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2\" />","heart":"<path d=\"M2 9.5a5.5 5.5 0 0 1 9.591-3.676.56.56 0 0 0 .818 0A5.49 5.49 0 0 1 22 9.5c0 2.29-1.5 4-3 5.5l-5.492 5.313a2 2 0 0 1-3 .019L5 15c-1.5-1.5-3-3.2-3-5.5\" />","briefcase":"<path d=\"M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16\" /><rect width=\"20\" height=\"14\" x=\"2\" y=\"6\" rx=\"2\" />","corner-down-right":"<path d=\"m15 10 5 5-5 5\" /><path d=\"M4 4v7a4 4 0 0 0 4 4h12\" />","mouse-pointer-2":"<path d=\"M13.97 15.76a3 3 0 0 1 1.8-1.8l5.71-2.08a1 1 0 0 0-.1-1.8l-17-7a1 1 0 0 0-1.3 1.3l7 17a1 1 0 0 0 1.86-.04z\" />","type":"<path d=\"M12 4v16\" /><path d=\"M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2\" /><path d=\"M9 20h6\" />","sticky-note":"<path d=\"M21 9a2.4 2.4 0 0 0-.706-1.706l-3.588-3.588A2.4 2.4 0 0 0 15 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2z\" /><path d=\"M15 3v5a1 1 0 0 0 1 1h5\" />","columns-3":"<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" /><path d=\"M9 3v18\" /><path d=\"M15 3v18\" />","link":"<path d=\"m11 6 1.5-1.5a5 5 0 0 1 8.415 3.51A5 5 0 0 1 19.5 11.5L18 13\" /><path d=\"m13 18-1.5 1.5a5 5 0 0 1-8.415-3.51A5 5 0 0 1 4.5 12.5L6 11\" /><path d=\"m9 15 6-6\" />","spline":"<circle cx=\"19\" cy=\"5\" r=\"2\" /><circle cx=\"5\" cy=\"19\" r=\"2\" /><path d=\"M5 17A12 12 0 0 1 17 5\" />","list-checks":"<path d=\"M13 5h8\" /><path d=\"M13 12h8\" /><path d=\"M13 19h8\" /><path d=\"m3 17 2 2 4-4\" /><path d=\"m3 7 2 2 4-4\" />","palette":"<path d=\"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z\" /><circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\" /><circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\" /><circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\" /><circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />","copy":"<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\" ry=\"2\" /><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\" />","inbox":"<polyline points=\"22 12 16 12 14 15 10 15 8 12 2 12\" /><path d=\"M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11\" />"};
const ic=n=>'<svg class="i" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+(ICONS[n]||'')+'</svg>';
const $=id=>document.getElementById(id);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=p=>p+'-'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const clamp=(v,a,b)=>Math.min(b,Math.max(a,v));
const hexOk=c=>/^#[0-9a-f]{6}$/i.test(c)?c:'#8A5A32';
const safeUrl=u=>/^https?:\/\//i.test(u||'')?u:'';
document.querySelectorAll('[data-ic]').forEach(b=>b.insertAdjacentHTML('afterbegin',ic(b.dataset.ic)));

/* ---------- state: one record per board, card, connector and inbox item ---------- */
const THEME='s-theme';
const rootRec=()=>({k:'board',v:{id:'root',title:'My Personal Hub'}});
let D={'b-root':rootRec()};           // docId -> record
let board='root', sel=new Set(), tool='select', filter='all', snapOn=true, editing=null, loaded=false;
let cam={x:40,y:60,z:1};
const views={};
const all=k=>Object.values(D).filter(r=>r.k===k).map(r=>r.v);
const key=(k,id)=>({board:'b-',el:'e-',conn:'c-',inbox:'i-'}[k])+id;
const getB=id=>D['b-'+id]?.v, getE=id=>D['e-'+id]?.v, getC=id=>D['c-'+id]?.v;
const put=(k,v)=>{D[key(k,v.id)]={k,v};return v};
const drop=(k,id)=>{delete D[key(k,id)]};
const elsOn=b=>all('el').filter(e=>e.board===b);
const kids=id=>all('el').filter(e=>e.parentId===id).sort((a,b)=>a.y-b.y);
const topZ=()=>Math.max(0,...elsOn(board).map(e=>e.z||0))+1;

/* ---------- history ---------- */
let past=[],future=[];
function mark(){const s=JSON.stringify(D);if(past[past.length-1]!==s){past.push(s);if(past.length>80)past.shift();future=[]}hist()}
function travel(from,to){if(!from.length)return;blurNow();to.push(JSON.stringify(D));const look=D[THEME];D=JSON.parse(from.pop());if(look)D[THEME]=look;else delete D[THEME]; // undo never changes the theme
 if(!getB(board))board='root';sel.clear();editing=null;commit();hist()}
const undo=()=>travel(past,future), redo=()=>travel(future,past);
function hist(){$('undo').disabled=!past.length;$('redo').disabled=!future.length}

/* ---------- persistence ---------- */
let col=null, assets=null, downloads=null, sample=null, canSearch=false;
const saved=new Map(), writing=new Map();
let saveTimer=0, localMode=false;
const LS='knot.v1';
const stable=o=>JSON.stringify(o,(k,v)=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.entries(v).sort()):v);
function status(t,bad){$('save').textContent=t;$('save').classList.toggle('bad',!!bad)}
window.status_=status;
function scheduleSave(){clearTimeout(saveTimer);if(col||localMode)status('Saving…');saveTimer=setTimeout(flush,600)}
function flush(){
 clearTimeout(saveTimer);
 if(localMode){try{localStorage.setItem(LS,JSON.stringify(D));status('Saved in this browser only')}catch(e){status('Not saved: browser storage is full or blocked',true)}return}
 if(!col)return;
 const ids=new Set([...Object.keys(D),...saved.keys()]);
 for(const id of ids){
  const now=D[id]?stable(D[id]):null;
  if(now===(saved.get(id)??null)||writing.has(id))continue;
  writing.set(id,1);
  const ref=col.doc(id);
  (now?ref.set(JSON.parse(now)):ref.delete()).then(()=>{
   now?saved.set(id,now):saved.delete(id);writing.delete(id);
   const cur=D[id]?stable(D[id]):null;
   if(cur!==now)scheduleSave();else if(!writing.size)status('Saved');
  }).catch(e=>{writing.delete(id);status(e.code==='quota_exceeded'?'Not saved: storage is full. Delete something and edit again.':'Not saved yet. Your next edit retries.',true)});
 }
 if(!writing.size)status('Saved');
}
addEventListener('pagehide',flush);
document.addEventListener('visibilitychange',()=>{if(document.hidden)flush()});

function goLocal(why){
 localMode=true;loaded=true;
 try{const s=JSON.parse(localStorage.getItem(LS)||'null');if(s)D=Object.assign(s,Object.fromEntries(Object.entries(D).filter(([k])=>k!=='b-root')))}catch(e){}
 status(why||'Saved in this browser only');renderAll();
}
async function boot(){
 saved.set('b-root',stable(rootRec()));   // the default root is not written until you change it
 if(!window.claude?.use){goLocal();return}
 const C=window.claude;
 C.use('downloads').then(d=>{downloads=d;$('backup').hidden=!d});
 C.use('assets').then(a=>assets=a);
 const [db,user]=await Promise.all([C.use('db'),C.use('user')]);
 const me=user&&await user.id();
 if(!db||!me){goLocal('Not synced: saved in this browser only');return}
 col=db.collection('data/users/'+me);
 const slow=setTimeout(()=>status('Still reaching your saved boards…',true),10000);
 col.onSnapshot(snap=>{
  let changed=false;
  for(const c of snap.docChanges()){
   const id=c.doc.id, local=D[id]?stable(D[id]):null, base=saved.get(id)??null;
   const remote=c.type==='removed'?null:stable(c.doc.data());
   if(writing.has(id))continue;
   if(local===base||local===null&&base===null){
    if(remote){D[id]=JSON.parse(remote);saved.set(id,remote)}
    else if(id!=='b-root'){delete D[id];saved.delete(id)}
    if(local!==remote)changed=true;
   }
  }
  if(!snap.metadata.fromCache){clearTimeout(slow);if(!loaded){loaded=true;status('Saved');scheduleSave();changed=true}}
  if(changed){if(!getB(board))board='root';renderAll()}
 },e=>{clearTimeout(slow);status('Sync stopped. Reload the page to reconnect.',true)});
}

/* ---------- text, prices ---------- */
function md(src){
 if(!src)return '<span class="ph">Write something…</span>';
 const inline=t=>esc(t).replace(/`([^`]+)`/g,'<code>$1</code>').replace(/\*\*([^*]+)\*\*/g,'<b>$1</b>').replace(/\*([^*]+)\*/g,'<i>$1</i>').replace(/\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,'<a href="$2" target="_blank" rel="noopener">$1</a>');
 let out='',list=false;
 for(const l of src.split('\n')){
  const li=l.match(/^\s*[-•]\s+(.*)/);
  if(li){if(!list){out+='<ul>';list=true}out+='<li>'+inline(li[1])+'</li>';continue}
  if(list){out+='</ul>';list=false}
  const h=l.match(/^(#{1,2})\s+(.*)/);
  out+=h?'<h'+(h[1].length+2)+'>'+inline(h[2])+'</h'+(h[1].length+2)+'>':'<div>'+(inline(l)||'<br>')+'</div>';
 }
 return out+(list?'</ul>':'');
}
function parsePrice(s){
 if(!s)return null;
 const m=String(s).match(/\d[\d.,\s]*/);if(!m)return null;
 let n=m[0].replace(/\s/g,'').replace(/[.,]$/,'');
 const dec=n.match(/[.,](\d{1,2})$/);
 n=(dec?n.slice(0,-dec[0].length):n).replace(/[.,]/g,'')+(dec?'.'+dec[1]:'');
 const cur=/€|eur/i.test(s)?'€':/\$|usd/i.test(s)?'$':/£|gbp/i.test(s)?'£':/lei|ron/i.test(s)?'lei':/mdl/i.test(s)?'MDL':'';
 return {n:parseFloat(n),cur};
}
function totals(list){
 const t={};for(const e of list){const p=parsePrice(e.data.price);if(p&&isFinite(p.n))t[p.cur]=(t[p.cur]||0)+p.n}
 return Object.entries(t).map(([c,n])=>{const v=n.toLocaleString('en-US',{minimumFractionDigits:Number.isInteger(n)?0:2,maximumFractionDigits:2});return c==='lei'||c==='MDL'?v+' '+c:c+v}).join(' + ');
}
const domain=u=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch(e){return ''}};
function clip(url){ // local stand-in for /api/clip: reads what the address itself says
 let title=domain(url);
 try{const parts=new URL(url).pathname.split('/').filter(Boolean);
  const best=parts.filter(p=>/[a-z]{3}/i.test(p)&&/[-_]/.test(p)).sort((a,b)=>b.length-a.length)[0];
  if(best)title=decodeURIComponent(best).replace(/\.\w{2,5}$/,'').replace(/[-_]+/g,' ').replace(/^\w/,c=>c.toUpperCase())}catch(e){}
 return {url,title,store:domain(url),price:'',status:'to-buy'};
}

/* ---------- card factory ---------- */
const SIZES={note:[220,80],link:[260,150],image:[260,180],checklist:[240,120],column:[280,160],board:[170,160],color:[150,160]};
const STATUSES=[['none','No status'],['to-buy','To buy'],['ready','Ready'],['packed','Packed'],['purchased','Purchased'],['blocked','Blocked'],['to-read','To read','Books'],['reading','Reading','Books'],['finished','Finished','Books']];
const statusOpts=v=>{const o=l=>l.map(s=>'<option value="'+s[0]+'"'+(s[0]===(v||'none')?' selected':'')+'>'+s[1]+'</option>').join('');return o(STATUSES.filter(s=>!s[2]))+'<optgroup label="Books">'+o(STATUSES.filter(s=>s[2]))+'</optgroup>'};
const NOTE_COLORS={white:'var(--n-white)',yellow:'var(--n-yellow)',beige:'var(--n-beige)',bronze:'var(--n-bronze)'};
function defaults(type,extra){
 const d={note:{content:'',color:'white'},link:{title:'',url:'',price:'',store:'',status:'to-buy'},image:{title:''},checklist:{title:'Checklist',items:[{id:uid('t'),text:'',done:false}]},column:{title:'New column'},board:{},color:{color:'#8A5A32',title:'Bronze'}}[type];
 return Object.assign(d,extra);
}
function create(type,x,y,data,extra){
 const [w,h]=SIZES[type];
 const e=put('el',Object.assign({id:uid('x'),type,board,x:snap(x),y:snap(y),w,h,z:topZ(),data:defaults(type,data)},extra));
 if(type==='board'&&!e.data.targetBoardId){const b=put('board',{id:uid('bd'),parentId:board,title:e.data.title||'New board'});e.data.targetBoardId=b.id;delete e.data.title}
 return e;
}
const snap=v=>snapOn?Math.round(v/8)*8:Math.round(v);
function add(type,x,y,data,quiet){
 mark();const e=create(type,x,y,data);sel=new Set([e.id]);
 if(type==='note'&&!quiet)editing=e.id;
 commit();
 if(!quiet){const n=nodes.get(e.id);n?.querySelector(type==='link'&&!e.data.url?'[data-f=url]':'textarea,input[type=text]')?.focus({preventScroll:true})}
 return e;
}

/* ---------- rendering ---------- */
const nodes=new Map();
const inp=(f,v,ph,cls)=>'<input type="text" data-f="'+f+'" value="'+esc(v)+'" placeholder="'+ph+'" aria-label="'+ph+'" class="'+(cls||'')+'">';
// titles and list items wrap onto more lines instead of being cut off on a narrow card
const txt=(f,v,ph,cls)=>'<textarea rows="1" data-f="'+f+'" placeholder="'+ph+'" aria-label="'+ph+'" class="t '+(cls||'')+'">'+esc(v)+'</textarea>';
function fitText(root){const ts=[...root.querySelectorAll('textarea.t,.note>.pad>textarea')];ts.forEach(t=>t.style.height='auto');const hs=ts.map(t=>t.scrollHeight);ts.forEach((t,i)=>t.style.height=hs[i]+'px')}
const imgSrc=d=>d.asset?(window.knotPicture?knotPicture(d.asset):''):/^data:image\//.test(d.imageUrl||'')?d.imageUrl:'';
const pic=(e,open)=>{const s=imgSrc(e.data);return s?'<div class="pic"><img src="'+esc(s)+'" alt="'+esc(e.data.title||'')+'" draggable="false"></div>':open?'<div class="drop-zone">'+ic('image')+'<span>Drop or paste a picture</span><button class="btn" data-a="upload">Choose file</button></div>':''};
// the column's layout decides whether a card is shown small; plain text stays full width, as a heading
const miniOf=e=>{const l=e.parentId&&getE(e.parentId)?.data.layout;return (l==='list'||l==='grid')&&!(e.type==='note'&&e.data.color==='bare')?l:''};
function mini(e,pill){
 const d=e.data,s=imgSrc(d),b=e.type==='board'&&getB(d.targetBoardId),it=d.items||[];
 if(e.type==='note')return '<div class="mb"><div class="md">'+md(d.content)+'</div>'+(pill?'<div class="mi">'+pill+'</div>':'')+'</div>';
 const th=s?'<div class="th"><img src="'+esc(s)+'" alt="" draggable="false"></div>':
  b?'<button class="th" data-a="open" aria-label="Open board">'+ic(d.icon||'layout-dashboard')+'</button>':
  e.type==='color'?'<div class="th" style="background:'+hexOk(d.color)+'"></div>':
  '<div class="th">'+(e.type==='link'?esc((d.title||d.store||domain(d.url)||'?')[0]):ic(e.type==='checklist'?'list-checks':'image'))+'</div>';
 const n=b?elsOn(b.id).length:0,sub=b?n+(n===1?' card':' cards'):e.type==='checklist'?it.filter(i=>i.done).length+' of '+it.length:e.type==='color'?esc(d.color):d.price?'<b>'+esc(d.price)+'</b>':'';
 return th+'<div class="mb"><div class="mt">'+esc(b?b.title||'Untitled':d.title||(e.type==='link'?d.store||domain(d.url):'')||'Untitled')+'</div>'+(sub||pill?'<div class="mi">'+(sub?'<span>'+sub+'</span>':'')+pill+'</div>':'')+'</div>';
}
const looking=new Set; // cards being searched for right now
function foundNote(d,cls,hint){
 const link=x=>'<a href="'+esc(x)+'" target="_blank" rel="noopener">'+esc(domain(x))+'</a>';
 const h=d.source?'Price found by Claude, check it: '+(safeUrl(d.source)?link(d.source):'no source'):d.urlAI&&safeUrl(d.url)?'Link found by Claude, check it: '+link(d.url):'';
 return h?'<div class="'+cls+'"'+(hint?' data-h="'+hint+'"':'')+'>'+h+'</div>':'';
}
const LAYOUTS=[['list','layout-list','List'],['grid','layout-grid','Grid'],['large','square','Large']];
function inner(e,m){
 const d=e.data;
 let h='';
 if(d.fav)h+='<span class="fav" title="Favorite">'+ic('star')+'</span>';
 const pill=d.status&&d.status!=='none'?'<span class="status s-'+esc(d.status)+'">'+esc(STATUSES.find(s=>s[0]===d.status)?.[1])+'</span>':'';
 const tags=(d.tags||[]).length?'<div class="tags">'+d.tags.map(t=>'<span>#'+esc(t)+'</span>').join('')+'</div>':'';
 if(m)return h+mini(e,pill);
 if(e.type==='note')h+='<div class="pad">'+(editing===e.id?'<textarea data-f="content" aria-label="Note text" placeholder="# Heading, **bold**, - list">'+esc(d.content)+'</textarea>':'<div class="md">'+md(d.content)+'</div>')+pill+'</div>'+tags;
 if(e.type==='image')h+=pic(e,true)+'<div class="pad">'+txt('title',d.title,'Add a caption')+pill+(imgSrc(d)?'<div class="acts"><button class="btn" data-a="zoom" title="Preview" aria-label="Preview">'+ic('zoom-in')+'<span>Preview</span></button></div>':'')+'</div>'+tags;
 if(e.type==='link'){
  const u=safeUrl(d.url);
  h+=pic(e,false)+'<div class="pad"><div class="top"><span class="mono">'+esc((d.store||domain(d.url)||'?')[0])+'</span><div style="flex:1;min-width:0">'+txt('title',d.title,'Product name','title')+inp('store',d.store,'Store','url')+'</div></div>'+
   (u?'':'<div class="row">'+inp('url',d.url,'Paste the web address','url')+'</div>')+
   '<div class="row">'+inp('price',d.price,'Price','price')+'<select data-f="status" aria-label="Status" class="status s-'+esc(d.status)+'">'+statusOpts(d.status)+'</select></div>'+
   '<div class="acts">'+(u?'<a class="btn" title="Visit" aria-label="Visit" href="'+esc(u)+'" target="_blank" rel="noopener">'+ic('external-link')+'<span>Visit</span></a>':'')+'<button class="btn" data-a="upload" title="'+(imgSrc(d)?'Change photo':'Add photo')+'" aria-label="'+(imgSrc(d)?'Change photo':'Add photo')+'">'+ic('image')+'<span>Photo</span></button></div>'+
   foundNote(d,'found')+'</div>'+tags;
 }
 if(e.type==='checklist'){
  const it=d.items||[],done=it.filter(i=>i.done).length;
  h+='<div class="pad check"><div class="head">'+txt('title',d.title,'List title')+'</div><small style="color:var(--muted)">'+done+' of '+it.length+' items</small><div class="bar"><i style="width:'+(it.length?done/it.length*100:0)+'%"></i></div>'+
  it.map(i=>'<div class="row'+(i.done?' done':'')+'" data-i="'+esc(i.id)+'"><input type="checkbox" '+(i.done?'checked':'')+' aria-label="Done">'+txt('item',i.text,'Item')+'<button class="x" data-a="rmitem" aria-label="Remove item">×</button></div>').join('')+
  '<button class="add" data-a="additem">'+ic('plus')+'Add item</button> '+pill+'</div>'+tags;
 }
 if(e.type==='column')h+='<div class="ch"><div class="chrow">'+txt('title',d.title,'Column title')+'<div class="lay" role="group" aria-label="Layout">'+LAYOUTS.map(l=>'<button data-a="layout" data-v="'+l[0]+'" class="'+(l[0]===(d.layout||'large')?'on':'')+'" aria-pressed="'+(l[0]===(d.layout||'large'))+'" title="'+l[2]+'" aria-label="'+l[2]+' layout">'+ic(l[1])+'</button>').join('')+'</div></div><div class="sum"></div>'+pill+'</div><div class="colbody'+(d.layout?' as-'+esc(d.layout):'')+'"></div>';
 if(e.type==='board'){
  const b=getB(d.targetBoardId),n=elsOn(d.targetBoardId).length;
  h+='<button class="cover" data-a="open" aria-label="Open board">'+ic(d.icon||'layout-dashboard')+'</button><div class="pad">'+txt('btitle',b?.title,'Board name')+'<small>'+n+(n===1?' card':' cards')+'</small> '+pill+'</div>';
 }
 if(e.type==='color')h+='<div class="chip" style="background:'+hexOk(d.color)+'"></div><div class="pad">'+txt('title',d.title,'Colour name')+'<div class="hex">'+esc(d.color)+'</div>'+pill+'</div>';
 return h+['n','s','w','e','se'].map(k=>'<i class="rz '+k+'" data-r="'+k+'"></i>').join('');
}
// optional sizes set by dragging an edge: ph = height of the picture area (cropped to fill), mh = least height of a text card
const sizeCss=e=>(+e.ph?';--ph:'+(+e.ph)+'px':'')+(+e.mh?';min-height:'+(+e.mh)+'px':'');
const picOf=n=>n.querySelector(':scope>.pic>img,:scope>.drop-zone,:scope>.cover,:scope>.chip');
function resize(ox,oy){
 const e=getE(drag.id),n=nodes.get(drag.id),k=drag.r,pic=picOf(n),dx=(k==='w'?-ox:ox)/cam.z,dy=(k==='n'?-oy:oy)/cam.z;
 const setW=v=>{e.w=clamp(snap(v),140,900);n.style.width=e.w+'px'};
 if(k==='se'&&pic&&!pic.matches('.drop-zone')){ // the corner keeps a picture's shape
  const by=dy*drag.w/drag.h;setW(drag.w+(Math.abs(by)>Math.abs(dx)?by:dx));
  if(drag.ph)e.ph=Math.round(drag.picH*e.w/drag.w);
 }else{
  if(k!=='n'&&k!=='s'){setW(drag.w+dx);if(pic)e.ph=drag.picH}
  if(k!=='w'&&k!=='e'){
   if(pic)e.ph=clamp(snap(drag.picH+dy),pic.matches('.drop-zone')?112:40,1600);
   else{n.style.minHeight='';fitText(n);const want=snap(drag.h+dy);if(want>n.offsetHeight+2)e.mh=Math.min(want,1600);else delete e.mh}
  }
 }
 n.classList.toggle('cut',!!e.ph);if(e.ph)n.style.setProperty('--ph',e.ph+'px');
 n.style.minHeight=e.mh?e.mh+'px':'';fitText(n);
 if(!e.parentId){ // the opposite edge stays where it is
  if(k==='w')e.x=drag.x+drag.w-e.w;
  if(k==='n')e.y=Math.round(drag.y+drag.h-n.offsetHeight);
  n.style.left=e.x+'px';n.style.top=e.y+'px';
 }
 drawWires();
}
function node(e){
 let n=nodes.get(e.id);
 if(!n){n=document.createElement('div');nodes.set(e.id,n);n.dataset.id=e.id}
 const m=miniOf(e);n._mini=m;
 const sig=JSON.stringify([m,looking.has(e.id),e.data,e.type,editing===e.id,canSearch,e.type==='board'?[getB(e.data.targetBoardId)?.title,elsOn(e.data.targetBoardId).length]:0]);
 const busy=n.contains(document.activeElement)&&/INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)&&document.activeElement.type!=='checkbox';
 if(n._sig!==sig&&!(busy&&n._sig)){
  n.innerHTML=inner(e,m);n._sig=sig;
  const img=n.querySelector('img');if(img)img.onload=drawWires;
 }
 const d=e.data;
 n.className='card '+(e.type==='color'?'swatch':e.type)+(e.type==='note'?(d.color==='bare'?' bare':'')+(d.bold?' bold':'')+(d.italic?' italic':''):'')+(sel.has(e.id)?' sel':'')+(matches(e)?'':' dim')+(m?' mini '+m:+e.ph?' cut':'');
 n.style.cssText='left:'+e.x+'px;top:'+e.y+'px;width:'+e.w+'px;z-index:'+(e.z||1)+(e.type==='note'&&NOTE_COLORS[d.color]?';background:'+NOTE_COLORS[d.color]:'')+(m?'':sizeCss(e));
 return n;
}
function matches(e){
 if(filter==='all')return true;
 const own=x=>filter==='fav'?!!x.data.fav:x.data.status===filter;
 return own(e)||(e.type==='column'&&kids(e.id).some(own));
}
function renderBoard(){
 const world=$('world'),list=elsOn(board),live=new Set(list.map(e=>e.id));
 for(const [id,n] of nodes)if(!live.has(id)){n.remove();nodes.delete(id)}
 const cols=new Set(list.filter(e=>e.type==='column').map(e=>e.id));
 for(const e of list.filter(e=>!cols.has(e.parentId))){const n=node(e);if(n.parentNode!==world)world.appendChild(n)}
 for(const c of list.filter(e=>e.type==='column')){
  const body=node(c).querySelector('.colbody'),inside=list.filter(e=>e.parentId===c.id).sort((a,b)=>a.y-b.y);
  inside.forEach((e,i)=>{const n=node(e);if(body.children[i]!==n)body.insertBefore(n,body.children[i]||null)});
  const t=totals(inside),sum=nodes.get(c.id).querySelector('.sum');
  sum.innerHTML=(t?'<span>'+esc(t)+' total</span>':'<span></span>')+'<em>'+inside.length+(inside.length===1?' card':' cards')+'</em>';
 }
 fitText(world);
 $('empty').hidden=!(loaded&&!list.length&&board==='root'&&!all('el').length);
 drawWires();renderProps();
}
const grow=t=>{t.style.height='auto';t.style.height=t.scrollHeight+'px'};
/* The dot grid is drawn, not tiled: browsers round background tile sizes, which makes dots shake and double while zooming.
   Dots keep their size. Zooming out fades every second one, so they never crowd together. */
let dotsDue=0;
function drawDots(){
 cancelAnimationFrame(dotsDue);dotsDue=0;
 const c=$('dots'),w=c.clientWidth,h=c.clientHeight,k=devicePixelRatio||1,x=c.getContext('2d');
 const pw=Math.round(w*k),ph=Math.round(h*k);
 if(c.width!==pw||c.height!==ph){c.width=pw;c.height=ph}
 x.setTransform(k,0,0,k,0,0);x.clearRect(0,0,w,h);x.fillStyle=getComputedStyle(c).color;
 let g=24*cam.z;while(g<14)g*=2;
 const fine=clamp((g-14)/10,0,1),i0=Math.floor(-cam.x/g),i1=Math.ceil((w-cam.x)/g),j0=Math.floor(-cam.y/g),j1=Math.ceil((h-cam.y)/g);
 for(const main of [true,false]){
  x.globalAlpha=main?1:fine;if(!main&&!fine)continue;
  x.beginPath();
  for(let i=i0;i<=i1;i++)for(let j=j0;j<=j1;j++)if((i%2===0&&j%2===0)===main){const px=cam.x+i*g,py=cam.y+j*g;x.moveTo(px+1.15,py);x.arc(px,py,1.15,0,7)}
  x.fill();
 }
}
new ResizeObserver(drawDots).observe($('dots'));
function renderCam(){
 $('world').style.setProperty('--k',clamp(1/cam.z,.5,2.5));
 $('world').style.transform='translate('+cam.x+'px,'+cam.y+'px) scale('+cam.z+')';
 if(!dotsDue)dotsDue=requestAnimationFrame(drawDots);
 $('zoomLabel').textContent=Math.round(cam.z*100)+'%';
 views[board]={...cam};
}
function path(id){const out=[];for(let b=getB(id),i=0;b&&i<30;b=getB(b.parentId),i++)out.unshift(b);return out}
function renderChrome(){
 renderFilters();
 const p=path(board);
 $('crumbs').innerHTML=p.map(b=>'<button data-b="'+esc(b.id)+'">'+esc(b.title||'Untitled')+'</button>').join('<span style="color:var(--muted)">›</span>');
 const tops=all('board').filter(b=>!b.parentId);
 $('ws').innerHTML=tops.map(b=>'<option value="'+esc(b.id)+'"'+(b.id===p[0]?.id?' selected':'')+'>'+esc(b.title||'Untitled')+'</option>').join('')+'<option value="+">New workspace…</option>';
 const branch=(b,depth)=>depth>20?'':'<button data-b="'+esc(b.id)+'" class="'+(b.id===board?'on':'')+'" style="padding-left:'+(6+depth*14)+'px">'+ic(depth?'corner-down-right':'layout-dashboard')+'<span>'+esc(b.title||'Untitled')+'</span></button>'+all('board').filter(c=>c.parentId===b.id).map(c=>branch(c,depth+1)).join('');
 $('tree').innerHTML=tops.map(b=>branch(b,0)).join('');
 const box=all('inbox').sort((a,b)=>b.at-a.at);
 $('inbox').innerHTML=box.map(i=>'<div class="clip" data-id="'+esc(i.id)+'"><b>'+esc(label(i))+'</b><div><small>'+esc(i.type==='link'?i.data.store:i.type)+(i.data.price?' · '+esc(i.data.price):'')+'</small><span><button class="ib" data-a="place" aria-label="Place on this board" title="Place on this board">'+ic('corner-up-right')+'</button><button class="ib" data-a="del" aria-label="Delete" title="Delete">'+ic('trash-2')+'</button></span></div></div>').join('')||'<p>Clippings wait here until you drag them onto a board.</p>';
}
function label(e){const d=e.data;return e.type==='board'?getB(d.targetBoardId)?.title||'Board':(d.title||(d.content||'').split('\n')[0].replace(/^#+\s*/,'')||d.url||e.type).slice(0,80)}
/* ---------- theme: saved with the boards, so it follows the account; a browser copy avoids a flash on opening ---------- */
const isDark=()=>document.documentElement.dataset.look==='dark';
function showTheme(t){
 if(t){document.documentElement.dataset.look=t;try{localStorage.setItem('knot.theme',t)}catch(e){}}
 const to=isDark()?'light':'dark',b=$('look');b.innerHTML=ic(isDark()?'sun':'moon')+'<span>'+(isDark()?'Light':'Dark')+' theme</span>';b.title='Switch to '+to+' theme';b.setAttribute('aria-label',b.title);
 drawDots();
}
const moreMenu=open=>{$('menu').hidden=!open;$('more').setAttribute('aria-expanded',open)};
$('more').onclick=()=>moreMenu($('menu').hidden);
$('menu').addEventListener('click',()=>moreMenu(false));
addEventListener('pointerdown',ev=>{if(!ev.target.closest('#moreWrap'))moreMenu(false)},true);
addEventListener('keydown',ev=>{if(ev.key==='Escape'&&!$('menu').hidden){moreMenu(false);$('more').focus()}});
$('look').onclick=()=>{const theme=isDark()?'light':'dark';D[THEME]={k:'set',v:{id:'theme',theme}};showTheme(theme);scheduleSave()};
function renderAll(){const t=D[THEME]?.v?.theme;if((t==='dark'||t==='light')&&t!==document.documentElement.dataset.look)showTheme(t);renderChrome();renderBoard();renderCam()}
function commit(){renderChrome();renderBoard();scheduleSave()}

/* ---------- geometry, connectors ---------- */
function toWorld(cx,cy){const r=$('view').getBoundingClientRect();return {x:(cx-r.left-cam.x)/cam.z,y:(cy-r.top-cam.y)/cam.z}}
function rect(id){const n=nodes.get(id);if(!n||!n.isConnected)return null;const r=n.getBoundingClientRect(),p=toWorld(r.left,r.top);return {x:p.x,y:p.y,w:r.width/cam.z,h:r.height/cam.z}}
function anchors(a,b){
 const dx=b.x+b.w/2-a.x-a.w/2,dy=b.y+b.h/2-a.y-a.h/2;
 const horiz=Math.abs(dx)/(a.w+b.w)>Math.abs(dy)/(a.h+b.h);
 const s=horiz?Math.sign(dx)||1:Math.sign(dy)||1;
 return horiz?[{x:a.x+a.w/2+s*a.w/2,y:a.y+a.h/2},{x:b.x+b.w/2-s*b.w/2,y:b.y+b.h/2},true]:[{x:a.x+a.w/2,y:a.y+a.h/2+s*a.h/2},{x:b.x+b.w/2,y:b.y+b.h/2-s*b.h/2},false];
}
function wirePath(p,q,h,shape){
 if(shape==='straight')return 'M'+p.x+' '+p.y+'L'+q.x+' '+q.y;
 const mx=(p.x+q.x)/2,my=(p.y+q.y)/2;
 const c=h?[mx,p.y,mx,q.y]:[p.x,my,q.x,my];
 return 'M'+p.x+' '+p.y+(shape==='elbow'?'L':'C')+c[0]+' '+c[1]+' '+c[2]+' '+c[3]+' '+q.x+' '+q.y;
}
let pending=null; // connector being drawn: {from, x, y}
function drawWires(){
 let h='<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="14" markerHeight="14" markerUnits="userSpaceOnUse" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" style="fill:var(--bronze)"/></marker><marker id="nd" viewBox="0 0 14 14" refX="7" refY="7" markerWidth="14" markerHeight="14" markerUnits="userSpaceOnUse"><circle cx="7" cy="7" r="5" style="fill:var(--paper);stroke:var(--bronze)" stroke-width="2.5"/></marker></defs>';
 for(const c of all('conn').filter(c=>c.board===board)){
  const a=rect(c.fromId),b=rect(c.toId);if(!a||!b)continue;
  const [p,q,hz]=anchors(a,b),d=wirePath(p,q,hz,c.shape);
  h+='<g class="'+(sel.has(c.id)?'sel':'')+'" data-c="'+esc(c.id)+'"><path class="hit" d="'+d+'"/><path class="ln" d="'+d+'"'+(c.lineStyle==='dashed'?' stroke-dasharray="7 5"':'')+' marker-start="url(#nd)" marker-end="url(#'+(c.arrow!==false?'ah':'nd')+')"'+'/>'+(c.label?'<text x="'+(p.x+q.x)/2+'" y="'+((p.y+q.y)/2-4)+'" text-anchor="middle">'+esc(c.label)+'</text>':'')+'</g>';
 }
 if(pending){const a=rect(pending.from);if(a)h+='<path class="ln" stroke-dasharray="4 4" d="M'+(a.x+a.w/2)+' '+(a.y+a.h/2)+'L'+pending.x+' '+pending.y+'"/>'}
 $('wires').innerHTML=h;
}
function connect(a,b){
 if(a===b||all('conn').some(c=>c.fromId===a&&c.toId===b))return;
 mark();const c=put('conn',{id:uid('cn'),board,fromId:a,toId:b,lineStyle:'solid',shape:'curve',arrow:true,label:''});
 sel=new Set([c.id]);setTool('select');commit();
}

/* ---------- camera ---------- */
function zoomAt(z,cx,cy){
 const r=$('view').getBoundingClientRect();cx??=r.left+r.width/2;cy??=r.top+r.height/2;
 z=clamp(z,.15,3);const p=toWorld(cx,cy);
 cam={z,x:cx-r.left-p.x*z,y:cy-r.top-p.y*z};renderCam();
}
function fit(){
 const rs=elsOn(board).filter(e=>!e.parentId).map(e=>rect(e.id)).filter(Boolean);
 const v=$('view').getBoundingClientRect(),foot=$('dock').offsetHeight;
 if(!rs.length){cam={x:40,y:60,z:1};renderCam();return}
 const x=Math.min(...rs.map(r=>r.x)),y=Math.min(...rs.map(r=>r.y)),w=Math.max(...rs.map(r=>r.x+r.w))-x,h=Math.max(...rs.map(r=>r.y+r.h))-y;
 const z=clamp(Math.min((v.width-60)/w,(v.height-foot-92)/h),.15,1);
 cam={z,x:(v.width-w*z)/2-x*z,y:52+Math.max(0,(v.height-foot-82-h*z)/2)-y*z};renderCam();
}
function go(id){
 if(!getB(id))return;blurNow();board=id;sel.clear();editing=null;pending=null;
 renderChrome();renderBoard();
 if(views[id]){cam={...views[id]};renderCam()}else{renderCam();fit()}
}
function reveal(id){
 const e=getE(id);if(!e)return;go(e.board);
 const r=rect(id),v=$('view').getBoundingClientRect();if(!r)return;
 cam={z:1,x:v.width/2-(r.x+r.w/2),y:v.height/2-(r.y+Math.min(r.h,300)/2)};
 sel=new Set([id]);renderCam();renderBoard();
}

/* ---------- moving cards between boards ---------- */
const insideOf=(e,dest)=>e.type==='board'&&path(dest).some(b=>b.id===e.data.targetBoardId)||kids(e.id).some(k=>insideOf(k,dest)); // a board can't go into itself
const canMove=(ids,dest)=>!!getB(dest)&&ids.length>0&&ids.every(id=>{const e=getE(id);return e&&!insideOf(e,dest)});
function sizeOf(e){ // cards on other boards are not on the page, so measure a hidden copy
 let n=nodes.get(e.id);if(n?.isConnected&&!n._mini)return {w:n.offsetWidth,h:n.offsetHeight};
 const copy=(x,m)=>{const c=document.createElement('div');c.innerHTML=inner(x,m);c.className='card '+(x.type==='color'?'swatch':x.type)+(m?' mini '+m:+x.ph?' cut':'');c.style.cssText='visibility:hidden;width:'+x.w+'px'+(m?'':sizeCss(x));
  const img=c.querySelector('.pic img');if(img&&!+x.ph)img.style.aspectRatio='2/3'; // not loaded yet: allow for a tall photo
  const body=c.querySelector('.colbody');if(body)kids(x.id).forEach(k=>body.appendChild(copy(k,miniOf(k))));return c};
 n=copy(e);$('world').appendChild(n);fitText(n);const s={w:n.offsetWidth,h:n.offsetHeight};n.remove();return s;
}
function freeSpot(dest,w,h,from){ // first gap that fits: near the board card it came out of, or in reading order
 const gap=24,here=elsOn(dest).filter(e=>!e.parentId||!getE(e.parentId)).map(e=>({x:e.x,y:e.y,...sizeOf(e),e}));
 if(!here.length)return {x:40,y:56};
 const x0=Math.min(...here.map(o=>o.x)),y0=Math.min(...here.map(o=>o.y)),right=Math.max(x0+1200,...here.map(o=>o.x+o.w));
 const xs=[x0,...here.map(o=>o.x+o.w+gap)],ys=[y0,...here.map(o=>o.y),...here.map(o=>o.y+o.h+gap)];
 const near=here.find(o=>o.e.type==='board'&&path(from).some(b=>b.id===o.e.data.targetBoardId));
 let best=null;
 for(const y of ys)for(const x of xs){
  if(x!==x0&&x+w>right)continue;
  if(here.some(o=>x<o.x+o.w+gap-1&&x+w>o.x-gap+1&&y<o.y+o.h+gap-1&&y+h>o.y-gap+1))continue;
  const cost=near?Math.hypot(x-near.x,y-near.y):y*1e4+x;
  if(!best||cost<best.cost)best={x,y,cost};
 }
 return {x:snap(best.x),y:snap(best.y)};
}
function moveTo(ids,dest){ // the caller marks history first
 const from=board,list=ids.map(getE),box=list.map(e=>{const r=e.parentId?null:e;return {e,x:r?e.x:0,y:r?e.y:0,...sizeOf(e)}});
 let stack=0;for(const o of box)if(o.e.parentId){o.x=0;o.y=stack;stack+=o.h+24;o.e.w=Math.round(o.w)} // taken out of a column: keep them as a stack
 const loose=box.filter(o=>!o.e.parentId);if(stack&&loose.length){const y=Math.max(...loose.map(o=>o.y+o.h))+24,x=Math.min(...loose.map(o=>o.x));box.forEach(o=>{if(o.e.parentId){o.x=x;o.y+=y}})}
 const x0=Math.min(...box.map(o=>o.x)),y0=Math.min(...box.map(o=>o.y));
 const at=freeSpot(dest,Math.max(...box.map(o=>o.x+o.w))-x0,Math.max(...box.map(o=>o.y+o.h))-y0,from);
 let z=Math.max(0,...elsOn(dest).map(e=>e.z||0));const moved=new Set;
 const put1=e=>{moved.add(e.id);kids(e.id).forEach(put1);e.board=dest;if(e.type==='board'){const b=getB(e.data.targetBoardId);if(b)b.parentId=dest}};
 for(const o of box){delete o.e.parentId;o.e.x=Math.round(at.x+o.x-x0);o.e.y=Math.round(at.y+o.y-y0);o.e.z=++z;put1(o.e)}
 // connectors travel with the cards when both ends moved; one left behind has nothing to point at
 let cut=0;all('conn').filter(c=>moved.has(c.fromId)||moved.has(c.toId)).forEach(c=>{if(moved.has(c.fromId)&&moved.has(c.toId))c.board=dest;else{drop('conn',c.id);cut++}});
 delete views[dest];sel.clear();editing=null;commit();
 const was=past.length;
 toast((ids.length>1?ids.length+' cards moved':'Moved')+' to '+(getB(dest).title||'Untitled')+(cut?', without '+(cut>1?cut+' connectors':'its connector'):'')+'.',[['Undo',()=>past.length===was?undo():toast('You made another change since. Use the undo button at the top.')],['Open',()=>{if(!getE(ids[0]))return;reveal(ids[0]);sel=new Set(ids);highlight()}]]);
}
// where a dragged card would go: a board card, the board path, or the board list
function boardAt(cx,cy,moving){
 for(const el of document.elementsFromPoint(cx,cy)){
  const row=el.closest?.('#crumbs [data-b],#tree [data-b]');if(row)return row.dataset.b===board?null:{id:row.dataset.b,el:row};
  if(el.closest?.('#dock,header,aside'))return null;
  const c=el.closest?.('.card.board');if(c&&!moving.has(c.dataset.id)){const id=getE(c.dataset.id)?.data.targetBoardId;return id&&{id,el:c}}
 }
 return null;
}

/* ---------- delete, duplicate, inbox ---------- */
function removeEl(id){
 const e=getE(id);if(!e)return;
 kids(id).forEach(k=>removeEl(k.id));
 if(e.type==='board'){const t=e.data.targetBoardId;if(t&&t!=='root')removeBoard(t)}
 drop('el',id);all('conn').filter(c=>c.fromId===id||c.toId===id).forEach(c=>drop('conn',c.id));
}
function removeBoard(id){elsOn(id).forEach(e=>removeEl(e.id));drop('board',id)}
function removeSel(){
 if(!sel.size)return;blurNow();mark();
 for(const id of sel)getC(id)?drop('conn',id):removeEl(id);
 sel.clear();editing=null;commit();toast('Deleted. Undo brings it back.');
}
function cloneEl(e,dx,dy,parentId){
 const c=JSON.parse(JSON.stringify(e));c.id=uid('x');c.x+=dx;c.y+=dy;c.parentId=parentId;c.z=topZ();
 if(c.type==='board'){const src=getB(c.data.targetBoardId),b=put('board',{id:uid('bd'),parentId:board,title:(src?.title||'Board')+' copy'});
  elsOn(c.data.targetBoardId).filter(x=>!x.parentId).forEach(x=>{const y=cloneEl(x,0,0,undefined);y.board=b.id;kids(y.id).forEach(k=>k.board=b.id);all('board').filter(s=>s.id===y.data.targetBoardId).forEach(s=>s.parentId=b.id)});
  c.data.targetBoardId=b.id}
 put('el',c);kids(e.id).forEach(k=>cloneEl(k,0,0,c.id));return c;
}
function duplicate(){
 const src=[...sel].map(getE).filter(e=>e&&!sel.has(e.parentId));if(!src.length)return;
 mark();sel=new Set(src.map(e=>cloneEl(e,24,24,e.parentId).id));commit();
}
function clipItem(type,data){return put('inbox',{id:uid('in'),type,data:defaults(type,data),at:Date.now()})}
function capture(text){
 text=text.trim();if(!text)return;mark();
 /^https?:\/\/\S+$/i.test(text)?clipItem('link',clip(text)):clipItem('note',{content:text});
 commit();
}
function placeInbox(id,x,y,parentId){
 const i=D['i-'+id]?.v;if(!i)return;mark();
 const e=create(i.type,x,y,JSON.parse(JSON.stringify(i.data)));
 if(parentId&&e.type!=='column'&&getE(parentId)){e.parentId=parentId;e.y=y}
 drop('inbox',id);sel=new Set([e.id]);commit();
}
function toInbox(){
 const list=[...sel].map(getE).filter(e=>e&&!['column','board'].includes(e.type));
 if(!list.length){toast('Columns and boards stay on the canvas.');return}
 mark();list.forEach(e=>{put('inbox',{id:uid('in'),type:e.type,data:e.data,at:Date.now()});removeEl(e.id)});sel.clear();commit();
}
function center(){const r=$('view').getBoundingClientRect();const p=toWorld(r.left+r.width/2,r.top+r.height/2);return {x:p.x-120,y:p.y-80}}

/* ---------- pictures ---------- */
let fileFor=null,fileAt=null;
async function shrink(file){
 if(file.type==='image/gif'||file.type==='image/svg+xml')return file;
 const bmp=await createImageBitmap(file),max=assets?1800:900,k=Math.min(1,max/Math.max(bmp.width,bmp.height));
 const c=document.createElement('canvas');c.width=Math.round(bmp.width*k);c.height=Math.round(bmp.height*k);
 c.getContext('2d').drawImage(bmp,0,0,c.width,c.height);
 return new Promise(res=>c.toBlob(b=>res(b&&b.size<file.size?b:file),'image/webp',.85));
}
async function addPicture(file,id,x,y){
 if(!file||!/^image\//.test(file.type))return;
 if(col&&!assets){toast('Picture upload is not available in this view.');return}
 toast('Adding picture…');
 try{
  const blob=await shrink(file);let data;
  if(assets)data={asset:(await assets.upload(blob)).id};
  else data={imageUrl:await new Promise(res=>{const r=new FileReader;r.onload=()=>res(r.result);r.readAsDataURL(blob)})};
  mark();let e=id&&getE(id);
  if(e)Object.assign(e.data,data);else{e=create('image',x,y,data);sel=new Set([e.id])}
  commit();$('toast').hidden=true;
 }catch(err){toast('Picture not added: '+(err.message||'upload failed'))}
}

/* ---------- tools ---------- */
const TOOLS=[['select','mouse-pointer-2','Select','v'],['text','type','Text','t'],['note','sticky-note','Note','n'],['column','columns-3','Column','c'],['image','image','Image','i'],['link','link','Link','l'],['connector','spline','Connect','o'],['board','layout-dashboard','Board','b'],['checklist','list-checks','List','k'],['color','palette','Colour','s']];
$('dock').innerHTML=TOOLS.map(t=>'<button data-t="'+t[0]+'" title="'+t[2]+' ('+t[3].toUpperCase()+')">'+ic(t[1])+t[2]+'</button>').join('');
function setTool(t){
 tool=t;pending=null;
 document.querySelectorAll('#dock button').forEach(b=>b.classList.toggle('on',b.dataset.t===t));
 $('view').classList.toggle('place',t!=='select');
 if(t==='connector'){sel.clear();highlight();toast('Click one card, then another.')}
 drawWires();
}
function place(t,x,y,parentId){
 let e;
 if(t==='text')e=add('note',x,y,{color:'bare'});else e=add(t,x,y);
 if(parentId&&t!=='column'){e.parentId=parentId;e.y=1e6;if(miniOf(e)){blurNow();setTool('select');openDetails(e.id,true);scheduleSave();return e}commit()}
 setTool('select');return e;
}

/* ---------- pointer interactions ---------- */
const view=$('view'),pointers=new Map();
let drag=null,space=false,lastTap={};
const columnAt=(cx,cy,skip)=>{for(const el of document.elementsFromPoint(cx,cy)){const c=el.closest?.('.card.column');if(c&&!skip.has(c.dataset.id))return c.dataset.id}return null};
function blurNow(){const a=document.activeElement;if(a&&a!==document.body&&/INPUT|TEXTAREA|SELECT/.test(a.tagName))a.blur()}

// on touch, the tap that places a card also clicks whatever appears under the finger: swallow that click
let justPlaced=false;
addEventListener('pointerdown',()=>{justPlaced=false},true);
view.addEventListener('click',ev=>{if(justPlaced){justPlaced=false;ev.stopPropagation();ev.preventDefault()}},true);
view.addEventListener('pointerdown',ev=>{
 if(ev.target.closest('#dock,#props,#details,#crumbs,#empty'))return;
 pointers.set(ev.pointerId,{x:ev.clientX,y:ev.clientY});
 if(pointers.size===2){clearTimeout(holdT);document.querySelectorAll('.lift').forEach(n=>n.classList.remove('lift'));const [a,b]=[...pointers.values()];if(drag?.kind==='move'&&drag.moved)finish(ev);drag={kind:'pinch',d:Math.hypot(a.x-b.x,a.y-b.y),mx:(a.x+b.x)/2,my:(a.y+b.y)/2};ev.preventDefault();return}
 const t=ev.target,card=t.closest('.card'),wire=t.closest('[data-c]');
 const start={sx:ev.clientX,sy:ev.clientY,moved:false,pid:ev.pointerId};
 if(ev.button===1||space){ev.preventDefault();drag={...start,kind:'pan',cx:cam.x,cy:cam.y};return}
 if(ev.button!==0)return;
 if(tool==='connector'){
  ev.preventDefault();blurNow();
  if(!card){pending=null;drawWires();return}
  const id=card.dataset.id;
  if(pending&&pending.from!==id){connect(pending.from,id);pending=null;drawWires();return}
  const p=toWorld(ev.clientX,ev.clientY);pending={from:id,x:p.x,y:p.y};drag={...start,kind:'wire'};drawWires();return;
 }
 if(tool!=='select'){
  ev.preventDefault();blurNow();const p=toWorld(ev.clientX,ev.clientY);
  place(tool,p.x-20,p.y-16,columnAt(ev.clientX,ev.clientY,new Set));pointers.delete(ev.pointerId);justPlaced=true;return;
 }
 const touch=ev.pointerType==='touch';
 if(wire){ev.preventDefault();blurNow();sel=new Set([wire.dataset.c]);renderBoard();if(touch)drag={...start,kind:'pan',cx:cam.x,cy:cam.y};return}
 if(card){
  const id=card.dataset.id;
  if(t.classList.contains('rz')){ev.preventDefault();blurNow();mark();const e=getE(id);const n=nodes.get(id);drag={...start,kind:'resize',id,r:t.dataset.r,x:e.x,y:e.y,w:n.offsetWidth,h:n.offsetHeight,ph:e.ph,picH:picOf(n)?.offsetHeight};return}
  const field=t.closest('input,textarea,select'),control=t.closest('button,a,input[type=checkbox]');
  // on touch a swipe always scrolls the board, wherever it starts; only press-and-hold picks a card up
  if(touch){
   if(field&&field===document.activeElement&&field.tagName!=='SELECT')return; // typing in it already
   const hold={...start,kind:'hold',id,cx:cam.x,cy:cam.y,control:!!(control||field?.tagName==='SELECT'),field:field&&field.tagName!=='SELECT'&&{f:field.dataset.f,i:field.closest('[data-i]')?.dataset.i},wasOnly:sel.size===1&&sel.has(id)};
   if(!control&&field?.tagName!=='SELECT'){ev.preventDefault();blurNow();holdT=setTimeout(()=>pickUp(hold),400)}
   drag=hold;return;
  }
  if(control)return; // no selection here: the panel could open over the button mid-click
  if(field&&sel.has(id)&&sel.size===1)return;
  if(field&&field.tagName==='SELECT'){sel=new Set([id]);highlight();return}
  if(ev.shiftKey||ev.metaKey||ev.ctrlKey){ev.preventDefault();sel.has(id)?sel.delete(id):sel.add(id);highlight();return}
  ev.preventDefault();blurNow();
  const wasOnly=sel.size===1&&sel.has(id);
  if(!sel.has(id)){sel=new Set([id]);if(editing&&editing!==id)editing=null;highlight()}
  drag={...start,kind:'move',id,field:field&&{f:field.dataset.f,i:field.closest('[data-i]')?.dataset.i},wasOnly};
  return;
 }
 blurNow();editing=null;
 if(!ev.shiftKey)sel.clear();
 renderBoard();
 drag=ev.pointerType==='touch'?{...start,kind:'pan',cx:cam.x,cy:cam.y}:{...start,kind:'marquee',base:new Set(sel)};
});
let holdT=0;
function pickUp(d){
 if(drag!==d||d.kind!=='hold')return;
 if(!sel.has(d.id)){sel=new Set([d.id]);if(editing&&editing!==d.id)editing=null;highlight()}
 Object.assign(d,{kind:'move',held:true,field:null,wasOnly:false});
 nodes.get(d.id)?.classList.add('lift');navigator.vibrate?.(12);
}
function highlight(){nodes.forEach((n,id)=>n.classList.toggle('sel',sel.has(id)));drawWires();renderProps()}

const clearDrop=()=>document.querySelectorAll('.drop').forEach(n=>n.classList.remove('drop'));
function beginMove(){
 mark();document.body.classList.add('moving');
 const ids=[...sel].filter(id=>{const e=getE(id);return e&&!sel.has(e.parentId)});
 drag.items=ids.map(id=>({id,r:rect(id)})).filter(o=>o.r);
 for(const o of drag.items){
  const e=getE(o.id),n=nodes.get(o.id);
  e.parentId=undefined;e.x=o.r.x;e.y=o.r.y;o.x=e.x;o.y=e.y;if(!n._mini)e.w=Math.round(o.r.w);e.z=topZ();
  $('world').appendChild(n);n.style.left=e.x+'px';n.style.top=e.y+'px';n.style.width=o.r.w+'px';n.style.zIndex=4000;n.classList.add('lift');
 }
 drag.moving=new Set(drag.items.map(o=>o.id));
 drag.others=elsOn(board).filter(e=>!e.parentId&&!drag.moving.has(e.id)).map(e=>rect(e.id)).filter(Boolean);
}
function align(dx,dy){
 document.querySelectorAll('.guide').forEach(g=>g.remove());
 if(!drag.items.length)return [dx,dy];
 const x1=Math.min(...drag.items.map(o=>o.x))+dx,y1=Math.min(...drag.items.map(o=>o.y))+dy;
 const x2=Math.max(...drag.items.map(o=>o.x+o.r.w))+dx,y2=Math.max(...drag.items.map(o=>o.y+o.r.h))+dy;
 if(snapOn){dx+=snap(x1)-x1;dy+=snap(y1)-y1}
 const tol=6/cam.z;let bx=null,by=null;
 for(const r of drag.others){
  for(const a of [x1,(x1+x2)/2,x2])for(const b of [r.x,r.x+r.w/2,r.x+r.w])if(Math.abs(a-b)<tol&&(!bx||Math.abs(a-b)<Math.abs(bx.d)))bx={d:b-a,at:b,r};
  for(const a of [y1,(y1+y2)/2,y2])for(const b of [r.y,r.y+r.h/2,r.y+r.h])if(Math.abs(a-b)<tol&&(!by||Math.abs(a-b)<Math.abs(by.d)))by={d:b-a,at:b,r};
 }
 const line=css=>{const g=document.createElement('div');g.className='guide';g.style.cssText=css;$('world').appendChild(g)};
 if(bx){dx=drag.dx0+bx.d;const t=Math.min(y1,bx.r.y),b=Math.max(y2,bx.r.y+bx.r.h);line('left:'+bx.at+'px;top:'+t+'px;width:'+1/cam.z+'px;height:'+(b-t)+'px')}
 if(by){dy=drag.dy0+by.d;const l=Math.min(x1,by.r.x),r=Math.max(x2,by.r.x+by.r.w);line('top:'+by.at+'px;left:'+l+'px;height:'+1/cam.z+'px;width:'+(r-l)+'px')}
 return [dx,dy];
}
addEventListener('pointermove',ev=>{
 if(pointers.has(ev.pointerId))pointers.set(ev.pointerId,{x:ev.clientX,y:ev.clientY});
 if(pending&&!drag){const p=toWorld(ev.clientX,ev.clientY);pending.x=p.x;pending.y=p.y;drawWires()}
 if(!drag)return;
 if(drag.kind==='pinch'){
  if(pointers.size<2)return;const [a,b]=[...pointers.values()],d=Math.hypot(a.x-b.x,a.y-b.y),mx=(a.x+b.x)/2,my=(a.y+b.y)/2;
  cam.x+=mx-drag.mx;cam.y+=my-drag.my;zoomAt(cam.z*d/(drag.d||d),mx,my);Object.assign(drag,{d,mx,my});return;
 }
 if(ev.pointerId!==drag.pid)return;
 const ox=ev.clientX-drag.sx,oy=ev.clientY-drag.sy;
 if(!drag.moved&&Math.hypot(ox,oy)<(drag.kind==='hold'?8:4))return;
 if(drag.kind==='hold'){clearTimeout(holdT);drag.kind='pan';drag.swipe=true}
 if(!drag.moved){drag.moved=true;if(drag.kind==='move')beginMove()}
 if(drag.kind==='pan'){cam.x=drag.cx+ox;cam.y=drag.cy+oy;renderCam()}
 else if(drag.kind==='wire'){const p=toWorld(ev.clientX,ev.clientY);pending.x=p.x;pending.y=p.y;drawWires()}
 else if(drag.kind==='resize')resize(ox,oy);
 else if(drag.kind==='marquee'){
  const v=view.getBoundingClientRect(),l=Math.min(drag.sx,ev.clientX),t=Math.min(drag.sy,ev.clientY),r=Math.max(drag.sx,ev.clientX),b=Math.max(drag.sy,ev.clientY);
  Object.assign($('marquee').style,{left:l-v.left+'px',top:t-v.top+'px',width:r-l+'px',height:b-t+'px'});$('marquee').hidden=false;
  sel=new Set(drag.base);
  elsOn(board).filter(e=>!e.parentId).forEach(e=>{const q=nodes.get(e.id)?.getBoundingClientRect();if(q&&q.left<r&&q.right>l&&q.top<b&&q.bottom>t)sel.add(e.id)});
  highlight();
 }
 else if(drag.kind==='move'){
  let dx=ox/cam.z,dy=oy/cam.z;drag.dx0=dx;drag.dy0=dy;[dx,dy]=align(dx,dy);
  for(const o of drag.items){const e=getE(o.id);e.x=o.x+dx;e.y=o.y+dy;const n=nodes.get(o.id);n.style.left=e.x+'px';n.style.top=e.y+'px'}
  clearDrop();
  const ids=drag.items.map(o=>o.id),into=boardAt(ev.clientX,ev.clientY,drag.moving),ok=into&&canMove(ids,into.id);
  drag.to=ok?into.id:null;drag.col=null;if(ok)into.el.classList.add('drop');
  for(const o of drag.items)nodes.get(o.id).classList.toggle('into',!!ok);
  if(ok)document.querySelectorAll('.guide').forEach(g=>g.remove());
  else if(drag.items.every(o=>getE(o.id).type!=='column')){const c=columnAt(ev.clientX,ev.clientY,drag.moving);drag.col=c;if(c)nodes.get(c).classList.add('drop')}
  drawWires();
 }
});
function finish(ev){
 const d=drag;drag=null;clearTimeout(holdT);$('marquee').hidden=true;document.querySelectorAll('.guide').forEach(g=>g.remove());
 document.body.classList.remove('moving');
 if(!d)return;
 if(d.swipe){justPlaced=true;return} // the swipe must not also press what it started on
 if(d.kind==='hold'){ // a plain tap: select, as a click does
  if(ev.type!=='pointerup'||d.control)return;
  if(!sel.has(d.id)){sel=new Set([d.id]);if(editing&&editing!==d.id)editing=null;highlight()}
  d.kind='move';
 }
 if(d.held&&!d.moved){nodes.get(d.id)?.classList.remove('lift');lastTap={};renderBoard();return}
 if(d.kind==='move'){
  if(d.moved){
   d.items.forEach(o=>nodes.get(o.id)?.classList.remove('into'));
   if(d.to&&ev.type==='pointerup'){d.items.forEach(o=>nodes.get(o.id)?.classList.remove('lift'));clearDrop();moveTo(d.items.map(o=>o.id),d.to);return}
   const col=d.col&&getE(d.col);
   const ordered=[...d.items].sort((a,b)=>getE(a.id).y-getE(b.id).y||getE(a.id).x-getE(b.id).x);
   if(col){
    // order inside the column follows where the card was released
    const rest=kids(col.id),at=toWorld(ev.clientX,ev.clientY),grid=col.data.layout==='grid';
    let i=rest.findIndex(k=>{const r=rect(k.id);return r&&(grid?at.y<r.y-4||at.y<r.y+r.h+4&&at.x<r.x+r.w/2:at.y<r.y+r.h/2)});if(i<0)i=rest.length;
    rest.splice(i,0,...ordered.map(o=>getE(o.id)));rest.forEach((e,n)=>{e.parentId=col.id;e.y=n})
   }else ordered.forEach(o=>{const e=getE(o.id);e.x=Math.round(e.x);e.y=Math.round(e.y)});
   d.items.forEach(o=>nodes.get(o.id)?.classList.remove('lift'));
   clearDrop();
   commit();
  }else{
   const e=getE(d.id);if(!e)return;
   const small=miniOf(e),twice=lastTap.id===d.id&&Date.now()-lastTap.t<450;lastTap={id:d.id,t:Date.now()};
   if(twice&&!d.field&&hasDetails(e)&&(small?e.type!=='board':!['note','board'].includes(e.type))){openDetails(e.id);return}
   if(e.type==='note'&&d.wasOnly&&!small){editing=e.id;renderBoard();const t=nodes.get(e.id).querySelector('textarea');if(t){t.focus();t.setSelectionRange(t.value.length,t.value.length)}}
   else{sel=new Set([d.id]);renderBoard();
    if(d.field){const n=nodes.get(d.id);(d.field.i?n.querySelector('[data-i="'+d.field.i+'"] [data-f=item]'):n.querySelector('[data-f="'+d.field.f+'"]'))?.focus()}}
  }
 }else if(d.kind==='resize'){commit()}
 else if(d.kind==='wire'){
  const c=document.elementsFromPoint(ev.clientX,ev.clientY).map(e=>e.closest?.('.card')).find(Boolean);
  if(pending&&c&&c.dataset.id!==pending.from){connect(pending.from,c.dataset.id);pending=null}
  drawWires();
 }else if(d.kind==='marquee'){renderBoard()}
}
function release(ev){pointers.delete(ev.pointerId);if(drag&&(drag.kind==='pinch'?pointers.size<2:drag.pid===ev.pointerId))finish(ev)}
addEventListener('pointerup',release);addEventListener('pointercancel',release);
view.addEventListener('contextmenu',ev=>{if(drag?.kind==='hold'||drag?.held)ev.preventDefault()});
view.addEventListener('dblclick',ev=>{
 if(ev.target.closest('#dock,#props,#details,#crumbs,#empty'))return;
 const card=ev.target.closest('.card');
 if(!card&&tool==='select'){const p=toWorld(ev.clientX,ev.clientY);add('note',p.x-20,p.y-16);return}
 const e=card&&getE(card.dataset.id);
 if(e?.type==='note'&&!miniOf(e)&&editing!==e.id){editing=e.id;renderBoard();nodes.get(e.id).querySelector('textarea')?.focus()}
 if(e?.type==='board'&&!ev.target.closest('input'))go(e.data.targetBoardId);
});
view.addEventListener('wheel',ev=>{
 if(ev.target.closest('#dock,#props,#details'))return;
 ev.preventDefault();const k=ev.deltaMode?30:1;
 if(ev.ctrlKey||ev.metaKey)zoomAt(cam.z*Math.exp(-ev.deltaY*k*.008),ev.clientX,ev.clientY);
 else{cam.x-=(ev.shiftKey&&!ev.deltaX?ev.deltaY:ev.deltaX)*k;cam.y-=(ev.shiftKey&&!ev.deltaX?0:ev.deltaY)*k;renderCam()}
},{passive:false});
view.addEventListener('scroll',()=>{view.scrollLeft=0;view.scrollTop=0});

/* ---------- editing inside cards ---------- */
$('world').addEventListener('focusin',ev=>{if(ev.target.matches('input[type=text],textarea'))mark()});
$('world').addEventListener('input',ev=>{
 const t=ev.target,card=t.closest('.card'),e=card&&getE(card.dataset.id),f=t.dataset.f;
 if(!e||!f||t.tagName==='SELECT')return;
 if(t.classList.contains('t')&&t.value.includes('\n'))t.value=t.value.replace(/\s*\n\s*/g,' ');
 if(f==='item'){const i=e.data.items.find(i=>i.id===t.closest('[data-i]').dataset.i);if(i)i.text=t.value}
 else if(f==='btitle'){const b=getB(e.data.targetBoardId);if(b){b.title=t.value;renderChrome()}}
 else if(f!=='url'){e.data[f]=t.value;if(f==='price'){delete e.data.source;updateSums()}}
 if(t.tagName==='TEXTAREA')grow(t);
 drawWires();scheduleSave();
});
function setUrl(e,t){
 let u=t.value.trim();if(!u&&!e.data.url)return;if(u&&!/^[a-z]+:/i.test(u))u='https://'+u;
 if(u&&!safeUrl(u)){toast('That is not a web address.');return}
 mark();e.data.url=u;delete e.data.urlAI;if(u){const c=clip(u);e.data.title||=c.title;e.data.store||=c.store}t.blur();commit();
}
function updateSums(){elsOn(board).filter(c=>c.type==='column').forEach(c=>{const s=nodes.get(c.id)?.querySelector('.sum span'),t=totals(kids(c.id));if(s)s.textContent=t?t+' total':''})}
$('world').addEventListener('change',ev=>{
 const t=ev.target,card=t.closest('.card'),e=card&&getE(card.dataset.id);if(!e)return;
 if(t.type==='checkbox'){mark();const i=e.data.items.find(i=>i.id===t.closest('[data-i]').dataset.i);if(i)i.done=t.checked;commit()}
 else if(t.dataset.f==='status'){mark();e.data.status=t.value;t.blur();commit()}
 else if(t.dataset.f==='url')setUrl(e,t);
});
$('world').addEventListener('focusout',ev=>{
 if(ev.target.dataset.f==='content'&&editing){const id=editing;setTimeout(()=>{if(editing===id&&!nodes.get(id)?.contains(document.activeElement)){editing=null;commit()}},0)}
 else if(ev.target.matches('input[type=text],textarea.t'))setTimeout(()=>{if(!/INPUT|TEXTAREA/.test(document.activeElement?.tagName))commit()},0);
});
$('world').addEventListener('keydown',ev=>{
 if(ev.key==='Escape'){ev.target.blur();ev.stopPropagation();return}
 if(ev.key!=='Enter'||ev.isComposing||!ev.target.matches('input,textarea.t'))return;ev.preventDefault();
 const row=ev.target.closest('[data-i]'),card=ev.target.closest('.card');
 if(row){ev.preventDefault();addItem(card.dataset.id,row.dataset.i)}else ev.target.blur();
});
function addItem(id,after){
 const e=getE(id);mark();blurNow();
 const it={id:uid('t'),text:'',done:false},i=e.data.items.findIndex(x=>x.id===after);
 e.data.items.splice(i<0?e.data.items.length:i+1,0,it);commit();
 nodes.get(id).querySelector('[data-i="'+it.id+'"] [data-f=item]').focus();
}
$('world').addEventListener('click',ev=>{
 const a=ev.target.closest('[data-a]');if(!a||tool!=='select')return;
 const id=a.closest('.card').dataset.id,e=getE(id);
 if(a.dataset.a==='layout'){mark();const v=a.dataset.v;if(v==='large')delete e.data.layout;else e.data.layout=v;editing=null;commit()}
 if(a.dataset.a==='open')go(e.data.targetBoardId);
 if(a.dataset.a==='additem')addItem(id);
 if(a.dataset.a==='rmitem'){mark();e.data.items=e.data.items.filter(i=>i.id!==a.closest('[data-i]').dataset.i);blurNow();commit()}
 if(a.dataset.a==='upload'){fileFor=id;$('file').click()}
 if(a.dataset.a==='zoom')zoomPhoto(e)
});
function zoomPhoto(e){$('modal').innerHTML='<img alt="" src="'+esc(imgSrc(e.data))+'"><div>'+esc(e.data.title||'')+'</div><button class="btn" style="color:var(--ink)">Close</button>';$('modal').hidden=false;$('modal').querySelector('button').focus()}
$('modal').onclick=()=>$('modal').hidden=true;

/* ---------- details panel ---------- */
let detail=false,camWas=null;
const drafting=new Set,hasDetails=e=>e.type!=='column';
const KIND={note:'Note',link:'Product link',image:'Image',checklist:'Checklist',column:'Column',board:'Board',color:'Colour swatch'};
const detailSig=e=>JSON.stringify([looking.has(e.id),e,getB(e.data.targetBoardId)?.title,canSearch,!!sample,drafting.has(e.id)]);
// a panel that opens under a finger must not catch the rest of that tap
function arm(p){p.style.pointerEvents='none';setTimeout(()=>p.style.pointerEvents='',350)}
function openDetails(id,focus){
 const e=getE(id);if(!e||!hasDetails(e))return;
 blurNow();editing=null;sel=new Set([id]);const fresh=!detail;detail=true;renderChrome();renderBoard();
 const p=$('details');if(fresh)arm(p);
 // if the panel covers the card, slide the board just enough to keep it in view
 const n=nodes.get(id)?.getBoundingClientRect(),v=view.getBoundingClientRect(),d=p.getBoundingClientRect();
 if(fresh&&n){
  const sheet=d.width>v.width*.8,by=sheet?Math.min(n.bottom-d.top+12,n.top-v.top-52):Math.min(n.right-d.left+16,n.left-v.left-16);
  if(by>0){const was={...cam};sheet?cam.y-=by:cam.x-=by;renderCam();camWas={was,now:{...cam},board}}
 }
 if(focus)$('dbody').querySelector('[data-f]')?.focus({preventScroll:true});
}
function closeDetails(){detail=false;blurNow();renderBoard()}
function renderDetails(force){
 const p=$('details'),box=$('dbody'),e=detail&&sel.size===1&&getE([...sel][0]);
 if(!e||!hasDetails(e)){
  detail=false;p.hidden=true;p._id=null;
  if(camWas&&camWas.board===board&&!drag&&['x','y','z'].every(k=>cam[k]===camWas.now[k])){cam=camWas.was;renderCam()}
  camWas=null;return;
 }
 p.hidden=false;
 const a=document.activeElement,same=p._id===e.id,typing=same&&box.contains(a)&&/INPUT|TEXTAREA|SELECT/.test(a.tagName)&&a.type!=='checkbox';
 const sig=detailSig(e);if(same&&(box._sig===sig||typing&&!force))return;
 const keep=typing&&{f:a.dataset.f,i:a.closest('[data-i]')?.dataset.i,s:a.selectionStart,e:a.selectionEnd},top=same?box.scrollTop:0;
 const d=e.data,s=imgSrc(d),u=safeUrl(d.url),busy=drafting.has(e.id),b=e.type==='board';
 const area=(f,v,name,ph)=>'<textarea class="t" rows="1" id="d-'+f+'" data-f="'+f+'" placeholder="'+ph+'">'+esc(v)+'</textarea>';
 p.querySelector('.dh span').textContent=KIND[e.type];
 let h='';
 if(s)h+='<button class="photo" data-d="zoom" aria-label="See the photo larger"><img src="'+esc(s)+'" alt="'+esc(d.title||'')+'"></button>';
 if(e.type==='color')h+='<div class="chip" style="background:'+hexOk(d.color)+'"></div>';
 if(e.type==='note')h+='<label for="d-content">Text</label>'+area('content',d.content,'Text','# Heading, **bold**, - list');
 else h+='<textarea class="t dt" rows="1" data-f="title" aria-label="Title" placeholder="Add a title">'+esc(b?getB(d.targetBoardId)?.title:d.title)+'</textarea>';
 const st='<div><label for="d-status">Status</label><select id="d-status" data-f="status">'+statusOpts(d.status)+'</select></div>';
 const shop=['link','image'].includes(e.type);
 h+=shop?'<div class="two">'+st+'<div><label for="d-price">Price</label><input type="text" id="d-price" data-f="price" value="'+esc(d.price)+'" placeholder="No price"></div></div>'+foundNote(d,'hint','price'):st;
 if(e.type==='checklist')h+='<div class="lb"><span>Items</span></div>'+(d.items||[]).map(i=>'<div class="it" data-i="'+esc(i.id)+'"><input type="checkbox" aria-label="Done" '+(i.done?'checked':'')+'><input type="text" data-f="item" aria-label="Item" value="'+esc(i.text)+'"><button class="ib" data-d="rmitem" aria-label="Remove item">'+ic('x')+'</button></div>').join('')+'<div class="pr"><button class="btn" data-d="additem">'+ic('plus')+'Add item</button></div>';
 if(e.type!=='note'){
  h+='<div class="lb"><label for="d-desc">Description</label>'+(sample?'<button class="btn" data-d="draft"'+(busy?' disabled':'')+'>'+ic('sparkles')+(busy?'Writing…':d.desc?'Write again':'Write with Claude')+'</button>':'')+'</div>'+area('desc',d.desc,'Description','What it is, in a sentence or two');
  if(d.descAI)h+='<div class="hint" data-h="desc">Written by Claude. Check it, and edit it as you like.</div>';
  h+='<label for="d-memo">Your notes</label>'+area('memo',d.memo,'Your notes','Anything you want to remember');
 }
 if(shop)h+='<label for="d-url">Link</label><input type="text" id="d-url" data-f="url" inputmode="url" value="'+esc(d.url)+'" placeholder="Paste the web address">';
 const acts=(u?'<a class="btn" href="'+esc(u)+'" target="_blank" rel="noopener">'+ic('external-link')+'Visit</a>':'')+(['link','image'].includes(e.type)?'<button class="btn" data-d="upload">'+ic('image')+(s?'Change photo':'Add photo')+'</button>':'')+(b?'<button class="btn" data-d="open">Open board</button>':'');
 if(acts)h+='<div class="pr">'+acts+'</div>';
 // shop pictures can't be loaded from here, so make copying one over quick
 if(shop&&!s)h+='<label>Photo from the shop page</label><div class="paste" data-paste contenteditable="true" role="textbox" aria-label="Paste a picture here"></div><div class="hint">'+(u?'Open it with Visit, copy':'Copy')+' the picture there, then paste it here. A saved picture or screenshot works with Add photo.</div>';
 box.innerHTML=h;box._sig=sig;p._id=e.id;fitText(box);box.scrollTop=top;
 if(keep){const f=box.querySelector((keep.i?'[data-i="'+keep.i+'"] ':'')+'[data-f="'+keep.f+'"]');if(f){f.focus({preventScroll:true});try{f.setSelectionRange(keep.s,keep.e)}catch(x){}}}
}
const inDetail=()=>detail&&getE($('details')._id);
function showEdit(e){ // the board follows while you type in the panel
 if(e.type==='board')renderChrome();
 const n=node(e);fitText(n);updateSums();drawWires();$('dbody')._sig=detailSig(e);scheduleSave();
}
$('details').querySelector('.dh button').onclick=closeDetails;
$('dbody').addEventListener('paste',ev=>{
 if(!ev.target.closest('[data-paste]'))return;ev.preventDefault();ev.stopPropagation();
 const e=inDetail(),f=[...ev.clipboardData.files].find(f=>/^image\//.test(f.type));
 if(f&&e){ev.target.blur();addPicture(f,e.id)}else toast('That was not a picture. Copy the picture itself, not its address.');
});
$('dbody').addEventListener('beforeinput',ev=>{if(ev.target.closest('[data-paste]')&&ev.inputType!=='insertFromPaste')ev.preventDefault()});
$('dbody').addEventListener('drop',ev=>{if(ev.target.closest('[data-paste]'))ev.preventDefault()});
$('dbody').addEventListener('focusin',ev=>{if(ev.target.matches('input[type=text],textarea'))mark()});
$('dbody').addEventListener('input',ev=>{
 const t=ev.target,f=t.dataset.f,e=inDetail();if(!e||!f||f==='url'||t.tagName==='SELECT')return;
 if(f==='title'&&t.value.includes('\n'))t.value=t.value.replace(/\s*\n\s*/g,' ');
 const hint=k=>$('dbody').querySelector('[data-h='+k+']')?.remove();
 if(f==='item'){const i=e.data.items.find(i=>i.id===t.closest('[data-i]').dataset.i);if(i)i.text=t.value}
 else if(f==='title'&&e.type==='board'){const b=getB(e.data.targetBoardId);if(b)b.title=t.value}
 else{e.data[f]=t.value;if(f==='price'){delete e.data.source;hint('price')}if(f==='desc'){delete e.data.descAI;hint('desc')}}
 if(t.tagName==='TEXTAREA')grow(t);
 showEdit(e);
});
$('dbody').addEventListener('change',ev=>{
 const t=ev.target,e=inDetail();if(!e)return;
 if(t.type==='checkbox'){mark();const i=e.data.items.find(i=>i.id===t.closest('[data-i]').dataset.i);if(i)i.done=t.checked;commit()}
 else if(t.dataset.f==='status'){mark();e.data.status=t.value;t.blur();commit()}
 else if(t.dataset.f==='url')setUrl(e,t);
});
function addDetailItem(e,after){
 mark();const it={id:uid('t'),text:'',done:false},i=e.data.items.findIndex(x=>x.id===after);
 e.data.items.splice(i<0?e.data.items.length:i+1,0,it);commit();renderDetails(true);$('dbody').querySelector('[data-i="'+it.id+'"] [data-f=item]')?.focus();
}
$('details').addEventListener('keydown',ev=>{
 if(ev.key==='Escape'){ev.stopPropagation();closeDetails();return}
 if(ev.key!=='Enter'||ev.isComposing||!ev.target.matches('input[type=text],textarea.dt'))return;
 ev.preventDefault();const row=ev.target.closest('[data-i]');row?addDetailItem(inDetail(),row.dataset.i):ev.target.blur();
});
$('dbody').addEventListener('click',ev=>{
 const b=ev.target.closest('[data-d]'),e=inDetail();if(!b||!e)return;const k=b.dataset.d;
 if(k==='zoom')zoomPhoto(e);
 if(k==='upload'){fileFor=e.id;$('file').click()}
 if(k==='open')go(e.data.targetBoardId);
 if(k==='additem')addDetailItem(e);
 if(k==='rmitem'){mark();const id=b.closest('[data-i]').dataset.i;e.data.items=e.data.items.filter(i=>i.id!==id);commit()}
});
/* ---------- properties panel ---------- */
function renderProps(){
 const p=$('props');
 renderDetails();if(detail){p.hidden=true;return}
 if(p.contains(document.activeElement)&&/INPUT|SELECT/.test(document.activeElement.tagName))return;
 const ids=[...sel].filter(id=>getE(id)||getC(id));
 if(!ids.length||drag?.kind==='move'){p.hidden=true;return}
 if(p.hidden)arm(p);
 p.hidden=false;
 const opt=(list,v)=>list.map(s=>'<option value="'+s[0]+'"'+(s[0]===v?' selected':'')+'>'+s[1]+'</option>').join('');
 const del='<button class="btn" data-p="del">'+ic('trash-2')+'Delete</button>';
 const c=ids.length===1&&getC(ids[0]);
 if(c){p.innerHTML='<h2>Connector</h2><label for="pl">Label</label><input type="text" id="pl" data-k="label" value="'+esc(c.label)+'"><label>Path</label><select data-k="shape">'+opt([['curve','Curve'],['straight','Straight'],['elbow','Right-angled']],c.shape)+'</select><label>Line</label><select data-k="lineStyle">'+opt([['solid','Solid'],['dashed','Dashed']],c.lineStyle)+'</select><label>End</label><select data-k="arrow">'+opt([['yes','Arrow'],['no','Plain']],c.arrow===false?'no':'yes')+'</select><div class="pr">'+del+'</div>';return}
 const es=ids.map(getE).filter(Boolean),e=es[0],one=es.length===1,d=e.data;
 let h='<h2>'+(one?KIND[e.type]:es.length+' cards')+'</h2>';
 if(one&&hasDetails(e))h+='<button class="btn wide" data-p="details">'+ic('panel-right')+'Details</button>';
 const top=es.filter(x=>!sel.has(x.parentId)).map(x=>x.id),rows=[];
 const walk=(b,n)=>{if(n>20)return;rows.push('<option value="'+esc(b.id)+'"'+(b.id===board||!canMove(top,b.id)?' disabled':'')+'>'+'\u2003'.repeat(n)+esc(b.title||'Untitled')+(b.id===board?' (this board)':'')+'</option>');all('board').filter(c=>c.parentId===b.id).forEach(c=>walk(c,n+1))};
 all('board').filter(b=>!b.parentId).forEach(b=>walk(b,0));
 if(rows.length>1)h+='<select data-k="moveto" class="moveto" aria-label="Move to another board"><option value="">Move to…</option>'+rows.join('')+'</select>';
 if(es.every(x=>x.type==='note'))h+='<div class="dots">'+Object.entries({...NOTE_COLORS,bare:'transparent'}).map(([k,v])=>'<button data-color="'+k+'" style="background:'+v+'" class="'+(d.color===k?'on':'')+'" aria-label="'+(k==='bare'?'No background':k)+'" title="'+(k==='bare'?'No background':k)+'"></button>').join('')+'</div><div class="pr"><button class="btn" data-p="bold"><b>Bold</b></button><button class="btn" data-p="italic"><i>Italic</i></button></div>';
 if(one&&e.type==='color')h+='<input type="color" data-k="color" value="'+hexOk(d.color)+'" aria-label="Pick colour"><label>Hex code</label><input type="text" data-k="color" value="'+esc(d.color)+'">';
 if(one&&e.type==='board')h+='<label>Icon</label><select data-k="icon">'+opt([['layout-dashboard','Board'],['mountain','Mountain'],['shirt','Outfit'],['utensils','Kitchen'],['shopping-bag','Shopping'],['plane','Trip'],['heart','Favorite'],['briefcase','Work']],d.icon||'layout-dashboard')+'</select><div class="pr"><button class="btn" data-p="open">Open board</button></div>';
 h+='<label>Status</label><select data-k="status">'+statusOpts(d.status)+'</select>';
 if(one&&e.type==='link')h+='<label>Price</label><input type="text" data-k="price" value="'+esc(d.price)+'"><label>Web address</label><input type="text" data-k="url" value="'+esc(d.url)+'">';
 if(one)h+='<label>Tags, separated by commas</label><input type="text" data-k="tags" value="'+esc((d.tags||[]).join(', '))+'">';
 h+='<div class="pr">'+(es.some(x=>x.ph||x.mh)?'<button class="btn" data-p="natural">'+(es.some(x=>x.ph&&imgSrc(x.data))?'Show whole photo':'Reset height')+'</button>':'')+'<button class="btn" data-p="fav">'+ic('star')+(d.fav?'Unfavorite':'Favorite')+'</button><button class="btn" data-p="dup">'+ic('copy')+'Duplicate</button>'+(es.some(x=>x.parentId)?'<button class="btn" data-p="out">Take out</button>':'')+'<button class="btn" data-p="inbox">'+ic('inbox')+'To inbox</button>'+del+'</div>';
 p.innerHTML=h;
}
$('props').addEventListener('change',ev=>{
 const k=ev.target.dataset.k;if(!k)return;let v=ev.target.value;
 if(k==='moveto'){const ids=[...sel].filter(id=>{const e=getE(id);return e&&!sel.has(e.parentId)});ev.target.blur();if(v&&canMove(ids,v)){mark();moveTo(ids,v)}return}
 mark();
 for(const id of sel){
  const c=getC(id),e=getE(id);
  if(c)c[k]=k==='arrow'?v==='yes':v;
  if(e){
   if(k==='tags')e.data.tags=v.split(',').map(s=>s.trim().replace(/^#/,'')).filter(Boolean);
   else if(k==='url'){v=v.trim();if(v&&!/^[a-z]+:/i.test(v))v='https://'+v;if(!v||safeUrl(v)){e.data.url=v;delete e.data.urlAI;e.data.store||=domain(v);e.data.title||=v?clip(v).title:''}else toast('That is not a web address.')}
   else if(k==='color'){if(/^#[0-9a-f]{6}$/i.test(v))e.data.color=v;else toast('Use a code like #8A5A32.')}
   else{e.data[k]=v;if(k==='price')delete e.data.source}
  }
 }
 ev.target.blur();commit();
});
$('props').addEventListener('click',ev=>{
 const b=ev.target.closest('button');if(!b)return;
 const es=[...sel].map(getE).filter(Boolean),p=b.dataset.p;b.blur();
 if(b.dataset.color){mark();es.forEach(e=>e.data.color=b.dataset.color);commit()}
 if(p==='details')openDetails(es[0].id);
 if(p==='del')removeSel();
 if(p==='dup')duplicate();
 if(p==='inbox')toInbox();
 if(p==='natural'){mark();es.forEach(e=>{delete e.ph;delete e.mh});commit()}
 if(p==='open')go(es[0].data.targetBoardId);
 if(['bold','italic','fav'].includes(p)){mark();const on=!es[0].data[p];es.forEach(e=>e.data[p]=on);commit()}
 if(p==='out'){mark();es.filter(e=>e.parentId).forEach((e,i)=>{const r=rect(e.parentId);e.parentId=undefined;e.x=snap(r.x+r.w+24);e.y=snap(r.y+i*120)});commit()}
});

/* ---------- chrome ---------- */
const FILTERS=[['all','All'],['to-buy','To buy'],['blocked','Blocked'],['ready','Ready'],['fav','Favorites']];
const BOOK_FILTERS=[['all','All'],['to-read','To read'],['reading','Reading'],['finished','Finished'],['to-buy','To buy'],['fav','Favorites']];
function renderFilters(){
 const list=elsOn(board).some(e=>['to-read','reading','finished'].includes(e.data.status))?BOOK_FILTERS:FILTERS; // boards with books get reading filters
 if(!list.some(f=>f[0]===filter))filter='all';
 $('filters').innerHTML=list.map(f=>'<button data-f="'+f[0]+'" class="'+(filter===f[0]?'on':'')+'" aria-pressed="'+(filter===f[0])+'">'+f[1]+'</button>').join('')}
$('filters').onclick=ev=>{const b=ev.target.closest('button');if(b){filter=b.dataset.f;renderFilters();renderBoard()}};
$('crumbs').onclick=$('tree').onclick=ev=>{const b=ev.target.closest('[data-b]');if(b&&!(b.dataset.b===board&&b.closest('#crumbs'))){go(b.dataset.b);if(innerWidth<800&&b.closest('#side'))$('side').hidden=true}};
$('ws').onchange=ev=>{
 if(ev.target.value==='+'){mark();const b=put('board',{id:uid('bd'),title:'New workspace'});commit();go(b.id);toast('Rename it from the path at the top left: click it.')}
 else go(ev.target.value);
};
$('crumbs').addEventListener('click',ev=>{ // click the current board's name to rename it
 const b=ev.target.closest('button');if(!b||b!==$('crumbs').querySelector('button:last-child'))return;
 const cur=getB(board),i=document.createElement('input');i.value=cur.title;i.setAttribute('aria-label','Board name');i.style.cssText='border:1px solid var(--bronze);border-radius:var(--r);padding:1px 7px;background:var(--card);user-select:text';
 b.replaceWith(i);i.focus();i.select();
 let done=false;const end=save=>{if(done)return;done=true;const v=i.value.trim();if(save&&v&&v!==cur.title){mark();cur.title=v}commit()};
 i.onblur=()=>end(true);i.onkeydown=e=>{if(e.key==='Enter')end(true);if(e.key==='Escape')end(false)};
});
$('dock').addEventListener('pointerdown',ev=>{
 const b=ev.target.closest('button');if(!b)return;ev.stopPropagation();
 const t=b.dataset.t;blurNow();
 if(t==='select'||t==='connector')return;
 // dragging a tool onto the canvas places it where you let go
 const sx=ev.clientX,sy=ev.clientY;
 const up=e=>{removeEventListener('pointerup',up);if(Math.hypot(e.clientX-sx,e.clientY-sy)<24)return;
  if(document.elementFromPoint(e.clientX,e.clientY)?.closest('#dock')||!document.elementFromPoint(e.clientX,e.clientY)?.closest('#view'))return;
  const p=toWorld(e.clientX,e.clientY);place(t,p.x-40,p.y-20,columnAt(e.clientX,e.clientY,new Set))};
 addEventListener('pointerup',up);
});
$('dock').onclick=ev=>{const b=ev.target.closest('button');if(b)setTool(b.dataset.t)};
$('undo').onclick=undo;$('redo').onclick=redo;
$('zin').onclick=()=>zoomAt(cam.z*1.2);$('zout').onclick=()=>zoomAt(cam.z/1.2);$('zoomLabel').onclick=()=>zoomAt(1);$('fit').onclick=fit;
$('snap').onclick=()=>{snapOn=!snapOn;$('snap').classList.toggle('on',snapOn);toast(snapOn?'Snap to grid on':'Snap to grid off')};
$('sideBtn').onclick=()=>$('side').hidden=!$('side').hidden;
$('capAdd').onclick=()=>{capture($('capText').value);$('capText').value=''};
$('capText').onkeydown=ev=>{if(ev.key==='Enter'&&!ev.shiftKey){ev.preventDefault();$('capAdd').click()}};
$('inbox').addEventListener('click',ev=>{
 const a=ev.target.closest('[data-a]');if(!a)return;const id=a.closest('.clip').dataset.id;
 if(a.dataset.a==='del'){mark();drop('inbox',id);commit();toast('Deleted. Undo brings it back.')}
 else{const p=center();placeInbox(id,p.x,p.y);if(innerWidth<800)$('side').hidden=true}
});
$('inbox').addEventListener('pointerdown',ev=>{
 const c=ev.target.closest('.clip');if(!c||ev.target.closest('button')||ev.button)return;ev.preventDefault();
 const id=c.dataset.id,sx=ev.clientX,sy=ev.clientY;let g=null;
 const move=e=>{
  if(!g&&Math.hypot(e.clientX-sx,e.clientY-sy)<5)return;
  if(!g){g=document.createElement('div');g.id='ghost';g.textContent=label(D['i-'+id].v);document.body.appendChild(g);if(innerWidth<800)$('side').style.visibility='hidden'}
  g.style.left=e.clientX-20+'px';g.style.top=e.clientY-16+'px';
 };
 const up=e=>{
  removeEventListener('pointermove',move);removeEventListener('pointerup',up);removeEventListener('pointercancel',up);
  if(!g)return;g.remove();$('side').style.visibility='';
  if(e.type==='pointerup'&&document.elementFromPoint(e.clientX,e.clientY)?.closest('#view')){const p=toWorld(e.clientX,e.clientY);placeInbox(id,p.x-20,p.y-16,columnAt(e.clientX,e.clientY,new Set))}
 };
 addEventListener('pointermove',move);addEventListener('pointerup',up);addEventListener('pointercancel',up);
});

/* search: current board and every board below it */
function search(){
 const q=$('search').value.trim().toLowerCase(),out=$('results');
 if(!q){out.hidden=true;return}
 const scope=new Set([board]);for(let grew=true;grew;){grew=false;all('board').forEach(b=>{if(!scope.has(b.id)&&scope.has(b.parentId)){scope.add(b.id);grew=true}})}
 const text=e=>[label(e),e.data.content,e.data.desc,e.data.memo,e.data.store,e.data.url,e.data.price,e.data.color,(e.data.tags||[]).join(' '),(e.data.items||[]).map(i=>i.text).join(' ')].join(' ').toLowerCase();
 const hits=all('el').filter(e=>scope.has(e.board)&&text(e).includes(q)).slice(0,30);
 out.innerHTML=hits.map(e=>'<button data-id="'+esc(e.id)+'">'+esc(label(e))+'<small>'+esc(path(e.board).map(b=>b.title).join(' › '))+'</small></button>').join('')||'<p>Nothing on this board or below. Open a higher board to search wider.</p>';
 out.hidden=false;
 // keep the list on screen wherever the header has wrapped the search box to
 const a=$('searchWrap').getBoundingClientRect(),w=Math.min(300,innerWidth-16);
 out.style.cssText=`width:${w}px;right:auto;left:${Math.max(8,Math.min(a.right-w,innerWidth-w-8))-a.left}px`;
}
// The iPhone app can zoom the whole page from a pinch on the bars despite the CSS above, so cancel the gesture itself.
// The board is unaffected: it zooms from pointer events. The full-size photo view keeps normal pinching.
for(const t of ['gesturestart','gesturechange','touchmove'])document.addEventListener(t,ev=>{if((t!=='touchmove'||ev.touches.length>1)&&!ev.target.closest?.('#modal'))ev.preventDefault()},{passive:false});
$('search').oninput=search;$('search').onfocus=search;
// the save message changes width and can move the search box, so place the list again
new ResizeObserver(()=>{if(!$('results').hidden)search()}).observe($('save'));
$('results').onclick=ev=>{const b=ev.target.closest('[data-id]');if(b){$('results').hidden=true;$('search').blur();reveal(b.dataset.id)}};
addEventListener('pointerdown',ev=>{if(!ev.target.closest('#searchWrap'))$('results').hidden=true},true);

/* files, paste, drop */
$('file').onchange=ev=>{const f=ev.target.files[0],p=fileAt||center();addPicture(f,fileFor,p.x,p.y);fileFor=fileAt=null;ev.target.value=''};
view.addEventListener('dragover',ev=>ev.preventDefault());
view.addEventListener('drop',ev=>{
 ev.preventDefault();const p=toWorld(ev.clientX,ev.clientY),card=ev.target.closest('.card'),e=card&&getE(card.dataset.id);
 const files=[...ev.dataTransfer.files];
 if(files.length){files.forEach((f,i)=>addPicture(f,i===0&&e&&(e.type==='image'||e.type==='link')?e.id:null,p.x+i*30,p.y+i*30));return}
 const u=(ev.dataTransfer.getData('text/uri-list')||ev.dataTransfer.getData('text/plain')).trim().split('\n')[0];
 if(safeUrl(u))add('link',p.x,p.y,clip(u),true);else if(u)add('note',p.x,p.y,{content:u},true);
});
addEventListener('paste',ev=>{
 if(/INPUT|TEXTAREA/.test(ev.target.tagName))return;
 const p=center(),f=[...ev.clipboardData.files].find(f=>/^image\//.test(f.type));
 const only=sel.size===1?getE([...sel][0]):null;
 if(f){ev.preventDefault();addPicture(f,only&&['link','image'].includes(only.type)&&!imgSrc(only.data)?only.id:null,p.x,p.y);return}
 const t=ev.clipboardData.getData('text/plain').trim();if(!t)return;ev.preventDefault();
 if(/^https?:\/\/\S+$/i.test(t)){add('link',p.x,p.y,clip(t),true)}else add('note',p.x,p.y,{content:t},true);
});

/* backup */
$('backup').onclick=async()=>{
 try{
  const out=Object.assign({},D),ids=new Set(all('el').concat(all('inbox')).map(e=>e.data.asset).filter(Boolean));
  if(assets?.read){out.pictures={};for(const id of [...ids,'silk']){const p=await assets.read(id);if(p)out.pictures[id]=p;else if(id!=='silk')throw new Error('missing_picture')}}
  await downloads.save({filename:'knot-backup.json',data:JSON.stringify(out)});
 }catch(e){if(e.code!=='user_declined')toast(e.message==='missing_picture'?'Backup not made: a picture could not be read. Check your connection and try again.':'Backup not downloaded.')}
};
$('restore').onclick=()=>$('json').click();
$('json').onchange=async ev=>{
 try{
  const j=JSON.parse(await ev.target.files[0].text());
  const ok=Object.entries(j).filter(([k,r])=>/^[beci]-[\w-]+$/.test(k)&&r&&['board','el','conn','inbox'].includes(r.k)&&r.v?.id&&key(r.k,r.v.id)===k&&(r.k==='board'||r.k==='conn'||(r.v.data&&SIZES[r.v.type])));
  if(!ok.length)throw 0;
  const pics=Object.entries(j.pictures||{}).filter(([id,p])=>/^[\w-]+$/.test(id)&&typeof p?.data==='string'&&/^image\//.test(p.type));
  if(pics.length&&assets?.put){toast('Restoring pictures…');for(const [id,p] of pics)await assets.put(id,p)}
  if(window.knotPicture)knotPicture('silk');
  mark();ok.forEach(([k,r])=>D[k]=r);commit();toast('Backup restored. Undo reverses it.');
 }catch(e){toast('That file is not a Knot backup.')}
 ev.target.value='';
};

/* keyboard */
addEventListener('keydown',ev=>{
 if(ev.key==='Escape'&&!$('modal').hidden){$('modal').hidden=true;return}
 if(/INPUT|TEXTAREA|SELECT/.test(ev.target.tagName))return;
 const k=ev.key.toLowerCase(),mod=ev.metaKey||ev.ctrlKey;
 if(mod&&k==='z'){ev.preventDefault();ev.shiftKey?redo():undo();return}
 if(mod&&k==='y'){ev.preventDefault();redo();return}
 if(mod&&k==='a'){ev.preventDefault();sel=new Set(elsOn(board).filter(e=>!e.parentId).map(e=>e.id));renderBoard();return}
 if(mod&&k==='d'){ev.preventDefault();duplicate();return}
 if(mod||ev.altKey)return;
 if(k===' '&&ev.target.tagName!=='BUTTON'){ev.preventDefault();space=true;view.classList.add('pan')}
 else if(k==='delete'||k==='backspace'){ev.preventDefault();removeSel()}
 else if(k==='escape'){if(detail){closeDetails();return}sel.clear();setTool('select');renderBoard()}
 else if(k.startsWith('arrow')&&sel.size){ev.preventDefault();const s=ev.shiftKey?40:8;mark();for(const id of sel){const e=getE(id);if(e&&!e.parentId){e.x+=k==='arrowleft'?-s:k==='arrowright'?s:0;e.y+=k==='arrowup'?-s:k==='arrowdown'?s:0}}commit()}
 else{const t=TOOLS.find(t=>t[3]===k);if(t)setTool(t[0])}
});
addEventListener('keyup',ev=>{if(ev.key===' '){space=false;view.classList.remove('pan')}});
addEventListener('blur',()=>{space=false;view.classList.remove('pan')});
let toastT=0;
function toast(m,acts){
 const t=$('toast');t.textContent=m;t.hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>t.hidden=true,acts?7000:3200);
 const row=t.appendChild(document.createElement('span'));row.className='acts2';
 for(const [name,run] of acts||[]){const b=document.createElement('button');b.textContent=name;b.onclick=()=>{t.hidden=true;run()};row.append(b)}
}

/* ---------- sample content, only on request ---------- */
$('seed').onclick=()=>{
 mark();
 const mk=(type,x,y,data,extra)=>create(type,x,y,data,extra);
 const intro=mk('note',40,56,{content:'# Mountain trip\nSample board. Prices are **made up**: change or delete anything.\n- Drag cards into a column\n- Double-click the wall for a note',color:'beige'},{w:260});
 const gear=mk('column',344,56,{title:'Utensils & gear'});
 const fit=mk('column',648,56,{title:'Clothing / outfits'});
 [['Titanium camp stove',' €79','to-buy'],['Insulated flask, 1 L','€35','ready']].forEach(([t,p,s],i)=>mk('link',0,0,{title:t,price:p.trim(),store:'Sample store',status:s},{parentId:gear.id,y:i,w:264}));
 [['Waterproof shell jacket','€240','to-buy'],['Merino base layer','€90','packed'],['Trail boots','€180','blocked']].forEach(([t,p,s],i)=>mk('link',0,0,{title:t,price:p,store:'Sample store',status:s},{parentId:fit.id,y:i,w:264}));
 mk('checklist',40,296,{title:'Before leaving',items:[['Check the forecast',true],['Book the cabin',true],['Charge headlamp',false],['Download offline map',false]].map(([text,done])=>({id:uid('t'),text,done}))},{w:260});
 const out=mk('board',952,56,{title:'Outfits',icon:'shirt'});
 const pal=out.data.targetBoardId;
 const was=board;board=pal;
 [['#2F3A2F','Pine'],['#8A5A32','Bronze'],['#D8CFBF','Stone'],['#111111','Charcoal']].forEach(([c,t],i)=>mk('color',40+i*168,80,{color:c,title:t}));
 board=was;
 const c=put('conn',{id:uid('cn'),board,fromId:intro.id,toId:gear.id,lineStyle:'dashed',shape:'curve',arrow:true,label:''});
 getB(board).title||='My Personal Hub';
 commit();fit_();
};
const fit_=()=>requestAnimationFrame(fit);

$('signOut').insertAdjacentHTML('afterbegin',ic('log-out'));
renderFilters();setTool('select');hist();showTheme();
if(innerWidth<800)$('side').hidden=true;
renderAll();
document.fonts?.ready.then(()=>{fitText($('world'));drawWires()});
boot().catch(()=>goLocal());
