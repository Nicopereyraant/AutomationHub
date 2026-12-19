function colorize(s){
  const regex=/(--[^\n]*|\/\*[\s\S]*?\*\/)|('(?:''|[^'])*'|"(?:""|[^"])*")|\b(select|distinct|from|as|and|or|not|is|null|case|when|then|else|end|join|inner|left|on|where|group|order|by|having|limit|asc|desc|between|like|in|union|all|exists|with|over|partition|rows|unbounded|preceding|current|row|insert|into|values|update|set|delete|begin|commit|rollback)\b|\b(\d+(?:\.\d+)?)\b|(\b\w+)(?=\()/gi;
  return escapeHTML(s).replace(regex,(m,c,str,kw,num)=>'<span class="'+(c?'comment':str?'str':kw?'kw':num?'num':'fn')+'">'+m+'</span>');
}
function tableView({columns,rows}){
  if(!columns.length)return '';
  const cells=row=>row.map(value=>'<td class="'+(value===null?'missing':typeof value==='number'?'numeric':'')+'">'+escapeHTML(String(value??'NULL'))+'</td>').join('');
  return '<div class="grid-scroll" tabindex="0"><table><thead><tr>'+columns.map(c=>'<th scope="col">'+escapeHTML(c)+'</th>').join('')+'</tr></thead><tbody>'+
    rows.map(row=>'<tr>'+cells(row)+'</tr>').join('')+'</tbody></table></div>';
}
function downloadSQL(name,sql){
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob([sql],{type:'text/plain'}));
  a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000);
}
$('schema').onclick=()=>{
  openModal('<h2 id="modalTitle">Tablas de la tienda</h2><p>Cada venta corresponde a un cliente y a un producto. El importe incluye todas las unidades y los descuentos. Las fechas usan el formato AAAA-MM-DD.</p>'+
    '<p><code>ventas.cliente_id</code> → <code>clientes.id</code><br><code>ventas.producto_id</code> → <code>productos.id</code></p>'+
    Object.entries(tables).map(([name,t])=>'<details class="schema" '+(current.start.includes('FROM '+name)?'open':'')+'><summary>'+name+' · '+t.rows.length+' filas</summary>'+tableView(t)+'</details>').join('')+
    '<button id="schema-download">Descargar tienda.sql</button>');
  $('schema-download').onclick=()=>downloadSQL('tienda.sql',seed);
};
function resource(video){
  const moure=typeof video==='number';
  const label=moure?'MoureDev':video===windows?'Funciones de ventana':video===dates?'Fechas en SQLite':video===cte?'Consultas con WITH':'Subconsultas';
  const link=moure?'OuJerKzV5T0&amp;t='+video+'s':video;
  return '<a class="video" target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/watch?v='+link+'">'+icon('video',20)+'YouTube · '+label+' '+icon('external',14)+'</a>'+
    '<small class="resource-note">Video en español.'+(video===dates?'':' El editor usa SQLite. Algunas funciones pueden variar en otros motores.')+'</small>';
}
const key='automationhub.sql.v1';
const all=Object.values(course).flat();
const free={id:'free',title:'Playground',start:'SELECT *\nFROM ventas\nLIMIT 5;'};
const find=id=>all.find(l=>l.id===id);
let state={done:[],drafts:{},current:'seleccion'},memory=false;
try{
  const saved=JSON.parse(localStorage.getItem(key));
  if(saved && Array.isArray(saved.done) && saved.drafts && typeof saved.drafts==='object' && !Array.isArray(saved.drafts)){
    state={done:[...new Set(saved.done.filter(find))],drafts:saved.drafts,current:find(saved.current)?.id||'seleccion'};
  }
}catch{memory=true}
const done=l=>state.done.includes(l.id);
const count=items=>items.filter(done).length;
const complete=k=>course[k].every(done);
const modal=$('dialog'),editor=$('code');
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
  let title=finished?'¡Completaste '+tracks[current.track][1]+'!':'Elegí tu nivel';
  const desc=all.every(done)?'¡Completaste los 48 ejercicios de SQL! Podés volver a cualquier módulo para repasar.':'Cada nivel incluye cuatro módulos con prácticas y repasos. Podés cambiar de nivel sin perder tu progreso.';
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
  }).join('')+'<button class="paths">'+icon('routes')+'Ver niveles'+icon('right',15)+'</button>';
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
  message('Ejecutá tu consulta para ver el resultado.');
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
  const label=sandbox?'SQL Lab':tracks[l.track][1]+' · Módulo '+pad(l.module);
  const meta=sandbox?'Editor libre · SQLite':icon('clock',15)+l.minutes+' min<span>•</span>'+(l.challenge?'Desafío integrador':'Ejercicio')+' '+pad(l.num)+' de '+course[l.track].length;
  $('heading').innerHTML='<div class="eyebrow">'+label+'</div><h1>'+l.title+'</h1><div class="meta">'+meta+'</div>';
  $('notes').innerHTML=sandbox?
    '<h2>'+icon('terminal',22)+'Probá una idea</h2><p>Escribí una o varias consultas sobre la tienda de práctica. Separalas con punto y coma. Vas a ver el último resultado de hasta 200 filas.</p><p>Abrí Ver tablas para consultar las relaciones o descargar la base. Cada ejecución vuelve a los datos originales. Si modificás filas, agregá un SELECT al final para ver los cambios.</p><p>Usá Ctrl + Enter para ejecutar y Esc para salir del editor ampliado.</p><button class="secondary" id="download">Descargar consulta.sql</button><button class="primary" id="return">Volver al ejercicio</button>':
    '<h2>'+icon('book',22)+'Concepto</h2><p>'+prose(l.theory)+'</p><div class="example"><div class="row">Ejemplo<button id="try">'+icon('run',13)+'Probar ejemplo</button></div><pre>'+colorize(l.example)+'</pre></div><p>'+prose(l.note||'')+'</p>'+
    '<section class="exercise"><h2>'+icon('target',22)+(l.challenge?'Desafío integrador':'Tu ejercicio')+'</h2><p>'+prose(l.task)+'</p><div class="tools"><button id="tip" aria-expanded="false">'+icon('bulb')+'Ver pista</button><button id="solution">'+icon('code')+'Ver solución</button></div><div id="hint" hidden>'+prose(l.hint)+'</div></section>'+
    resource(l.video);
  if(sandbox){
    $('return').onclick=()=>show(ref);
    $('download').onclick=()=>downloadSQL('consulta.sql',editor.value);
  }else{
    $('tip').onclick=()=>{
      $('hint').hidden=!$('hint').hidden;
      $('tip').setAttribute('aria-expanded',!$('hint').hidden);
      $('tip').innerHTML=icon('bulb')+($('hint').hidden?'Ver pista':'Ocultar pista');
    };
    $('solution').onclick=()=>openModal('<h2 id="modalTitle">Una posible solución</h2><p>Compará los pasos con tu intento. Podés volver al editor sin perder tu código.</p><pre>'+colorize(l.solution)+'</pre><p>'+prose(l.hint)+'</p>');
    $('try').onclick=()=>{
      const example={...free,id:'example-'+l.id,title:'Ejemplo · '+l.title,start:l.example};
      showExample(example);
    };
  }
  const draft=state.drafts[l.id];
  editor.value=typeof draft?.code==='string'?draft.code:l.start;

  editor.setSelectionRange(0,0);
  editor.scrollTop=editor.scrollLeft=0;
  paint();clearResult();save();
  document.querySelector('footer').style.display=sandbox?'none':'flex';
  if(!sandbox)footer();
  window.scrollTo(0,0);
}
function showExample(example){
  show(free);
  $('heading').querySelector('h1').textContent=example.title;
  $('storage').textContent='Ejemplo temporal';
  editor.value=example.start;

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
  $('next').innerHTML=(complete(current.track)?'Elegir nivel':current.num===course[current.track].length?'Ver pendientes':'Siguiente')+icon('right');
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
  openModal('<h2 id="modalTitle">¿Restaurar el código?</h2><p>Vas a recuperar la consulta inicial de este ejercicio. Conservás el progreso.</p><button id="confirm" class="primary">Restaurar</button>');
  $('confirm').onclick=()=>{
    modal.close();cancel();
    editor.value=current.start;

    change();clearResult();
  };
};
$('expand').onclick=()=>{
  const big=document.body.classList.toggle('big');
  $('expand').title=big?'Reducir editor':'Ampliar editor';
  $('expand').setAttribute('aria-label',$('expand').title);
  document.querySelector('main').querySelectorAll('#hero,article,footer,.course-links').forEach(el=>el.inert=big);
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
  if(current.track||current===free)state.drafts[current.id]={code:editor.value};
  save();
}
editor.oninput=change;
editor.onscroll=sync;
editor.onkeyup=editor.onclick=editor.onselect=position;
editor.onkeydown=e=>{
  if(e.key==='Enter'&&(e.ctrlKey||e.metaKey)){e.preventDefault();run();return}
  if(e.key!=='Enter' && (e.key!=='Tab'||e.shiftKey))return;
  e.preventDefault();
  const before=editor.value.slice(0,editor.selectionStart).split('\n').at(-1);
  const insert=e.key==='Tab'?'    ':'\n'+before.match(/^ */)[0];
  editor.setRangeText(insert,editor.selectionStart,editor.selectionEnd,'end');
  change();
  const y=editor.value.slice(0,editor.selectionStart).split('\n').length*parseFloat(getComputedStyle(editor).lineHeight)+34;
  if(y>editor.scrollTop+editor.clientHeight)editor.scrollTop=y-editor.clientHeight;
};
function setBusy(running){
  busy=running;
  $('run').innerHTML=running?icon('stop',16)+'Detener':icon('run',16)+'Ejecutar';
  $('engine').textContent=ready?'SQLite':running?'Cargando…':'';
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
  message('No se pudo iniciar SQLite. Revisá tu conexión a internet y volvé a ejecutar.','bad');
}
function result(r){
  clearTimeout(timer);
  setBusy(false);
  if(r.error){
    const tip=/no such (table|column)/i.test(r.error)?'Revisá los nombres en Ver tablas.':
      /syntax|incomplete|unrecognized/i.test(r.error)?'Revisá el orden de las cláusulas, las comas y las comillas.':
      /ambiguous/i.test(r.error)?'Indicá el alias de tabla delante de cada columna compartida.':
      /readonly/i.test(r.error)?'Usá el Playground para modificar datos libremente.':
      /constraint/i.test(r.error)?'Revisá las claves y las restricciones de la tabla.':'';
    return message(r.error+' '+tip,'bad');
  }
  $('output').innerHTML=tableView(r);
  document.querySelector('.result').scrollTop=0;
  const summary=r.columns.length?r.rows.length+(r.rows.length===1?' fila':' filas'):'Sin filas para mostrar. Agregá un SELECT al final.';
  if(!current.track)return message(summary);
  if(!r.ok)return message(r.feedback+' Usá la pista si necesitás ayuda.','bad');
  const first=!done(current);
  if(first)state.done.push(current.id);
  save();outline(current);footer();
  const finished=complete(current.track);
  const moduleDone=course[current.track].filter(l=>l.module===current.module).every(done);
  message('✓ '+(finished?'Nivel completo':moduleDone?'Módulo completo':'¡Ejercicio resuelto!'),'good');
  const button=document.createElement('button');
  button.textContent=finished?'Elegir nivel →':'Siguiente ejercicio →';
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
    timer=setTimeout(()=>{cancel();message('Se alcanzó el límite de 6 segundos. Revisá los cruces o acotá la consulta.','bad')},6000);
    message('Ejecutando…');
    worker.postMessage({code:editor.value,seed,variation,lesson:current});
  };
  if(ready)return send();
  message('Preparando SQLite en tu navegador. La primera descarga puede tardar unos segundos.');
  timer=setTimeout(failed,90000);
  try{
    const url=URL.createObjectURL(new Blob(['('+sqlWorker.toString()+')()'],{type:'text/javascript'}));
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
