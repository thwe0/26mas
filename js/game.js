{
const $=s=>document.querySelector(s),C=CONFIG,stage=$('#stage'),KEY='jakdu-xmas-save-5';
const fresh=()=>({scene:'scene1',i:0,love:0,seen:[],none:[],room:{},view:'r1',cam:700,back:'r2',ret:'',cast:[],guided:false});
let S=fresh(),mode='title',auto=false,fast=false,sound=true,vol=.6,cps=45;
let lang='ko',L=LANG.ko,quiet=false;try{if(localStorage.getItem('jakdu-xmas-lang')==='en')lang='en'}catch{}
const cmdBox=$('#cmd'),cmdIn=$('#cmdIn');
let typing=null,autoT=null,cur={},scale=1,paused=false;

/* ── 이미지: 파일이 있으면 넣고, 없으면 임시 표시를 유지 ── */
const known={},keep=[],probe=p=>known[p]??=new Promise(r=>{const i=new Image;i.onload=()=>{keep.push(i);(i.decode?.()??Promise.resolve()).catch(()=>{}).then(()=>r(true))};i.onerror=()=>r(false);i.src=p});
/* 맥에서 확장자가 숨겨져 이름이 cg_hahoe.png.png 처럼 된 파일도 찾아 읽습니다. 있으면 실제 경로, 없으면 '' */
const find=async p=>await probe(p)?p:await probe(p+'.png')?p+'.png':'';
/* 입 벌린 그림(mi_03~.png)이 아직 없으면 입 다문 그림(mi_03.png)을 대신 보여줍니다 */
const charFiles=(id,open)=>[...(open?[`${id}~`,`${id}_open`]:[]),id].map(n=>`images/char/${n}.png`);
/* 아직 받는 중인 그림: 임시 표시가 번쩍이지 않게 가려 둠 (css .wait) */
const wait=el=>{if(el.id==='cg'||!el.classList.contains('has'))el.classList.add('wait')};
async function fillChar(el,id,open){
  const key=id+(open?'~':'');if(el.dataset.src===key)return;el.dataset.src=key;wait(el);
  let hit='';for(const p of charFiles(id,open))if(hit=await find(p))break;
  if(el.dataset.src!==key)return;el.classList.remove('wait');
  el.classList.toggle('has',!!hit);el.style.backgroundImage=hit?`url("${hit}")`:'';
}
async function fill(el,path){
  if(el.dataset.src===path)return;el.dataset.src=path;wait(el);
  const ok=await find(path)||(path==='images/cg/cg_true.png'?await find('images/cg/cg_hang_03.png'):'');   // 진엔딩 그림을 예전 이름(cg_hang_03)으로 넣었어도 읽음
  if(el.dataset.src!==path)return;el.classList.remove('wait');
  el.classList.toggle('has',!!ok);el.style.backgroundImage=ok?`url("${ok}")`:'';
}

/* 소품 그림: images/item/ 에 있으면 그걸 쓰고, 없으면 images/tree/ 의 기본 그림. 한 자리 번호는 onmt_1 (onmt_01 로 넣어도 읽습니다) */
async function fillItem(el,id){
  if(el.dataset.src===id)return;el.dataset.src=id;wait(el);let hit='';
  const names=[id,id.replace(/^onmt_(\d)(?!\d)/,'onmt_0$1')].filter((n,i,a)=>a.indexOf(n)===i);
  find:for(const d of['item','tree'])if(d==='item'||/^(onmt_[\d-]+|star)$/.test(id))for(const n of names)if(hit=await find(`images/${d}/${n}.png`))break find;
  if(el.dataset.src!==id)return;el.classList.remove('wait');el.classList.toggle('has',!!hit);el.style.backgroundImage=hit?`url("${hit}")`:'';
}

/* ── 화면 크기 맞춤 ── */
function fit(){scale=Math.min(innerWidth/1920,innerHeight/1080);stage.style.transform=`translate(${(innerWidth-1920*scale)/2}px,${(innerHeight-1080*scale)/2}px) scale(${scale})`}
addEventListener('resize',fit);fit();

/* ── 소리 (js/sound.js) ── */
const snd=makeSound();
function fx(n){if(!quiet)snd.fx(n)}
for(const n of['pointerdown','keydown'])addEventListener(n,()=>snd.wake(),{capture:true});   // 브라우저는 한 번 누른 뒤부터 소리를 허락합니다
/* 지금 보는 곳에 맞춰 바람과 모닥불 소리를 조절. 거실에서는 벽난로까지의 거리로 계산합니다 */
function ambience(){
  const A=C.ambient;if(mode==='title'){snd.ambient({wind:A.windMax*A.wind.title});return}
  const v=S.view,[at,base]=A.fire[v]||[null,0];let near=base,pan=0;
  if(at!=null){const d=at-(S.cam+960);near=Math.max(.12,base*(1-Math.abs(d)/A.reach));pan=Math.max(-.7,Math.min(.7,d/1800))}
  if(!S.room.fire)near=0;const hush=mode==='end'||stage.classList.contains('black')?.35:1;
  snd.ambient({wind:A.windMax*(A.wind[v]??.3)*hush,fire:A.fireMax*near**1.3*hush,near,pan});
}

/* ── 방과 시점 ── */
const W=WORLD,world=$('#world'),bgBox=$('#bg'),bgs={};
const loadBg=f=>bgs[f]??=(()=>{const i=new Image;i.alt='';i.decoding='sync';i.ready=new Promise(r=>{i.onload=()=>(i.decode?.()??Promise.resolve()).catch(()=>{}).then(r);i.onerror=r});i.src='images/bg/'+f;return i})();
function bgFile(){const v=W.views[S.view],r=S.room;if(r.got&&v.got)return v.got;if((S.view==='tree'||S.view==='fireplace')&&!r.put)return v.off;return(r.cup==='open'&&r.light&&v.open)||(r.socks&&v.socks)||(r.light&&v.light)||(r.fire&&r.box!=='done'&&v.box)||(r.fire&&v.fire)||v.off}
let fading=false;
async function drawBg(cut){
  const f=bgFile();if(bgBox.dataset.f===f)return;bgBox.dataset.f=f;if(!cut)fading=true;
  const i=loadBg(f);await i.ready;if(bgBox.dataset.f!==f)return;
  const old=[...bgBox.children].filter(x=>x!==i),t=cut||!old.length?0:C.fadeTime;
  bgBox.append(i);if(t)i.animate?.([{opacity:0},{opacity:1}],{duration:t});
  const end=()=>{if(bgBox.dataset.f!==f)return;for(const x of old)x.remove();if(!moving)fading=false};
  t?setTimeout(end,t+20):end();
}
/* 트리, 상자처럼 배경 위에 얹는 물건 */
const props=$('#props');
const GLOW='<b></b><b></b>';   // 별 뒤 흰 빛 (css .starlight)
props.innerHTML=`<div class="p starlight" data-p="starglow" style="left:${W.star[0]}px;top:${W.star[1]}px">${GLOW}</div><div class="p" data-p="star" style="left:${W.star[0]}px;top:${W.star[1]}px"></div>`+W.hang.map(([id,x,y])=>`<div class="p hang" data-p="${id}" style="left:${x}px;top:${y}px"></div>`).join('');
for(const e of props.querySelectorAll('.hang'))fillItem(e,e.dataset.p);
fillItem(props.querySelector('[data-p=star]'),'star');
function drawProps(){
  const r=S.room,v=S.view,t=+r.tree||0,vis={star:v==='tree'&&r.star,starglow:v==='tree'&&r.star};
  for(const[id,,,n]of W.hang)vis[id]=v==='tree'&&t>=n;
  for(const e of props.children)e.classList.toggle('on',!!vis[e.dataset.p]);
  props.dataset.light=r.light?'light':r.fire?'fire':'off';
}
function setView(v,cam){if(!W.views[v])v='r1';if(S.view!==v)S.back=/^r[12]$/.test(S.view)?S.view:S.back;S.view=v;S.cam=cam??W.cam[v]??0}
function moveCam(){if(moving)return;S.cam=Math.max(W.views[S.view].min||0,Math.min(W.views[S.view].w-1920,S.cam));world.style.transform=`translateX(${-S.cam}px)`;ambience()}
/* 장소를 옮길 때: 배경 → 검은 화면 → 새 배경. 전체 시간은 C.moveTime (그림이 아직 안 왔으면 올 때까지 검은 화면) */
let shown='',moving=false;const veil=$('#veil');
function drawRoom(){
  if(!W.views[S.view])setView('r1');
  if(moving)return;
  if(!shown||shown===S.view||!C.moveTime||stage.classList.contains('black')||!veil.animate){drawNow();return}
  moving=fading=true;stage.classList.add('moving');
  const half=C.moveTime*.46,from=getComputedStyle(veil).opacity;veil.getAnimations().forEach(a=>a.cancel());
  const out=veil.animate([{opacity:from},{opacity:1}],{duration:half,easing:'ease-in',fill:'forwards'});
  setTimeout(async()=>{
    await loadBg(bgFile()).ready;moving=false;await drawNow(true);stage.classList.remove('moving');out.cancel();
    veil.animate([{opacity:1},{opacity:1,offset:.12},{opacity:0}],{duration:C.moveTime-half,easing:'ease-out'}).onfinish=()=>{if(!moving)fading=false};
  },half);
}
function drawNow(cut){shown=S.view;stage.dataset.view=S.view;world.style.width=W.views[S.view].w+'px';const p=drawBg(cut);drawProps();moveCam();blurBg();return p}
const FX2=makeFx($('#fx'),W.fx,'images/bg/');
/* 캐릭터가 나와서 대화할 때만 배경을 흐리게 */
{const b=$('#blur').style,v=`blur(${C.blur}px)`;b.webkitBackdropFilter=v;b.backdropFilter=v}   // 사파리에서도 되게 값을 직접 넣음
function blurBg(){const on=(mode==='talk'||mode==='choice')&&!bare&&S.cast.length>0;$('#blur').classList.toggle('on',on);FX2.set(shown||S.view,!!S.room.fire,on,S.room.socks)}

/* ── 캐릭터 ── */
for(const w of['mi','ja']){const e=$('#'+w);e.innerHTML='<span></span>';e.classList.add('off')}
/* 일러스트나 검은 화면에서는 대본에 [mi_01] 이 있어도 캐릭터를 띄우지 않습니다 */
let bare=false;
function drawCast(full){
  for(const w of['mi','ja']){
    const e=$('#'+w),c=!bare&&S.cast.find(x=>x.who===w),big=full.includes(w),p=C.char[w][big?'full':'small'];
    if(!c){e.style.opacity=0;e.classList.add('off');continue}
    // 위치와 크기를 transform 하나로 움직여야 끊기지 않습니다. 새로 나올 때는 제자리에서 나타납니다.
    const fresh=e.classList.contains('off');if(fresh)e.style.transition='none';
    e.style.transform=`translate(${p.x-364}px,${p.y}px) scale(${p.scale})`;
    if(fresh){e.offsetWidth;e.style.transition=''}
    e.style.opacity=big?1:C.charSmallOpacity;e.classList.remove('off');e.dataset.size=big?'full':'small';
    {const id=`${w}_${c.n}`;e.querySelector('span').textContent=`${id}${c.open?'~':''}\n${L.expr[id]||C.expr[id]||''}\n${c.open?L.open:L.closed}`;e.dataset.mouth=c.open?'open':'closed';fillChar(e,id,c.open)}
  }
}

/* ── 소품 ── */
function drawItems(list,full=[]){
  const key=JSON.stringify([lang,list,S.cast.map(c=>c.who)]),box=$('#items');if(box.dataset.k===key){sizeItems(full);return}box.dataset.k=key;box.replaceChildren();
  const ja=S.cast.some(c=>c.who==='ja'),groups={};
  for(const it of list)(groups[it.pos||(ja?'중앙':list.length===1?'혼자':'오른쪽')]??=[]).push(it.id);
  for(const[pos,ids]of Object.entries(groups)){
    const sets=C.itemPos[pos]||C.itemPos.중앙,set=sets[ids.length]||sets[4]||sets[1];
    ids.forEach((id,i)=>{let[x,y,k,r=0]=set[i%set.length];const m=C.itemScale?.[id]||1;y-=209*k*(m-1);if(pos==='왼쪽')x+=209*k*(m-1);k*=m;y-=C.itemUp?.[id]||0;x+=C.itemX?.[id]||0;const e=document.createElement('div');e.className='item';e.dataset.id=id;e.at=[x,y,k,r];e.owner=[pos==='왼쪽'?'mi':pos==='오른쪽'?'ja':C.itemOwner[id]].find(w=>S.cast.some(c=>c.who===w));e.dataset.pos=pos;
      e.innerHTML='<span></span>';e.lastChild.textContent=L.items[id]||C.items[id]||id;box.append(e);fillItem(e,id);
      const h=document.createElement('i');h.className='halo';h.dataset.id=id;h.at=[x,y,k,0];h.owner=e.owner;h.dataset.pos=pos;box.prepend(h);
      if(id==='star'){h.classList.add('starlight');h.innerHTML=GLOW}});
  }
  sizeItems(full);
}
/* 들고 있는 캐릭터가 작아지면 소품도 같은 비율로, 바닥 높이를 맞춰 작아집니다 */
function sizeItems(full){
  for(const e of $('#items').children){
    let[x,y,k,r]=e.at;const small=e.owner&&!full.includes(e.owner);
    if(small){const a=C.char[e.owner].full,b=C.char[e.owner].small,m=b.scale/a.scale;y+=209*k*(1-m);if(e.dataset.pos!=='중앙')x=b.x+(x-a.x)*m;k*=m}
    e.style.transform=`translate(${x-209}px,${y-209}px) rotate(${r}deg) scale(${k})`;e.style.opacity=small?C.charSmallOpacity:1;e.dataset.size=small?'small':'full';
  }
}

/* ── 채팅, 일러스트 ── */
/* 채팅이 오가는 사이의 미대감 대사에는 핸드폰을 켜 둔 채로 대화창을 띄웁니다 */
function heldChat(){const b=blocks(S.scene),n=/\[채팅\s*(\d+)/;if(!b.slice(S.i+1).some(x=>n.test(x)))return;for(let k=S.i-1;k>=0;k--){const m=b[k].match(n);if(m)return m[1]}}
const chat=$('#chat');chat.style.width=C.chat.w+'px';chat.style.left=C.chat.x+'px';chat.style.top=C.chat.y+'px';chat.classList.add('off');
/* 채팅 이미지 23장을 시작할 때 미리 받아 핸드폰 안에 겹쳐 두고, 컷마다 보이는 장만 바꿉니다 */
const CHAT_N=23,shots={};
function loadChats(dir){
  if(shots[dir])return shots[dir];
  const set=shots[dir]=Array.from({length:CHAT_N},(_,n)=>{const i=new Image;i.alt='';i.decoding='sync';i.fetchPriority='high';i.dataset.shot=dir+'/'+n;chat.append(i);
    i.ready=new Promise(r=>{i.onload=()=>(i.decode?.()??Promise.resolve()).catch(()=>{}).then(()=>r(true));i.onerror=()=>r(false)});i.src=`images/${dir}/${n}.png`;return i});
  set.ready=Promise.all(set.map(i=>i.ready));return set;
}
let chatDir='chat',chatT;
function checkChatEn(){if(lang==='en')probe('images/chat_en/1.png').then(ok=>{if(ok){loadChats('chat_en');chatDir='chat_en'}});else chatDir='chat'}
function drawChat(n){
  clearTimeout(chatT);if(!n){chat.classList.add('off');return}
  const set=async k=>{
    chat.dataset.n=k;let i=loadChats(chatDir)[k];
    if(!await i.ready)i=loadChats('chat')[k];await i.ready;
    if(chat.dataset.n!==k)return;
    for(const x of chat.children)x.classList.toggle('on',x===i);
  };
  if(chat.dataset.n!==n){if(n==='1'&&chat.classList.contains('off')){set('0');chatT=setTimeout(()=>set('1'),250)}else set(n)}
  const first=chat.classList.contains('off');chat.classList.remove('off');
  // 처음 나올 때만 핸드폰이 톡 튀어나옵니다. 메시지가 바뀔 때는 그림만 바뀝니다
  if(first)chat.animate?.([{transform:'translateY(260px) scale(.55) rotate(6deg)',opacity:0},{transform:'translateY(-26px) scale(1.07) rotate(-1.5deg)',opacity:1,offset:.62},{transform:'translateY(6px) scale(.985)',offset:.82},{transform:'none'}],{duration:460,easing:'ease-out'});
}
const cg=$('#cg');cg.classList.add('off');let hasTree=false;
function drawCg(id){if(id==='cg_tree'&&!hasTree){find('images/cg/cg_tree.png').then(ok=>{if(ok)hasTree=true});id=''}stage.classList.toggle('cg',!!id);cg.classList.toggle('off',!id);if(!id)return;if(id==='cg_hahoe')S.hahoe=true;cg.innerHTML='<div></div>';cg.firstChild.textContent=L.cg[id]||C.cg[id]||id;const s=document.createElement('small');s.textContent=`${id}.png  1920 × 1080`;cg.firstChild.append(s);fill(cg,`images/cg/${id}.png`)}

/* ── 대본 읽기 ── */
const cache={},blocks=n=>cache[n]??=SCRIPT[n].split(/^[ \t]*\/[ \t]*$/m).map(s=>s.trim()).filter(Boolean);
const WHO={미:'mi',자:'ja'};
/* 영문은 한국어 컷과 순서로 짝을 맞춥니다 */
const enMap={};
function en(scene,i){
  if(!enMap[scene]){
    const m=enMap[scene]={},ko=blocks(scene),src=(SCRIPT_EN[scene]||'').split(/^[ \t]*\/[ \t]*$/m).map(s=>s.trim()).filter(Boolean);
    const idx=ko.map((b,k)=>k).filter(k=>/^#(choice|end)\b/.test(ko[k])||(ko[k][0]!=='#'&&parse(ko[k]).text));
    if(idx.length!==src.length)console.warn(`영문 컷 개수가 다릅니다: ${scene} (한국어 ${idx.length}, 영문 ${src.length})`);
    idx.forEach((k,n)=>m[k]=src[n]);
  }
  return enMap[scene][i];
}
function parse(b){
  const o={cast:[],items:[],full:[],love:0};
  b=b.replace(/\(\s*((?:\[[^\]]+\]\s*)+)\/\s*(왼쪽|중앙|오른쪽)\s*\)/g,(_,g,p)=>g.replace(/\]/g,'/'+p+']')).replace(/\{([+-]?\d+)\}/g,(_,n)=>{o.love+=+n;return''}).replace(/\[([^\]]+)\]/g,(_,t)=>{
    t=t.trim();let m;
    if(m=t.match(/^(\*?)(mi|ja)_(\d+)(~?)$/)){o.cast.push({who:m[2],n:m[3],open:!!m[4]});if(m[1])o.full.push(m[2])}
    else if(m=t.match(/^채팅\s*(\d+)/))o.chat=m[1];
    else if(m=t.match(/^효과음\s*(\S+)/))o.fx=m[1];
    else if(t==='검은화면')o.black=true;
    else if(t==='트리')o.scene=true;
    else if(C.cg[t])o.cg=t;
    else{const[,id,pos]=t.match(/^(onmt_\d+(?:-\d+)?|[^\/-]+?)\s*(?:[\/-]\s*(.+))?$/)||[,t];o.items.push({id:C.itemAlias[id]||id.replace(/^onmt_0(\d)/,'onmt_$1'),pos})}
    return''});
  const m=b.trim().match(/^(미|자|나|말대가리)\s*:\s*([\s\S]*)$/);
  o.who=m?m[1]:'';o.text=(m?m[2]:b).split('\n').map(s=>s.trim()).join('\n').trim();
  if(WHO[o.who])o.full.push(WHO[o.who]);
  return o;
}

/* ── 진행 ── */
function setMode(m){mode=m;if(m!=='talk'&&m!=='end'){bare=cap=false;stage.classList.remove('cap')}stage.dataset.mode=m;clearTimeout(autoT)}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch{}}
function go(n){if(!SCRIPT[n]){console.error('없는 장면:',n);return}S.scene=n;S.i=0}
function pairs(s){return s.split(',').map(x=>x.split('=>').map(y=>y.trim()))}
function run(){
  stopType();
  for(;;){
    const b=blocks(S.scene)[S.i];if(!b)return;
    if(b[0]!=='#'){
      const o=parse(b);
      if(lang==='en'&&o.text){
        const t=en(S.scene,S.i);
        if(t==='-'){S.love+=o.love;S.i++;continue}
        if(t==='_')o.text='';
        else if(t){const m=t.match(/^(Mi|Ja)\s*:\s*([\s\S]*)$/);if(m){o.who=m[1]==='Mi'?'미':'자';o.full.push(WHO[o.who])}o.text=m?m[2]:t}
      }
      save();show(o);return}
    const[,cmd,arg]=b.match(/^#(\S+)\s*([\s\S]*)$/);
    if(cmd==='goto')go(arg);
    else if(cmd==='branch')go(S.love<=C.badMax?'ending_bad':S.love<=C.goodMax?'ending_good':'ending_true');
    else if(cmd==='clear'){S.cast=[];S.i++}
    else if(cmd==='room'){const[k,v]=arg.split('=');S.room[k]=v;drawRoom();S.i++}
    else if(cmd==='view'){const[v,c]=arg.split(/\s+/);setView(v,c&&+c);S.i++}
    else if(cmd==='return'){go(S.ret||'scene5_search');S.i=S.retI||0}   // 누르기 전 탐색으로 바로 (트리로 돌아가지 않음)
    else if(cmd==='choice'){
      let a=arg;const t=lang==='en'&&en(S.scene,S.i);
      if(t){const e=t.slice(1).split('|').map(s=>s.trim());a=[e[0],...arg.split('|').slice(1).map((x,k)=>`${e[k+1]} => ${x.split('=>')[1].trim()}`)].join('|')}
      save();choice(a);return}
    else if(cmd==='explore'){if(explore(arg)){save();return}}
    else if(cmd==='end'){ending(...((lang==='en'&&en(S.scene,S.i)?.slice(1))||arg).split('|').map(s=>s.trim()));return}
    else{console.error('모르는 명령:',b);S.i++}
  }
}
function show(o){
  // 엔딩에 들어가면 자동넘김과 2배속은 꺼지고 버튼도 사라집니다
  const fin=/^ending_/.test(S.scene);snd.music(/^ending_(true|star)$/.test(S.scene));stage.classList.toggle('fin',fin);if(fin&&(auto||fast)){auto=fast=false;press('#bAuto',false);press('#bFast',false)}
  setMode('talk');cur=o;darkIn=!!o.black&&!stage.classList.contains('black');stage.classList.toggle('black',!!o.black);stage.classList.toggle('cap',cap=!!(o.cg||o.scene)&&!o.black);bare=!!(o.cg||o.scene&&!o.cast.length||o.black);drawRoom();   // cap: 일러스트 위에서는 대화창 대신 아래에 흰 글씨
  if(o.cast.length)S.cast=o.cast;
  else{const loud=o.text[0]!=='('&&/[가-힣ㄱ-ㅎa-z]/i.test(o.text);S.cast=S.cast.map(c=>({...c,open:loud&&WHO[o.who]===c.who}))}
  const chatSay=o.chat&&(o.who==='나'||o.who==='말대가리');
  drawCast(o.full);blurBg();drawItems(o.items,o.full);drawChat(o.chat||heldChat());if(!o.black)drawCg(o.cg);if(o.fx)fx(o.fx);
  const hide=!!(!o.text||(chatSay&&!C.chatTextInDialog&&!(lang==='en'&&chatDir==='chat'))),d=$('#dialog'),n=$('#name'),w=WHO[o.who]||'';
  d.classList.remove('mi','ja','done');if(w)d.classList.add(w);d.classList.toggle('off',hide);fill(d,`images/ui/dialog_${w||'narr'}.png`);
  n.className=w||(o.who?'chat':'');n.classList.toggle('off',hide||cap||!o.who);n.textContent=L.names[o.who]||'';
  if(cap&&!hide&&o.who)o.text=`${lang==='ko'?o.who:L.names[o.who]} : ${o.text}`;   // 이름표 대신 글 앞에 '미 : '
  type(hide?'':o.text);
}
function hideTalk(){$('#dialog').classList.add('off');$('#name').classList.add('off')}
/* 글이 길면 상자에 맞게 글자를 줄입니다 */
function fitText(el,size,max){do{el.style.fontSize=size+'px';if((max?el.offsetHeight:el.scrollHeight)<=(max||el.clientHeight))break;size-=2}while(size>20)}
function stopType(){clearTimeout(typing);typing=null}
/* 가운데 정렬 글을 한 글자씩: 아직 안 나온 글자는 투명하게 자리만 잡아 두어 줄이 흔들리지 않습니다 */
let darkIn=false,cap=false;
function typeGlow(el,t,done,wait=250){
  const ch=[...t],a=document.createElement('span'),b=document.createElement('span');let k=0;b.style.visibility='hidden';b.textContent=t;el.replaceChildren(a,b);
  const step=()=>{typing=null;k++;a.textContent=ch.slice(0,k).join('');b.textContent=ch.slice(k).join('');k<ch.length?typing=setTimeout(step,1000/(cps*C.blackSpeed*(fast?2:1))):done()};
  typing=setTimeout(step,wait);
}
function type(t){
  const el=$('#text'),ch=[...t];let k=0;
if(cur.black){stopType();el.textContent=t;fitText(el,C.fontSize.black,320);typeGlow(el,t,typed,darkIn?1100:250);return}
if(cap&&t){stopType();el.textContent=t;fitText(el,C.fontSize.caption,230);typeGlow(el,t,typed);return}
el.textContent=t;stopType();fitText(el,C.fontSize.dialog,180);el.textContent='';
  const step=()=>{typing=null;k+=1;el.textContent=ch.slice(0,k).join('');k<ch.length?typing=setTimeout(step,1000/cps/(fast?2:1)):typed()};
  ch.length?step():typed();
}
function typed(){stopType();$('#text').textContent=$('#dialog').classList.contains('off')?'':cur.text;$('#dialog').classList.add('done');arm()}
function arm(){clearTimeout(autoT);if((auto||fast)&&mode==='talk'&&!typing&&!paused)autoT=setTimeout(next,(900+(cur.text||'').length*55)/(fast?2:1))}
function next(){
  if(mode!=='talk'||paused)return;
  if(typing){typed();return}
  S.love+=cur.love||0;S.i++;run();
}
function choice(arg){
  const[q,...a]=arg.split('|').map(s=>s.trim());
  setMode('choice');drawRoom();S.cast=S.cast.map(c=>({...c,open:false}));drawCast([]);sizeItems([]);drawChat();drawCg();$('#question').textContent=q;fitText($('#question'),C.fontSize.question);fill($('#question'),'images/ui/choice_q.png');
  $('#answers').replaceChildren(...a.map(x=>{const[t,to]=x.split('=>').map(s=>s.trim()),b=document.createElement('button');b.textContent=t;b.dataset.to=to;fill(b,'images/ui/choice_a.png');b.onclick=e=>{e.stopPropagation();fx('클릭');go(to);run()};return b}));
  for(const b of $('#answers').children)fitText(b,C.fontSize.answer);
}
function ending(kind,name){
  const dark=stage.classList.contains('black'),K=$('#endKind'),N=$('#endName'),E=$('#end');
  clearTimeout(endT);stopType();setMode('end');showNote(false);
  K.textContent=kind;N.textContent=name;K.style.visibility=N.style.visibility='hidden';E.classList.remove('ready');E.classList.toggle('dark',dark);E.classList.add('show');
  try{localStorage.removeItem(KEY)}catch{}
  const fin=()=>{stopType();K.style.visibility=N.style.visibility='';K.textContent=kind;N.textContent=name;E.classList.add('ready');endAt=performance.now()};
  // 검은 화면이 다 덮은 다음에야 화면을 치우고 엔딩 이름을 찍기 시작합니다. 덮이는 동안에는 Enter 를 눌러도 이름이 먼저 나오지 않습니다
  endDone=()=>{};
  endT=setTimeout(()=>{
    if(mode!=='end')return;
    bare=cap=false;stage.classList.remove('cap');
    drawCg(cur.cg);drawItems([]);drawChat();hideTalk();S.cast=[];blurBg();ambience();
    endDone=fin;K.style.visibility='';typeGlow(K,kind,()=>{N.style.visibility='';typeGlow(N,name,fin)},400);
  },dark?0:1300);
}

let endAt=0,endDone=null,fullAt=0,endT;
/* 개발자의 말(dev), 작가의 말(author). 화살표, Enter, Esc 로 엔딩 화면에 돌아감 */
function showNote(v){const n=$('#note');n.hidden=!v;n.classList.toggle('credit',v==='credit');n.classList.remove('edit');$('#posBox')?.remove();if(!v)creditEdit=false;if(!v){clearInterval(artT);return}
  $('#note h3').textContent={dev:L.ui.note,author:L.ui.author,credit:L.ui.credit}[v];$('#note p').textContent=L[v+'Note'];v==='credit'?creditArt():noteArt(v);
  const b=$('#note .body');b.scrollTop=0;b.focus({preventScroll:true})}

/* 오른쪽 그림: 게임에 나온 일러스트가 한 장씩 페이드로 돌아갑니다. 남는 자리는 같은 그림을 흐리게 깔아 채움. 하회탈은 본 사람만, 진엔딩은 트루 엔딩에서만 */
let artT;
/* 크레딧 오른쪽: 크레딧용 배경 위에, 오너먼트를 전부 걸어 둠 (어느 엔딩이든 별, 하회탈까지 다). 자리는 config.js 의 creditHang */
let creditEdit=false;   // '배치' 명령으로 열었을 때만 true. 올린 사이트에서는 안 열립니다 (goNote 참고)
function creditArt(){
  clearInterval(artT);const pic=$('#note .pic'),box=$('#note .arts'),bg=document.createElement('div'),tree=document.createElement('div'),pos=creditEdit?JSON.parse(JSON.stringify(C.creditHang)):C.creditHang;pic.replaceChildren();pic.style.backgroundImage='';
  bg.className='creditbg';tree.className='mytree';const put=(e,id)=>{const[x,y,k=1]=pos[id];e.style.left=x+'px';e.style.top=y+'px';e.style.transform=`scale(${.854*k})`};
  for(const o of props.querySelectorAll('.p')){const id=o.dataset.p==='starglow'?'star':o.dataset.p;if(!pos[id])continue;const e=o.cloneNode(true);e.classList.add('on');put(e,id);tree.append(e)}
  if(pos.onmt_15){const e=document.createElement('div');e.className='p on hang deep';e.dataset.p='onmt_15';fillItem(e,'onmt_15');put(e,'onmt_15');tree.prepend(e)}   // 하회탈은 트리 깊숙이
  box.replaceChildren(bg,tree);$('#note').classList.toggle('edit',creditEdit);$('#posBox')?.remove();if(!creditEdit)return;
  const d=document.createElement('div');d.id='posBox';d.innerHTML='<textarea readonly spellcheck="false"></textarea><button></button>';$('#note').append(d);const t=d.firstChild,b=d.lastChild;$('#note h3').textContent='오너먼트 배치';b.textContent='전체 복사';
  b.onclick=v=>{v.stopPropagation();t.select();let ok=false;try{ok=document.execCommand('copy')}catch{}if(!ok)navigator.clipboard?.writeText(t.value);b.textContent='복사됨! config.js 의 creditHang 에 붙여넣기';b.blur()};
  const show=()=>{t.value='  creditHang: {\n'+Object.entries(pos).map(([k,v])=>`    '${k}': [${v.join(', ')}],`).join('\n')+'\n  },';b.textContent='전체 복사'};show();
  const same=id=>tree.querySelectorAll(id==='star'?'[data-p^=star]':`[data-p="${id}"]`);
  for(const e of tree.children){const id=e.dataset.p;if(id==='starglow')continue;let g=null;
    const to=(x,y,k)=>{pos[id]=[x,y,k];same(id).forEach(n=>put(n,id));show()};
    e.onpointerdown=v=>{v.preventDefault();e.setPointerCapture(v.pointerId);g=[v.clientX,v.clientY,...pos[id]]};
    e.onpointermove=v=>{if(g)to(Math.round(g[2]+(v.clientX-g[0])/scale),Math.round(g[3]+(v.clientY-g[1])/scale),pos[id][2]??1)};
    e.onpointerup=e.onpointercancel=()=>g=null;
    e.onwheel=v=>{v.preventDefault();to(pos[id][0],pos[id][1],Math.max(.3,Math.min(3,+((pos[id][2]??1)-Math.sign(v.deltaY)*.02).toFixed(2))))}}
}
async function noteArt(v){
  clearInterval(artT);const pic=$('#note .pic'),box=$('#note .arts');pic.replaceChildren();box.replaceChildren();
  const own=await find(`images/cg/note_${v}.png`);if($('#note').hidden||box.querySelector('.mytree'))return;
  pic.style.backgroundImage=own?`url("${own}")`:'';if(own)return;
  const ok=/^ending_(true|star)$/.test(S.scene),ids=C.noteCgs.filter(id=>id==='cg_hahoe'?S.hahoe:id==='cg_true'?ok:true);
  const make=t=>ids.map(id=>{const e=document.createElement(t);e.dataset.id=id;fill(e,`images/cg/${id}.png`);return e}),back=make('i'),front=make('figure');
  front.forEach((e,n)=>e.textContent=L.cg[ids[n]]||C.cg[ids[n]]||ids[n]);pic.replaceChildren(...back);box.replaceChildren(...front);
  let n=0;const show=()=>{for(const l of[back,front])l.forEach((e,k)=>e.classList.toggle('on',k===n))};
  box.offsetWidth;show();clearInterval(artT);if(ids.length>1)artT=setInterval(()=>{n=(n+1)%ids.length;show()},C.noteCgTime);
}

/* ── 탐색 ── */
let ex=null,note=false;
const part=(arg,k)=>(arg.split(';').map(s=>s.trim()).find(p=>p.startsWith(k))||'').slice(k.length).trim();
function explore(arg){
  const need=part(arg,'need=').split(',').map(s=>s.trim()).filter(Boolean),then=part(arg,'then=>');
  if(need.length&&need.every(n=>S.seen.includes(n))){go(then);return false}
  const targets=Object.fromEntries(pairs(arg.split(';')[0]).filter(([id])=>!S.seen.includes(id)));
  if(S.room.put&&!S.seen.includes('쓰레기통'))targets['쓰레기통']='scene5_hidden';
  const enter=part(arg,'enter=').split('>').map(s=>s.trim());ex={targets,need,enter,goal:part(arg,'goal='),turn:part(arg,'turn=')};S.ret=S.scene;S.retI=S.i;
  S.cast=[];drawCast([]);drawItems([]);drawChat();drawCg();closeNote();
  setMode('explore');refresh();
  if(!S.guided){S.guided=true;paused=true;$('#guide').classList.add('show')}
  return true;
}
function refresh(){
  drawRoom();
  {const g=L.goals[ex.goal]||'';$('#goal').textContent=g;$('#goal').hidden=!g}
  $('#bTurn').textContent=/^r[12]$/.test(S.view)?L.ui.turn:L.ui.back;
  $('#spots').replaceChildren(...W.zones.filter(z=>z.view===S.view&&(!z.when||z.when(S.room))&&(z.to?ex.turn!=='star':z.none?z.none===ex.turn:z.set||ex.targets[z.id])&&(!z.needs||ex.targets[z.needs])).map(z=>{
    const b=document.createElement('button'),[x,y,w,h]=z.box;b.dataset.id=z.id;b.className=z.to?(z.to==='tree'&&ex.targets.트리자리?'find':'nav'):z.none?'find none':'find';b.setAttribute('aria-label',L.inspectAny);
    b.style.cssText=`left:${x}px;top:${y}px;width:${w}px;height:${h}px`;b.onclick=e=>{e.stopPropagation();if(moved||paused)return;if(note){closeNote();return}hit(z)};return b}));
  twinkle();
}
/* 지금 차례의 오너먼트가 있을 것 같은 곳에만 작은 별 하나. 이미 뒤져서 없던 곳은 사라집니다 */
function twinkle(){
  const list=W.zones.filter(z=>z.view===S.view&&(!z.when||z.when(S.room))&&(z.none?z.none===ex.turn&&!S.none.includes(z.id):z.hint?ex.targets[z.hint]:z.orn&&ex.targets[z.needs||z.id]));
  for(const z of list){
    const[x,y,w,h]=z.box,d=34;let k=[...z.id].reduce((a,c)=>a*31+c.codePointAt(0)>>>0,7);const rnd=()=>(k=k*1103515245+12345>>>0)/4294967296;rnd();
    const p=z.near?z.near[Math.floor(rnd()*z.near.length)].map(v=>v+(rnd()-.5)*14):[x+w*(.36+.28*rnd()),y+h*(.36+.28*rnd())],e=document.createElement('i');
    e.className='tw';e.style.cssText=`left:${p[0]-d/2}px;top:${p[1]-d/2}px;width:${d}px;height:${d}px;animation-delay:${(-1.5*rnd()).toFixed(2)}s`;$('#spots').append(e)}
}
function hit(z){
  fx(z.sfx||'클릭');
  if(z.to){setView(z.to);const[v,to]=ex.enter;if(v===z.to&&(SCRIPT[to]||ex.targets[to])){if(!SCRIPT[to])S.seen.push(to);go(SCRIPT[to]?to:ex.targets[to]);run();return}refresh();save()}
  else if(z.set){Object.assign(S.room,z.set);refresh();save()}
  else if(z.none){if(!S.none.includes(z.id)){S.none.push(z.id);refresh();save()}note=true;cur={text:L.none};const d=$('#dialog');d.classList.remove('mi','ja','done','off');fill(d,'images/ui/dialog_narr.png');$('#name').classList.add('off');stage.classList.add('note');type(L.none)}
  else{if(ex.need.includes(z.id)||z.id==='쓰레기통')S.seen.push(z.id);go(ex.targets[z.id]);run()}
}
function closeNote(){note=false;stage.classList.remove('note');stopType();hideTalk()}
function turn(){
  if(mode!=='explore'||paused||ex.turn==='star')return;   // 별은 트리 앞에서만 찾습니다
  if(fading)return;   // 배경 페이드 인이 끝나야 다시 돌 수 있습니다
  closeNote();
  setView(S.view==='r1'?'r2':S.view==='r2'?'r1':S.back||'r2');
  refresh();fx('클릭');save();
}
let drag=null,moved=false;
stage.addEventListener('wheel',e=>{if(mode!=='explore'||paused)return;e.preventDefault();S.cam+=(Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY)*(e.deltaMode?30:1);moveCam()},{passive:false});
stage.addEventListener('pointerdown',e=>{moved=false;if(mode==='explore'&&!paused)drag={x:e.clientX,cam:S.cam}});
addEventListener('pointermove',e=>{if(!drag)return;const d=(e.clientX-drag.x)/scale;if(Math.abs(d)>10)moved=true;if(moved){S.cam=drag.cam-d;moveCam()}});
for(const n of['pointerup','pointercancel'])addEventListener(n,()=>drag=null);

/* ── 입력 ── */
stage.addEventListener('click',e=>{if(e.target.closest('button,.over'))return;if(note){if(!moved)closeNote()}else next()});
addEventListener('keydown',e=>{
  if(e.code==='Space'&&e.shiftKey&&(e.metaKey||e.ctrlKey)){e.preventDefault();if(!e.repeat)cmdBox.hidden?openCmd():closeCmd();return}
  if(!cmdBox.hidden){if(e.key==='Escape')closeCmd();return}
  if(paused){if(e.key==='Escape'&&$('#settings').classList.contains('show'))closeSet();return}
  if(mode==='end'){if(creditEdit&&e.key!=='Escape')return;if(e.key==='Escape')showNote(false);else if(e.key==='Enter'&&!e.repeat&&!e.target.closest?.('button')){if(!$('#end').classList.contains('ready'))endDone();else if(!$('#note').hidden)showNote(false);else if(performance.now()-endAt>700)toMain()}return}
  if(e.key==='Enter'&&!e.repeat&&!e.target.closest?.('button')){e.preventDefault();if(note)closeNote();else if(typing&&mode==='talk'){next();fullAt=performance.now()}else if(performance.now()-fullAt>160)next()}
  else if(mode==='choice'&&(e.key==='1'||e.key==='2'))$('#answers').children[e.key-1]?.click();
  else if(mode==='explore'){
    if(e.code==='Space'){e.preventDefault();if(!e.repeat)turn()}
    else if(e.key==='Escape'&&!/^r[12]$/.test(S.view))turn()
    else if(e.key==='ArrowLeft'||e.key==='ArrowRight'){S.cam+=e.key==='ArrowLeft'?-90:90;moveCam()}
  }
});
const on=(id,f)=>$(id).addEventListener('click',e=>{e.stopPropagation();f(e);e.currentTarget.blur()});
const press=(id,v)=>$(id).setAttribute('aria-pressed',v);
/* 엔딩에서 다시 시작: 바로 시작하지 않고 시작 화면으로 */
function toMain(){showNote(false);$('#end').classList.remove('show');home()}
function begin(s){snowman.stop();shown='';S=s;if(!W.views[S.view])S.view='r1';closeNote();$('#end').classList.remove('show');$('#items').dataset.k='';drawCast([]);fx('클릭');run()}
on('#bStart',()=>ready('#bStart',()=>begin(fresh()))());on('#bAgain',toMain);on('#bBack',()=>showNote(false));on('#bNote',()=>showNote('dev'));on('#bAuthor',()=>showNote('author'));on('#bCredit',()=>showNote('credit'));
on('#bCont',()=>ready('#bCont',()=>{let s;try{s=JSON.parse(localStorage.getItem(KEY))}catch{}begin(s&&SCRIPT[s.scene]?{...fresh(),...s}:fresh())})());
on('#bAuto',()=>{auto=!auto;if(!auto)fast=false;press('#bAuto',auto);press('#bFast',fast);arm()});
on('#bFast',()=>{fast=!fast;auto=fast;press('#bAuto',auto);press('#bFast',fast);arm()});
on('#bSnd',()=>{sound=!sound;press('#bSnd',sound);snd.set(vol,!sound);fx('클릭')});
on('#bTurn',turn);on('#bGuide',()=>{$('#guide').classList.remove('show');paused=false});
function closeSet(){$('#settings').classList.remove('show');paused=$('#guide').classList.contains('show');arm()}
for(const id of['#bSet'])on(id,()=>{if(typing)typed();clearTimeout(autoT);paused=true;$('#settings').classList.add('show')});on('#bClose',closeSet);
on('#bHome',()=>{closeSet();home()});on('#bFull',()=>{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch?.(()=>{})});
$('#rVol').oninput=e=>{vol=e.target.value/100;snd.set(vol,!sound)};$('#rTxt').oninput=e=>cps=+e.target.value;

/* ── 타이틀 ── */
const title=$('#title'),snowman=makeTitleSnow($('#snow'));snowman.onBreak=()=>fx('부서짐');
{ // 눈덩이는 직접 잡아서 굴립니다
  const at=e=>{const b=title.getBoundingClientRect();return[(e.clientX-b.left)/scale,(e.clientY-b.top)/scale]};
  title.addEventListener('pointerdown',e=>{if(mode!=='title'||paused||e.button||e.target.closest('button'))return;if(snowman.grab(...at(e))){e.preventDefault();title.setPointerCapture(e.pointerId)}});
  title.addEventListener('pointermove',e=>{snowman.move(...at(e));title.style.cursor=snowman.cursor(...at(e))});
  for(const n of['pointerup','pointercancel'])title.addEventListener(n,()=>{if(snowman.drop())fx('눈')});
}
function home(){snd.music(false);stopType();stage.classList.remove('black');setMode('title');ambience();snowman.start();let has=false;try{has=!!localStorage.getItem(KEY)}catch{}$('#bCont').hidden=!has}
home();
/* 인터넷에 올렸을 때 게임 도중 끊기지 않게, 시작하기 전에 그림을 다 받아 둡니다.
   1) 대화창·캐릭터·채팅·첫 배경  2) 나머지 배경·오너먼트  (여기까지 받아야 시작)  3) 일러스트는 시작한 뒤에도 뒤에서 이어 받음 */
const load={all:0,got:0,ok:false,go:null},label=()=>{for(const[id,k]of[['#bStart','start'],['#bCont','cont']])$(id).textContent=load.go===id?`${L.ui.loading} ${Math.floor(load.got/load.all*100)}%`:L.ui[k]};
const first=async a=>{for(const p of a){const h=await find(p);if(h)return h}return''};
{
  const bgOf=v=>['off','got','box','fire','light','open','socks'].map(k=>v[k]).filter(Boolean),V=W.views,char=Object.keys(C.expr).flatMap(id=>[()=>first(charFiles(id,true)),()=>find(`images/char/${id}.png`)]);
  const item=[...W.hang.map(h=>h[0]),'onmt_15','star','cup','wine','sock_1','sock_2','sock_3'].map(id=>()=>{const e=document.createElement('i');return fillItem(e,id)});
  const A=[...['dialog_narr','dialog_mi','dialog_ja','choice_q','choice_a','tag_narr','tag_mi','tag_ja','tag_btn_hover'].map(n=>()=>probe(`images/ui/${n}.png`)),()=>loadBg(V.r1.off).ready,...char,...Array.from({length:CHAT_N},(_,n)=>()=>loadChats('chat')[n].ready),()=>lang==='en'?loadChats('chat_en').ready:0,()=>document.fonts?.ready];
  const B=[...Object.values(V).flatMap(bgOf).filter(f=>f!==V.r1.off).map(f=>()=>loadBg(f).ready),...item];
  load.all=A.length+B.length;const all=l=>Promise.all(l.map(f=>Promise.resolve(f()).catch(()=>{}).then(()=>{load.got++;if(load.go)label()})));
  (async()=>{await all(A);await all(B);load.ok=true;const id=load.go;load.go=null;label();if(id&&mode==='title')$(id).click();
    probe('images/bg/tree_credit.webp');
    for(const id of[...C.noteCgs,'cg_tree'])await find(`images/cg/${id}.png`).then(ok=>{if(ok&&id==='cg_tree')hasTree=true;if(!ok&&id==='cg_true')return find('images/cg/cg_hang_03.png')})})();
}
/* 덜 받았으면 버튼에 몇 % 인지 보여주고, 다 받으면 저절로 시작 */
const ready=(id,f)=>()=>{if(load.ok)return f();load.go=id;label()};

/* ── 언어 ── */
function setLang(l){
  lang=l;L=LANG[l];try{localStorage.setItem('jakdu-xmas-lang',l)}catch{}
  document.documentElement.lang=l;document.title=L.title;$('#title h1').textContent=L.titleLines;
  for(const e of document.querySelectorAll('[data-t]'))e.textContent=L.ui[e.dataset.t];label();
  $('#bSet').setAttribute('aria-label',L.ui.settings);$('#bSnd').setAttribute('aria-label',L.ui.sound);$('#bBack').setAttribute('aria-label',L.ui.back);
  for(const b of document.querySelectorAll('#langs button'))b.setAttribute('aria-pressed',b.dataset.lang===l);
  checkChatEn();if(mode!=='title'){quiet=true;run();quiet=false}
}
for(const b of document.querySelectorAll('#langs button'))b.onclick=()=>setLang(b.dataset.lang);
setLang(lang);

/* ── 개발자 콘솔: 엔딩스킵() 을 입력하면 엔딩 버튼이 나옵니다 ── */
window.엔딩스킵=window.endingSkip=()=>{$('#skip').hidden=false;return'화면 오른쪽 위에 엔딩 버튼을 추가했습니다.'};
const DONE={fire:'on',light:'on',got:'on',put:'on',box:'done'};
const jump=(o)=>{closeCmd();$('#settings').classList.remove('show');$('#guide').classList.remove('show');paused=false;begin({...fresh(),guided:true,...o})};
const goEnding=id=>jump({scene:id,room:{...DONE,tree:'4',socks:'on'}});
/* 스토리별 시작 지점: [번호, 장면, 그때의 방 상태, 이미 찾은 것]. 이름은 lang.js 의 ui.story. 호감도는 지금까지 쌓은 값을 그대로 가져갑니다 */
const STORY=[['1','scene1',{}],['2','scene2',{}],['트리','find_tree',{fire:'on'}],['3','scene3',{fire:'on',got:'on',put:'on'}],['4','scene4',{fire:'on',got:'on',put:'on'}],['5','scene5',{...DONE,tree:'1'}],['하회탈','scene5_hidden',{...DONE,tree:'2'},['쓰레기통']],['6','scene6',{...DONE,tree:'2'},['소파']]];
const goStory=k=>{const x=STORY.find(x=>x[0]===k);if(x)jump({scene:x[1],room:{...x[2]},seen:[...(x[3]||[]),...S.seen.filter(n=>n==='쓰레기통'&&!['1','2','트리','하회탈'].includes(x[0]))],view:x[0]==='1'?'r1':x[0]==='3'?'tree':'r2',love:mode==='title'||x[0]==='1'?0:S.love})};
/* 일러스트로 바로 가기: [입력하는 이름들, 그림, 그때의 방 상태, 이미 찾은 것, 시점]. 대본에서 그 그림이 처음 나오는 컷을 찾아갑니다. 버튼 이름은 config.js / lang.js 의 cg */
const ILLUST=[['사오신유 1','cg_saosinyu',{fire:'on',got:'on',put:'on'},[],'tree'],['축묘해 2','cg_chukmyohae',{fire:'on',light:'on',got:'on',put:'on',tree:'1'},[],'kitchen'],['인진술 3','cg_injinsul',{...DONE,tree:'2'},['소파'],'r1'],['하회탈 4 mask','cg_hahoe',{...DONE,tree:'2'},['쓰레기통'],'floor2'],['용진동자 용진 동자 5','cg_yongjindongja',{...DONE,tree:'2'},['소파'],'fireplace'],['트리 6','cg_tree',{...DONE,tree:'5',socks:'on'},[],'tree'],['진엔딩 엔딩3 트루 7 true','cg_true',{...DONE,tree:'5',socks:'on'},[],'tree']];
function goIllust(x){
  const[,id,room,seen,view]=x,tag=`[${id}]`,scene=Object.keys(SCRIPT).find(n=>blocks(n).some(b=>b.includes(tag)));if(!scene)return false;
  const o={scene,i:blocks(scene).findIndex(b=>b.includes(tag)),room:{...room},seen:[...seen],view,back:'r2',love:mode==='title'?0:S.love};
  // 그 컷 앞에서 바뀌는 방 상태와 시점까지 맞춰 둡니다
  for(const b of blocks(scene).slice(0,o.i)){const m=b.match(/^#(room|view)\s+(\S+)(?:\s+(\d+))?/);if(!m)continue;if(m[1]==='room'){const[k,v]=m[2].split('=');o.room[k]=v}else{o.view=m[2];if(m[3])o.cam=+m[3]}}
  jump(o);return true}
/* 지금 어느 스토리인지 (다음 스토리를 바로 고를 수 있게) */
function storyNow(){if(mode==='title')return-1;const n=S.scene;if(/^ending/.test(n))return 8;if(n==='scene5_hidden')return 6;if(/^(find|take|put)_tree/.test(n))return 2;const m=n.match(/^scene(\d)/);return m?{1:0,2:1,3:3,4:4,5:6,6:7}[m[1]]:0}
for(const b of document.querySelectorAll('#skip button'))b.onclick=e=>{e.stopPropagation();goEnding(b.dataset.e);b.blur()};

/* ── 명령어 창: Cmd+Shift+Space (윈도우는 Ctrl+Shift+Space). 건너뛰기 = 스토리 고르기, 건너뛰기 4 = 바로 이동, 엔딩스킵 = 엔딩 고르기 ── */
function openCmd(){if(typing)mode==='end'?endDone():typed();clearTimeout(autoT);paused=true;cmdBox.hidden=false;$('#cmdList').replaceChildren();$('#cmdMsg').textContent=L.ui.cmdHint;cmdIn.value='';cmdIn.focus()}
function closeCmd(){if(cmdBox.hidden)return;cmdBox.hidden=true;cmdIn.blur();paused=['#settings','#guide'].some(q=>$(q).classList.contains('show'));arm()}
function cmdPick(msg,list,at=0){$('#cmdMsg').textContent=msg;$('#cmdList').replaceChildren(...list.map(([t,f])=>{const b=document.createElement('button');b.textContent=t;b.onclick=e=>{e.stopPropagation();f()};return b}));$('#cmdList').children[at]?.focus()}
const pickEnd=()=>cmdPick(L.ui.cmdPick,[['Bad',()=>goEnding('ending_bad')],['Good',()=>goEnding('ending_good')],['True',()=>goEnding('ending_true')]]);
const pickStory=()=>cmdPick(L.ui.cmdStory,[...STORY.map((x,i)=>[L.ui.story[i],()=>goStory(x[0])]),[L.ui.story[8],pickEnd]],Math.min(8,storyNow()+1));
const pickIllust=()=>cmdPick(L.ui.cmdIllust,ILLUST.map(x=>[(L.cg[x[1]]||C.cg[x[1]]).replace(/ (일러스트|illustration)$/,''),()=>goIllust(x)]));
/* 크레딧, 개발자의 말, 작가의 말로 바로 가기 */
function goNote(v,edit=false){
  closeCmd();if(mode!=='end'){snowman.stop();clearTimeout(endT);stopType();setMode('end');$('#endKind').textContent=$('#endName').textContent='';$('#end').classList.add('show','dark','ready')}
  creditEdit=edit;showNote(v);
}
function runCmd(){
  const c=cmdIn.value.normalize('NFC').toLowerCase().replace(/[\s();'"]/g,'');if(!c)return;
  const go={bad:'ending_bad',배드:'ending_bad',good:'ending_good',굿:'ending_good',true:'ending_true',트루:'ending_true'}[c.replace(/엔딩$|ending$/,'')];
  if(go)return goEnding(go);
  if(/^(엔딩|엔딩스킵|ending|endingskip)$/.test(c))return pickEnd();
  if(/^(하회탈|hahoe|mask)$/.test(c))return goStory('하회탈');
  if(/^(크레딧|크레디트|credits?)$/.test(c))return goNote('credit');
  if(/^(배치|오너먼트배치|place)$/.test(c)&&(!/^http/.test(location.protocol)||/^(localhost|127\.)|claude/.test(location.hostname)))return goNote('credit',true);   // 만드는 사람용. 내 컴퓨터에서 연 게임에서만
  if(/^(개발자의?말|개발자|dev|developernote)$/.test(c))return goNote('dev');
  if(/^(작가의?말|작가|author|writer'?snote)$/.test(c))return goNote('author');
  const il=c.match(/^(?:일러스트|일러|illust|illustration|cg_?)(.*)$/);
  if(il){const k=il[1].replace(/번$|[·,]/g,'').replace(/^엔딩0?3$/,'엔딩3');if(!k)return pickIllust();const x=ILLUST.find(x=>x[0].split(' ').includes(k)||x[1]==='cg_'+k);if(x)return goIllust(x)}
  const m=c.match(/^(?:건너뛰기|건너뛰|스킵|skip|스토리|story|씬|scene)(.*)$/);
  if(m){const k=m[1].replace(/번$/,'').replace('tree','트리').replace(/^(mask|hahoe|히든|쓰레기통|하회)$/,'하회탈');if(!k)return pickStory();if(/^(7|엔딩|ending)$/.test(k))return pickEnd();if(STORY.some(x=>x[0]===k))return goStory(k)}
  $('#cmdList').replaceChildren();$('#cmdMsg').textContent=L.ui.cmdBad;
}
window.건너뛰기=window.skip=n=>{if(n==null){openCmd();pickStory();return'스토리를 고르세요.'}goStory(String(n));return`${n}번으로 이동`};
let cmdWait=false;   // 한글 조합 중에 Enter 를 눌러도 한 번에 실행되게
cmdIn.addEventListener('keydown',e=>{if(e.key!=='Enter')return;e.preventDefault();e.stopPropagation();if(e.isComposing)cmdWait=true;else runCmd()});
cmdIn.addEventListener('compositionend',()=>{if(cmdWait){cmdWait=false;setTimeout(runCmd)}});
cmdBox.addEventListener('click',e=>e.stopPropagation());
window.GAME={get state(){return S},get mode(){return mode},get turn(){return ex&&(ex.turn||ex.goal)},snowman,snd};
}
