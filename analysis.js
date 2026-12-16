'use strict';
(()=>{
const labels=[];
function group(from,to,s){for(let i=from;i<=to;i++)labels[i]=s}
function titles(i,s){s.split('|').forEach(t=>labels[i++]=t)}
titles(0,'Речь|Детская речь|Разговор|Диктор|Лепет|Синтез речи|Крик|Рёв|Возглас|Крик|Детские крики|Визг|Шёпот|Смех|Смех ребёнка|Хихиканье|Смешок|Хохот|Смешок|Плач|Плач ребёнка|Хныканье|Стон|Вздох|Пение|Хор|Йодль|Распев|Мантра|Поёт ребёнок|Синтетическое пение|Рэп|Напев|Стон|Ворчание|Свист|Дыхание|Хрип|Храп|Вдох|Тяжёлое дыхание|Фырканье|Кашель|Покашливание|Чихание|Сопение|Бег|Шарканье|Шаги|Жевание|Укус|Полоскание|Урчание|Отрыжка|Икота|Бытовой шум|Руки|Щелчок пальцами|Хлопки|Сердцебиение|Шум сердца|Ликование|Аплодисменты|Голоса|Толпа|Гул толпы|Детские голоса|Животное|Домашнее животное|Собака|Лай собаки|Тявканье|Вой|Лай собаки|Рычание|Скулёж|Кошка|Мурлыканье|Мяуканье|Шипение|Кошачий крик|Домашний скот|Лошадь|Копыта|Ржание|Коровы|Мычание|Колокольчик|Свинья|Хрюканье|Коза|Блеяние|Овца|Домашняя птица|Курица или петух|Кудахтанье|Крик петуха|Индейка|Индейка|Утка|Кряканье|Гусь|Гогот|Дикое животное|Дикая кошка|Рёв|Птица|Пение птиц|Щебет|Крик птицы|Голубь|Воркование|Ворона|Карканье|Сова|Уханье|Крылья|Псовые|Грызуны|Мышь|Топот|Насекомое|Сверчок|Комар|Муха|Жужжание|Пчела|Лягушка|Кваканье|Змея|Треск|Пение китов');
group(132,276,'Музыка');group(134,146,'Струнные');group(147,155,'Клавишные');group(156,178,'Ударные');group(180,183,'Духовые');group(184,189,'Струнные');group(190,193,'Духовые');group(195,202,'Звон');
Object.assign(labels,{135:'Гитара',136:'Электрогитара',148:'Фортепиано',153:'Синтезатор',159:'Барабан',170:'Погремушка',179:'Оркестр',186:'Скрипка',194:'Арфа',196:'Колокольный звон',197:'Бубенцы',198:'Велосипедный звонок',199:'Камертон',201:'Музыка ветра',210:'Скретч',212:'Хип-хоп',214:'Рок',230:'Джаз',232:'Классическая музыка',234:'Электронная музыка',261:'Песня',262:'Фоновая музыка',264:'Джингл',265:'Саундтрек'});
titles(277,'Ветер|Шелест листвы|Ветер в микрофоне|Гроза|Гром|Вода|Дождь|Капли дождя|Дождь по поверхности|Ручей|Водопад|Океан|Волны|Пар|Бульканье|Огонь|Треск|Транспорт|Лодка|Парусник|Вёсла|Моторная лодка|Корабль|Транспорт|Автомобиль|Клаксон|Гудок|Сигнализация|Стеклоподъёмник|Торможение|Визг шин|Проезд машины|Гоночный автомобиль|Грузовик|Тормоза|Гудок|Задний ход|Фургон|Автобус|Спецтранспорт|Полиция|Скорая помощь|Пожарная машина|Мотоцикл|Шум дороги|Железная дорога|Поезд|Свисток поезда|Гудок поезда|Переезд|Стук колёс|Метро|Самолёт|Авиадвигатель|Реактивный двигатель|Пропеллер|Вертолёт|Самолёт|Велосипед|Скейтборд|Мотор|Лёгкий мотор|Бормашина|Газонокосилка|Бензопила|Мотор|Мотор|Стук мотора|Запуск мотора|Холостой ход|Разгон|Дверь|Дверной звонок|Дин-дон|Раздвижная дверь|Хлопок двери|Стук|Постукивание|Скрип|Шкаф|Ящик|Посуда|Столовые приборы|Нарезка|Жарка|Микроволновка|Блендер|Кран|Раковина|Ванна|Фен|Смыв|Чистка зубов|Электрощётка|Пылесос|Застёжка-молния|Звон ключей|Монета|Ножницы|Бритва|Тасование карт|Печать|Печатная машинка|Клавиатура|Письмо|Сигнал|Телефон|Звонок|Рингтон|Телефон|Гудок|Короткие гудки|Будильник|Сирена|Сирена|Зуммер|Датчик дыма|Сигнал тревоги|Гудок|Свисток|Паровой свисток|Механизм|Трещотка|Часы|Тик|Тиканье|Шестерни|Механизм|Швейная машина|Механизм|Кондиционер|Касса|Принтер|Камера|Затвор камеры|Инструменты|Молоток|Отбойный молоток|Пила|Скрежет|Шлифовка|Электроинструмент|Дрель');
group(420,425,'Резкий хлопок');
titles(426,'Фейерверк|Петарда|Хлопок|Грохот|Гулкий удар|Дерево|Рубка|Раскол|Треск|Стекло|Звон стекла|Звон осколков|Жидкость|Всплеск|Плеск|Хлюпанье|Капли|Льётся вода|Струйка|Поток|Наполнение|Брызги|Насос|Помешивание|Кипение|Сонар|Свист|Взмах воздуха|Глухой удар|Стук|Электронный звук|Звуковой эффект|Хорус|Мяч|Удар|Шлепок|Резкий удар|Грохот|Разрушение|Отскок|Щелчок|Взмах|Царапанье|Скрежет|Трение|Перекатывание|Хруст|Сминание|Разрыв|Писк|Сигнал|Звон|Лязг|Визг|Скрип|Шелест|Жужжание|Стук|Шипение|Щелчки|Цоканье|Рокот|Бульк|Перезвон|Гул|Звон|Пружина|Хруст|Тишина|Чистый тон|Гармоники|Тональный сигнал|Звуковой эффект|Пульсация|В помещении|В большом зале|В публичном месте|На улице|На природе|Реверберация|Эхо|Шум|Фоновый шум|Помехи|Сетевой гул|Искажение|Монотонный звук|Смешанный шум|Белый шум|Розовый шум|Пульсация|Вибрация|Телевидение|Радио|Запись окружения');
let task=0,url,worker,report='';
const media=$('media'),drop=$('drop'),loading=$('loading'),moments=$('moments'),stamp=t=>pad(Math.floor(t/60))+':'+pad(Math.floor(t%60))+','+pad(Math.floor(t*100+.0001)%100);
function reset(){
 task++;worker?.terminate();worker=null;media.pause();media.removeAttribute('src');media.load();
 if(url)URL.revokeObjectURL(url);url=null;
 $('report').hidden=true;drop.hidden=false;$('file').value='';$('saveReport').hidden=true;
 for(const id of ['loading','meters','advice','moments'])$(id).replaceChildren();
}
$('clear').onclick=reset;$('choose').onclick=()=>$('file').click();
$('file').onchange=e=>{if(e.target.files[0])analyze(e.target.files[0])};
$('sample').onclick=async()=>{try{const r=await fetch('assets/demo.wav?v=2');if(!r.ok)throw Error();await analyze(new File([await r.blob()],'Пример · лай, петух и велосипедный звонок.wav',{type:'audio/wav'}))}catch{say('Не удалось загрузить пример.')}};
for(const name of ['dragover','dragleave','drop'])drop.addEventListener(name,e=>{e.preventDefault();drop.classList.toggle('over',name==='dragover');if(name==='drop'&&e.dataTransfer.files.length)analyze(e.dataTransfer.files[0])});
$('saveReport').onclick=()=>save(new Blob([report+'\\nAI Future Lab · Khanna&Elmira\\n'.replaceAll('\\n','\n')],{type:'text/plain;charset=utf-8'}),'Анализ звука.txt');
function list(events){
 moments.replaceChildren();$('saveReport').hidden=false;
 for(const e of events){
   const el=document.createElement('div'),btn=document.createElement('button'),label=document.createElement('span'),note=document.createElement('small');
   el.className='moment';btn.innerHTML=svg('Play')+stamp(e.t);label.textContent=e.name;note.textContent=e.note||'';
   btn.onclick=()=>{media.currentTime=e.t;media.play().catch(()=>say('Используйте плеер для прослушивания.'))};
   el.append(btn,label,note);moments.append(el);report+=stamp(e.t)+'   '+e.name+'   '+note.textContent+'\n'
 }
}
async function analyze(file){
 if(!file.size||file.size>150*1024*1024){say('Выберите непустой файл до 150 МБ.');return}
 reset();const token=task;
 stop();url=URL.createObjectURL(file);drop.hidden=true;$('report').hidden=false;
 $('filename').textContent=file.name;media.className=file.type.startsWith('video')?'':'audio';media.src=url;
 loading.textContent='Читаем звуковую дорожку…';
 try{
  const bytes=await file.arrayBuffer();if(task!==token)return;
  if(media.duration>300.05)throw Error('length');
  const buf=await audio().decodeAudioData(bytes);if(task!==token)return;
  if(buf.duration>300.05)throw Error('length');
  const n=buf.length,sr=buf.sampleRate,step=Math.round(sr/2),size=Math.ceil(n/step),energy=new Float64Array(size),peaks=new Float32Array(size),warnings=new Set();
  let max=0,sum=0,clips=0;
  for(let c=0;c<buf.numberOfChannels;c++){
   const a=buf.getChannelData(c);let run=0;
   for(let j=0;j<n;j++){
    const x=Math.abs(a[j]),k=Math.floor(j/step);
    max=Math.max(max,x);sum+=x*x;peaks[k]=Math.max(peaks[k],x);energy[k]+=x*x;
    run=x>=.999?run+1:0;if(run===3){warnings.add(k);clips++}
   }
  }
  const db=v=>v?20*Math.log10(v):-Infinity,dbTxt=v=>v?db(v).toFixed(1).replace('.',',')+' дБ':'−∞ дБ';
  const rms=Math.sqrt(sum/(n*buf.numberOfChannels)), meters=[['Длительность',stamp(buf.duration)],['Пик · dBFS',dbTxt(max)],['Средний RMS · dBFS',dbTxt(rms)],['Риски клиппинга',clips]];
  $('meters').innerHTML=meters.map(([l,v])=>`<div>${l}<b>${v}</b></div>`).join('');
  const advice=[clips?'Есть участки с тремя и более подряд отсчётами у предела. Проверьте исходную запись и снизьте усиление перед повторным экспортом.':max>.94?'Пик близок к пределу. Оставьте запас в 1–2 дБ перед экспортом.':'Явных признаков цифрового клиппинга не найдено.'];
  if(!max)advice.push('Сигнал отсутствует. Проверьте, включена ли аудиодорожка.');
  else if(db(rms)<-34)advice.push('Средний уровень низкий. Проверьте, хорошо ли слышно важные фрагменты.');
  const events=[...warnings].map(k=>({t:k*.5,name:'Возможная перегрузка',note:'Замер пика'}));
  let gaps=0;
  for(let k=0;k<size;k++){
    if(peaks[k]<.001){let end=k;while(end<size&&peaks[end]<.001)end++;if(end-k>=3){events.push({t:k*.5,name:'Тихий участок',note:dur(Math.min(end*.5,buf.duration)-k*.5)+' с'});gaps++}k=end-1}
    else if(k&&energy[k]>energy[k-1]*40&&peaks[k]>.25&&peaks[k-1]>.005)events.push({t:k*.5,name:'Резкий рост уровня',note:'Проверьте переход'})
  }
  if(gaps)advice.push('Проверьте длинные паузы по таймкодам.');
  $('advice').textContent=advice.join(' ');
  report=file.name+'\n'+meters.map(a=>a.join('   ')).join('\n')+'\n'+advice.join(' ')+'\nОценки YAMNet могут быть неточны.\n\n';
  loading.textContent='Распознаём звуки на устройстве. При первом запуске загружается модель…';
  const off=new OfflineAudioContext(1,Math.ceil(buf.duration*16000),16000),src=off.createBufferSource();src.buffer=buf;src.connect(off.destination);src.start();
  const data=(await off.startRendering()).getChannelData(0).slice();if(task!==token)return;
  function failed(){if(task!==token)return;worker?.terminate();worker=null;loading.textContent='Модель не загрузилась. Доступны технические замеры. Проверьте подключение и откройте файл ещё раз.';list(events)}
  try{
   worker=new Worker('model/hear.js?v=2');worker.onerror=failed;
   worker.onmessage=({data:r})=>{
    if(task!==token)return;if(r.error){failed();return}
    if(r.progress){loading.textContent='Распознаём события · '+Math.round(100*r.progress)+'%';return}
    let prev=null;
    for(const f of r.frames){
     if(f.t>=buf.duration)break;
     const name=f.p<.35?'Неясный звук':labels[f.id]||'Другой звук';
     if(prev&&prev.name===name&&f.t-prev.t<15)continue;
     prev={t:f.t,name,note:f.p<.35?'Низкая уверенность':'Оценка YAMNet'};
     events.push(prev)
    }
    worker.terminate();worker=null;
    loading.textContent='Нажмите на время для прослушивания. Метки YAMNet приблизительны, звук может начаться позже указанного времени.';
    list(events.sort((a,b)=>a.t-b.t))
   };
   worker.postMessage(data,[data.buffer])
  }catch{failed()}
 }catch(e){if(task===token){loading.textContent=e.message==='length'?'Запись длиннее пяти минут. Выберите фрагмент покороче.':'Браузер не смог прочитать звуковую дорожку. Проверьте наличие звука или используйте WAV, MP3 либо MP4 с AAC.'}}
}
})();
