/* ===== Макеты интерфейсов Photoshop / Blender / Premiere ===== */
(function(){
const S=window.CG_SCENES;
const ic=(d,extra='')=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${d}${extra}</svg>`;
/* --- иконки инструментов --- */
const I={
 move:ic('<path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/>'),
 marquee:ic('<rect x="4" y="5" width="16" height="14" stroke-dasharray="3 2.4"/>'),
 lasso:ic('<path d="M7 16c-3-1-4-4-3-6 2-5 13-6 15-1 1.5 4-4 7-9 6"/><path d="M7 16c0 2 1 4 3 5"/>'),
 qsel:ic('<circle cx="10" cy="10" r="6" stroke-dasharray="2.5 2"/><path d="M14 14l6 6"/>'),
 wand:ic('<path d="M4 20L15 9"/><path d="M17 3v3M17 9v3M13 7h3M18 7h3"/>'),
 objsel:ic('<rect x="3" y="3" width="18" height="18" rx="2" stroke-dasharray="3 2"/><path d="M9 15l3-6 3 6z"/>'),
 crop:ic('<path d="M6 2v16h16M2 6h16v16"/>'),
 eyedrop:ic('<path d="M3 21l3-1 9-9-2-2-9 9-1 3z"/><path d="M13 7l4-4 4 4-4 4"/>'),
 heal:ic('<rect x="3" y="8.5" width="18" height="7" rx="3.5" transform="rotate(-45 12 12)"/><circle cx="12" cy="12" r="1" fill="currentColor"/>'),
 remove:ic('<path d="M5 19l8-8"/><path d="M13 11l4-4 3 3-4 4z"/><path d="M4 7l1.5-1.5M3 11h2M7 4V2"/>'),
 brush:ic('<path d="M18 3l3 3-9 9-3-3z"/><path d="M9 12c-3 0-5 2-5 5 0 1-1 3-2 3 3 1 7 0 8-3"/>'),
 stamp:ic('<path d="M9 3h6v5l3 3H6l3-3z"/><path d="M5 14h14v3H5zM7 20h10"/>'),
 histb:ic('<path d="M18 3l3 3-9 9-3-3z"/><path d="M3 12a6 6 0 1 0 2-4.5M3 4v4h4"/>'),
 eraser:ic('<path d="M16 3l5 5-11 11H5l-2-2z"/><path d="M10 9l5 5M5 21h15"/>'),
 gradient:ic('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 12h18" opacity=".4"/>','<rect x="3" y="5" width="9" height="14" fill="currentColor" opacity=".35"/>'),
 blur:ic('<path d="M12 3c3 5 6 8 6 11a6 6 0 0 1-12 0c0-3 3-6 6-11z"/>'),
 dodge:ic('<circle cx="9" cy="9" r="5"/><path d="M13 13l7 7"/>'),
 pen:ic('<path d="M12 2l3 6 4 2-7 12-7-12 4-2z"/><circle cx="12" cy="12" r="1.5"/>'),
 type:ic('<path d="M5 5h14M12 5v15M9 20h6"/>'),
 path:ic('<path d="M6 3l12 8-6 1-3 6z" fill="currentColor"/>'),
 shape:ic('<rect x="4" y="5" width="16" height="14" rx="1.5"/>'),
 hand:ic('<path d="M8 13V5a1.5 1.5 0 0 1 3 0v6M11 10V4a1.5 1.5 0 0 1 3 0v7M14 10V5.5a1.5 1.5 0 0 1 3 0V14c0 4-3 7-6.5 7S5 18 4 15l-1.5-3a1.5 1.5 0 0 1 2.5-1.5L8 13"/>'),
 zoom:ic('<circle cx="10" cy="10" r="6"/><path d="M15 15l6 6M10 7v6M7 10h6"/>'),
 // blender
 select:ic('<path d="M5 3l12 9-6 1-3 6z"/><rect x="3" y="3" width="18" height="18" stroke-dasharray="2.5 2" opacity=".6"/>'),
 cursor3:ic('<circle cx="12" cy="12" r="6" stroke-dasharray="3 3"/><path d="M12 2v5M12 17v5M2 12h5M17 12h5"/>'),
 rotate:ic('<path d="M20 12a8 8 0 1 1-3-6.2"/><path d="M20 3v5h-5"/>'),
 scale:ic('<rect x="3" y="11" width="10" height="10"/><path d="M13 11l8-8M15 3h6v6"/>'),
 transform:ic('<circle cx="12" cy="12" r="7"/><path d="M12 2v20M2 12h20"/>'),
 annotate:ic('<path d="M4 20l4-1 11-11-3-3L5 16z"/><path d="M14 20h6" stroke-dasharray="2 2"/>'),
 measure:ic('<path d="M3 17L17 3l4 4L7 21z"/><path d="M7 13l2 2M10 10l2 2M13 7l2 2"/>'),
 addcube:ic('<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/><path d="M12 12l8-4.5M12 12v9M12 12L4 7.5"/>'),
 extrude:ic('<path d="M4 15l8 4 8-4-8-4z"/><path d="M12 11V3M9 6l3-3 3 3"/>'),
 inset:ic('<rect x="3" y="3" width="18" height="18"/><rect x="8" y="8" width="8" height="8"/><path d="M3 3l5 5M21 3l-5 5M3 21l5-5M21 21l-5-5"/>'),
 bevel:ic('<path d="M3 21V9l6-6h12"/><path d="M3 9h6V3"/>'),
 loopcut:ic('<rect x="3" y="5" width="18" height="14"/><path d="M12 5v14" stroke="#ffd34d"/>'),
 knife:ic('<path d="M3 21l11-11 3 3L6 21z"/><path d="M14 10l6-6"/>'),
 // premiere
 sel:ic('<path d="M6 3l12 9-6 1-3 7z" fill="currentColor"/>'),
 track:ic('<path d="M4 6v12M8 8l10 4-10 4z"/>'),
 ripple:ic('<path d="M4 4v16M10 7l-6 5 6 5"/><path d="M14 4v16"/>'),
 razor:ic('<path d="M6 4h12l-3 9H9z"/><path d="M12 13v8"/>'),
 slip:ic('<path d="M3 12h18M7 8l-4 4 4 4M17 8l4 4-4 4"/><path d="M9 5v14M15 5v14"/>'),
 penp:ic('<path d="M12 2l3 6 4 2-7 12-7-12 4-2z"/>'),
};
window.CG_ICONS=I;

/* --- меню --- */
const MENUS={
 ps:{
  'Файл':['Создать…|Ctrl+N','Открыть…|Ctrl+O','Открыть недавние ▸','-','Закрыть|Ctrl+W','Сохранить|Ctrl+S','Сохранить как…|Shift+Ctrl+S','-','Экспортировать ▸','Поместить встроенные…','-','Автоматизация ▸','Сценарии ▸','-','Печать…|Ctrl+P'],
  'Экспортировать':['Быстрый экспорт в PNG','Экспортировать как…|Alt+Shift+Ctrl+W','-','Сохранить для Web (старая версия)…|Alt+Shift+Ctrl+S','Видео…'],
  'Редактирование':['Отменить|Ctrl+Z','Повторить|Shift+Ctrl+Z','-','Вырезать|Ctrl+X','Копировать|Ctrl+C','Вставить|Ctrl+V','-','Выполнить заливку…|Shift+F5','Выполнить заливку с учётом содержимого…','Удаление генеративного ИИ ▸','-','Свободное трансформирование|Ctrl+T','Трансформирование ▸','Замена неба…','-','Определить кисть…','Настройки ▸'],
  'Трансформирование':['Масштабирование','Поворот','Наклон','Искажение','Перспектива','Деформация','-','Повернуть на 180°','Отразить по горизонтали','Отразить по вертикали'],
  'Изображение':['Режим ▸','-','Коррекция ▸','-','Автотон|Shift+Ctrl+L','Автоконтраст|Alt+Shift+Ctrl+L','Автоматическая цветовая коррекция|Shift+Ctrl+B','-','Размер изображения…|Alt+Ctrl+I','Размер холста…|Alt+Ctrl+C','Вращение изображения ▸','Кадрировать','Тримминг…'],
  'Коррекция':['Яркость/Контрастность…','Уровни…|Ctrl+L','Кривые…|Ctrl+M','Экспозиция…','-','Сочность…','Цветовой тон/Насыщенность…|Ctrl+U','Цветовой баланс…|Ctrl+B','Черно-белое…|Alt+Shift+Ctrl+B','Фотофильтр…','Карта градиента…','Выборочная коррекция цвета…','-','Тени/Света…','Заменить цвет…','-','Обесцветить|Shift+Ctrl+U'],
  'Режим':['Битовый формат','Градации серого','Индексированные цвета…','RGB','CMYK','Lab'],
  'Слои':['Новый ▸','Создать дубликат слоя…','Удалить ▸','-','Стиль слоя ▸','Новый слой-заливка ▸','Новый корректирующий слой ▸','-','Слой-маска ▸','Создать обтравочную маску|Alt+Ctrl+G','-','Смарт-объекты ▸','Растрировать ▸','-','Объединить видимые|Shift+Ctrl+E','Выполнить сведение'],
  'Новый':['Слой…|Shift+Ctrl+N','Слой из фона…','Группа…','-','Скопировать на новый слой|Ctrl+J','Вырезать на новый слой|Shift+Ctrl+J'],
  'Стиль слоя':['Параметры наложения…','Тиснение…','Обводка…','Внутренняя тень…','Внутреннее свечение…','Наложение градиента…','Тень…'],
  'Слой-маска':['Показать все','Скрыть все','Показать выделенную область','Скрыть выделенную область'],
  'Новый корректирующий слой':['Яркость/Контрастность…','Уровни…','Кривые…','Цветовой тон/Насыщенность…','Цветовой баланс…','Черно-белое…','Карта градиента…','Выборочная коррекция цвета…'],
  'Текст':['Панели ▸','Сглаживание ▸','Ориентация ▸','-','Деформировать текст…','Преобразовать в кривые','Растрировать текстовый слой'],
  'Выделение':['Все|Ctrl+A','Отменить выделение|Ctrl+D','Выделить снова|Shift+Ctrl+D','Инверсия|Shift+Ctrl+I','-','Все слои|Alt+Ctrl+A','-','Цветовой диапазон…','Фокус…','Предмет','Небо','-','Выделение и маска…|Alt+Ctrl+R','Модификация ▸','Растушевка…|Shift+F6','-','Сохранить выделенную область…'],
  'Модификация':['Граница…','Оптимизировать…','Расширить…','Сжать…','Растушевка…|Shift+F6'],
  'Фильтр':['Последний фильтр|Alt+Ctrl+F','Преобразовать для смарт-фильтров','-','Нейронные фильтры…','-','Галерея фильтров…','Адаптивный широкий угол…','Camera Raw…|Shift+Ctrl+A','Пластика…|Shift+Ctrl+X','-','Галерея размытия ▸','Размытие ▸','Искажение ▸','Шум ▸','Оформление ▸','Рендеринг ▸','Усиление резкости ▸','Стилизация ▸'],
  'Галерея размытия':['Размытие поля…','Размытие по диафрагме…','Наклон-смещение…','Размытие контура…','Размытие вращения…'],
  'Размытие':['Размытие по Гауссу…','Размытие в движении…','Радиальное размытие…','Умное размытие…','Размытие по поверхности…'],
  'Шум':['Добавить шум…','Пыль и царапины…','Медиана…','Уменьшить шум…','Ретушь'],
  'Усиление резкости':['Умная резкость…','Контурная резкость…','Стабилизация изображения…'],
  'Стилизация':['Выделение краёв','Тиснение…','Масляная краска…','Соляризация'],
  'Окно':['Упорядочить ▸','Рабочая среда ▸','-','Временная шкала','Слои|F7','Свойства','Коррекция','Каналы','История','Символ','Абзац','Стили','Цвет|F6','Навигатор'],
  'Просмотр':['Увеличение|Ctrl++','Уменьшение|Ctrl+−','Показать во весь экран|Ctrl+0','100%|Ctrl+1','-','Показать ▸','Линейки|Ctrl+R','Привязка|Shift+Ctrl+;','Новая направляющая…'],
  'Справка':['Справка Photoshop…','Учебные пособия…']
 },
 bl:{
  'File':['New ▸','Open…|Ctrl O','Open Recent ▸','-','Save|Ctrl S','Save As…|Shift Ctrl S','-','Import ▸','Export ▸','-','Quit|Ctrl Q'],
  'Edit':['Undo|Ctrl Z','Redo|Shift Ctrl Z','-','Adjust Last Operation…|F9','-','Preferences…'],
  'Render':['Render Image|F12','Render Animation|Ctrl F12','-','View Render|F11','View Animation|Ctrl F11'],
  'Window':['New Window','Toggle Window Fullscreen','-','Workspaces ▸'],
  'Help':['Manual','Tutorials'],
  'View':['Toolbar|T','Sidebar|N','-','Frame Selected|Num .','Frame All|Home','-','Cameras ▸','Viewpoint ▸'],
  'Select':['All|A','None|Alt A','Invert|Ctrl I','-','Box Select|B','Circle Select|C'],
  'Add':['Mesh ▸','Curve ▸','Surface ▸','Metaball ▸','Text','Volume ▸','Grease Pencil ▸','-','Armature','Empty ▸','Image ▸','-','Light ▸','Light Probe ▸','-','Camera'],
  'Mesh':['Plane','Cube','Circle','UV Sphere','Ico Sphere','Cylinder','Cone','Torus','-','Grid','Monkey'],
  'Light':['Point','Sun','Spot','Area'],
  'Object':['Transform ▸','Apply ▸|Ctrl A','-','Duplicate Objects|Shift D','Join|Ctrl J','-','Shade Smooth','Shade Auto Smooth','Shade Flat','-','Parent ▸','-','Delete|X'],
  'Apply':['Location','Rotation','Scale','All Transforms'],
  'Face':['Extrude Faces|E','Inset Faces|I','-','Poke Faces','Triangulate Faces|Ctrl T','-','Shade Smooth','Shade Flat'],
  'Edge':['Bevel Edges|Ctrl B','Bridge Edge Loops','-','Loop Cut and Slide|Ctrl R','Subdivide'],
  'Key':['Insert Keyframe|I','Delete Keyframes','-','Interpolation Mode|T']
 },
 pr:{
  'Файл':['Создать ▸','Открыть проект…|Ctrl+O','Открыть последние ▸','-','Закрыть проект|Shift+Ctrl+W','Сохранить|Ctrl+S','Сохранить как…|Shift+Ctrl+S','-','Импорт…|Ctrl+I','Импорт из браузера медиаданных','-','Экспорт ▸','-','Выход|Ctrl+Q'],
  'Создать':['Проект…|Alt+Ctrl+N','Эпизод…|Ctrl+N','Подборка|Ctrl+B','-','Цветовое поле…','Черное видео…','Корректирующий слой…'],
  'Экспорт':['Медиаданные…|Ctrl+M','Кадр…|Shift+E','-','Final Cut Pro XML…'],
  'Правка':['Отменить|Ctrl+Z','Повторить|Shift+Ctrl+Z','-','Вырезать|Ctrl+X','Копировать|Ctrl+C','Вставить|Ctrl+V','Вставить атрибуты…|Alt+Ctrl+V','-','Удалить со сдвигом|Shift+Del','-','Сочетания клавиш…|Ctrl+Alt+K','Установки ▸'],
  'Клип':['Переименовать…','-','Скорость/Продолжительность…|Ctrl+R','-','Вложенный эпизод…','-','Связать','Отменить связь','-','Включить|Shift+E'],
  'Эпизод':['Настройки эпизода…','-','Добавить правку|Ctrl+K','Добавить правку ко всем дорожкам|Shift+Ctrl+K','-','Применить видеопереход|Ctrl+D','Применить аудиопереход|Shift+Ctrl+D','-','Добавить дорожки…','Удалить дорожки…','-','Захватить ▸'],
  'Маркеры':['Пометить вход|I','Пометить выход|O','-','Добавить маркер|M'],
  'Графика и титры':['Новый слой ▸','-','Экспорт в виде шаблона анимационного дизайна…','-','Обновить шрифты'],
  'Новый слой':['Текст|Ctrl+T','Вертикальный текст','-','Прямоугольник|Alt+Ctrl+R','Эллипс','-','Из файла…'],
  'Вид':['Разрешение воспроизведения ▸','-','Показать линейки','Показать направляющие'],
  'Окно':['Рабочие среды ▸','-','Аудиоклипы — микшер','Lumetri Color','Основной звук','Основные графические элементы','Проект','Программа','Источник','Таймлайн','Эффекты|Shift+7','Элементы управления эффектами|Shift+5'],
  'Справка':['Справка Premiere Pro…','Учебные пособия…']
 }
};

function menuHTML(prog,top,path,level=0){
  // path: массив пунктов начиная с подпунктов меню top
  const list=MENUS[prog][top]||[];
  const want=path[level];
  let items=list.slice();
  if(want&&!items.some(x=>x.split('|')[0].replace(' ▸','')===want))items=[...items.slice(0,6),want+(path[level+1]?' ▸':'')];
  if(items.length>16)items=items.slice(0,16);
  let h='<div class="dd">';
  items.forEach(raw=>{
    if(raw==='-'){h+='<div class="sep"></div>';return;}
    let [lab,sc]=raw.split('|');const sub=lab.endsWith(' ▸');lab=lab.replace(' ▸','');
    const on=lab===want, last=on&&level===path.length-1;
    h+=`<div class="it${sub?' sub':''}${on?' on':''}"${last?' data-k="menuitem"':''}><span>${lab}</span>${sc?`<span class="sc">${sc}</span>`:''}`;
    if(on&&path[level+1])h+=menuHTML2(prog,lab,path,level+1);
    h+='</div>';});
  return h+'</div>';
}
function menuHTML2(prog,key,path,level){
  const list=MENUS[prog][key]||[path[level]];
  const want=path[level];let items=list.slice();
  if(!items.some(x=>x.split('|')[0].replace(' ▸','')===want))items=[want];
  let h='<div class="dd">';
  items.forEach(raw=>{if(raw==='-'){h+='<div class="sep"></div>';return;}
    let [lab,sc]=raw.split('|');const sub=lab.endsWith(' ▸');lab=lab.replace(' ▸','');
    const on=lab===want,last=on&&level===path.length-1;
    h+=`<div class="it${sub?' sub':''}${on?' on':''}"${last?' data-k="menuitem"':''}><span>${lab}</span>${sc?`<span class="sc">${sc}</span>`:''}`;
    if(on&&path[level+1])h+=menuHTML2(prog,lab,path,level+1);
    h+='</div>';});
  return h+'</div>';
}
function menubar(prog,tops,st,closed){
  const m=st.menu&&!closed?st.menu:null;
  return `<div class="mbar">${tops.map(t=>`<div class="mi${m&&m[0]===t?' open':''}" data-k="menu:${t}">${t}${m&&m[0]===t?menuHTML(prog,t,m.slice(1)):''}</div>`).join('')}</div>`;
}

/* --- диалог --- */
function sl(v){return `<div class="sl"><i style="left:${v}%"></i></div>`;}
function dialog(d,prog,withMenu){
  if(!d)return '';
  let b='';
  if(d.kind==='curves'){const pts=d.pts||[[0,100],[25,85],[75,22],[100,0]];
    b+=`<svg viewBox="0 0 100 100" style="width:15em;height:15em;background:#262626;border:1px solid #555">${[25,50,75].map(x=>`<line x1="${x}" y1="0" x2="${x}" y2="100" stroke="#444" stroke-width=".5"/><line x1="0" y1="${x}" x2="100" y2="${x}" stroke="#444" stroke-width=".5"/>`).join('')}
    <path d="M0 100 ${Array.from({length:40},(_,i)=>`L${i*2.5} ${100-(30*Math.exp(-((i-14)**2)/40)+10*Math.exp(-((i-28)**2)/30))}`).join(' ')} L100 100Z" fill="#666" opacity=".6"/>
    <line x1="0" y1="100" x2="100" y2="0" stroke="#555" stroke-width=".5"/>
    <path d="M${pts.map(p=>p.join(' ')).join(' L')}" fill="none" stroke="#eee" stroke-width="1.2"/>${pts.slice(1,-1).map(p=>`<rect x="${p[0]-1.6}" y="${p[1]-1.6}" width="3.2" height="3.2" fill="#fff"/>`).join('')}</svg>`;}
  if(d.kind==='levels'){b+=`<div>Входные значения:</div><svg viewBox="0 0 100 40" style="width:22em;height:8.8em;background:#262626;border:1px solid #555"><path d="M0 40 ${Array.from({length:50},(_,i)=>`L${i*2} ${40-(26*Math.exp(-((i-(d.peak||22))**2)/60))-3*Math.random()}`).join(' ')} L100 40Z" fill="#ddd"/></svg>
    <div style="position:relative;height:1.2em;width:22em">${(d.tri||[0,50,100]).map((x,i)=>`<i style="position:absolute;left:${x}%;transform:translateX(-50%);border:.5em solid transparent;border-bottom:.8em solid ${['#111','#888','#fff'][i]}"></i>`).join('')}</div>
    <div class="row"><span class="v" style="text-align:left">${(d.vals||['0','1,00','255']).join('</span><span class="v">')}</span></div>`;}
  (d.rows||[]).forEach(r=>{
    if(typeof r==='string'){if(r.startsWith('[x]'))b+=`<div class="chk"><i class="y">✓</i>${r.slice(3)}</div>`;else if(r.startsWith('[ ]'))b+=`<div class="chk"><i></i>${r.slice(3)}</div>`;else b+=`<div style="font-weight:600;margin-top:.2em">${r}</div>`;return;}
    const [l,v,s]=r;b+=`<div class="row"><span>${l}</span><span class="v">${v}</span></div>${s!==undefined?sl(s):''}`;});
  if(d.html)b+=d.html;
  const pos=d.pos||(withMenu?'right:1.2em;bottom:1.2em':'left:50%;top:50%;transform:translate(-50%,-50%)');
  return `<div class="dlg" data-k="dlg" style="${pos}${d.w?';min-width:'+d.w+'em':''}"><div class="dt">${d.title}</div><div class="db">${b}</div><div class="btns">${(d.btns||['Отмена','ОК']).map((x,i,a)=>`<span class="b${i===a.length-1?' p':''}" ${i===a.length-1?'data-k="dlg:ok"':''}>${x}</span>`).join('')}</div></div>`;
}
function keys(k){if(!k||!k.length)return '';return `<div class="mk-keys">${k.map(x=>x.startsWith('~')?`<i>${x.slice(1)}</i>`:x.split(/\+(?!$)/).map(y=>`<span>${y}</span>`).join('<i>+</i>')).join('<i>&nbsp;</i>')}</div>`;}

/* ======================== PHOTOSHOP ======================== */
const PS_TOOLS=['move','marquee','lasso','qsel','crop','eyedrop','heal','brush','stamp','histb','eraser','gradient','blur','dodge','pen','type','path','shape','hand','zoom'];
const PS_TOOL_NAMES={move:'Перемещение (V)',marquee:'Прямоугольная область (M)',lasso:'Лассо (L)',qsel:'Быстрое выделение (W)',wand:'Волшебная палочка (W)',objsel:'Выделение объектов (W)',crop:'Рамка (C)',eyedrop:'Пипетка (I)',heal:'Точечная восстанавливающая кисть (J)',remove:'Удаление (J)',brush:'Кисть (B)',stamp:'Штамп (S)',histb:'Архивная кисть (Y)',eraser:'Ластик (E)',gradient:'Градиент (G)',blur:'Размытие',dodge:'Осветлитель (O)',pen:'Перо (P)',type:'Горизонтальный текст (T)',path:'Выделение контура (A)',shape:'Прямоугольник (U)',hand:'Рука (H)',zoom:'Масштаб (Z)'};
function psLayers(st){
  const L=st.layers||[{n:'Фон',k:'img',th:'mountains',lock:1,a:1}];
  return L.map((l,i)=>{
    let th;
    if(l.k==='adj')th=`<div class="lt adj">${l.ic||'◐'}</div>`;
    else if(l.k==='text')th=`<div class="lt txt">T</div>`;
    else if(l.k==='fill')th=`<div class="lt" style="background:${l.c||'#888'}"></div>`;
    else if(l.k==='group')th=`<div class="lt adj">📁</div>`;
    else th=`<div class="lt">${l.th?S.renderScene({scene:l.th,p:l.p||{},fx:l.fx}):''}</div>`;
    const mask=l.mask?`<div class="lt msk ${l.mask}"></div>`:'';
    return `<div class="lrow${l.a?' a':''}" data-k="layer:${i}"><span class="eye">${l.hide?'':'👁'}</span>${l.clip?'<span class="clp">↳</span>':''}${th}${mask}<span class="nm">${l.n}</span>${l.fx?'<span class="fxi">fx</span>':''}${l.lock?'<span class="lk">🔒</span>':''}</div>`;}).join('');
}
function psProps(st){
  const p=st.props;
  const adj=`<div class="pnl" style="flex:none"><div class="ph"><span>Цвет</span><span>Образцы</span><span class="on">Коррекция</span></div><div class="pb"${p?' style="padding:.4em .7em"':''}>${p?'':'<div style="opacity:.7">Добавить корректирующий слой</div>'}<div class="adjg" data-k="adjgrid">${['☀','▥','∿','±','▽','◑','⚖','◧','▣','◐','▤','◪','▦','◩','▧','✦'].map((x,i)=>`<i data-k="adj:${i}">${x}</i>`).join('')}</div></div></div>`;
  if(!p)return adj;
  let b=`<div class="ptitle">${p.ic||'◐'} ${p.title}</div>`;
  if(p.kind==='curves'){const pts=p.pts||[[0,100],[25,85],[75,22],[100,0]];b+=`<svg viewBox="0 0 100 100" style="width:100%;height:10em;background:#262626;border:1px solid #555" preserveAspectRatio="none"><path d="M0 100 ${Array.from({length:40},(_,i)=>`L${i*2.5} ${100-(30*Math.exp(-((i-14)**2)/40)+10*Math.exp(-((i-28)**2)/30))}`).join(' ')} L100 100Z" fill="#666" opacity=".6"/><line x1="0" y1="100" x2="100" y2="0" stroke="#555" stroke-width=".5"/><path d="M${pts.map(q=>q.join(' ')).join(' L')}" fill="none" stroke="#eee" stroke-width="1"/>${pts.slice(1,-1).map(q=>`<rect x="${q[0]-1.5}" y="${q[1]-2}" width="3" height="4" fill="#fff"/>`).join('')}</svg>`;}
  if(p.kind==='levels'){b+=`<svg viewBox="0 0 100 40" style="width:100%;height:5.5em;background:#262626;border:1px solid #555" preserveAspectRatio="none"><path d="M0 40 ${Array.from({length:50},(_,i)=>`L${i*2} ${40-(26*Math.exp(-((i-22)**2)/60))}`).join(' ')} L100 40Z" fill="#ddd"/></svg><div style="position:relative;height:1em">${(p.tri||[0,50,100]).map((x,i)=>`<i style="position:absolute;left:${x}%;transform:translateX(-50%);border:.45em solid transparent;border-bottom:.7em solid ${['#111','#888','#fff'][i]}"></i>`).join('')}</div>`;}
  (p.rows||[]).forEach(r=>{
    if(typeof r==='string'){b+=r.startsWith('[x]')?`<div class="prow"><span>☑ ${r.slice(3)}</span></div>`:r.startsWith('[ ]')?`<div class="prow"><span>☐ ${r.slice(3)}</span></div>`:`<div style="font-weight:600;color:#fff">${r}</div>`;return;}
    const [l,v,s,g]=r;b+=`<div class="prow"><span>${l}</span><span class="v">${v}</span></div>${s!==undefined?`<div class="psl" style="background:${g||'linear-gradient(90deg,#555,#bbb)'}"><i style="left:${s}%"></i></div>`:''}`;});
  return adj+`<div class="pnl" style="flex:none;max-height:46%" data-k="props"><div class="ph"><span class="on">Свойства</span></div><div class="pb">${b}</div></div>`;
}
function psMock(st,ex,o={}){
  const tool=st.tool||'move';
  const tools=PS_TOOLS.map(t=>{let tt=t;if(t==='qsel'&&['wand','objsel'].includes(tool))tt=tool;if(t==='heal'&&tool==='remove')tt='remove';
    return `<div class="tb${tt===tool?' on':''}" data-k="tool:${tt}" title="${PS_TOOL_NAMES[tt]||''}">${I[tt]}</div>`;}).join('');
  const fg=st.fg||'#000',bg=st.bg||'#fff';
  const img=st._img||{scene:'blank'};
  const opts=st.opts?st.opts.split(' · ').map(x=>x.startsWith('[x]')?`<span class="o">☑ ${x.slice(3).trim()}</span>`:x.startsWith('[ ]')?`<span class="o">☐ ${x.slice(3).trim()}</span>`:x.startsWith('[')?`<span class="o btn2">${x.slice(1,-1)}</span>`:x.includes(':')?`<span class="o">${x.split(':')[0]}:<b>${x.split(':').slice(1).join(':')}</b></span>`:`<span class="o">${x}</span>`).join(''):'<span class="o" style="opacity:.6">Параметры инструмента</span>';
  const tops=['Файл','Редактирование','Изображение','Слои','Текст','Выделение','Фильтр','3D','Просмотр','Окно','Справка'];
  const tl=st.timeline?`<div class="tlps" data-k="timeline"><div class="h">Временная шкала</div><div class="fr">${st.timeline.map((f,i)=>`<div class="${f.a?'a':''}" data-k="frame:${i}">${S.renderScene(f.img)}<div>${i+1} · ${f.t||'0,5 сек.'}</div></div>`).join('')}<div style="border:1px dashed #555;display:grid;place-items:center;width:3em" data-k="frame:add">+</div></div></div>`:'';
  return `<div class="mk ps">
   <div class="menub"><div class="lg">Ps</div>${menubar('ps',tops,st,o.menuClosed)}</div>
   <div class="optb" data-k="opts"><span class="ti">${I[tool]||''}</span>${opts}</div>
   <div class="tbar">${tools}<div class="fgbg" data-k="colors"><i style="right:0;bottom:0;background:${bg}"></i><i style="left:0;top:0;background:${fg}"></i></div></div>
   <div class="work"><div class="dtab"><span>${ex.file||'photo.jpg'} @ 66,7% (${(st.layers&&st.layers.find(l=>l.a)||{n:'Фон'}).n}, RGB/8)</span></div>
    <div class="cv"><div class="canvas" data-k="canvas">${S.renderScene(img)}</div></div>${tl}</div>
   <div class="rp">${psProps(st)}
    <div class="pnl layers" style="flex:1" data-k="panel:layers"><div class="ph"><span class="on">Слои</span><span>Каналы</span><span>Контуры</span></div>
     <div class="ltop"><span class="dsel" data-k="blend">${st.blend||'Обычные'}</span><span>Непрозр.:</span><span class="op" data-k="opacity">${st.opacity||'100%'}</span></div>
     <div class="lst">${psLayers(st)}</div>
     <div class="lbtns"><i data-k="lbtn:link">🔗</i><i data-k="lbtn:fx">fx</i><i data-k="lbtn:mask">◘</i><i data-k="lbtn:adj">◐</i><i data-k="lbtn:group">▭</i><i data-k="lbtn:new">⊕</i><i data-k="lbtn:del">🗑</i></div></div>
   </div>
   ${o.noDlg?'':dialog(st.dlg,'ps',!!(st.menu&&!o.menuClosed))}${keys(st.keys)}
  </div>`;
}

/* ======================== BLENDER ======================== */
const BL_TABS=[['tool','#8a8a8a'],['render','#c9a35b'],['output','#c9a35b'],['view','#c9a35b'],['scene','#9b9b9b'],['world','#d24b4b'],['object','#e89b3c'],['modifiers','#5d8dd8'],['particles','#5d8dd8'],['physics','#5d8dd8'],['constraints','#5d8dd8'],['data','#3fbf8f'],['material','#e05f5f'],['texture','#e05f5f']];
function blMock(st,ex,o={}){
  const v=st._v||{obj:'cube'};
  const mode=st.mode||'Object Mode', ws=st.ws||'Layout', tool=st.tool||'select';
  const vtools=mode==='Edit Mode'?['select','cursor3','move','rotate','scale','transform','annotate','measure','extrude','inset','bevel','loopcut','knife']:['select','cursor3','move','rotate','scale','transform','annotate','measure','addcube'];
  const tops=['File','Edit','Render','Window','Help'];
  const vmenus=mode==='Edit Mode'?['View','Select','Add','Mesh','Vertex','Edge','Face','UV']:['View','Select','Add','Object'];
  const outl=st.outl||ex.outl||['Camera','Cube','Light'];
  const act=st.active||ex.active||'Cube';
  const pr=st.props;
  let pc='';
  if(pr){(pr.rows||[]).forEach(r=>{
    if(typeof r==='string'){if(r.startsWith('+'))pc+=`<div class="addb" data-k="prop:add">${r.slice(1)}</div>`;else pc+=`<div class="sec">▾ ${r}</div>`;return;}
    const [l,val]=r;const isc=typeof val==='string'&&val.startsWith('#');
    pc+=`<div class="r"><span>${l}</span><span class="v${isc?' col':''}" ${isc?`style="background:${val}"`:''}>${isc?'':val}</span></div>`;});}
  else pc=`<div class="sec">▾ Transform</div><div class="r"><span>Location X</span><span class="v">0 m</span></div><div class="r"><span>Y</span><span class="v">0 m</span></div><div class="r"><span>Z</span><span class="v">0 m</span></div><div class="r"><span>Rotation X</span><span class="v">0°</span></div><div class="r"><span>Scale X</span><span class="v">1.000</span></div>`;
  const ptab=pr?pr.tab:'object';
  const nodes=st.nodes;
  let bottom;
  if(st.graph){const sharp=st.graph==='sharp';let d='M0 15';for(let i=0;i<5;i++){const x=i*24;d+=sharp?` Q${x+6} 15 ${x+12} 85 Q${x+18} 15 ${x+24} 15`:` C${x+6} 15 ${x+6} 85 ${x+12} 85 C${x+18} 85 ${x+18} 15 ${x+24} 15`;}
    bottom=`<div class="tlh"><span>Graph Editor</span><span>View</span><span>Select</span><span>Marker</span><span>Channel</span><span data-k="gkey">Key ▾</span></div><div class="nodes" data-k="graph" style="top:2em;background-image:none"><div style="position:absolute;left:.5em;top:.4em;font-size:.9em;line-height:1.5">▾ Sphere<br><span style="color:#5d8dd8">■</span> Z Location${sharp?'':''}${st.graphX?'<br><span style="color:#e44">■</span> X Location':''}</div><svg viewBox="-12 0 136 100" preserveAspectRatio="none" style="position:absolute;left:9em;right:0;top:0;bottom:0;width:calc(100% - 9em);height:100%"><path d="${d}" fill="none" stroke="#5d8dd8" stroke-width="1.2" vector-effect="non-scaling-stroke"/>${st.graphX?'<path d="M0 90 L120 10" stroke="#e44" fill="none" vector-effect="non-scaling-stroke"/>':''}${[0,12,24,36,48,60,72,84,96,108,120].map((x,i)=>`<rect x="${x-1}" y="${i%2?83:13}" width="2" height="4" fill="${sharp&&i%2?'#ffb43c':'#fff'}"/>`).join('')}</svg></div>`;}
  else if(nodes){bottom=`<div class="nodes" data-k="nodes">${nodes.map(n=>`<div class="node" style="left:${n.x}%;top:${n.y}%" data-k="node:${n.id||n.t}"><div class="h" style="background:${n.c||'#2d7a4a'}">${n.t}</div>${(n.r||[]).map(r=>`<div class="r"><span>${r[0]}</span>${r[1]?(r[1].startsWith('#')?`<i style="background:${r[1]}"></i>`:`<span>${r[1]}</span>`):''}</div>`).join('')}</div>`).join('')}
   <svg style="position:absolute;inset:0;width:100%;height:100%;pointer-events:none" viewBox="0 0 100 100" preserveAspectRatio="none">${(st.links||[]).map(l=>`<path d="M${l[0]} ${l[1]} C${(l[0]+l[2])/2} ${l[1]} ${(l[0]+l[2])/2} ${l[3]} ${l[2]} ${l[3]}" stroke="#c7c729" stroke-width=".5" fill="none" vector-effect="non-scaling-stroke"/>`).join('')}</svg></div>`;}
  else{const fr=st.frame||1,end=st.end||250,kf=st.kf||[];
   bottom=`<div class="tlh" data-k="timeline"><span>Playback ▾</span><span>Keying ▾</span><span>View</span><span>Marker</span><span class="pb" data-k="play"><i>⏮</i><i>◀</i><i>▶</i><i>⏭</i></span><span class="fr"><b>${fr}</b><span>Start</span><b>1</b><span>End</span><b data-k="end">${end}</b></span></div>
   <div class="ruler">${[0,20,40,60,80,100,120,140,160,180,200,220,240].filter(x=>x<=end).map(x=>`<span class="tk" style="left:${x/end*96+2}%">${x}</span>`).join('')}${kf.map(x=>`<span class="kf" style="left:${x/end*96+2}%"></span>`).join('')}<span class="ph" style="left:${fr/end*96+2}%"><b>${fr}</b></span></div>`;}
  const shades=['wire','solid','material','render'];
  const shadeIc={wire:'◯',solid:'●',material:'◕',render:'◉'};
  const rw=st.renderWin?`<div class="rwin" data-k="renderwin"><div class="t"><span>Blender Render</span><span>Frame:${st.frame||1} | Time:00:0${(Math.random()*9|0)}.${(Math.random()*99|0)}</span></div><div class="b">${window.CG_B3D.render({...v,shade:'render'})}</div></div>`:'';
  const np=st.npanel?`<div class="npanel" data-k="npanel"><div style="font-weight:600">Item ▾ Transform</div>${st.npanel.map(r=>`<div class="r"><span>${r[0]}</span><span class="v">${r[1]}</span></div>`).join('')}</div>`:'';
  return `<div class="mk bl">
   <div class="bt"><span class="lg"><svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="13" cy="13" r="7" fill="#ea7600"/><circle cx="13" cy="13" r="3.5" fill="#fff"/><circle cx="13" cy="13" r="2" fill="#265787"/><path d="M2 10h9M5 6l7 5" stroke="#ea7600" stroke-width="2.4" stroke-linecap="round"/></svg></span>${menubar('bl',tops,st.menu&&tops.includes(st.menu[0])?st:{},o.menuClosed)}
    <div class="ws">${['Layout','Modeling','Sculpting','UV Editing','Texture Paint','Shading','Animation','Rendering'].map(w=>`<span class="${w===ws?'on':''}" data-k="ws:${w}">${w}</span>`).join('')}</div></div>
   <div class="vpw" data-k="viewport">
    <div class="vh"><span class="mode" data-k="mode">${mode==='Edit Mode'?'▣':'◧'} ${mode} ▾</span>${menubar('bl',vmenus,st.menu&&vmenus.includes(st.menu[0])?st:{},o.menuClosed)}
     ${mode==='Edit Mode'?'<span style="display:flex;gap:.15em;margin-left:.5em"><i data-k="selmode:v" style="width:1.6em;text-align:center;background:'+(st.selmode==='v'?'#4772b3':'#545454')+';border-radius:.2em;font-style:normal">•</i><i data-k="selmode:e" style="width:1.6em;text-align:center;background:'+(st.selmode==='e'?'#4772b3':'#545454')+';border-radius:.2em;font-style:normal">/</i><i data-k="selmode:f" style="width:1.6em;text-align:center;background:'+(st.selmode==='f'||!st.selmode?'#4772b3':'#545454')+';border-radius:.2em;font-style:normal">■</i></span>':''}
     <span class="sh">${shades.map(s=>`<i class="${(v.shade||'solid')===s?'on':''}" data-k="shade:${s}">${shadeIc[s]}</i>`).join('')}</span></div>
    <div class="vp" data-k="vp">${window.CG_B3D.render(v)}
     <div class="tools">${vtools.map(t=>`<i class="${t===tool?'on':''}" data-k="tool:${t}">${I[t]}</i>`).join('')}</div>
     <div class="vinfo">User Perspective<br>(${st.frame||1}) Collection | ${act}</div>
     <svg class="gizmo" viewBox="0 0 60 60"><line x1="30" y1="30" x2="48" y2="38" stroke="#e44" stroke-width="2"/><line x1="30" y1="30" x2="16" y2="40" stroke="#8c3" stroke-width="2"/><line x1="30" y1="30" x2="30" y2="10" stroke="#48f" stroke-width="2"/><circle cx="48" cy="38" r="6" fill="#e44"/><circle cx="16" cy="40" r="6" fill="#8c3"/><circle cx="30" cy="10" r="6" fill="#48f"/><text x="48" y="41" font-size="7" text-anchor="middle" fill="#000">X</text><text x="16" y="43" font-size="7" text-anchor="middle" fill="#000">Y</text><text x="30" y="13" font-size="7" text-anchor="middle" fill="#000">Z</text></svg>
     ${st.op?`<div class="op" data-k="op"><div class="t">▾ ${st.op.title}</div>${st.op.rows.map(r=>`<div class="r"><span>${r[0]}</span><span class="v">${r[1]}</span></div>`).join('')}</div>`:''}
     ${np}</div></div>
   <div class="rside"><div class="outl" data-k="outliner"><div style="opacity:.6;margin-bottom:.2em">🔍 Scene Collection</div><div class="r">▾ 📦 Collection</div>${outl.map(n=>`<div class="r${n===act?' a':''}" style="padding-left:1.6em" data-k="outl:${n}">${n.match(/Camera/)?'🎥':n.match(/Light|Sun/)?'💡':'▽'} ${n}</div>`).join('')}</div>
    <div class="props" data-k="props"><div class="ptabs">${BL_TABS.map(([t,c])=>`<i class="${t===ptab?'on':''}" data-k="ptab:${t}" title="${t}"><b style="background:${c}"></b></i>`).join('')}</div><div class="pc">${pr&&pr.title?`<div style="font-weight:600;color:#fff">${pr.title}</div>`:''}${pc}</div></div></div>
   <div class="bot">${bottom}</div>
   ${o.noDlg?'':dialog(st.dlg,'bl',!!(st.menu&&!o.menuClosed))}${keys(st.keys)}${rw}
  </div>`;
}

/* ======================== PREMIERE ======================== */
const PR_TOOLS=[['sel','Выделение (V)'],['track','Выбор дорожки (A)'],['ripple','Редактирование со сдвигом (B)'],['razor','Подрезка (C)'],['slip','Сдвиг (Y)'],['penp','Перо (P)'],['hand','Рука (H)'],['type','Текст (T)']];
function prMock(st,ex,o={}){
  const tops=['Файл','Правка','Клип','Эпизод','Маркеры','Графика и титры','Вид','Окно','Справка'];
  const tool=st.tool||'sel';
  const img=st._img||{scene:'blank',p:{fill:'#000'}};
  const proj=st.proj||ex.proj||[];
  const tl=st.tl||ex.tl||{};
  const clips=tl.clips||[];const total=tl.len||100;
  const tracks=['V3','V2','V1','A1','A2','A3'];
  const lane=tr=>clips.filter(c=>c.tr===tr).map((c,i)=>`<div class="clip ${c.k||(tr[0]==='A'?'a':'v')}${c.sel?' sel':''}" style="left:${c.s/total*100}%;width:${(c.e-c.s)/total*100}%" data-k="clip:${c.id||c.n}">${c.fx?'<span class="fx">fx</span>':''}${c.n||''}${c.kfl?'<span class="kfl"></span>':''}</div>`).join('')+
    (tl.trans||[]).filter(t=>t.tr===tr).map(t=>`<div class="trn" style="left:${t.at/total*100}%" data-k="trans:${t.at}"></div>`).join('')+
    (tl.kf||[]).filter(k=>k.tr===tr).map(k=>`<span class="kfd" style="left:${k.at/total*100}%;top:${k.y||55}%"></span>`).join('')+(tl.kline&&tl.kline.tr===tr?`<svg style="position:absolute;inset:0;width:100%;height:100%" viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points="${tl.kline.pts.map(p=>p[0]/total*100+','+p[1]).join(' ')}" fill="none" stroke="#fff" stroke-width="1.5" vector-effect="non-scaling-stroke"/></svg>`:'');
  const ph=tl.ph??30;
  const tc=(x)=>{const sec=Math.round(x/total*(tl.dur||60));return `00:00:${String(sec).padStart(2,'0')}:00`;};
  let srcTab='Источник',srcBody='';
  if(st.fxc){srcTab='Элементы управления эффектами';srcBody=`<div class="fxrows" data-k="fxc"><div style="opacity:.7">Эпизод 01 * ${st.fxc.clip||'Клип'}</div>${st.fxc.rows.map(r=>typeof r==='string'?`<div class="sec">▾ fx ${r}</div>`:`<div class="r" data-k="fxr:${r[0]}"><span class="sw"><i class="${r[2]?'on':''}">⏱</i>${r[0]}</span><span class="v">${r[1]}</span></div>`).join('')}</div>`;}
  else if(st.src){srcBody=`<div class="mon" data-k="source"><div class="scr">${S.renderScene(st.src)}</div><div class="ctl"><span class="tc">00:00:05:12</span><i data-k="src:in">{</i><i data-k="src:out">}</i><i>◀▮</i><i>▶</i><i>▮▶</i><i data-k="src:insert">⤓</i><i data-k="src:overwrite">⇩</i><span class="tc2">00:00:12:00</span></div><div class="scrub"><b style="left:40%"></b></div></div>`;}
  else srcBody=`<div style="display:grid;place-items:center;height:100%;opacity:.4">(нет клипов)</div>`;
  const side=st.side;
  let sideHTML='';
  if(side){let b='';
    if(side.tree){b=`<div class="srch">🔍 ${side.q||''}</div><div class="tree">${side.tree.map(x=>x.startsWith('>')?`<div class="e${x.startsWith('>>')?' on':''}" ${x.startsWith('>>')?'data-k="side:item"':''}>${x.replace(/^>+/,'')}</div>`:`<div class="f">▾ 📁 ${x}</div>`).join('')}</div>`;}
    if(side.lum){b=`<div class="lum">${side.lum.map(r=>typeof r==='string'?`<div class="sec">▾ ${r}</div>`:`<div class="r" data-k="lum:${r[0]}"><span style="min-width:6.5em">${r[0]}</span><span class="sl"><i style="left:${r[2]}%"></i></span><span class="v">${r[1]}</span></div>`).join('')}</div>`;}
    if(side.rows){b=`<div class="lum">${side.rows.map(r=>typeof r==='string'?`<div class="sec">▾ ${r}</div>`:`<div class="r" data-k="sr:${r[0]}"><span>${r[0]}</span><span class="v" style="color:#ddd">${r[1]}</span></div>`).join('')}</div>`;}
    sideHTML=`<div class="ppan sidep" style="grid-row:3/5;grid-column:3" data-k="side"><div class="ph"><span class="on">${side.title}</span></div><div class="pbd">${b}</div></div>`;}
  let body;
  if(st.export){const e=st.export;
    body=`<div class="exp"><div class="ppan dst"><div class="ph"><span class="on">Пункт назначения</span></div><div class="pbd" style="padding-top:.4em"><div class="on" data-k="exp:media"><i style="background:#2d8ceb">▶</i>Медиафайл</div><div><i style="background:#f00">▶</i>YouTube</div><div><i style="background:#1877f2">f</i>Facebook</div><div><i style="background:#555">⇪</i>FTP</div></div></div>
     <div class="ppan set" data-k="exp:settings"><div class="ph"><span class="on">Медиафайл</span></div><div class="pbd">${(e.rows||[]).map(r=>typeof r==='string'?`<div class="sec">▾ ${r}</div>`:`<div class="r" data-k="er:${r[0]}"><span>${r[0]}</span><span class="v">${r[1]}</span></div>`).join('')}</div></div>
     <div class="ppan"><div class="ph"><span class="on">Просмотр</span></div><div class="pbd" style="padding-bottom:3.5em"><div class="mon"><div class="scr">${S.renderScene(img)}</div><div class="ctl"><span class="tc">00:00:00:00</span><span class="tc2">Длительность: ${e.dur||'00:01:05:00'}</span></div></div><div style="position:absolute;left:1em;bottom:1em;opacity:.75">Приблизительный размер: ${e.size||'84 МБ'}</div><span class="ebtn2">Быстрый экспорт</span><span class="ebtn" data-k="btn:export">Экспорт</span></div></div></div>`;}
  else body=`
   <div class="ppan" style="grid-row:3;grid-column:1" data-k="panel:source"><div class="ph"><span class="${srcTab==='Источник'?'on':''}">Источник</span><span class="${srcTab!=='Источник'?'on':''}">Элементы управления эффектами</span><span>Аудиомикшер</span></div><div class="pbd">${srcBody}</div></div>
   <div class="ppan" style="grid-row:3;grid-column:2" data-k="panel:program"><div class="ph"><span class="on">Программа: Эпизод 01</span></div><div class="pbd"><div class="mon"><div class="scr" data-k="screen">${S.renderScene(img)}</div><div class="ctl"><span class="tc">${tc(ph)}</span><i>{</i><i>}</i><i>⇤</i><i>◀▮</i><i data-k="btn:play">▶</i><i>▮▶</i><i>⇥</i><i data-k="btn:frame">📷</i><span class="tc2">Полностью ▾</span></div><div class="scrub"><b style="left:${ph}%"></b></div></div></div></div>
   <div class="botrow" style="grid-row:4">
    <div class="ppan proj" data-k="panel:project"><div class="ph"><span class="on">Проект: ${ex.projName||'Мой_проект'}</span><span>Браузер медиаданных</span><span>Эффекты</span></div><div class="pbd"><div class="items">${proj.map((p,i)=>`<div class="itm${p.a?' a':''}" data-k="proj:${i}"><div class="th">${p.k==='audio'?'<div class="au">♫</div>':p.k==='seq'?'<div class="sq">▤ ▤</div>':S.renderScene({scene:p.sc,p:p.p||{}})}</div><div class="nm">${p.n}</div></div>`).join('')}${proj.length?'':'<div style="grid-column:1/4;opacity:.5;padding:2em;text-align:center">Импортируйте медиаданные</div>'}</div></div></div>
    <div class="ptools">${PR_TOOLS.map(([t,n])=>`<i class="${t===tool?'on':''}" data-k="tool:${t}" title="${n}">${I[t]}</i>`).join('')}</div>
    <div class="ppan" data-k="panel:timeline"><div class="ph"><span class="on">× Эпизод 01</span></div><div class="pbd tl">
     <div class="tch"><span class="tcx">${tc(ph)}</span><div class="rl">${[0,10,20,30,40,50,60,70,80,90].map(x=>`<span style="left:${x}%">${tc(x).slice(3,8)}</span>`).join('')}</div></div>
     <div class="trs">${tracks.map((t,i)=>`${i===3?'<div class="sepr"></div>':''}<div class="tr" data-k="track:${t}"><div class="hd"><b class="${t[0]==='V'?(t==='V1'?'v':''):(t==='A1'?'au':'')}">${t}</b>${t[0]==='V'?'👁':'M S 🎙'}</div><div class="ln">${lane(t)}</div></div>`).join('')}
      <div class="phd" style="left:calc(7.2em + (100% - 7.2em) * ${ph/100})"></div></div></div></div>
   </div>${sideHTML}`;
  return `<div class="mk pr${side&&!st.export?' side':''}">
   <div class="menub"><div class="lg">Pr</div>${menubar('pr',tops,st,o.menuClosed)}</div>
   <div class="hdr"><span>Главная</span><span data-k="hdr:import" class="${st.hdr==='import'?'on':''}">Импорт</span><span data-k="hdr:edit" class="${!st.hdr||st.hdr==='edit'?'on':''}">Редактирование</span><span data-k="hdr:export" class="${st.hdr==='export'||st.export?'on':''}">Экспорт</span><span class="wsn" data-k="workspace">${st.wsn||ex.wsn||'Редактирование'} ▾</span></div>
   ${body}${o.noDlg?'':dialog(st.dlg,'pr',!!(st.menu&&!o.menuClosed))}${keys(st.keys)}
  </div>`;
}

/* ---------- подсветка ---------- */
function mark(root,st,opt={}){
  const mk=root.querySelector('.mk');if(!mk)return null;
  mk.querySelectorAll('.mk-ring,.mk-num').forEach(e=>e.remove());
  let hl=st.hl?(Array.isArray(st.hl)?st.hl:[st.hl]):[];
  if(st.menu&&!opt.menuClosed){hl=['menuitem',...hl.filter(h=>!h.startsWith('menu:'))];}
  if(st.menu&&opt.menuClosed){hl=['menu:'+st.menu[0]];}
  if(!hl.length){const fb=['dlg','op','renderwin','fxc','side','canvas','vp','screen'].find(k=>mk.querySelector(`[data-k="${k}"]`));if(fb)hl=[fb];}
  let primary=null;
  hl.forEach((k,i)=>{const el=mk.querySelector(`[data-k="${CSS.escape(k)}"]`);if(!el)return;el.classList.add('hl');if(!primary)primary=el;});
  if(st.menu&&!opt.menuClosed)mk.querySelectorAll('.mbar>.mi.open').forEach(e=>e.classList.add('hl'));
  if(!primary)return null;
  const R=mk.getBoundingClientRect(),r=primary.getBoundingClientRect();
  if(!R.width)return null;
  const x=((r.left+r.width/2)-R.left)/R.width*100,y=((r.top+r.height/2)-R.top)/R.height*100;
  if(opt.ring!==false){const ring=document.createElement('div');ring.className='mk-ring';ring.style.left=x+'%';ring.style.top=y+'%';mk.appendChild(ring);}
  if(opt.num){const n=document.createElement('div');n.className='mk-num';n.textContent=opt.num;n.style.left=Math.min(97,x+ (r.width/R.width*50)+2.2)+'%';n.style.top=Math.max(4,y-4)+'%';mk.appendChild(n);}
  return {x,y};
}
window.CG_UI={psMock,blMock,prMock,mark,MENUS,PS_TOOL_NAMES,I};
})();
