const defs=[
 {id:'shul',icon:'🕍',name:'בית כנסת',cost:30,pop:4},
 {id:'school',icon:'🎓',name:'בית חינוך',cost:45,pop:7},
 {id:'beit',icon:'📖',name:'בית מדרש',cost:60,pop:6},
 {id:'center',icon:'🏠',name:'מרכז שליחות',cost:80,pop:10},
 {id:'garden',icon:'🌳',name:'גן קהילתי',cost:25,pop:3}
];
const stages=[
 {name:'כפר חב״ד',title:'כפר חב״ד — הקמת הקהילה',goal:'בנו 3 מוסדות'},
 {name:'הפצת המעיינות',title:'הפצת המעיינות — אור לתלמידים',goal:'בנו בית חינוך'},
 {name:'שליחות בעולם',title:'שליחות — אור בכל מדינה',goal:'בנו מרכז שליחות'},
 {name:'ירושלים',title:'ירושלים — שיבת ציון',goal:'שפרו את הקהילה'},
 {name:'גאולה שלמה',title:'גאולה שלמה — מלך המשיח',goal:'השלימו את המלכות'}
];
let state=JSON.parse(localStorage.getItem('geulaGame')||'null')||{points:120,knowledge:12,light:8,people:24,progress:0,stage:0,built:[],missions:[false,false,false],dailyDone:false};
function save(){localStorage.setItem('geulaGame',JSON.stringify(state))}
function render(){
 document.getElementById('points').textContent=state.points;document.getElementById('knowledge').textContent=state.knowledge;document.getElementById('light').textContent=state.light;document.getElementById('people').textContent=state.people;
 document.getElementById('progress').textContent=state.progress+'%';
 document.getElementById('stageName').textContent=stages[state.stage].name;document.getElementById('levelTitle').textContent=stages[state.stage].title;
 document.getElementById('stageBar').style.width=Math.max(8,state.progress)+'%';
 document.querySelectorAll('.plot').forEach(p=>{p.classList.remove('built');p.querySelector('.building')?.remove();const b=state.built.find(x=>x.plot===p.className);if(b){p.classList.add('built');let d=document.createElement('div');d.className='building';d.textContent=defs.find(x=>x.id===b.kind).icon;p.appendChild(d)}});
 let ms=document.getElementById('missions');let list=[false,false,false];list[0]=state.built.length>=1;list[1]=state.built.some(b=>b.kind==='school');list[2]=state.progress>=60;ms.innerHTML=list.map((ok,i)=>`<div class="mission ${ok?'done':''}"><span class="check">${ok?'✓':''}</span><span>${['הקימו מוסד ראשון','פתחו בית חינוך','אספו 60 נקודות אור'][i]}</span></div>`).join('');
}
const opts=document.getElementById('buildOptions');opts.innerHTML=defs.map(d=>`<button class="build-btn" data-build="${d.id}"><span>${d.icon}</span><div><b>${d.name}</b><small>✨ ${d.cost} • 👥 ${d.pop}</small></div></button>`).join('');
let selectedPlot=document.querySelector('.plot.selected');document.querySelectorAll('.plot').forEach(p=>p.onclick=()=>{document.querySelectorAll('.plot').forEach(x=>x.classList.remove('selected'));p.classList.add('selected');selectedPlot=p});
opts.onclick=e=>{let btn=e.target.closest('[data-build]');if(!btn)return;let d=defs.find(x=>x.id===btn.dataset.build);if(!selectedPlot||selectedPlot.classList.contains('built'))return toast('בחרו מגרש פנוי');if(state.points<d.cost)return toast('אין מספיק נקודות');selectedPlot.classList.add('built');let el=document.createElement('div');el.className='building';el.textContent=d.icon;selectedPlot.appendChild(el);state.built.push({plot:selectedPlot.className,kind:d.id});state.points-=d.cost;state.people+=d.pop;state.progress=Math.min(100,state.progress+15);if(state.progress>=100&&state.stage<4){state.stage++;state.progress=10;toast('שלב חדש נפתח! ✨')}else toast(d.name+' נבנה בהצלחה');save();render();};
function toast(t){let el=document.getElementById('toast');el.textContent=t;el.classList.add('show');clearTimeout(el.timer);el.timer=setTimeout(()=>el.classList.remove('show'),2200)}
const questions=[
 {q:'מהו הרעיון המרכזי של אתחלתא דגאולה?',a:['התחלת התהליך לקראת הגאולה','בסוף הגלות בלבד','ביטול כל העבודה המעשית'],c:0},
 {q:'מה נלמד על לימוד חסידות בדורותינו?',a:['זהו הכנה לדור הגאולה','זה מיועד רק לרבנים','אין צורך בהפצה'],c:0},
 {q:'מה כוחם של מעשים טובים?',a:['מקרבים את הגאולה','משנים רק את האדם','חסרי השפעה'],c:0},
 {q:'מהי השליחות של כל יהודי?',a:['להאיר את העולם בקיום מצוות','להסתגר','לחכות מבלי לפעול'],c:0}
];
function trivia(){let qu=questions[Math.floor(Math.random()*questions.length)],modal=document.getElementById('modal'),body=document.getElementById('modalBody');body.innerHTML=`<h2>חידון אור</h2><p>${qu.q}</p>`+qu.a.map((x,i)=>`<button class="answer" data-i="${i}">${x}</button>`).join('');modal.classList.remove('hidden');body.onclick=e=>{let b=e.target.closest('.answer');if(!b)return;let ok=+b.dataset.i===qu.c;b.classList.add(ok?'correct':'wrong');if(ok){state.light+=20;state.progress=Math.min(100,state.progress+8);save();render();toast('תשובה נכונה! +20 אור')}else toast('נסו שוב — כל תשובה מוסיפה למידה');setTimeout(()=>modal.classList.add('hidden'),900)}}
document.getElementById('triviaBtn').onclick=trivia;
function yudShevat(){
 const modal=document.getElementById('modal'),body=document.getElementById('modalBody');
 body.innerHTML=`<h2>🕯️ אתגר י׳ שבט</h2><p><b>מאמר באתי לגני:</b> מה מבטא סמל הכניסה של נשיא דורנו?</p>
 <button class="answer" data-answer="true">התחלת מלכותו והמשכת התורה והשליחות בכל העולם</button>
 <button class="answer" data-answer="false">סיום פעילות השליחות</button>
 <button class="answer" data-answer="false">התנתקות מהקהילה</button>`;
 modal.classList.remove('hidden');
 body.onclick=e=>{const b=e.target.closest('.answer');if(!b)return;if(b.dataset.answer==='true'){b.classList.add('correct');if(!state.dailyDone){state.dailyDone=true;state.points+=50;state.knowledge+=5;state.light+=2;save();render();toast('פרס יומי: +50 נקודות ו־5 ידע!')}setTimeout(()=>modal.classList.add('hidden'),900)}else{b.classList.add('wrong');toast('נסו שוב')}};
}
document.getElementById('yudShevatBtn').onclick=yudShevat;
document.querySelector('.close').onclick=()=>document.getElementById('modal').classList.add('hidden');document.getElementById('modal').onclick=e=>{if(e.target.id==='modal')e.currentTarget.classList.add('hidden')};
document.getElementById('soundBtn').onclick=()=>toast('מוזיקה ואפקטים יתווספו במהדורה המלאה');render();
