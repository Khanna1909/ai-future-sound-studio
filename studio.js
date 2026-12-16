'use strict';
const $=id=>document.getElementById(id), all=q=>[...document.querySelectorAll(q)];
const svg=n=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[n]||icons.AudioLines}</svg>`;
all('[data-i]').forEach(x=>x.innerHTML=svg(x.dataset.i));
const {sounds,groups,popular}=BANK, sorted=[...new Set([...popular,...sounds.map(x=>x.i)])];
const pad=n=>String(n).padStart(2,'0'), dur=n=>n.toFixed(2).replace('.',','), time=t=>Math.floor(t/60)+':'+pad(Math.floor(t%60))+','+pad(Math.floor(t*100+.0001)%100);
const path=i=>'audio/'+String(i).padStart(3,'0')+'.mp3';
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
let waitToast;
function say(msg){$('toast').textContent=msg;$('toast').hidden=false;clearTimeout(waitToast);waitToast=setTimeout(()=>$('toast').hidden=true,3400)}
function save(blob,name){let a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),30000)}
function wave(w){return Array.from(w,c=>'<'+'em style="--h:'+Math.max(3,(c.charCodeAt(0)-65)*4)+'%"></em>').join('')}
function paint(phase=0){
 const canvas=$('silk'),ctx=canvas.getContext('2d'),W=1160,H=710;
 if(canvas.width!==W){canvas.width=W;canvas.height=H}
 ctx.clearRect(0,0,W,H);ctx.globalCompositeOperation='lighter';
 for(let band=0;band<3;band++){
   const g=ctx.createLinearGradient(0,0,W,0);
   const colors=[['#3929e0','#8240ff','#4a3cff','#d34db7','#f19994','#ff8175'],['#4920ff','#5f3cfd','#a64afe','#892cff','#bd5bd9','#f9ad7b'],['#7a45f4','#8c65e8','#cb4ccd','#ff755e','#ff9551','#be3e9c']][band];
   colors.forEach((c,i)=>g.addColorStop(i/5,c));ctx.strokeStyle=g;
   for(let j=0;j<88;j++){
     const t=j/87,off=phase*.75+(active||0)*.24;
     ctx.beginPath();
     for(let k=0;k<=155;k++){
       const x=k/155, h=Math.sin(x*6.283+off);
       const f=band===0?
           299-85*Math.sin(9*x-1.6+off)-88*Math.cos(5*x-3*t+.5+off)+103*(t-.5)*Math.sin(10*x+1):
           band===1?319+77*Math.sin(8*x-1.88+off)-95*Math.sin(5.5*x-2.1*t-2.3)+116*(t-.5)*Math.cos(11*x+1+off):
           306-63*Math.cos(8*x-1.2+off)-84*Math.cos(7*x-5+1.4*t)+68*(t-.5)*Math.cos(7*x+off);
       const y=300+(f-300)*.94+9*h;
       k===0?ctx.moveTo(0,y):ctx.lineTo(x*W,y)
     }
     ctx.globalAlpha=(.16+.42*Math.pow(Math.abs(t-.5)*2,4))*(band===2?.53:1);ctx.lineWidth=j%7===0?1.65:.9;ctx.stroke()
   }
 }
 ctx.globalCompositeOperation='source-over';ctx.globalAlpha=1;const fade=ctx.createLinearGradient(0,350,0,520);fade.addColorStop(0,'#19132b00');fade.addColorStop(1,'#19132bf0');ctx.fillStyle=fade;ctx.fillRect(0,350,W,H-350);
}
let favorites=new Set();
try{favorites=new Set(JSON.parse(localStorage.getItem('afl-sounds')||'[]').filter(i=>Number.isInteger(i)&&sounds[i]))}catch{}
function hearts(){
 $('total').textContent=favorites.size;
 all('[data-like]').forEach(b=>{const has=favorites.has(+b.dataset.like);b.classList.toggle('liked',has);b.title=has?'Убрать из избранного':'Сохранить исходник в избранное';b.setAttribute('aria-label',b.title);b.setAttribute('aria-pressed',has)})
}
function favorite(i){
 if(favorites.has(i))favorites.delete(i);else favorites.add(i);
 try{localStorage.setItem('afl-sounds',JSON.stringify([...favorites]))}catch{say('Избранное доступно только в этой вкладке')}
 if(location.hash==='#saved')browse();hearts()
}
const norm=s=>s.toLowerCase().replaceAll('ё','е').replace(/[^a-zа-я0-9]+/g,' ').trim();
const words=s=>norm(s).split(' ').filter(w=>w.length>=3&&!/^(для|звук|мне|создай|хочу|эффект|секунд|очень|как|ролика|видео|кадра|смены|сделай|чтобы|время|это|этот|без|под|при)$/.test(w));
const aliases=[[/дожд|ливен/,'дождь'],[/океан|мор[яе]|вол[н]|прибой/,'волны'],[/переход|вжух|взмах|свуш|пролет|смен[аы] кадр|свайп/,'whoosh'],[/перелист|страниц|шелест бумаг/,'page'],[/набор текст|печат[аьи]|клавиш|клавиатур/,'keyboard'],[/правильн|успе[хш]|верн.+ответ|подтвержд/,'success'],[/неверн|неправильн|ошиб/,'error'],[/кошк|котик|мурлы/,'cat'],[/собак|лай |гавк/,'dog'],[/кост[её]р|огон|пламя/,'fire'],[/птиц|щебет/,'chirp'],[/час[оы]|тикан/,'clock'],[/монет/,'coin'],[/щелч|клик/,'click'],[/шаг|ходьб/,'step'],[/камер|фотоаппар|затвор/,'camera'],[/оповещен|уведомлен/,'notify'],[/магич|волшеб/,'magic'],[/аплодис|оваци/,'applause'],[/звонок/,'bell'],[/будильник|тревог/,'alarm'],[/смешок|сме[хш]/,'laugh'],[/таинств|космос/,'space_hum'],[/пузыр/,'bubble'],[/баса|низк.+бас/,'sub'],[/гроз|грома/,'thunder']];
const stem=w=>w.replace(/(ениями|ами|ями|ого|ему|ому|ую|ий|ый|ая|ой|ое|ые|ок|ом|ах|ях|ы|а|у|и|я|е|ь|о|ю)$/,'');
for(const s of sounds){s.terms=words(s.name+' '+s.id+' '+s.k);s.tokens=s.terms.map(stem);s.family=s.id.split('/')[0]}
const nameTotals=new Map();
for(const s of sounds)nameTotals.set(s.name,(nameTotals.get(s.name)||0)+1);
const ideaName=s=>nameTotals.get(s.name)>1?s.name+' №'+(s.i+1):s.name;
const parseIdea=text=>text.trim().match(/^(.+?), ([0-9]+(?:[.,][0-9]+)?) с\. Характер «([^»]+)»\.?$/);
function rank(text,list=sorted,lib=false){
 if(!lib){
   const choice=parseIdea(text);
   if(choice){
    const found=list.find(i=>ideaName(sounds[i])===choice[1]);
    if(found!==undefined)return [found]
   }
 }
 const q=norm(text),terms=words(text),syn=aliases.filter(([r])=>r.test(q)).map(a=>a[1]);
 if(!q)return list;
 return list.map(i=>{
   const s=sounds[i],n=norm(s.name);
   let v=q===n||q===norm(s.id)?500:n.includes(q)?34:0;
   for(const w of terms){
     const a=stem(w);
     if(s.terms.includes(w))v+=11;
     else if(a.length>=3&&s.tokens.includes(a))v+=9;
     else if(a.length>=3&&s.terms.some(t=>t.startsWith(a)))v+=6;
   }
   for(const a of syn)if(s.family===a||s.terms.includes(a))v+=17;
   if(lib&&norm(groups[s.cat]).includes(q))v+=3;
   if(s.id==='rooster/crow'&&/петух|кукарек/.test(q))v+=38;
   if(s.id==='camera/shutter'&&/камер|фотоаппар|затвор/.test(q))v+=36;
   if(s.family==='keyboard'&&/клавиатур|клавиш/.test(q))v+=10;
   if(v&&/неверн|неправильн/.test(q)&&s.family==='error')v+=20;
   return [i,v]
 }).filter(a=>a[1]>0).sort((a,b)=>b[1]-a[1]).map(a=>a[0])
}
const colors=[['#ece6ff','#7044ec'],['#def3fb','#277ca6'],['#ffe7f1','#cf4d8a'],['#ffeddc','#c07427'],['#f9e8de','#b76935'],['#dff6e8','#389567'],['#e8e8ff','#6367e0'],['#fce8e4','#cd5956'],['#e1edff','#4a76cd'],['#e4f1ed','#3c9672']];
function rows(ids){
 return ids.map(i=>{
   const s=sounds[i],[bg,fg]=colors[s.cat];
   return `<div class="row" data-id="${i}" style="--bg:${bg};--fg:${fg}">
   <button class="play preview" aria-label="Слушать · ${s.name}">${svg('Play')}</button>
   <button class="rowname" title="Открыть в генераторе">${s.name}<small>${groups[s.cat]}</small></button>
   <div class="bars" aria-hidden="true">${wave(s.w)}</div><span class="time">${dur(s.d)} с</span>
   <button class="icon" data-like="${i}">${svg('Heart')}</button>
   <button class="icon down" aria-label="Скачать ${s.name} в WAV" title="Скачать WAV">${svg('Download')}</button></div>`
 }).join('')
}
let page=0,filter=-1;
function browse(){
 const saved=location.hash==='#saved';
 $('librarytitle').textContent=saved?'Избранное':'Библиотека звуков';
 $('libcaption').textContent=saved?'Исходные звуки, которые вы сохранили в этом браузере.':'922 эффекта Earshot. Слушайте, скачивайте или меняйте их в генераторе.';
 let ids=rank($('search').value,saved?[...favorites].reverse():sorted,true).filter(i=>filter<0||sounds[i].cat===filter);
 const sort=$('sort').selectedIndex;
 if(sort)ids=ids.slice().sort((a,b)=>sort===3?sounds[a].name.localeCompare(sounds[b].name,'ru'):(sounds[a].d-sounds[b].d)*(sort===1?1:-1));
 $('filters').innerHTML=['Все',...groups].map((g,i)=>`<button data-cat="${i-1}" class="${filter===i-1?'chosen':''}">${g}</button>`).join('');
 const last=Math.ceil(ids.length/14);page=clamp(page,0,Math.max(0,last-1));
 $('matches').textContent='Найдено · '+ids.length;
 $('results').innerHTML=rows(ids.slice(page*14,page*14+14))||`<div class="empty">${saved&&!favorites.size?'Здесь появятся звуки, отмеченные сердцем.':'Попробуйте другой запрос или категорию.'}<br><button class="textbutton" id="reset">Открыть всю библиотеку</button></div>`;
 $('pages').innerHTML=last>1?`<button class="icon" id="prev" aria-label="Назад" ${!page?'disabled':''}>${svg('ChevronLeft')}</button>${page+1} / ${last}<button class="icon" id="next" aria-label="Вперёд" ${page+1>=last?'disabled':''}>${svg('ChevronRight')}</button>`:'';
 hearts();buttons()
}
$('popular').innerHTML=rows(popular.slice(0,6));
$('sort').onchange=$('search').oninput=()=>{page=0;browse()};
$('filters').onclick=e=>{if(e.target.matches('button')){filter=+e.target.dataset.cat;page=0;browse()}};
$('pages').onclick=e=>{let b=e.target.closest('button');if(b){page+=b.id==='prev'?-1:1;browse();scrollTo(0,0)}};
let ctx,cache=new Map();
function audio(){if(!ctx)ctx=new AudioContext({sampleRate:48000});if(ctx.state==='suspended')ctx.resume().catch(()=>{});return ctx}
async function decode(i){
 const ac=audio();
 if(!cache.has(i)){
  if(cache.size>7)cache.delete(cache.keys().next().value);
  cache.set(i,fetch(path(i)).then(r=>{if(!r.ok)throw Error();return r.arrayBuffer()}).then(a=>ac.decodeAudioData(a)).catch(e=>{cache.delete(i);throw e}))
 }
 return cache.get(i)
}
const SR=48000;
function build(src,d,style,n,s){
 const N=Math.round(SR*d), L=src.length, out=audio().createBuffer(src.numberOfChannels,N,SR);
 const scale=L/N, long=scale<.52;
 let rate=(long?1:clamp(scale,.52,2.8))*[1,.876,1.158][n]*[1,.97,1.035,.80,1,1][style];
 if(!n&&!style&&!long&&Math.abs(scale-1)<.002)rate=scale;
 let startAt=0;
 if(L>N*rate*1.1){
   const a=src.getChannelData(0);let top=0,k=0;
   for(let j=0;j<L;j+=3)if(Math.abs(a[j])>top){top=Math.abs(a[j]);k=j}
   startAt=clamp((style===5?L-1-k:k)-N*rate*.32,0,L-N*rate)
 }
 const len=Math.ceil(L/rate),blend=Math.max(1,Math.min(3600,Math.floor(len*.13))),period=len-blend;
 let peak=0;
 for(let ch=0;ch<src.numberOfChannels;ch++){
  let a=src.getChannelData(ch),b=out.getChannelData(ch),low=0;
  function sample(j){let t=Math.min(L-1,startAt+j*rate);if(style===5)t=L-1-t;let k=Math.floor(t);return a[k]+(a[Math.min(k+1,L-1)]-a[k])*(t-k)}
  for(let j=0;j<N;j++){
    let k=j,x=0;
    if(len<N*.78||long){
      k=j%period;x=sample(k);
      if(j>=period&&k<blend)x=x*k/blend+sample(period+k)*(1-k/blend)
    }else if(j<len)x=sample(j);
    low+=(x-low)*(style===3?.16:.36);
    if(style===1)x=.80*low+.09*x;
    if(style===2)x+=.85*(x-low);
    if(style===3)x=.93*low+.17*x;
    if(style===4&&j>7200)x+=b[j-7200]*.42;
    if(n===1)x*=.9+.1*Math.cos(13*j/SR);
    if(n===2&&j>1440)x+=.16*b[j-1440];
    x*=Math.min(1,(j+1)/Math.min(N*.05,95),(N-j-1)/Math.min(N*.09,1050));
    b[j]=x;peak=Math.max(peak,Math.abs(x))
  }
 }
 if(peak>.98)for(let ch=0;ch<out.numberOfChannels;ch++){let a=out.getChannelData(ch);for(let k=0;k<N;k++)a[k]*=.98/peak}
 return out
}
function wav(buf){
 const c=buf.numberOfChannels,n=buf.length,len=n*c*2,b=new ArrayBuffer(len+44),v=new DataView(b);
 const word=(i,s)=>{for(let k=0;k<s.length;k++)v.setUint8(i+k,s.charCodeAt(k))},u=(i,x)=>v.setUint32(i,x,true),h=(i,x)=>v.setUint16(i,x,true);
 word(0,'RIFF');u(4,36+len);word(8,'WAVEfmt ');u(16,16);h(20,1);h(22,c);u(24,buf.sampleRate);u(28,buf.sampleRate*c*2);h(32,c*2);h(34,16);word(36,'data');u(40,len);
 for(let ch=0;ch<c;ch++){const a=buf.getChannelData(ch);for(let i=0;i<n;i++)v.setInt16(44+(c*i+ch)*2,Math.round(clamp(a[i],-1,1)*32767),true)}
 return new Uint8Array(b)
}
function shape(buf){
 const a=buf.getChannelData(0),w=[];
 for(let k=0;k<83;k++){
  let max=0;
  for(let j=Math.floor(k*a.length/83);j<(k+1)*a.length/83;j++)max=Math.max(max,Math.abs(a[j]||0));
  w.push(max)
 }
 const scale=Math.max(1e-7,...w);return w.map(x=>String.fromCharCode(65+Math.round(25*Math.pow(x/scale,.62)))).join('')
}
let current=sounds[465],active=0,count=3,takes=[],pitch=0,target=current.d,request=0,source,started,elapsed=0,playing=null,repeat=false,version=0;
const fileName=()=>current.name+' '+(active+1)+'.wav';
function buttons(){
 $('play').innerHTML=svg(playing==='main'?'Pause':'Play');
 $('play').setAttribute('aria-label',playing==='main'?'Пауза':'Воспроизвести');
 all('.row').forEach(x=>{const on=+x.dataset.id===playing;x.classList.toggle('playing',on);x.querySelector('.preview').innerHTML=svg(on?'Pause':'Play')})
}
function progress(t){
 $('cur').textContent=time(t);let i=0;
 for(let e of $('wave').children)e.classList.toggle('past',i++/83<t/target)
}
function stop(){
 request++;
 if(source){source.onended=null;source.stop();source.disconnect();source=null}
 playing=null;buttons()
}
function ready(i=active){
 const row=takes;
 if(!row[i]){const s=current,d=target,st=pitch;row[i]=decode(s.i).then(buf=>build(buf,d,st,i,s)).catch(e=>{row[i]=null;throw e})}
 return row[i]
}
let lastPaint=0;
function animate(now){
 if(playing!=='main')return;
 const t=Math.max(0,(audio().currentTime-started)%target);
 progress(t);if(now-lastPaint>60&&!matchMedia('(prefers-reduced-motion: reduce)').matches){paint(.35*Math.sin(t*3));lastPaint=now}
 requestAnimationFrame(animate)
}
async function listen(key,seek=false){
 const same=key===playing;
 if(playing==='main'&&!seek)elapsed=same?(audio().currentTime-started)%target:0;
 stop();if(same&&!seek){paint();return}
 const token=request,ac=audio();
 try{
  const buf=await (key==='main'?ready():decode(key));if(request!==token)return;
  source=ac.createBufferSource();source.buffer=buf;source.connect(ac.destination);source.loop=key==='main'&&repeat;
  source.onended=()=>{if(token!==request)return;source=null;playing=null;elapsed=0;buttons();progress(0);paint()};
  const offset=key==='main'?Math.min(elapsed,buf.duration-.00001):0;
  started=ac.currentTime-offset;playing=key;source.start(0,offset);buttons();if(key==='main')requestAnimationFrame(animate)
 }catch{say('Не удалось открыть звук. Проверьте подключение и повторите.')}
}
function show(){
 stop();elapsed=0;
 $('title').textContent=current.name;$('trackmeta').textContent=groups[current.cat]+'   ·   '+dur(target)+' с   ·   WAV';
 $('like').dataset.like=current.i;hearts();
 $('wave').innerHTML=wave(current.w);$('end').textContent=time(target);progress(0);
 $('takes').innerHTML='<span>Вариант</span>'+Array.from({length:takes.length},(_,i)=>`<button aria-label="Вариант ${i+1}" class="${i===active?'chosen':''}">${i+1}</button>`).join('');
 $('zip').hidden=takes.length<2;paint();
 const token=++version;
 ready().then(buf=>{if(token===version)$('wave').innerHTML=wave(shape(buf))}).catch(()=>{if(token===version)say('Не удалось загрузить звук. Попробуйте ещё раз.')})
}
$('takes').onclick=e=>{const b=e.target.closest('button');if(!b)return;const was=playing==='main';active=all('#takes button').indexOf(b);show();if(was)listen('main')};
$('play').onclick=()=>listen('main');
$('scrub').onclick=e=>{const r=$('scrub').getBoundingClientRect();elapsed=clamp((e.clientX-r.left)/r.width,0,.999)*target;progress(elapsed);listen('main',true)};
$('loop').onclick=()=>{repeat=!repeat;$('loop').classList.toggle('active',repeat);$('loop').setAttribute('aria-pressed',repeat);if(source&&playing==='main')source.loop=repeat};
function seconds(d,auto){
 d=clamp(d,.1,30);$('auto').checked=auto;$('seconds').value=d.toFixed(2).replace(/\.?0+$/,'');
 const n=1000*Math.sqrt((d-.1)/29.9);$('duration').value=n;$('duration').style.setProperty('--val',n/10+'%')
}
$('duration').oninput=()=>seconds(.1+29.9*($('duration').value/1000)**2,false);
$('seconds').onchange=()=>seconds(+$('seconds').value||current.d,false);
$('auto').onchange=()=>seconds($('auto').checked?(sounds[rank($('prompt').value)[0]]||current).d:+$('seconds').value,$('auto').checked);
$('count').onclick=e=>{if(e.target.tagName!=='BUTTON')return;count=+e.target.textContent;all('#count button').forEach(b=>b.classList.toggle('chosen',b===e.target))};
function lengthLabel(){$('length').textContent=$('prompt').value.length+' / 160'}
$('prompt').oninput=()=>{
 const preset=parseIdea($('prompt').value);
 if(preset){
  const k=[...$('style').options].findIndex(o=>o.text===preset[3]);
  if(k!==-1){$('style').selectedIndex=k;seconds(+preset[2].replace(',','.'),false)}
 }
 lengthLabel();$('message').hidden=true;if($('auto').checked)seconds((sounds[rank($('prompt').value)[0]]||current).d,true)};
function example(i){$('prompt').value=sounds[i].name;lengthLabel();seconds(sounds[i].d,true);$('message').hidden=true}
all('[data-example]').forEach(b=>b.onclick=()=>example(+b.dataset.example));$('surprise').onclick=()=>example(Math.floor(Math.random()*sounds.length));
function generate(i){
 current=sounds[i];active=0;pitch=$('style').selectedIndex;target=$('auto').checked?current.d:clamp(+$('seconds').value,.1,30);
 seconds(target,$('auto').checked);takes=Array(count).fill(null);show()
}
$('generator').onsubmit=async e=>{
 e.preventDefault();const text=$('prompt').value.trim(),ranked=text?rank(text):[];
 if(!ranked.length){$('message').hidden=false;$('message').textContent='Не нашли такой звук. Назовите источник одним словом или выберите эффект в библиотеке.';return}
 const value=text.match(/(\d+(?:[.,]\d+)?)\s*(мс|секунд[ыау]?|сек|с|ms|s)(?=\s|[.,!]|$)/i);
 if(value&&$('auto').checked)seconds(parseFloat(value[1].replace(',','.'))*(/^(мс|ms)$/i.test(value[2])?.001:1),false);
 $('message').hidden=true;
 const b=$('create');b.disabled=true;b.textContent='Создаём варианты…';
 try{
  generate(ranked[0]);const thisVersion=version;
  await Promise.all(takes.map((_,j)=>ready(j)));if(thisVersion!==version)return;
  $('message').hidden=false;$('message').textContent='Основа из библиотеки — «'+current.name+'». '+(target>current.d*1.91?'Для заданной длины добавлены повторы. ':'')+'Вариантов — '+takes.length+'.';
  if(innerWidth<941)document.querySelector('.player').scrollIntoView({behavior:'smooth',block:'center'})
 }catch{say('Не удалось создать варианты. Попробуйте ещё раз.')}
 finally{b.disabled=false;b.innerHTML=svg('Sparkles')+'Создать звук'}
};
document.addEventListener('click',async e=>{
 const b=e.target.closest('button'),row=b?.closest('.row');
 if(b?.id!=='options'){$('menu').hidden=true;$('options').setAttribute('aria-expanded','false')}
 if(!b)return;
 try{
  if(b.hasAttribute('data-like'))favorite(+b.dataset.like);
  else if(row){
   const i=+row.dataset.id;
   if(b.classList.contains('preview'))listen(i);
   else if(b.classList.contains('down'))save(new Blob([wav(await decode(i))],{type:'audio/wav'}),sounds[i].name+'.wav');
   else{example(i);$('style').selectedIndex=0;generate(i);location.hash='studio';scrollTo(0,0)}
  }else if(b.id==='options'){$('menu').hidden=!$('menu').hidden;b.setAttribute('aria-expanded',!$('menu').hidden)}
  else if(b.id==='export'){const title=fileName();save(new Blob([wav(await ready())],{type:'audio/wav'}),title)}
  else if(b.id==='source'){const s=current,r=await fetch(path(s.i));if(!r.ok)throw Error();save(await r.blob(),s.name+'.mp3')}
  else if(b.id==='zip'){
   const name=current.name,files={};(await Promise.all(takes.map((_,i)=>ready(i)))).forEach((buf,i)=>files[name+' '+(i+1)+'.wav']=wav(buf));
   save(new Blob([fflate.zipSync(files,{level:0})],{type:'application/zip'}),name+'.zip')
  }else if(b.id==='reset'){location.hash='library';route()}
 }catch{say('Не удалось получить файл. Повторите попытку.')}
});
$('help').onclick=$('about').onclick=()=>$('info').showModal();$('close').onclick=()=>$('info').close();
function route(){
 stop();progress(0);elapsed=0;$('media').pause();
 const tab=['library','saved','analysis'].includes(location.hash.slice(1))?location.hash.slice(1):'studio';
 all('.view').forEach(s=>s.hidden=s.id!==(tab==='saved'?'library':tab));
 all('nav a,.saves').forEach(a=>a.classList.toggle('active',a.hash==='#'+tab));
 if(tab==='library'||tab==='saved'){$('search').value='';$('sort').selectedIndex=0;page=0;filter=-1;browse()}
 scrollTo(0,0)
}
window.onhashchange=route;route();lengthLabel();generate(465);

