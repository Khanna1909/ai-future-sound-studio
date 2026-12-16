'use strict';
(()=>{
 const modal=$('ideas'),field=$('scene'),state=$('idea-state'),list=$('ideas-list'),submit=$('suggest');
 const presets=['Ночью кто-то открывает дверь','Ученик нашёл правильный ответ в тесте','Фея шепчет заклинание','Утро в маленькой кофейне'];
 let worker,timer,req=0,choice,query='',round=0,seen=new Set(),source,playNo=0,old='',lastApplied='',playingButton;
 const previous=[];
 const styles=Array.from($('style').options,x=>x.textContent);
 const thematicWords=s=>words(s).map(stem).filter(x=>x.length>2&&!['вот','когд','котор','звуч','человек','кто','сцен','виде','нужен','ролик'].includes(x));
 const sceneCount=IDEA_SCENES.reduce((n,t)=>n+t.refs.length,0);
 function match(text,sim){
  const w=thematicWords(text),q=norm(text);
  let top=-1,category=IDEA_SCENES.at(-1),offset=0;
  for(const scene of IDEA_SCENES){
   for(const phrase of scene.refs){
    const pw=thematicWords(phrase);
    let both=0;
    for(const word of w)if(pw.some(s=>s===word||(s.length>4&&word.length>4&&s.slice(0,5)===word.slice(0,5))))both++;
    const lexical=Math.min(1,both/Math.max(1,Math.min(3,w.length)));
    let score=(sim?sim[offset]:0)+lexical*.42+(both>0?.1:0);
    if(q===norm(phrase))score+=1;
    if(score>top){top=score;category=scene}
    offset++;
   }
  }
  const basic=IDEA_SCENES.at(-1);
  // A concrete action can matter more than the location in a mixed scene.
  const focus=[
   [/ошибк|неверн|неправильн|промах|опечатк/,'Ошибка'],
   [/верн.{0,6}ответ|правильн.{0,6}ответ|ответ.{0,6}правильн/,'Правильный ответ'],
   [/(^| )(кот(а|у|ик|енок|енка|ята)?|кошк[а-я]*|мяу[а-я]*)( |$)/,'Кот'],
   [/собак|щен(ок|к)|(^| )пес( |$)/,'Собака'],
   [/волшеб|заклина|(^| )магия/,'Мир волшебства'],
   [/переход|склейк|смен[аы] кадр/,'Смена плана'],
   [/прибыл|продаж|бухгалтер|финанс/,'Деньги']
  ].find(([re])=>re.test(q));
  if(focus){category=IDEA_SCENES.find(x=>x.name===focus[1]);top=Math.max(top,.58)}
  if(top<.24||!words(q).length||/^(привет|не знаю|что угодно|интересно|здравствуй|тестовый запрос)$/.test(q))category=basic;
  const ranked=rank(text),direct=ranked[0];
  let single=null;
  if(direct!==undefined&&(norm(sounds[direct].name)===q||category===basic))single=direct;
  if(sim&&single===null&&!focus){
   const scores=Array.from(sim.slice(sceneCount));const best=scores.indexOf(Math.max(...scores));
   if(scores[best]>.66&&scores[best]>top+.08)single=best;
  }
  return {category,sim,single,ranked,top}
 }
 function arrange(m,pass,used){
  const {category:c,sim,single,ranked}=m;
  const usedHere=new Set(),picked=[];
  const explicit=query.match(/(\d+(?:[.,]\d+)?)\s*(мс|секунд[ыау]?|сек|с|ms|s)(?=\s|[.,!]|$)/i);
  for(let n=0;n<3;n++){
   const pool=c.groups[n].slice();
   if(n===0&&single!==null&&!pool.includes(single))pool.unshift(single);
   const score=i=>{
    const pos=ranked.indexOf(i);
    return (sim?.[sceneCount+i]||0)*.36 + (i===single&&n===0?1:0) + (pos===0?.27:pos>0&&pos<5?.08:0) - pool.indexOf(i)*.13;
   };
   const weights=new Map(pool.map(i=>[i,score(i)]));pool.sort((a,b)=>weights.get(b)-weights.get(a));
   let i=pool.find(i=>!used.has(i)&&!usedHere.has(i));
   if(i===undefined){
    const last=previous[n];
    i=pool.find(i=>!usedHere.has(i)&&i!==last)??pool.find(i=>!usedHere.has(i));
   }
   previous[n]=i;
   usedHere.add(i);used.add(i);
   const s=sounds[i],dramatic=/трилл|страш|ужас|мрач|жутк|напряж|тревож/.test(norm(query)),gentle=/уют|нежн|мягк|спокойн|релакс/.test(norm(query));
   const orders=[[0,3,2],[1,4,0],[2,1,4],[3,0,1]];
   let style=orders[pass%orders.length][n];
   if(!pass&&gentle)style=[1,0,4][n];
   if(!pass&&dramatic)style=[3,4,0][n];
   if(!pass&&c.name==='Мир волшебства')style=[4,1,2][n];
   if(!pass&&c.name==='За дверью')style=[4,3,0][n];
   if(!pass&&['Кот','Собака','Животные','Праздник','Обучение','Кофейня'].includes(c.name))style=[0,1,2][n];
   const span=explicit?Number(explicit[1].replace(',','.'))*(/^(мс|ms)$/i.test(explicit[2])?.001:1):Math.min(s.d,s.loop?[6,4,2.5][n]:8);
   const d=Number(clamp(span,.1,30).toFixed(2));
   const desc=ideaName(s)+', '+dur(d)+' с. Характер «'+styles[style]+'».';
   const role=(n===0&&!c.groups[0].includes(i))?'Синхронизируйте с действием в кадре':c.roles[n];
   picked.push({i,d,style,desc,role});
  }
  return picked
 }
 function stopIdea(){
  playNo++;
  if(source){source.onended=null;source.stop();source.disconnect();source=null}
  if(playingButton){playingButton.innerHTML=svg('Play');playingButton.classList.remove('on');playingButton.setAttribute('aria-label','Слушать · '+playingButton.title);playingButton=null}
 }
 async function preview(a,b){
  const replay=playingButton!==b;stopIdea();if(!replay)return;
  const token=playNo,ac=audio();
  playingButton=b;b.classList.add('on');b.innerHTML=svg('Pause');b.setAttribute('aria-label','Остановить · '+b.title);
  try{
   const input=await decode(a.i);if(token!==playNo)return;
   source=ac.createBufferSource();source.buffer=build(input,a.d,a.style,0,sounds[a.i]);
   source.connect(ac.destination);source.onended=()=>{source=null;stopIdea()};source.start()
  }catch{if(token===playNo){stopIdea();state.textContent='Не удалось открыть звук. Попробуйте ещё раз.'}}
 }
 function button(cls,label){
  const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=label;return b
 }
 function use(a){
  stopIdea();modal.close();$('prompt').value=a.desc;lastApplied=a.desc;lengthLabel();seconds(a.d,false);$('style').selectedIndex=a.style;
  $('generator').requestSubmit();
 }
 function present(){
  stopIdea();list.replaceChildren();
  const items=arrange(choice,round++,seen);
  state.textContent=(choice.sim?'Подбор ИИ':'Модель недоступна. Подбор по словам')+' · '+choice.category.name;
  for(const item of items){
   const card=document.createElement('div');card.className='idea';
   const block=document.createElement('div'),heading=document.createElement('b'),prompt=document.createElement('p');
   heading.textContent=item.role;prompt.textContent=item.desc;
   const play=button('play','');play.innerHTML=svg('Play');play.title=sounds[item.i].name;
   play.setAttribute('aria-label','Слушать · '+play.title);play.onclick=()=>preview(item,play);
   const apply=button('use','Выбрать');apply.setAttribute('aria-label','Выбрать · '+play.title);apply.onclick=()=>use(item);
   const copy=button('copy-idea','Скопировать запрос');
   copy.onclick=async()=>{try{await navigator.clipboard.writeText(item.desc);copy.textContent='Скопировано'}catch{const r=document.createRange();r.selectNodeContents(prompt);const selection=getSelection();selection.removeAllRanges();selection.addRange(r);copy.textContent='Скопируйте выделенный текст'}};
   block.append(heading,prompt,copy);card.append(play,block,apply);list.append(card)
  }
  submit.disabled=false;submit.innerHTML=svg('RefreshCw')+'Ещё 3 идеи';
  if(modal.scrollHeight>modal.clientHeight)modal.scrollTop=Math.min(submit.offsetTop-12,modal.scrollHeight-modal.clientHeight)
 }
 function reset(){
  req++;clearTimeout(timer);stopIdea();previous.length=0;choice=null;round=0;query='';seen.clear();
  list.replaceChildren();state.textContent='';submit.disabled=false;submit.innerHTML=svg('Sparkles')+'Предложить 3 идеи'
 }
 function finish(id,sim){
  if(id!==req)return;
  clearTimeout(timer);
  choice=match(query,sim);present()
 }
 function fail(){
  if(worker){worker.terminate();worker=null}
  if(submit.disabled)finish(req,null)
 }
 $('ideas-form').onsubmit=e=>{
  e.preventDefault();
  const value=field.value.trim();
  if(!norm(value)){state.textContent='Опишите сцену хотя бы одним словом.';field.focus();return}
  if(value===query&&choice){
   if(round%4===0)seen.clear();
   present();return
  }
  reset();query=value;const id=req;
  field.blur();submit.disabled=true;submit.textContent='Подбираю звуки…';
  state.textContent=worker?'Ищу близкие по смыслу звуки…':'Загружаю модель в браузер. Первый запуск может занять до минуты.';
  try{
   if(!worker){
    worker=new Worker('model/ideas-worker.js');
    worker.onmessage=({data})=>{if(data.id!==req)return;if(data.error||data.sim?.length!==sceneCount+sounds.length)fail();else finish(data.id,data.sim)};
    worker.onerror=fail;
   }
   timer=setTimeout(fail,60000);worker.postMessage({text:query,id})
  }catch{fail()}
 };
 $('magic').onclick=()=>{
  stop();const text=$('prompt').value.trim();
  if(!field.value||old!==text&&text!==lastApplied){
    reset();field.value=(text&&text!=='Мягкий переход для смены кадра')?text:presets[0]
  }
  old=text;modal.showModal();modal.scrollTop=0;if(matchMedia('(pointer:fine)').matches){field.focus({preventScroll:true});field.select()}
 };
 field.oninput=reset;
 [...$('scenes').children].forEach((b,i)=>b.onclick=()=>{reset();field.value=presets[i];$('ideas-form').requestSubmit()});
 $('end-ideas').onclick=()=>modal.close();
 modal.onclose=()=>{stopIdea();if(submit.disabled)reset()};
 window.addEventListener('hashchange',()=>{if(modal.open)modal.close()});
})();
