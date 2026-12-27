{
const $=s=>document.querySelector(s),view=$('#view');
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const KEY='p3r-guide-v1';
const APP=document.documentElement.hasAttribute('data-app'); // true in the installable version
const S={date:'4-6',ranks:{},done:{},own:{},a:'Valkyrie',b:'Jack Frost',target:'Oberon',dlc:false,max:'',ownOnly:false,mode:'picks',stage:'',sort:'lvl',arc:'All',pq:'',links:'people',tower:'bosses',block:'Thebel',sq:'',reqs:'open',month:'',spoil:false};
try{const old=JSON.parse(localStorage.getItem(KEY)||'{}');Object.assign(S,old);if(!('stage' in old))S.mode='picks'}catch(e){}
S.stage='';
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}};

// calendar
const MON=['','January','February','March','April','May','June','July','August','September','October','November','December'];
const DAY=['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'],D1=['S','M','T','W','T','F','S'];
const stamp=d=>{const[m,a]=d.split('-').map(Number);return Date.UTC(m<4?2010:2009,m-1,a)/864e5};
const unstamp=n=>{const d=new Date(n*864e5);return d.getUTCMonth()+1+'-'+d.getUTCDate()};
const wday=d=>(stamp(d)+4)%7,show=d=>d.replace('-','/');
const FIRST=stamp('4-6'),LAST=stamp('1-31'),OFF=['4-29','5-3','5-4','5-5','7-20','9-21','9-22','9-23','10-12','11-3','11-23','12-23','1-1','1-11'];
const now=()=>stamp(S.date);
const exam=n=>EXAMS.find(e=>n>=stamp(e[0])&&n<=stamp(e[1]));
const summer=n=>n>=stamp('7-25')&&n<=stamp('8-31');
const dayOff=d=>wday(d)===0||OFF.includes(d);
function moon(n){ // 0 to 1 through the cycle, 0.5 is full
  const f=FULL.map(stamp);let i=f.findIndex(x=>x>n);
  const a=i<=0?f[0]-30:f[i<0?f.length-1:i-1],b=i<0?f[f.length-1]+30:f[i];
  return((n-a)/(b-a)+.5)%1;
}
const fullIn=n=>{const f=FULL.map(stamp).find(x=>x>=n);return f===undefined?null:f-n};

// personas
const ELS=['Slash','Strike','Pierce','Fire','Ice','Elec','Wind','Light','Dark','Almighty'];
const SKEL={sla:'Slash',str:'Strike',pie:'Pierce',fir:'Fire',ice:'Ice',ele:'Elec',win:'Wind',lig:'Light',dar:'Dark',alm:'Almighty',ail:'Ailment',rec:'Healing',sup:'Support',pas:'Passive',spe:'Special'};
const INH=['Slash','Strike','Pierce','Fire','Ice','Elec','Wind','Light','Dark','Ailment','Healing','Support'];
const RES=c=>c==='w'||c==='z'?'Weak':'uv'.includes(c.toLowerCase())?'Extra':'st'.includes(c.toLowerCase())?'Resist':c==='n'?'Null':c==='r'?'Repel':c==='d'?'Drain':'';
const slug=n=>n.toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
const BYSLUG={};PERSONAS.forEach(p=>BYSLUG[slug(p[0])]=p);
const NAME={};PERSONAS.forEach(p=>NAME[p[0]]=p);
const eng={};const engine=()=>eng[S.dlc]||(eng[S.dlc]=makeFusion(PERSONAS,SPECIAL,CHART,S.dlc));
const cost=p=>2000+p[4].reduce((a,b)=>a+b,0)**2,yen=n=>n.toLocaleString('en-US');
const affin=(r,k)=>ELS.filter((_,i)=>RES(r[i])===k);
const hanged=a=>a==='Hanged'?'Hanged Man':a;
const elNames=r=>[['Weak','bad'],['Extra',''],['Resist',''],['Null',''],['Repel',''],['Drain','']].map(([k,c])=>{const l=affin(r,k);return l.length?`<span class="${c}">${k==='Extra'?'Extra damage':k}: ${l.join(', ')}</span>`:''}).filter(Boolean).join('. ')||'No weaknesses or resistances';

const GLYPH={Fool:'M5 20 17 8M13 5a4 4 0 1 0 6 5l1-6zM4 14l3 8',Magician:'M12 21V11M12 11l-2-2 2-3 2 3zM7 5c-4-4-6 3 0 0s8-1 5-1 1 1 5 1 5-3 0-2',Priestess:'M6 3v18M18 3v18M4 3h4M16 3h4M4 21h4M16 21h4M14 8a4 4 0 1 0 0 8 5 5 0 0 1 0-8',Empress:'M4 17 3 7l5 4 4-7 4 7 5-4-1 10zM4 20h16',Emperor:'M12 21V10M8 21h8M12 10a3 3 0 1 0 0-6 3 3 0 0 0 0 6M12 4V2M8 14h8',Hierophant:'M12 2v20M8 6h8M6 10h12M4 14h16',Lovers:'M12 20C2 13 4 5 8 5c3 0 4 3 4 3s1-3 4-3c4 0 6 8-4 15M3 21 21 3',Chariot:'M4 5v8h12l4-6M8 13a4 4 0 1 0 .1 0M8 17h.1M18 13a3 3 0 1 1-.1 0',Justice:'M12 3v18M8 21h8M4 6h16M4 6l-3 8h6zM20 6l-3 8h6z',Hermit:'M9 8h6l2 11H7zM12 8V5a2 2 0 1 0-2-2M12 11l2 3-2 3-2-3z',Fortune:'M12 3a9 9 0 1 0 .1 0M12 8a4 4 0 1 0 .1 0M12 3v5M12 16v5M3 12h5M16 12h5',Strength:'M5 9c0-7 14-7 14 0 0 5-3 11-7 11S5 14 5 9M9 10h1M14 10h1M10 14l2 1 2-1M5 6 2 9l3 4M19 6l3 3-3 4',Hanged:'M3 3h18M12 3v7M12 10v5M12 15a3 3 0 1 0 .1 0M12 11 8 6M12 12l-4 3M12 12l4 3',Death:'M6 21 17 4M17 4C11 1 5 4 3 9c5-3 10-3 14-5M9 12l5 3',Temperance:'M4 4h7v4c0 3-7 3-7 0zM13 14h7v4c0 3-7 3-7 0zM10 9c4 0 1 4 6 4',Devil:'M6 4c0 5 2 6 6 6s6-1 6-6M7 9c-1 12 11 12 10 0M10 13l1 1M14 13l-1 1M10 17h4',Tower:'M8 21V9l-2-1V4h3v2h2V4h2v2h2V4h3v4l-2 1v12zM12 12v4M20 10l-3 4h3l-3 5',Star:'M12 2l2.6 7H22l-6 4.5 2.3 7.5L12 16.500l-6.300 4.500L8 13.500 2 9h7.400z',Moon:'M15 3a9 9 0 1 0 6 13A8 8 0 0 1 15 3M4 21h16',Sun:'M12 7a5 5 0 1 0 .1 0M12 1v3M12 20v3M1 12h3M20 12h3M4 4l2 2M18 18l2 2M20 4l-2 2M4 20l2-2',Judgement:'M3 10l12-5v12L3 13zM15 8c4 0 4 6 0 6M6 14l1 6h3l-1-5',Aeon:'M12 2a10 10 0 1 0 .1 0M12 6a6 6 0 1 0 .1 0M12 12V7M12 12l3 2'};
const glyph=a=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${GLYPH[a]}"/></svg>`;

const seg=(k,opts)=>`<div class="seg">${opts.map(([v,t])=>`<button data-set="${k}" data-v="${v}" aria-pressed="${S[k]===v}">${t}</button>`).join('')}</div>`;
const chips=(k,opts)=>`<div class="chips">${opts.map(o=>{const[v,t]=Array.isArray(o)?o:[o,o];return`<button data-set="${k}" data-v="${esc(v)}" aria-pressed="${S[k]===v}"><span>${esc(t)}</span></button>`}).join('')}</div>`;
const top=(t,p)=>`<header class="top"><h1>${t}</h1>${p?`<p>${p}</p>`:''}</header>`;
const plink=(p,l,r='')=>`<a class="persona" href="#p-${slug(p[0])}"><span>${p[2]}</span><span class="${S.own[p[0]]?'own':''}"><b>${esc(p[0])}</b><small>${l||hanged(p[1])}</small></span><small>${r}</small></a>`;

// install tip and backups
const TIP='p3r-guide-tip',h0=()=>location.hash.startsWith('#link-')?'links':'fusion';
const standalone=()=>navigator.standalone===true||matchMedia('(display-mode: standalone)').matches;
function installTip(){
  let hid=false;try{hid=!!localStorage.getItem(TIP)}catch(e){}
  if(!APP||hid||standalone())return'';
  return`<aside class="tip paper"><div><b>Add this to your Home Screen first</b><p>iPhone: tap Share, then Add to Home Screen. Android: open the menu, then Install app. On iPhone, progress you enter here won't carry over to the icon.</p></div><button class="btn" data-act="tip">Hide</button></aside>`;
}
let backNote='',pending=null,backOpen=false;
const say=t=>{backNote=t;draw(1)};
const backupBox=()=>`<details class="backup" id="backup" ${backOpen?'open':''}><summary>${APP?'Back up or restore':'Back up your progress'}</summary>
<p>${APP?'Save a copy of your date, ranks, checked items and pictures, or bring one in from another device.':'Save your date, ranks, checked items and pictures to a file, then restore it in the Home Screen version.'}</p>
<div class="acts"><button class="btn" data-act="backup">Back up</button>${APP?`<label class="btn lite filebtn"><input type="file" id="backup-file" accept="application/json,.json,.txt">Restore from file</label>`:''}<button class="btn" data-act="copy">Copy progress as text</button></div>
${APP?`<label for="paste">Or paste copied progress</label><textarea class="field" id="paste" rows="3" autocomplete="off" spellcheck="false"></textarea><div class="acts"><button class="btn" data-act="paste">Read pasted text</button></div>`:'<p>Copied text leaves out pictures.</p>'}
${backNote?`<p class="picnote" role="status">${esc(backNote)}</p>`:''}${pending?`<div class="acts"><button class="btn lite" data-act="restore">Replace what's here</button><button class="btn" data-act="cancel">Cancel</button></div>`:''}</details>`;
const b64=d=>{const u=new Uint8Array(d);let s='';for(let i=0;i<u.length;i+=32768)s+=String.fromCharCode(...u.subarray(i,i+32768));return btoa(s)};
const progress=()=>({date:S.date,ranks:S.ranks,done:S.done,own:S.own,a:S.a,b:S.b,target:S.target,dlc:S.dlc,spoil:S.spoil});
function backupText(withPics){
  const o={app:'p3r-guide',v:1,saved:new Date().toLocaleDateString('en-CA'),progress:progress()};
  if(withPics){o.pics={};for(const id in Pics.all){const{data,x,y,z}=Pics.all[id];o.pics[id]={x,y,z,jpeg:b64(data)}}}
  return JSON.stringify(o);
}
const dl=!APP&&window.claude?.use?window.claude.use('downloads').catch(()=>null):Promise.resolve(null);
async function saveBackup(){
  const name='p3r-guide-backup.json',text=backupText(true),n=Object.keys(Pics.all).length,ok=`Backup saved${n?` with ${n} ${n===1?'picture':'pictures'}`:''}.`;
  try{
    if(!APP){
      const d=await Promise.race([dl,new Promise(r=>setTimeout(r,4000,null))]);
      if(!d)return say("Files can't be saved from this view. Use Copy progress as text.");
      await d.save({filename:name,data:text});return say(ok);
    }
    const f=new File([text],name,{type:'application/json'});
    if(navigator.canShare?.({files:[f]})){await navigator.share({files:[f]});return say(ok)}
    const a=document.createElement('a');a.href=URL.createObjectURL(f);a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),6e4);say(ok);
  }catch(e){say('No file was saved. Try again, or use Copy progress as text.')}
}
async function copyProgress(){
  const t=backupText(false);
  try{await navigator.clipboard.writeText(t);say('Progress copied. Pictures are not included.')}
  catch(e){say('Copying was blocked. Try Back up instead.')}
}
// A backup is checked field by field, so a damaged or edited file can't break the guide.
function cleanProgress(p){
  const o={ranks:{},done:{},own:{}};
  if(typeof p.date==='string'&&/^\d{1,2}-\d{1,2}$/.test(p.date)){const n=stamp(p.date);if(n>=FIRST&&n<=LAST&&unstamp(n)===p.date)o.date=p.date}
  for(const l of LINKS){const r=p.ranks?.[l.id];if(Number.isInteger(r)&&r>0&&r<=10)o.ranks[l.id]=r}
  for(const k of[...REQUESTS.map(r=>'q'+r[0]),...RESCUES.map(r=>'m'+r[1])])if(p.done?.[k])o.done[k]=1;
  for(const n in NAME)if(p.own?.[n])o.own[n]=1;
  for(const k of['a','b','target'])if(Object.hasOwn(NAME,p[k]))o[k]=p[k];
  for(const k of['dlc','spoil'])if(typeof p[k]==='boolean')o[k]=p[k];
  return o;
}
function readBackup(text){
  pending=null;
  try{
    const o=JSON.parse(text);if(o.app!=='p3r-guide'||!o.progress)throw 0;
    const p=cleanProgress(o.progress),pics=o.pics&&typeof o.pics==='object'?o.pics:null,c=(n,a,b=a+'s')=>n+' '+(n===1?a:b);
    pending={p,pics};
    say(`Found a backup${/^\d{4}-\d\d-\d\d$/.test(o.saved)?' from '+o.saved:''}: date ${show(p.date||S.date)}, ${c(Object.keys(p.ranks).length,'social link')}, ${c(Object.keys(p.done).length,'checked item')}, ${c(Object.keys(p.own).length,'persona')}, ${pics?c(Object.keys(pics).length,'picture'):'no pictures, so yours stay'}.`);
  }catch(e){say("That isn't a backup from this guide.")}
}
async function restore(){
  const{p,pics}=pending;pending=null;Object.assign(S,p);S.month=S.stage='';let bad=0;
  if(pics)for(const l of Pics.SLOTS){
    const q=Object.hasOwn(pics,l.id)?pics[l.id]:null;
    if(!q){await Pics.remove(l.id);continue}
    try{await Pics.set(l.id,await Pics.revive(q))}catch(e){bad++}
  }
  say('Restored.'+(bad?` ${bad} of the pictures couldn't be read.`:'')+(pics?lost():''));
}

// today
function moonPath(ph,x,y,r){const k=Math.cos(2*Math.PI*ph),wax=ph<.5,rx=Math.abs(k)*r;return`M${x} ${y-r}A${r} ${r} 0 0 ${wax?1:0} ${x} ${y+r}A${rx} ${r} 0 0 ${(k>0)===wax?0:1} ${x} ${y-r}`}
function scene(n){
  const ph=moon(n),g=[0,1,2,3,4,5,6].map(i=>`<path d="M${330-i*13} ${276+i*9}h${60+i*32}l-7 4h-${50+i*28}z" fill="#7fe6ff" opacity="${.85-i*.1}"/>`).join('');
  return`<svg viewBox="0 0 420 336" preserveAspectRatio="xMaxYMid slice" role="img" aria-label="Moon phase for this date"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#03104a"/><stop offset="1" stop-color="#1b6bff"/></linearGradient><linearGradient id="wt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#0a34c9"/><stop offset="1" stop-color="#03104a"/></linearGradient></defs>
  <path fill="url(#sk)" d="M0 0h420v336H0z"/><circle cx="336" cy="158" r="98" fill="#0c2ea6"/><path d="${moonPath(ph,336,158,98)}" fill="#eafcff"/>
  <path fill="#0b2394" d="M0 268v-38h22v-16h26v20h20v-34h18v40h30v-20h24v26h40v-14h34v16h206v20z"/>
  <path fill="#03104a" d="M206 270l4-50-12-6 14-8 2-38-14-8 17-9 3-40-9-5 12-7 5-52 8 52 13 6-9 7 5 36 17 9-14 9 4 34 18 8-14 9 7 53z"/><path fill="#1b6bff" d="M231 47l8 52 13 6-9 7 5 36 17 9-14 9 4 34 18 8-14 9 7 53h-22l-9-120z" opacity=".55"/>
  <path fill="url(#wt)" d="M0 268h420v68H0z"/>${g}</svg>`;
}
function events(from,to){
  const e=[],add=(d,k,t,x)=>{const n=stamp(d);if(n>=from&&n<=to)e.push([n,d,k,t,x])};
  SCHOOL.forEach(q=>{if(!q[3])add(q[0],2,'Class: '+q[2],q[1])});
  EXAMS.forEach(x=>add(x[0],1,x[2]+' start','Exams run to '+show(x[1])+'. Answers are in School.'));
  BOSSES.forEach(b=>add(b.d,0,b.d==='11-22'?'Story battle':'Full moon operation','Boss notes are in Tower.'));
  const g={};RESCUES.forEach(r=>(g[r[4]]=g[r[4]]||[]).push(r));
  Object.entries(g).forEach(([d,l])=>{const left=l.filter(r=>!S.done['m'+r[1]]);if(left.length)add(d,0,'Rescue '+left.length+(left.length>1?' people':' person')+' by tonight','Floors '+left.map(r=>r[1]+'F').join(', '))});
  REQUESTS.forEach(r=>{if(r[3]&&!S.done['q'+r[0]])add(r[3],0,'Request #'+r[0]+' ends',r[1])});
  EPISODES.forEach(([n,,ds])=>ds.forEach((d,i)=>add(d,1,(stamp(d)-now()>14&&n==='Ryoji'?'Teammate':n)+': linked episode '+(i+1),'Say yes when the message comes.')));
  LINKS.forEach(l=>{if(l.d.length&&!l.when)add(l.from,2,l.n+' becomes available',l.how)});
  NOTES.forEach(x=>add(x[0],0,x[1],x[2]));
  return e.sort((a,b)=>a[0]-b[0]||a[2]-b[2]);
}
function freeToday(){
  const n=now(),off=dayOff(S.date);
  return LINKS.filter(l=>l.d.length&&n>=stamp(l.from)&&(S.ranks[l.id]||0)<10&&(l.off?off:l.d.includes(wday(S.date)))&&!(l.s&&(off||exam(n)||summer(n))));
}
function today(){
  const n=now(),q=SCHOOL.find(q=>q[0]===S.date),f=fullIn(n),[m,a]=S.date.split('-').map(Number),fr=freeToday(),up=events(n+1,n+30);
  const td=events(n,n).filter(e=>!(e[3].startsWith('Class')));
  const days=new Date(Date.UTC(m<4?2010:2009,m,0)).getUTCDate();
  return`${installTip()}<section class="hero">${scene(n)}<div class="when"><b>${show(S.date)}</b><span>${DAY[wday(S.date)]}</span><small>${f===null?'':f===0?'Full moon tonight':'Full moon in '+f+(f>1?' days':' day')}</small></div></section>
  <div class="dial"><button data-act="day" data-v="-1" aria-label="Previous day" ${n<=FIRST?'disabled':''}>&#8592;</button><select id="sel-m" aria-label="Month">${[4,5,6,7,8,9,10,11,12,1].map(x=>`<option value="${x}" ${x===m?'selected':''}>${MON[x]}</option>`).join('')}</select><select id="sel-d" aria-label="Day">${Array.from({length:days},(_,i)=>`<option ${i+1===a?'selected':''}>${i+1}</option>`).join('')}</select><button data-act="day" data-v="1" aria-label="Next day" ${n>=LAST?'disabled':''}>&#8594;</button></div>
  ${q?`<section class="answer"><p>${q[3]?'Exam today':'In class today'}. ${esc(q[1])}:</p><strong>${esc(q[2])}</strong></section>`:`<section class="answer"><p>${exam(n)?'Exam week, but no question to answer today.':dayOff(S.date)?'No class today.':summer(n)?'Summer break. School links are mostly away.':'No question in class today.'}</p></section>`}
  ${td.length?`<h2>Happening today</h2><ul class="rows paper">${td.map(e=>`<li class="due urgent"><time>Now</time><div><b>${esc(e[3])}</b><span class="sub">${esc(e[4])}</span></div></li>`).join('')}</ul>`:''}
  <h2>Free today</h2>${fr.length?`<p class="lead">If you have unlocked them. Maxed links drop off this list.</p><div class="grid">${fr.map(l=>tile(l,l.t==='e'?'Evening':'')).join('')}</div>`:`<p class="lead">${n<stamp('4-22')?'No one to meet yet. The first social link you can visit opens on 4/22.':'Nobody you can meet is around. Good day for stats or Tartarus.'}</p>`}
  <h2>Next 30 days</h2><ul class="rows paper">${up.map(e=>`<li class="due ${e[2]===0?'urgent':''}"><time>${show(e[1])}</time><div><b>${esc(e[3])}</b><span class="sub">${esc(e[4])}</span></div></li>`).join('')||'<li class="empty">Nothing left on the calendar.</li>'}</ul>
  <footer><p>Set the date to match your save. Your date, ranks, checked items and pictures stay on this device only.</p>${backupBox()}<details><summary>Sources</summary><ul>${SOURCES.map(s=>`<li>${s[0]}: <a href="${s[2]}">${s[1]}</a></li>`).join('')}</ul></details><p>Unofficial fan guide. Persona 3 Reload belongs to Atlus and Sega. Main game only, Episode Aigis isn't covered.</p></footer>`;
}

// school
function school(){
  const ms=[4,5,6,7,9,10,11,12,1],cur=S.month||String(ms.includes(+S.date.split('-')[0])?+S.date.split('-')[0]:9),n=now();S.month=cur;
  const stat=cur==='stats';
  return top('School','Every class and exam answer. A right answer in class raises Charm.')+chips('month',[...ms.map(m=>[String(m),MON[m]]),['stats','Social stats']])+(stat?stats():
  `<ul class="rows paper">${SCHOOL.filter(q=>q[0].split('-')[0]===cur).map(q=>`<li class="due ${q[3]?'urgent':''}" ${stamp(q[0])<n?'style="opacity:.6"':''}><time>${show(q[0])}</time><div><b style="font-size:19px">${esc(q[2])}</b><span class="sub">${q[3]?'Exam. ':''}${esc(q[1])}</span></div></li>`).join('')}</ul>
  <p class="lead" style="padding-top:14px">Exam days are in red. Answers alone don't guarantee first place, because your Academics rank counts too.</p>`);
}
const stats=()=>STATS.map(s=>`<h2>${s.n}</h2><p class="lead">${s.need} points to max. ${s.ranks}. Needed for ${s.use}</p><ul class="rows paper">${s.ways.map(w=>`<li class="due" style="grid-template-columns:1fr 92px"><div><b>${esc(w[0])}</b><span class="sub">${esc(w[1])}</span></div><b style="text-align:right">+${esc(w[2])}</b></li>`).join('')}</ul>`).join('')+`<p class="lead" style="padding-top:14px">The Big Eater Challenge at Wilduck Burger gives +2 to all three stats, once. Point values come from GGRecon and Dexerto.</p>`;

// links
const face=id=>`<img data-face="${id}" src="${Pics.all[id].url}" alt="" draggable="false">`;
const tile=(l,note,add)=>{const r=S.ranks[l.id]||0,pic=Pics.all[l.id];return`<div class="tile ${pic?'has':''} ${r>=10?'max':''}"><a href="#link-${l.id}">${pic?`<span class="frame">${face(l.id)}</span>`:''}<em>${glyph(l.a)}<span>${hanged(l.a)}</span></em>${note||r?`<i>${note||(r>=10?'Max':r)}</i>`:''}<b><span>${esc(l.n)}<small>${ROLES[l.id]}</small></span></b></a>${add&&!pic&&l.t!=='a'?`<label class="addpic"><input type="file" accept="image/*" id="pic-${l.id}" data-pic="${l.id}" aria-label="Add a picture of ${esc(l.n)}"><span>+ Picture</span></label>`:''}</div>`};
let picNote='',cropOpen=false;
const picBar=()=>{const n=Pics.SLOTS.filter(l=>Pics.all[l.id]).length,t=Pics.SLOTS.length;return`<div class="picbar"><label class="btn lite filebtn"><input type="file" accept="image/*" multiple id="pic-many" data-pics="1">Add all pictures</label><p>${n===t?`All ${t} pictures added.`:`${n} of ${t} added. Pick several at once.`}</p></div>${picNote?`<p class="picnote" role="status">${esc(picNote)}</p>`:''}`};
function links(){
  const h=top('Social links','Tap someone for the unlock steps and the best answer at every rank.')+seg('links',[['people','People'],['week','Week'],['episodes','Teammates'],['gifts','Gifts']]);
  if(S.links==='people')return h+picBar()+`<div class="grid">${LINKS.map(l=>tile(l,'',1)).join('')}</div>`;
  if(S.links==='week')return h+[1,2,3,4,5,6,0].map(d=>`<h2>${DAY[d]}</h2><ul class="rows paper">${LINKS.filter(l=>l.d.includes(d)).map(l=>`<li><a class="persona" style="grid-template-columns:1fr auto" href="#link-${l.id}"><span style="font:inherit;color:inherit"><b>${esc(l.n)}</b><small>${esc(l.at)}</small></span><small>${l.t==='e'?'Evening':'Daytime'}</small></a></li>`).join('')}</ul>`).join('')+'<p class="lead" style="padding-top:14px">School friends are away on Sundays, holidays, exam weeks and most of summer break.</p>';
  if(S.links==='episodes')return h+`<p class="lead" style="padding-top:14px">Junpei, Akihiko, Koromaru, Ken, Shinjiro and one later friend have linked episodes in place of social links. Say yes to each invitation. Dates are when they open. Shinjiro's dates vary a little between guides, so answer him quickly.</p><ul class="rows paper">${EPISODES.filter(e=>e[0]!=='Ryoji'||S.spoil||now()>=stamp('11-9')).map(e=>`<li class="boss"><h3>${e[0]}</h3><p>${e[2].map(show).join(', ')}</p><p class="sub">See them all to unlock <a href="#p-${slug(e[1])}">${e[1]}</a>.${e[0]==='Junpei'?' Do not skip 11/7: it changes a later story event.':''}</p></li>`).join('')}</ul>`;
  return h+`<p class="lead" style="padding-top:14px">Loved gifts give the biggest boost. Carry one when you go to meet them.</p>`+LINKS.filter(l=>GIFTS.some(g=>(g[1]+' '+g[2]).split(' ').includes(l.id))).map(l=>`<h2>${esc(l.n)}</h2>${giftList(l.id)}`).join('');
}
const giftList=id=>{const f=i=>GIFTS.filter(g=>g[i].split(' ').includes(id));return`<ul class="rows paper">${[...f(1).map(g=>[g,'Loves']),...f(2).map(g=>[g,'Likes'])].map(([g,k])=>`<li class="due" style="grid-template-columns:1fr 60px"><div><b>${esc(g[0])}</b><span class="sub">${esc(g[3])}</span></div><b style="text-align:right" class="${k==='Loves'?'love':''}">${k}</b></li>`).join('')}</ul>`};
function answer(r){const ps=r.split('|');return`<ol class="${ps.length<2?'one':''}">${ps.map(p=>`<li>${p.split(' / ').map(x=>/^\*.*\*$/.test(x)?`<span class="love">${esc(x.slice(1,-1))} (romance)</span>`:esc(x)).join(' <span class="or">or</span> ')}</li>`).join('')}</ol>`}
function link(id){
  const l=LINKS.find(x=>x.id===id);if(!l)return links();
  const r=S.ranks[id]||0,ps=PERSONAS.filter(p=>p[1]===l.a&&(S.dlc||!p[10]));
  const ult=PERSONAS.find(p=>p[9]===l.a+' Rank 10');
  const say=`${hanged(l.a)} arcana. ${ROLES[id]}. ${r?(r>=10?'Maxed.':'You are at rank '+r+'.'):'Not started.'}`,pic=Pics.all[id];
  const head=l.t==='a'?top(esc(l.n),say):`<header class="lhead ${pic?'has':''}">${pic?`<div class="frame">${face(id)}</div>`:''}<div>${glyph(l.a)}<h1>${esc(l.n)}</h1><p>${say}</p><label class="btn lite filebtn"><input type="file" accept="image/*" id="pic-${id}" data-pic="${id}">${pic?'Change picture':'Add a picture'}</label></div></header>${picNote?`<p class="picnote" role="status">${esc(picNote)}</p>`:''}${pic?`<details class="crop" ${cropOpen?'open':''}><summary>Adjust or remove picture</summary><p>Tap the face to center it, then zoom.</p><button class="whole" data-act="aim" data-id="${id}" aria-label="Tap the face to center the picture"><img src="${pic.url}" alt="" width="${pic.w}" height="${pic.h}"><span style="left:${pic.x*100}%;top:${pic.y*100}%"></span></button><label class="zoom">Zoom<input type="range" id="zoom" min="1" max="4" step="0.05" value="${pic.z}" data-zoom="${id}"></label><button class="btn" data-act="unpic" data-id="${id}">Remove picture</button></details>`:''}`;
  return head+
  (l.warn&&r<10?`<p class="warn">${esc(l.warn)}</p>`:'')+
  `<dl class="facts paper"><dt>Unlock</dt><dd>${esc(l.how)}</dd>${l.d.length?`<dt>From</dt><dd>${l.when||show(l.from)}</dd><dt>Where</dt><dd>${esc(l.at)}${l.t==='e'?', evening':''}</dd><dt>Days</dt><dd class="week">${D1.map((x,i)=>`<span class="${l.d.includes(i)?'on':''}">${x}</span>`).join('')}</dd>`:''}${ult?`<dt>Max rank</dt><dd>Unlocks <a href="#p-${slug(ult[0])}">${esc(ult[0])}</a></dd>`:''}</dl>`+
  (l.r?`<h2>Best answers</h2><p class="lead">Tap a rank once you reach it. Numbers follow the order of the questions.</p><ul class="rows paper">${[`Any answer`,...l.r].map((x,i)=>`<li><button class="rank ${r>i?'done':r===i?'next':''}" data-act="rank" data-id="${id}" data-v="${i+1}" aria-pressed="${r>i}" aria-label="Rank ${i+1}"><span class="no">${i+1}</span>${answer(x)}</button></li>`).join('')}</ul>`:'')+
  (l.rom?`<h2>Gifts</h2>${giftList(id)}`:'')+
  (l.d.length?`<h2>Carry one of these</h2><p class="lead">A ${hanged(l.a)} persona in your stock earns extra points at every meeting.</p><ul class="rows paper">${ps.map(p=>`<li>${plink(p,'Level '+p[2])}</li>`).join('')}</ul>`:'');
}

// fusion
function fusion(){
  const h=top('Fusion','')+seg('mode',[['picks','Picks'],['pair','Fuse two'],['find','Recipes'],['list','All']]);
  return h+(S.mode==='picks'?picks():S.mode==='pair'?pair():S.mode==='find'?find():list());
}
const slot=(k,label)=>{const p=NAME[S[k]];return`<button class="slot" data-act="pick" data-v="${k}"><small>${label}</small><b>${p?esc(p[0]):'Choose'}</b><span>${p?hanged(p[1])+', level '+p[2]:'Tap to search'}</span></button>`};
const opts=(own)=>`<div class="opts"><label class="check"><input type="checkbox" id="f-dlc" data-tog="dlc" ${S.dlc?'checked':''}>Include DLC</label>${own?`<label class="check"><input type="checkbox" id="f-own" data-tog="ownOnly" ${S.ownOnly?'checked':''}>Only mine</label>`:''}</div>`;
function easy(n,lv){const r=engine().recipes(n).filter(([a,b])=>Math.max(a[2],b[2])<=lv&&!a[9]&&!b[9]).sort((x,y)=>recCost(x)-recCost(y))[0];return r}
const how=(n,lv)=>{const sp=SPECIAL[n],r=sp||(easy(n,lv)||[]).map(p=>p[0]);return r.length?r.map(esc).join(' + '):'See recipes'};
function pickRow([n,job,why,g],lv){const p=NAME[n];return`<li class="pick ${S.own[n]?'own':''}"><span class="lv">${p[2]}</span><div><a href="#p-${slug(n)}"><b>${esc(n)}</b></a> <span class="job">${job}</span><p>${esc(why)}</p><p class="sub"><strong>${SPECIAL[n]?'Special fusion':'Fuse'}:</strong> ${how(n,lv)}</p>${p[9]?`<p class="sub"><strong>Needs:</strong> ${esc(p[9].replace("Clear Elizabeth's Request","request"))}</p>`:''}<p class="sub">Picked by ${[...g].map(x=>GUIDES[x]).join(', ')}</p></div></li>`}
function picks(){
  const n=now(),i=Math.max(0,STAGES.findIndex(s=>stamp(s[0])>=n));
  const pick=+S.stage>=0&&S.stage!==''?+S.stage:i,s=STAGES[pick],near=S.spoil||stamp(s[0])<=n+31;
  return`<div class="chips">${STAGES.map((x,k)=>`<button data-set="stage" data-v="${k}" aria-pressed="${k===pick}"><span>${show(x[0])}</span></button>`).join('')}</div>
  <section class="stage"><p>${pick===i?'Your next stage':pick<i?'Earlier stage':'Later stage'}</p><h2>By ${show(s[0])}, reach level ${s[1]}</h2><p>${near?esc(s[2]):'Fight notes appear about a month before the date.'}</p></section>
  <ul class="rows paper">${s[3].map(p=>pickRow(p,s[1])).join('')}</ul>
  <p class="lead" style="padding-top:14px">You don't need all of them. Pick the jobs your party is missing. Fusing with a high social link adds levels right away.</p>`;
}
function pair(){
  const r=engine().fuse(S.a,S.b),A=NAME[S.a],B=NAME[S.b];
  const locked=r&&r[9];
  return`<div class="pair" style="padding-top:3px">${slot('a','First')}${slot('b','Second')}</div>${r?`<a class="result" href="#p-${slug(r[0])}"><b>${esc(r[0])}</b><span>${hanged(r[1])}, level ${r[2]}${locked?'. Needs: '+esc(r[9]):''}</span></a>`:`<div class="result"><b>No result</b><span>${S.a===S.b?'Pick two different personas.':(!S.dlc&&(A[10]||B[10]))?'Turn on DLC to use these personas.':'These two cannot be fused together.'}</span></div>`}${opts()}
  ${r?`<h2>Skills ${esc(r[0])} starts with</h2><ul class="rows paper">${r[5].filter(s=>!s[1]).map(skill).join('')}</ul><h2>Skills you can pass on</h2><p class="lead">From both ingredients. ${cant(r)}</p><ul class="rows paper">${pass(A,B,r).map(skill).join('')||'<li class="empty">Nothing new to inherit.</li>'}</ul>`:''}`;
}
const cant=p=>{const no=INH.filter((_,i)=>p[8][i]==='0');return no.length?`${esc(p[0])} can't inherit ${no.join(', ')} skills.`:`${esc(p[0])} can inherit every type.`};
function pass(A,B,r){const has=new Set(r[5].map(s=>s[0])),seen=new Set;return[...A[5],...B[5]].filter(([s,l])=>{if(l>99)return false;const e=SKILLS[s][0],i=INH.indexOf(SKEL[e]);if(has.has(s)||seen.has(s)||i>=0&&r[8][i]==='0')return false;seen.add(s);return true})}
// Level 5217 in the data marks a paired Theurgy, which needs both personas in stock.
const partner=(s,n)=>PERSONAS.find(p=>p[0]!==n&&p[5].some(x=>x[0]===s&&x[1]>99))[0];
const skill=([s,l],n)=>{const k=SKILLS[s];if(l>99){const w=partner(s,n);return`<li class="skill"><span></span><div><b>${esc(s)}</b> <span class="sub">Theurgy with <a href="#p-${slug(w)}">${esc(w)}</a></span><br><span class="sub">${esc([SKEL[k[0]],k[3],k[1]].filter(Boolean).join('. '))}</span></div></li>`}return`<li class="skill"><span>${l||''}</span><div><b>${esc(s)}</b> <span class="sub">${SKEL[k[0]]||''}${k[2]?', '+k[2]:''}</span><br><span class="sub">${esc([k[3],k[1]==='Self'?'':k[1]].filter(Boolean).join('. '))}</span></div></li>`};
let shown=40;
const recCost=([a,b])=>cost(a)+cost(b);
function recipeList(name){
  const max=+S.max||99,all=engine().recipes(name);
  const l=all.filter(([a,b])=>a[2]<=max&&b[2]<=max&&(!S.ownOnly||S.own[a[0]]&&S.own[b[0]])).sort((x,y)=>recCost(x)-recCost(y));
  return[all.length,l];
}
const ing=p=>`<a class="${S.own[p[0]]?'own':''}" href="#p-${slug(p[0])}"><b>${esc(p[0])}</b><small>${hanged(p[1])} ${p[2]}</small></a>`;
function recipes(name){
  const p=NAME[name],sp=SPECIAL[name];
  if(p[10]&&!S.dlc)return`<p class="empty">${esc(name)} is DLC. Turn on Include DLC to see recipes.</p>`;
  if(sp&&sp.length>2)return`<h2>Special fusion</h2><p class="lead">This one has a single fixed recipe.</p><ul class="rows paper">${sp.map(n=>`<li>${plink(NAME[n])}</li>`).join('')}</ul>`;
  const[tot,l]=recipeList(name);
  return`<h2>${l.length} ${l.length===1?'recipe':'recipes'}</h2><p class="lead">Cheapest first, priced by what it costs to re-summon both.${l.length<tot?` Filters hide ${tot-l.length}.`:''}</p><ul class="rows paper">${l.slice(0,shown).map(r=>`<li class="recipe">${ing(r[0])}${ing(r[1])}<span>${yen(recCost(r))}</span></li>`).join('')||'<li class="empty">No recipe fits these filters. Raise the level limit or turn off Only mine.</li>'}</ul>${l.length>shown?`<div style="padding:12px 16px"><button class="btn lite" data-act="more" style="width:100%">Show ${Math.min(40,l.length-shown)} more</button></div>`:''}`;
}
const maxBox=`<label class="check" style="margin-top:3px">Highest ingredient level<input class="field" id="f-max" data-in="max" inputmode="numeric" placeholder="Any" style="width:92px;margin-left:auto"></label>`;
function find(){const p=NAME[S.target];return`<div style="padding-top:3px"><button class="slot" data-act="pick" data-v="target"><small>I want</small><b>${esc(p[0])}</b><span>${hanged(p[1])}, level ${p[2]}${p[9]?'. Needs: '+esc(p[9]):''}</span></button></div>${opts(1)}${maxBox}<div id="out">${recipes(S.target)}</div>`}
function list(){return`<input class="field" id="f-pq" data-in="pq" type="search" placeholder="Search name, arcana or skill" style="margin-top:3px">${chips('arc',['All','Mine',...CHART.races.map(r=>[r,hanged(r)])])}${opts()}<div id="out">${plist()}</div>`}
function plist(){
  const q=S.pq.trim().toLowerCase();
  const l=PERSONAS.filter(p=>(S.dlc||!p[10])&&(S.arc==='All'||(S.arc==='Mine'?S.own[p[0]]:p[1]===S.arc))&&(!q||p[0].toLowerCase().includes(q)||p[1].toLowerCase().includes(q)||p[5].some(s=>s[0].toLowerCase().includes(q))));
  return`<h2>${l.length} ${l.length===1?'persona':'personas'}</h2><ul class="rows paper">${l.map(p=>`<li>${plink(p,'',affin(p[3],'Weak').length?'Weak '+affin(p[3],'Weak').join(', '):'')}</li>`).join('')||'<li class="empty">'+(S.arc==='Mine'?'Open a persona and mark it as yours to build this list.':'No persona matches.')+'</li>'}</ul>`;
}
function persona(s){
  const p=BYSLUG[s];if(!p)return fusion();
  const[n,a,lv,res,st,sk,heart,hl,,un,dl]=p;
  return top(esc(n),`${hanged(a)}, level ${lv}.${un?' Needs: '+esc(un)+'.':''}${dl?' DLC.':''}`)+
  `<div class="opts" style="margin-top:0"><button class="btn lite" data-act="own" data-v="${esc(n)}" aria-pressed="${!!S.own[n]}">${S.own[n]?'Remove from mine':'Mark as mine'}</button><button class="btn" data-act="use" data-v="${esc(n)}">Use in Fuse two</button></div>
  <div class="aff">${ELS.map((e,i)=>{const k=RES(res[i]);return`<div class="${k==='Weak'?'w':k&&k!=='Extra'?'g':''}">${e}<b>${k||'-'}</b></div>`}).join('')}</div>
  <section class="paper" style="padding:12px 0">${['Strength','Magic','Endurance','Agility','Luck'].map((x,i)=>`<div class="stat"><span>${x}</span><b>${st[i]}</b><i style="width:${Math.min(100,st[i])}%"></i></div>`).join('')}<p class="sub" style="padding:10px 16px 0">${cant(p)}${heart?` Gives ${esc(heart)} at level ${hl}.`:''}</p></section>
  <h2>Skills</h2><ul class="rows paper">${sk.map(x=>skill(x,n)).join('')}</ul>
  <h2>How to fuse</h2>${opts(1)}${maxBox}<div id="out">${recipes(n)}</div>`;
}

// tower
function tower(){
  const h=top('Tartarus','')+seg('tower',[['bosses','Bosses'],['floors','Floors'],['shadows','Shadows'],['people','Rescues']]);
  return h+({bosses,floors,shadows,people})[S.tower]();
}
const bring=d=>{const s=STAGES.find(x=>x[0]===d);return s?`<p class="bring"><strong>Bring:</strong> ${s[3].map(p=>`<a href="#p-${slug(p[0])}">${esc(p[0])}</a> <span>${p[1]}</span>`).join('')}</p>`:''};
function bosses(){
  const hid=BOSSES.filter(b=>!S.spoil&&stamp(b.d)>now()+31);
  return`<ul class="rows paper" style="margin-top:3px">${BOSSES.filter(b=>!hid.includes(b)).map(b=>`<li class="boss"><p class="sub">${show(b.d)}, ${b.at}, level ${b.lv}</p><h3>${esc(b.n)}</h3><p><b>${esc(b.weak)}</b></p><p>${esc(b.how)}</p>${bring(b.d)}${b.rows?`<table>${b.rows.map(r=>`<tr><td>${esc(r[0])}</td><td>${esc(r[1])}</td></tr>`).join('')}</table>`:''}</li>`).join('')}${hid.length?`<li class="boss"><h3>${hid.length} later fights hidden</h3><p>Each one appears here about a month before its date, so names stay unspoiled.</p></li>`:''}
  </ul><label class="check"><input type="checkbox" id="f-sp" data-tog="spoil" ${S.spoil?'checked':''}>Show later bosses (spoilers)</label>
  ${S.spoil||now()>=stamp('12-25')?NOTES.filter(n=>n[3]).map(n=>`<h2>${show(n[0])}: the big choice</h2><div class="paper" style="padding:8px 16px"><p>${n[2]}</p><details><summary>Show the answer (ending spoiler)</summary><p>${n[3]}</p></details></div>`).join(''):''}`;
}
const area=s=>{const m=s.match(/^([A-Za-z]+(?: I+)?)\s+([DP])?(\d+)(?:-(\d+))?$/);return m?{block:m[1],kind:m[2],lo:+m[3],hi:+(m[4]||m[3])}:{block:s,lo:0,hi:0}};
const SH=SHADOWS.map(s=>({s,...area(s[3])}));
function floors(){
  const b=BLOCKS.find(x=>x[0]===S.block)||BLOCKS[0],m=SH.filter(x=>x.block===b[0]);
  const g={},door={};m.forEach(x=>{if(x.kind)(door[x.kind+x.lo]=door[x.kind+x.lo]||[]).push(x.s);else if(x.lo===x.hi)(g[x.lo]=g[x.lo]||[]).push(x.s)});
  const hp=s=>`<strong>${esc(s[0])}</strong><span class="sub">Level ${s[1]}, ${yen(s[5])} HP. ${elNames(s[4])}</span>`;
  return chips('block',BLOCKS.map(x=>x[0]))+`<p class="lead">${b[1]}. Opens: ${b[2]}.</p><ul class="rows paper">${Object.keys(g).sort((x,y)=>x-y).map(f=>`<li class="floor"><b>${f}F</b><div>${g[f].map(hp).join('<br>')}</div></li>`).join('')||'<li class="empty">'+(b[0]==='Adamah II'?'Story fights only. See Bosses.':'No gatekeepers.')+'</li>'}</ul>
  ${Object.keys(door).length?`<h2>Monad fights</h2><p class="lead">Optional and tougher than the block around them. The doors come first, then the three rooms of the passage.</p><ul class="rows paper">${Object.keys(door).sort().map(k=>`<li class="floor" style="grid-template-columns:74px 1fr"><b>${k[0]==='D'?'Door':'Room'} ${k[1]}</b><div>${door[k].map(hp).join('<br>')}</div></li>`).join('')}</ul>`:''}`;
}
function shadows(){return`<input class="field" id="f-sq" data-in="sq" type="search" placeholder="Search a Shadow in any block" style="margin-top:3px">${chips('block',BLOCKS.map(x=>x[0]))}<div id="out">${slist()}</div>`}
function slist(){
  const q=S.sq.trim().toLowerCase(),seen=new Set,l=SH.filter(x=>(q?x.s[0].toLowerCase().includes(q):x.block===S.block&&x.lo!==x.hi)&&!seen.has(x.s[0]+x.s[3])&&seen.add(x.s[0]+x.s[3])).sort((a,b)=>a.lo-b.lo||a.s[1]-b.s[1]);
  return`<ul class="rows paper">${l.slice(0,120).map(x=>{const w=affin(x.s[4],'Weak');return`<li class="floor" style="grid-template-columns:1fr"><div><strong>${esc(x.s[0])}</strong><span>${w.length?`<span class="bad">Weak: ${w.join(', ')}</span>`:'No weakness'}</span><br><span class="sub">${x.kind?'Monad, '+x.block:x.lo===x.hi?x.lo+'F gatekeeper':x.lo+'F to '+x.hi+'F'}. ${hanged(x.s[2])}, level ${x.s[1]}. ${['Resist','Null','Repel','Drain'].map(k=>{const v=affin(x.s[4],k);return v.length?k+' '+v.join(', '):''}).filter(Boolean).join('. ')}</span></div></li>`}).join('')||'<li class="empty">'+(q?'No Shadow matches that name.':'No regular Shadows listed here.')+'</li>'}</ul>`;
}
function people(){
  const g={};RESCUES.forEach(r=>(g[r[4]]=g[r[4]]||[]).push(r));
  return`<p class="lead" style="padding-top:14px">Go once per group, after the last person disappears. Collect rewards from Officer Kurosawa at the police station.</p>`+Object.entries(g).map(([d,l])=>`<h2>By ${show(d)}</h2><ul class="rows paper">${l.map(r=>`<li><label class="req ${S.done['m'+r[1]]?'done':''}"><input type="checkbox" id="m${r[1]}" data-done="m${r[1]}" ${S.done['m'+r[1]]?'checked':''}><div><h3>${r[1]}F: ${esc(r[3])}</h3><p class="sub">Missing from ${show(r[0])}. Reward: ${esc(r[2])}</p></div></label></li>`).join('')}</ul>`).join('')+'<p class="lead" style="padding-top:14px">More people go missing in January, due 1/30. I found no reliable floors for them, so ask Elizabeth for the range.</p>';
}

// requests
function requests(){
  const n=now(),done=REQUESTS.filter(r=>S.done['q'+r[0]]).length;
  const l=REQUESTS.filter(r=>{const d=S.done['q'+r[0]],a=stamp(r[2])<=n,late=r[3]&&stamp(r[3])<n;return S.reqs==='all'||(S.reqs==='done'?d:!d&&(S.reqs==='time'?r[3]:a&&!late))});
  if(S.reqs==='open')l.sort((a,b)=>(a[3]?stamp(a[3]):1e6)-(b[3]?stamp(b[3]):1e6)||a[0]-b[0]);if(S.reqs==='time')l.sort((a,b)=>stamp(a[3])-stamp(b[3]));
  return top('Requests',`${done} of 101 done. Finish 80 by 1/29 for her last date.`)+`<div class="meter" style="margin:3px 0 0"><i style="width:${done/1.01}%"></i></div>`+seg('reqs',[['open','Open now'],['time','Missable'],['all','All'],['done','Done']])+
  `<ul class="rows paper">${l.map(r=>{const k='q'+r[0],late=r[3]&&stamp(r[3])<n;return`<li class="req ${S.done[k]?'done':''}"><input type="checkbox" id="${k}" data-done="${k}" ${S.done[k]?'checked':''} aria-label="Request ${r[0]} done"><div><label for="${k}"><h3>${r[0]}. ${esc(r[1])}</h3></label>${r[3]?`<p class="last">${late?'Ended':'Last day'} ${show(r[3])}</p>`:''}${r[4]?`<p>${esc(r[4])}</p>`:''}<p class="sub">Reward: ${esc(r[5])}${stamp(r[2])>n?'. Opens '+show(r[2]):''}</p>${r[6]?`<p><a href="#p-${slug(r[6])}">See ${esc(r[6])}</a></p>`:''}</div></li>`}).join('')||`<li class="empty">${S.reqs==='done'?'Tick a request to move it here.':'Requests start on 5/10. Change the date in Today to see what is open.'}</li>`}</ul>`;
}

// routing
const VIEWS={today,school,links,fusion,tartarus:tower,requests};
let last='';
function draw(keep){
  const h=location.hash.slice(1)||'today',y=scrollY;let html,tab=h;
  if(h.startsWith('link-')){html=link(h.slice(5));tab='links'}
  else if(h.startsWith('p-')){html=persona(h.slice(2));tab='fusion'}
  else{if(!VIEWS[h])tab='today';html=VIEWS[tab]()}
  view.innerHTML=(APP&&tab!==h?'<button class="back" data-act="back">&#8592; Back</button>':'')+html;
  document.querySelectorAll('[data-in]').forEach(i=>i.value=S[i.dataset.in]);
  document.querySelectorAll('nav a').forEach(a=>a.hash==='#'+tab?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'));
  const on=view.querySelector('.chips [aria-pressed=true]');if(on)on.parentNode.scrollLeft=on.offsetLeft-16;
  Pics.placeAll();scrollTo(0,keep?y:0);last=h;save();
}
const out=()=>{const h=location.hash.slice(1),o=$('#out');if(!o)return;o.innerHTML=h.startsWith('p-')?recipes(BYSLUG[h.slice(2)][0]):S.mode==='find'&&h==='fusion'?recipes(S.target):h==='fusion'?plist():slist();save()};
const setDate=n=>{S.date=unstamp(Math.max(FIRST,Math.min(LAST,n)));S.month='';S.stage='';draw(1)};

// picker
const dlg=$('#picker');let slotKey='a';
function plistPick(){const q=$('#pick-q').value.trim().toLowerCase();$('#pick-list').innerHTML=PERSONAS.filter(p=>(S.dlc||!p[10])&&(!q||p[0].toLowerCase().includes(q)||p[1].toLowerCase().includes(q))).map(p=>`<li><button class="persona" data-pick="${esc(p[0])}"><span>${p[2]}</span><span class="${S.own[p[0]]?'own':''}"><b>${esc(p[0])}</b><small>${hanged(p[1])}</small></span></button></li>`).join('')||'<li class="empty">No persona matches.</li>'}
$('#pick-q').addEventListener('input',plistPick);$('#pick-x').addEventListener('click',()=>dlg.close());
$('#pick-list').addEventListener('click',e=>{const b=e.target.closest('[data-pick]');if(!b)return;S[slotKey]=b.dataset.pick;shown=40;dlg.close();draw(1)});

view.addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;const{set,v,act,id}=b.dataset;
  if(set){S[set]=v;if(set==='block'&&S.tower==='shadows')S.sq='';shown=40;return draw(1)}
  if(act==='back')history.length>1?history.back():location.hash=h0();
  if(act==='tip'){try{localStorage.setItem(TIP,'1')}catch(e){}draw(1)}
  if(act==='backup')saveBackup();
  if(act==='copy')copyProgress();
  if(act==='paste')readBackup($('#paste').value);
  if(act==='restore')restore();
  if(act==='cancel'){pending=null;say('Nothing was changed.')}
  if(act==='day')setDate(now()+ +v);
  if(act==='rank'){const r=+v;S.ranks[id]=S.ranks[id]===r?r-1:r;draw(1)}
  if(act==='pick'){slotKey=v;$('#pick-q').value='';plistPick();dlg.showModal();dlg.scrollTop=0}
  if(act==='more'){shown+=40;out()}
  if(act==='aim'){const m=b.querySelector('img').getBoundingClientRect(),p=Pics.all[id];if(e.detail){p.x=Math.min(1,Math.max(0,(e.clientX-m.left)/m.width));p.y=Math.min(1,Math.max(0,(e.clientY-m.top)/m.height));const d=b.querySelector('span');d.style.left=p.x*100+'%';d.style.top=p.y*100+'%';Pics.placeAll();Pics.keep(id)}}
  if(act==='unpic'){cropOpen=false;Pics.remove(id).then(()=>{picNote='Picture removed.';draw(1)})}
  if(act==='own'){if(S.own[v])delete S.own[v];else S.own[v]=1;draw(1)}
  if(act==='use'){S.b=S.a===v?S.b:S.a;S.a=v;S.mode='pair';save();location.hash='fusion'}
});
view.addEventListener('change',e=>{
  const t=e.target,{tog,done}=t.dataset;
  if(t.dataset.pic)addOne(t.dataset.pic,t.files[0]);
  if(t.dataset.pics)addMany([...t.files]);
  if(t.id==='backup-file'&&t.files[0])t.files[0].text().then(readBackup,()=>say("That file couldn't be opened."));
  if(tog){S[tog]=t.checked;draw(1)}
  if(done){if(t.checked)S.done[done]=1;else delete S.done[done];if(S.reqs==='open'&&done[0]==='q'){t.closest('.req').classList.add('done');save();}else draw(1)}
  if(t.id==='sel-m')setDate(stamp(t.value+'-1')+Math.min(+$('#sel-d').value,new Date(Date.UTC(2009,+t.value,0)).getUTCDate())-1);
  if(t.id==='sel-d')setDate(stamp($('#sel-m').value+'-'+t.value));
});
view.addEventListener('input',e=>{const zid=e.target.dataset.zoom;if(zid){Pics.all[zid].z=+e.target.value;Pics.placeAll();clearTimeout(zt);zt=setTimeout(()=>Pics.keep(zid),250);return}
  const k=e.target.dataset.in;if(!k)return;S[k]=k==='max'?e.target.value.replace(/\D/g,'').slice(0,2):e.target.value;shown=40;out()});
// pictures
let zt=0,queue=[],tally=[0,0];
const lost=()=>Pics.saved?'':' This browser would not save it, so it lasts only until you close the page.';
async function addOne(id,file){
  if(!file)return;
  try{const p=await Pics.read(file);await Pics.set(id,p);picNote=LINKS.find(l=>l.id===id).n+' added.'+lost()}
  catch(e){picNote="That file couldn't be opened as a picture. Try a JPEG or PNG."}
  draw(1);
}
async function addMany(files){
  if(!files.length)return;
  picNote=`Adding ${files.length} pictures...`;draw(1);
  let ok=0,bad=0;queue=[];
  for(const f of files){
    try{const p=await Pics.read(f),id=Pics.match(f.name);if(id){await Pics.set(id,p);ok++}else queue.push({p,id:''})}catch(e){bad++}
  }
  tally=[ok,bad];report(ok,bad);if(queue.length)askWho();
}
function report(ok,bad){picNote=[ok?`${ok} added.`:'',bad?`${bad} couldn't be opened. Try JPEG or PNG.`:'',ok?lost().trim():''].filter(Boolean).join(' ');draw(1)}
const who=$('#who');
function askWho(){
  const used=new Set(queue.map(q=>q.id).filter(Boolean));
  $('#who-list').innerHTML=queue.map((q,i)=>`<li class="whois"><img src="${q.p.url}" alt="Picture ${i+1}"><label>Who is this?<select class="field" id="who-${i}" data-i="${i}"><option value="">Skip</option>${Pics.SLOTS.filter(l=>l.id===q.id||!used.has(l.id)).map(l=>`<option value="${l.id}" ${l.id===q.id?'selected':''}>${esc(l.n)}${Pics.all[l.id]?' (replace)':''}</option>`).join('')}</select></label></li>`).join('');
  if(!who.open)who.showModal();
}
who.addEventListener('change',e=>{queue[+e.target.dataset.i].id=e.target.value;const f=e.target.id;askWho();$('#'+f).focus()});
$('#who-ok').addEventListener('click',async()=>{let n=0;for(const q of queue)if(q.id){await Pics.set(q.id,q.p);n++}else URL.revokeObjectURL(q.p.url);queue=[];who.close();report(tally[0]+n,tally[1])});
view.addEventListener('toggle',e=>{if(e.target.id==='backup')backOpen=e.target.open;if(e.target.classList.contains('crop')){cropOpen=e.target.open;if(cropOpen)Pics.placeAll()}},true);
addEventListener('hashchange',()=>{shown=40;backNote='';pending=null;picNote='';cropOpen=false;draw()});
draw();
Pics.load().then(()=>{if(Object.keys(Pics.all).length)draw(1)});
}
