const $ = id => document.getElementById(id);
const paths = {
  book:'M12 6Q7 2 2 5V20Q7 17 12 21Q17 17 22 20V5Q17 2 12 6V21',
  routes:'M5 7a2 2 0 1 0 0-4 2 2 0 1 0 0 4M5 7v10m0 4a2 2 0 1 0 0-4 2 2 0 1 0 0 4M5 16c0-6 13 0 13-9m0 0a2 2 0 1 0 0-4 2 2 0 1 0 0 4',
  terminal:'m4 5 7 7-7 7m9 0h8',external:'M6 18 18 6M7 6h11v11',list:'M4 6h16M4 12h16M4 18h16',
  code:'m7 7-5 5 5 5m10-10 5 5-5 5M14 3l-4 18',reset:'M3 4v6h6M3 10a9 9 0 1 1 1 7',
  expand:'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',run:'M6 4v16l13-8Z',stop:'M5 5h14v14H5z',
  trash:'M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7',
  left:'M21 12H3l7-7M3 12l7 7',right:'M3 12h18l-7-7m7 7-7 7',x:'m5 5 14 14M5 19 19 5',
  down:'m6 9 6 6 6-6',check:'m5 12 5 5 9-10',clock:'M12 3a9 9 0 1 0 .01 0M12 7v5l3 2',
  bulb:'M9 17c0-5-4-4-4-9a7 7 0 0 1 14 0c0 5-4 4-4 9ZM10 21h4',
  target:'M12 2a10 10 0 1 0 .01 0M12 6a6 6 0 1 0 .01 0M12 11a1 1 0 1 0 .01 0',
  bolt:'M14 2 4 14h7l-1 8 10-12h-7Z',chart:'M4 20V10m7 10V4m7 16v-7',
  box:'m12 2 10 5v10l-10 5-10-5V7Zm0 20V12L2 7m10 5 10-5',
  video:'M3 5h18v14H3zM10 9v6l5-3Z',flag:'M5 22V3q4-2 8 0t7 0v11q-3 2-7 0t-8 0'
};
function icon(name,size=18) {
  return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 24 24" fill="'+(['run','stop'].includes(name)?'currentColor':'none')+'" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[name]+'"/></svg>';
}
document.querySelectorAll('[data-i]').forEach(el=>el.outerHTML=icon(el.dataset.i));

// Draw the trail at a low native resolution so the landscape stays pixel sharp.
function landscape(){
  const ctx=$('sky').getContext('2d');
  let seed=81;
  const random=()=> (seed=seed*16807%2147483647)/2147483647;
  function rect(color,x,y,w,h){ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),w,h)}
  const grad=ctx.createLinearGradient(0,0,0,66);
  ['#282646','#514374','#a56688','#ff967b','#ffc58d'].forEach((c,i)=>grad.addColorStop(i/4,c));
  rect(grad,0,0,400,76);
  for(let i=0;i<85;i++){
    let x=random()*400,y=random()*37;
    rect('#fff1d3aa',x,y,1,1);
    if(i%11===0){rect('#ffeaca',x-1,y,3,1);rect('#ffeaca',x,y-1,1,3)}
  }
  for(let i=0;i<45;i++)rect('#ffb1a258',140+random()*260,28+random()*20,Math.floor(random()*22)+3,1);
  for(let i=-13;i<=13;i++){
    let w=Math.round(Math.sqrt(174-i*i));
    rect(i<0?'#ffe0a2':'#ffce8a',292-w,39+i,2*w,1);
  }
  function ridge(points,color,highlight){
    for(let i=1;i<points.length;i++){
      const [x,y]=points[i-1], [end,h]=points[i];
      for(let j=x;j<end;j++){
        let top=Math.round(y+(h-y)*(j-x)/(end-x)+random()*1.5);
        rect(color,j,top,1,76-top);
        if(highlight && h<y)rect(highlight,j,top,1,Math.round(random()*3)+1);
      }
    }
  }
  ridge([[0,42],[175,51],[218,36],[242,49],[268,33],[284,49],[308,41],[323,46],[357,21],[393,37],[400,31]],'#765078','#d38386');
  ridge([[0,57],[205,59],[237,42],[255,49],[269,45],[299,56],[335,34],[352,39],[400,21]],'#493962','#8e5675');
  ridge([[0,70],[186,65],[217,51],[236,54],[268,63],[284,65],[314,56],[338,45],[350,45],[365,51],[400,41]],'#2e2949');
  const pine=(x,y,h,c)=>{
    rect(c,x,y-h,1,h);
    for(let j=2;j<h-1;j++){
      let w=Math.floor((j%5+j)*.19);
      rect(c,x-w,y-h+j,2*w+1,1);
    }
  };
  for(let i=0;i<60;i++)pine(175+random()*235,74,6+Math.floor(random()*13),'#28243f');
  ridge([[0,67],[202,60],[222,62],[260,76],[290,79],[319,64],[341,59],[355,59],[365,62],[400,49]],'#19192e');
  for(const [x,y,h] of [[207,65,26],[221,66,19],[236,72,14],[374,62,22],[383,60,29],[394,59,39],[324,65,13]])pine(x,y,h,'#19192e');
  rect('#151728',348,35,1,25);
  for(let x=0;x<14;x++)rect('#ff795e',349+x,35+Math.floor(x*.28),1,9-Math.floor(x*.56));
  rect('#ffb077',349,35,5,1);
  rect('#ff9b72',345,59,8,1);
}
landscape();

const escapeHTML = s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const prose=s=>escapeHTML(s).replace(/`([^`]+)`/g,'<code>$1</code>');
const pad=n=>String(n).padStart(2,'0');
function colorize(s){
  const regex=/(#[^\n]*)|("(?:\\.|[^"\\\n])*"|'(?:\\.|[^'\\\n])*')|\b(and|as|break|class|continue|def|elif|else|except|False|for|from|if|import|in|is|None|not|or|pass|return|True|try|while|with|assert)\b|\b(\d+(?:\.\d+)?)\b|(\b\w+)(?=\()/g;
  return escapeHTML(s).replace(regex,(m,c,str,kw,num)=>'<span class="'+(c?'comment':str?'str':kw?'kw':num?'num':'fn')+'">'+m+'</span>');
}
const key='automationhub.python.v1';
const all=Object.values(course).flat();
const free={id:'free',title:'Playground',start:'print("Probando Python")',input:''};
const find=id=>all.find(l=>l.id===id);
let state={done:[],drafts:{},current:'base1'},memory=false;
try{
  const saved=JSON.parse(localStorage.getItem(key));
  if(saved && Array.isArray(saved.done) && saved.drafts && typeof saved.drafts==='object' && !Array.isArray(saved.drafts)){
    state={done:[...new Set(saved.done.filter(find))],drafts:saved.drafts,current:find(saved.current)?.id||'base1'};
  }
}catch{memory=true}
const done=l=>state.done.includes(l.id);
const count=items=>items.filter(done).length;
const complete=k=>course[k].every(done);
const modal=$('dialog'),editor=$('code'),stdin=$('stdin');
let current,worker,timer,busy=false,ready=false;
function save(){
  try{localStorage.setItem(key,JSON.stringify(state));memory=false}catch{memory=true}
  $('storage').textContent=current?.id.startsWith('example-')?'Ejemplo temporal':memory?'Solo en esta sesión':'Guardado en este navegador';
}
function openModal(content){
  $('modal').innerHTML=content;
  if(!modal.open)modal.showModal();
}
function routes(finished=false){
  let title=finished?'¡Completaste '+tracks[current.track][1]+'!':'Elegí tu ruta';
  let desc=complete('base')?'Ya tenés la base de Python. Elegí qué querés construir. Podés cambiar de ruta en cualquier momento.':'Te recomendamos completar los fundamentos antes de elegir una especialización. Podés explorar todas las rutas.';
  openModal('<h2 id="modalTitle">'+title+'</h2><p>'+desc+'</p>'+Object.entries(tracks).map(([k,[name,,text,symbol]])=>
    '<button class="path" data-track="'+k+'">'+icon(symbol,23)+'<span>'+name+'<small>'+text+'</small></span><b>'+count(course[k])+' / '+course[k].length+'</b></button>').join(''));
  document.querySelectorAll('[data-track]').forEach(b=>b.onclick=()=>{
    const list=course[b.dataset.track];
    modal.close();
    show(list.find(l=>!done(l))||list[0]);
  });
}

function review(l){
  const [question,answers,correct,why]=reviews[l.track][l.module-1];
  openModal('<h2 id="modalTitle">Repaso del módulo '+pad(l.module)+'</h2><p>'+escapeHTML(question)+'</p>'+
    answers.map((answer,i)=>'<button class="choice" data-choice="'+i+'">'+String.fromCharCode(65+i)+' · '+escapeHTML(answer)+'</button>').join('')+
    '<p id="explain" aria-live="polite"></p>');
  document.querySelectorAll('[data-choice]').forEach(b=>b.onclick=()=>{
    const hit=Number(b.dataset.choice)===correct;
    document.querySelectorAll('[data-choice]').forEach(c=>c.className='choice');
    b.classList.add(hit?'hit':'miss');
    $('explain').textContent=(hit?'¡Correcto! ':'Revisá tu elección. ')+why;
  });
}

function outline(l){
  const items=course[l.track], n=count(items), pct=Math.round(100*n/items.length);
  $('progress').innerHTML='<div class="row"><span>'+n+' de '+items.length+' ejercicios</span><b class="progressNum">'+pct+'%</b></div><div class="track"><div style="width:'+pct+'%"></div></div>';
  $('outline').innerHTML=modules[l.track].map(([name],i)=>{
    const group=items.filter(item=>item.module===i+1);
    return '<details '+(l.module===i+1?'open':'')+'><summary><small>Módulo '+pad(i+1)+' · '+count(group)+'/'+group.length+'</small>'+name+icon('down',16)+'</summary>'+group.map(item=>
      '<button data-id="'+item.id+'" '+(item===current?'aria-current="step"':'')+'><span class="circle '+(done(item)?'done':'')+'">'+(done(item)?icon('check',13):'')+'</span>'+item.title+(item.challenge?icon('flag',14):'')+'</button>').join('')+'<button class="review" data-review="'+i+'">'+icon('book',15)+'Repaso del módulo</button></details>';
  }).join('')+'<button class="paths">'+icon('routes')+'Explorar rutas'+icon('right',15)+'</button>';
  document.querySelectorAll('[data-id]').forEach(b=>b.onclick=()=>show(find(b.dataset.id)));
  document.querySelectorAll('[data-review]').forEach(b=>b.onclick=()=>review(items.find(item=>item.module===Number(b.dataset.review)+1)));
  document.querySelector('.paths').onclick=()=>routes();
}
function message(text,type=''){
  $('message').textContent=text;
  $('message').className=type;
}
function clearResult(){
  $('output').textContent='';
  message('Ejecutá tu código para ver el resultado.');
}
function show(l){
  cancel();
  current=l;
  const sandbox=l===free;
  if(!sandbox)state.current=l.id;
  const ref=find(state.current);
  document.querySelector('aside').classList.remove('open');
  $('toggle').setAttribute('aria-expanded','false');
  $('learn').classList.toggle('selected',!sandbox);
  $('play').classList.toggle('selected',sandbox);
  outline(ref);
  const label=sandbox?'Python Lab':tracks[l.track][1]+' · Módulo '+pad(l.module);
  const meta=sandbox?'Editor libre · Python 3':icon('clock',15)+l.minutes+' min<span>•</span>'+(l.challenge?'Desafío integrador':'Ejercicio')+' '+pad(l.num)+' de '+course[l.track].length;
  $('heading').innerHTML='<div class="eyebrow">'+label+'</div><h1>'+l.title+'</h1><div class="meta">'+meta+'</div>';
  $('notes').innerHTML=sandbox?
    '<h2>'+icon('terminal',22)+'Probá una idea</h2><p>Escribí un programa o modificá el ejemplo. Usá <code>print()</code> para ver la salida. Cada ejecución empieza con variables nuevas.</p><p>Si usás <code>input()</code>, abrí Entrada y escribí un valor por línea. Usá Ctrl + Enter para ejecutar y Esc para salir de la vista ampliada.</p><p>Python corre en tu navegador con Pyodide. Usá solo código de confianza y datos de práctica. Los archivos del entorno son temporales.</p><button class="secondary" id="download">Descargar main.py</button><button class="primary" id="return">Volver al ejercicio</button>':
    '<h2>'+icon('book',22)+'Concepto</h2><p>'+prose(l.theory)+'</p><div class="example"><div class="row">Ejemplo<button id="try">'+icon('run',13)+'Probar ejemplo</button></div><pre>'+colorize(l.example)+'</pre></div><p>'+prose(l.note)+'</p>'+
    '<section class="exercise"><h2>'+icon('target',22)+(l.challenge?'Desafío integrador':'Tu ejercicio')+'</h2><p>'+prose(l.task)+'</p><div class="tools"><button id="tip" aria-expanded="false">'+icon('bulb')+'Ver pista</button><button id="solution">'+icon('code')+'Ver solución</button></div><div id="hint" hidden>'+prose(l.hint)+'</div></section>'+
    '<a class="video" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v=Kp4Mvapo5kc&amp;t='+l.video+'s">'+icon('video',20)+'Ver en YouTube · MoureDev '+icon('external',14)+'</a>';
  if(sandbox){
    $('return').onclick=()=>show(ref);
    $('download').onclick=()=>{
      const a=document.createElement('a');
      a.href=URL.createObjectURL(new Blob([editor.value],{type:'text/plain'}));
      a.download='main.py';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
    };
  }else{
    $('tip').onclick=()=>{
      $('hint').hidden=!$('hint').hidden;
      $('tip').setAttribute('aria-expanded',!$('hint').hidden);
      $('tip').innerHTML=icon('bulb')+($('hint').hidden?'Ver pista':'Ocultar pista');
    };
    $('solution').onclick=()=>openModal('<h2 id="modalTitle">Una posible solución</h2><p>Compará los pasos con tu intento. Podés volver al editor sin perder tu código.</p><pre>'+colorize(l.solution)+'</pre><p>'+prose(l.hint)+'</p>');
    $('try').onclick=()=>{
      const example={...free,id:'example-'+l.id,title:'Ejemplo · '+l.title,start:l.example,input:'5'};
      showExample(example,l);
    };
  }
  const draft=state.drafts[l.id];
  editor.value=typeof draft?.code==='string'?draft.code:l.start;
  stdin.value=typeof draft?.input==='string'?draft.input:l.input||'';
  $('inputs').open=Boolean(stdin.value);
  editor.setSelectionRange(0,0);
  editor.scrollTop=editor.scrollLeft=0;
  paint();clearResult();save();
  document.querySelector('footer').style.display=sandbox?'none':'flex';
  if(!sandbox)footer();
  window.scrollTo(0,0);
}
function showExample(example,l){
  show(free);
  $('heading').querySelector('h1').textContent=example.title;
  $('storage').textContent='Ejemplo temporal';
  editor.value=example.start;
  stdin.value=example.start.includes('input(')?'5':'';
  $('inputs').open=!!stdin.value;
  current=example;
  paint();
  run();
}
function nextLesson(){
  const items=course[current.track];
  if(complete(current.track))return routes(true);
  show(items[current.num]||items.find(l=>!done(l)));
}
function footer(){
  $('prev').disabled=current.num===1;
  $('counter').textContent=done(current)?'✓ Ejercicio resuelto':'Ejercicio '+current.num+' de '+course[current.track].length;
  $('counter').className=done(current)?'good':'';
  $('next').innerHTML=(complete(current.track)?'Elegir ruta':current.num===course[current.track].length?'Ver pendientes':'Siguiente')+icon('right');
  $('next').className=done(current)?'primary':'';
}
$('prev').onclick=()=>show(course[current.track][current.num-2]);
$('next').onclick=nextLesson;
$('toggle').onclick=()=> $('toggle').setAttribute('aria-expanded',document.querySelector('aside').classList.toggle('open'));
$('learn').onclick=()=>show(find(state.current));
$('play').onclick=()=>show(free);
$('routes').onclick=()=>routes();
$('clear').onclick=clearResult;
$('reset').onclick=()=>{
  openModal('<h2 id="modalTitle">¿Restaurar el código?</h2><p>Se reemplazarán tu código y los datos de entrada de este ejercicio. Conservás el progreso.</p><button id="confirm" class="primary">Restaurar</button>');
  $('confirm').onclick=()=>{
    modal.close();cancel();
    editor.value=current.start;stdin.value=current.input||'';
    $('inputs').open=!!stdin.value;
    change();clearResult();
  };
};
$('expand').onclick=()=>{
  const big=document.body.classList.toggle('big');
  $('expand').title=big?'Reducir editor':'Ampliar editor';
  $('expand').setAttribute('aria-label',$('expand').title);
  document.querySelector('main').querySelectorAll('#hero,article,footer').forEach(el=>el.inert=big);
  document.querySelector('aside').inert=document.querySelector('header').inert=big;
  editor.focus();
};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape' && document.activeElement===editor && !document.body.classList.contains('big'))$('run').focus();
  if(e.key==='Escape'&&!modal.open&&document.body.classList.contains('big'))$('expand').click();
});
function sync(){
  $('colors').scrollTop=$('numbers').scrollTop=editor.scrollTop;
  $('colors').scrollLeft=editor.scrollLeft;
}
function position(){
  const lines=editor.value.slice(0,editor.selectionStart).split('\n');
  $('pos').textContent='Lín '+lines.length+' · Col '+(lines.at(-1).length+1);
}
function paint(){
  $('numbers').textContent=editor.value.split('\n').map((_,i)=>i+1).join('\n')+'\n ';
  $('colors').innerHTML=colorize(editor.value)+'\n ';
  sync();position();
}
function change(){
  if(busy)cancel();
  clearResult();paint();
  if(current.track||current===free)state.drafts[current.id]={code:editor.value,input:stdin.value};
  save();
}
editor.oninput=stdin.oninput=change;
editor.onscroll=sync;
editor.onkeyup=editor.onclick=editor.onselect=position;
editor.onkeydown=e=>{
  if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();run();return}
  if(e.key!=='Enter' && (e.key!=='Tab'||e.shiftKey))return;
  e.preventDefault();
  const before=editor.value.slice(0,editor.selectionStart).split('\n').at(-1);
  const insert=e.key==='Tab'?'    ':'\n'+before.match(/^ */)[0]+(before.trimEnd().endsWith(':')?'    ':'');
  editor.setRangeText(insert,editor.selectionStart,editor.selectionEnd,'end');
  change();
  const y=editor.value.slice(0,editor.selectionStart).split('\n').length*parseFloat(getComputedStyle(editor).lineHeight)+34;
  if(y>editor.scrollTop+editor.clientHeight)editor.scrollTop=y-editor.clientHeight;
};
function setBusy(running){
  busy=running;
  $('run').innerHTML=running?icon('stop',16)+'Detener':icon('run',16)+'Ejecutar';
  $('engine').textContent=ready?'Python 3':running?'Cargando…':'';
}
function dispose(){
  clearTimeout(timer);
  worker?.terminate();
  worker=null;ready=false;
}
function cancel(){
  if(busy){dispose();setBusy(false);message('Ejecución detenida.')}
}
function failed(){
  cancel();
  message('No se pudo iniciar Python. Revisá tu conexión a internet y volvé a ejecutar.','bad');
}
const tips={
  SyntaxError:'Revisá comillas, paréntesis y dos puntos.',
  NameError:'Comprobá que el nombre esté definido y respetá las mayúsculas.',
  TypeError:'Verificá que los tipos y la cantidad de argumentos coincidan.',
  IndentationError:'Usá cuatro espacios por bloque.',
  ValueError:'Revisá el valor que intentás convertir.',
  EOFError:'Agregá una línea por cada input() en Entrada.',
  KeyError:'Revisá el nombre de la clave del diccionario.',
  IndexError:'Revisá el índice y el tamaño de la lista.',
  ZeroDivisionError:'Comprobá que el divisor sea distinto de cero.'
};
function result(r){
  clearTimeout(timer);
  setBusy(false);
  $('output').textContent=r.output;
  if(r.kind){
    return message(r.kind+(r.line?' · línea '+r.line:'')+' — '+r.error+' '+(tips[r.kind]||''),'bad');
  }
  if(!current.track)return message(r.output?'':'Ejecución sin salida. Probá con print().');
  if(!r.ok)return message('Revisá tu respuesta. '+current.feedback,'bad');
  const first=!done(current);
  if(first)state.done.push(current.id);
  save();outline(current);footer();
  const finished=complete(current.track);
  const moduleDone=course[current.track].filter(l=>l.module===current.module).every(done);
  message('✓ '+(finished?'Ruta completa':moduleDone?'Módulo completo':'¡Ejercicio resuelto!'),'good');
  const button=document.createElement('button');
  button.textContent=finished?'Elegir ruta →':'Siguiente ejercicio →';
  button.onclick=()=>{if(document.body.classList.contains('big'))$('expand').click();nextLesson()};
  if(moduleDone){
    const quiz=document.createElement('button');
    quiz.textContent='Repasar módulo';
    quiz.onclick=()=>review(current);
    $('message').append(quiz);
  }
  $('message').append(button);
  if(finished&&first){
    if(document.body.classList.contains('big'))$('expand').click();
    routes(true);
  }
}
function run(){
  if(busy)return cancel();
  $('output').textContent='';
  setBusy(true);
  const send=()=>{
    clearTimeout(timer);
    timer=setTimeout(()=>{cancel();message('Se alcanzó el límite de 6 segundos. Revisá si hay un bucle sin fin.','bad')},6000);
    message('Ejecutando…');
    worker.postMessage({code:editor.value,stdin:stdin.value,check:current.check||''});
  };
  if(ready)return send();
  message('Preparando Python en tu navegador. La primera descarga puede tardar unos segundos.');
  timer=setTimeout(failed,90000);
  try{
    const url=URL.createObjectURL(new Blob(['('+pythonWorker.toString()+')()'],{type:'text/javascript'}));
    worker=new Worker(url);
    URL.revokeObjectURL(url);
    worker.onerror=failed;
    worker.onmessage=({data})=>{
      if(data.failed)return failed();
      if(data.ready){ready=true;send()}
      else if(data.result) result(data.result);
    };
  }catch{failed()}
}
$('run').onclick=run;
show(find(state.current));
