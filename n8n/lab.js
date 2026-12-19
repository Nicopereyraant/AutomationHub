const storageKey='automationhub.n8n.course.v1';
const lookup=id=>steps.find(s=>s.id===id);
const modal=$('dialog');
let state={current:steps[0].id,done:[],drafts:{}};
try{
  const obj=JSON.parse(localStorage.getItem(storageKey));
  if(Array.isArray(obj?.done)){
    state.done=[...new Set(obj.done.filter(lookup))];
    state.current=lookup(obj.current)?.id||state.current;
    if(obj.drafts && typeof obj.drafts==='object' && !Array.isArray(obj.drafts))
      state.drafts=obj.drafts;
  }
}catch{}
let item,selected;
const solved=s=>state.done.includes(s.id);
const group=i=>steps.filter(s=>s.module===i);
const count=i=>group(i).filter(solved).length;
const ref=(key,value)=>(key==='node'?'./n8n-cheatsheet.html?':'./n8n-practica.html?')+key+'='+encodeURIComponent(value);
const nice=name=>name===edit?'Edit Fields':name;
const format=rows=>Array.isArray(rows)?rows.map(r=>JSON.stringify(r)).join('\n')||'Sin resultados':JSON.stringify(rows,null,2);
function save(){
  try{
    localStorage.setItem(storageKey,JSON.stringify(state));
    $('storage').textContent='Guardado en este navegador';
  }catch{$('storage').textContent='Solo en esta sesión'}
}
function popup(title,content){
  $('modal').innerHTML='<h2 id="modalTitle">'+title+'</h2>'+content;
  if(!modal.open)modal.showModal();
}
function quiz(i){
  const [q,opts,answer,why]=units[i][5];
  popup('Repaso del módulo '+pad(i+1),'<p>'+escapeHTML(q)+'</p>'+
    opts.map((opt,k)=>'<button class="choice" data-q="'+k+'">'+escapeHTML(opt)+'</button>').join('')+
    '<p id="explain" aria-live="polite"></p><a class="secondary" href="'+ref('level',i<3?'low':i<6?'mid':'high')+'">Practicar 10 preguntas del nivel →</a>');
  document.querySelectorAll('[data-q]').forEach(btn=>btn.onclick=()=>{
    const hit=Number(btn.dataset.q)===answer;
    document.querySelectorAll('[data-q]').forEach(b=>b.className='choice');
    btn.classList.add(hit?'hit':'miss');
    $('explain').textContent=(hit?'¡Correcto! ':'Revisá tu elección. ')+why;
  });
}
const cases=[
  ['pedidos','Clasificar pedidos por importe'],['leads','Priorizar contactos para ventas'],
  ['stock','Controlar el inventario'],['ventas','Resumir ventas'],['facturas','Procesar facturas'],
  ['soporte','Derivar consultas de soporte'],['errores','Recuperarse de una falla'],
  ['reporte-mensual','Armar un reporte mensual'],['lotes-subworkflows','Procesar grandes volúmenes']
];
function projects(){
  popup(state.done.length===steps.length?'¡Completaste n8n!':'Casos de trabajo',
    '<p>Elegí una guía para aplicar lo aprendido. Podés recorrer los nodos, revisar entradas y salidas y descargar la guía.</p>'+
    cases.map(([id,name])=>'<a class="path" href="'+ref('case',id)+'">'+name+icon('right')+'</a>').join('')+
    '<a class="secondary" href="./python-lab.html">Continuar con Python →</a>');
}
function outline(){
  const n=state.done.length,pct=Math.round(n/steps.length*100);
  $('progress').innerHTML='<div class="row"><span>'+n+' de '+steps.length+' ejercicios</span><b class="progressNum">'+pct+'%</b></div><div class="track"><div style="width:'+pct+'%"></div></div>';
  $('outline').innerHTML=units.map(([title],i)=>{
    const links=group(i).map(s=>
      '<button data-step="'+s.id+'" '+(s===item?'aria-current="step"':'')+'><span class="circle '+(solved(s)?'done':'')+'">'+(solved(s)?icon('check',13):'')+'</span>'+s.title+(s.challenge?icon('flag',14):'')+'</button>').join('');
    return '<details '+(i===item.module?'open':'')+'><summary><small>Módulo '+pad(i+1)+' · '+count(i)+'/3</small>'+title+icon('down',16)+'</summary>'+links+
      '<button class="review" data-review="'+i+'">'+icon('book',15)+'Repaso del módulo</button></details>';
  }).join('');
  document.querySelectorAll('[data-step]').forEach(b=>b.onclick=()=>show(lookup(b.dataset.step)));
  document.querySelectorAll('[data-review]').forEach(b=>b.onclick=()=>quiz(+b.dataset.review));
  $('prev').disabled=item.num===1;
  $('counter').textContent=solved(item)?'✓ Ejercicio resuelto':'Ejercicio '+item.num+' de '+steps.length;
  $('counter').className=solved(item)?'good':'';
  $('next').className=solved(item)?'primary':'';
  $('next').innerHTML=(item.num<steps.length?'Siguiente':n===steps.length?'Casos':'Ver pendientes')+icon('right');
}
function video([id,title],english=false){
  return '<a class="video" href="https://www.youtube.com/watch?v='+id+'" target="_blank" rel="noopener noreferrer">'+icon('video',20)+
    (english?'n8n · ':'')+title+icon('external',14)+'</a><small>'+
    (english?'Video en inglés. Activá CC y elegí Configuración → Subtítulos → Traducir automáticamente → Español, si está disponible.':'Video en español · YouTube')+'</small>';
}
// These practice files use only the bundled examples. They never include user data or credentials.
const projectsByUnit=[
  ['Preparar pedidos','Agregá Edit Fields. Conservá los campos de entrada y agregá estado con el valor pendiente.','Dos pedidos con sus IDs, clientes y totales originales, ambos pendientes.'],
  ['Lista para ventas','Agregá Aggregate. Agrupá el campo email en una lista dentro de un único ítem.','Un ítem con los dos emails. No conectes ningún nodo de envío.'],
  ['Mesa de ayuda','Agregá Switch. Compará el campo area con pagos, soporte y ventas. Agregá una salida alternativa y probala cambiando un área.','Una consulta por equipo. Un área desconocida debe llegar a la salida alternativa.'],
  ['Respuesta de una API','Simulá la respuesta con Edit Fields. Agregá statusCode con el número 202 y preservá ticket. En un flujo con Webhook usarías Respond to Webhook para responder por HTTP.','Un objeto con ticket 82 y statusCode 202. Esta plantilla no abre un endpoint.'],
  ['Preparar una actualización','Agregá Split Out para separar entradas. Conservá existente para comparar los IDs. Usá IF para distinguir una actualización de un alta.','El pedido 1 se actualizaría y el pedido 2 se insertaría. No conectes una planilla real.'],
  ['Conciliar el cierre','Agregá IF con dos comparaciones booleanas. Exigí que filasOK y totalOK sean verdaderos.','Solo febrero sale por true. Enero y marzo deben quedar para revisión.'],
  ['Recuperar una consulta','Agregá IF para detectar status 429 con intentosRestantes mayor que cero. En true agregá Wait con los segundos de Retry-After. Terminá ahí la prueba.','Una sola pausa de 30 segundos. Cambiá intentosRestantes a 0 y verificá que se evite la pausa.'],
  ['Reanudar una página','Agregá Edit Fields. Calculá desde como confirmado + 1 y hasta como confirmado + tamano. Para el siguiente intento usá el cursor confirmado, no el intentado.','Desde 301 hasta 400. Con confirmado en 400, el rango siguiente debe ser de 401 a 500.']
];
function starter(index){
  const [title,task,goal]=projectsByUnit[index];
  const rows=group(index)[2].rows.map(json=>({json}));
  const target=name=>({main:[[{node:name,type:'main',index:0}]]});
  return {
    name:'AutomationHub · '+title,
    active:false,
    settings:{executionOrder:'v1'},
    nodes:[
      {id:'a6005d62-4712-4350-b456-f146de8f8ace',name:'Manual Trigger',type:'n8n-nodes-base.manualTrigger',typeVersion:1,position:[0,0],parameters:{}},
      {id:'8ff2f010-a645-4bbb-8edb-c631fa30ef62',name:'Datos de prueba',type:'n8n-nodes-base.code',typeVersion:2,position:[240,0],
       parameters:{mode:'runOnceForAllItems',language:'javaScript',jsCode:'return '+JSON.stringify(rows,null,2)+';'}},
      {id:'05071686-ba4f-4b2e-8eba-eed749168acc',name:'Consigna',type:'n8n-nodes-base.stickyNote',typeVersion:1,position:[-20,-360],
       parameters:{content:'## '+title+'\nEjecutá el flujo manualmente y continuá desde Datos de prueba.\n\n'+task+'\n\n**Resultado esperado**\n\n'+goal,width:630,height:300}}
    ],
    connections:{'Manual Trigger':target('Datos de prueba')}
  };
}
function practiceFile(){
  const i=item.module;
  const [title,task,goal]=projectsByUnit[i];
  popup('Práctica en n8n · '+title,
    '<p>Descargá el archivo JSON e importalo desde el menú de un workflow nuevo en n8n. Incluye un inicio manual, datos ficticios y una nota con la consigna. No requiere credenciales.</p>'+
    '<h3>Tu tarea</h3><p>'+task+'</p><h3>Cómo comprobarlo</h3><p>'+goal+'</p>'+
    '<a class="primary" download="automationhub-n8n-'+pad(i+1)+'.json" href="data:application/json;charset=utf-8,'+
    encodeURIComponent(JSON.stringify(starter(i),null,2))+'">Descargar plantilla inicial</a>');
}

function notes(){
  const [name,level,guide,es,en]=item.unit;
  $('heading').innerHTML='<div class="eyebrow">'+level+' · Módulo '+pad(item.module+1)+'</div><h1>'+item.title+'</h1><div class="meta">'+icon('clock',15)+(item.challenge?15:6+item.module)+' min<span>•</span>'+(item.challenge?'Desafío':'Ejercicio')+' '+pad(item.num)+' de 24</div>';
  $('notes').innerHTML='<h2>'+icon('book',22)+'Concepto</h2><p>'+escapeHTML(item.concept)+'</p>'+
    '<div class="example"><div class="row">Ejemplo'+icon('code')+'</div><p style="padding:14px 16px">'+escapeHTML(item.example)+'</p></div>'+
    '<section class="exercise"><h2>'+icon('target',22)+(item.challenge?'Desafío del módulo':'Tu ejercicio')+'</h2><p>'+escapeHTML(item.task)+'</p>'+
    '<div class="tools"><button id="tip" aria-expanded="false">'+icon('bulb')+'Ver pista</button><button id="solution">'+icon('code')+'Ver solución</button></div>'+
    '<div id="hint" hidden>'+escapeHTML(item.hint)+'</div></section>'+
    '<section class="resources"><h2>'+icon('video',22)+'Videos del módulo</h2>'+video(es)+video(en,true)+
    '<div class="links"><a class="resource" href="'+ref('node',item.nodes[0])+'">'+icon('book',16)+'Ficha de '+nice(item.nodes[0])+'</a>'+
    '<a class="resource" href="'+ref('case',guide)+'">'+icon('routes',16)+'Caso práctico</a><button class="resource" id="template">'+icon('code',16)+'Plantilla para n8n</button></div></section>';
  $('template').onclick=practiceFile;
  $('tip').onclick=()=>{
    $('hint').hidden=!$('hint').hidden;
    $('tip').setAttribute('aria-expanded',!$('hint').hidden);
    $('tip').innerHTML=icon('bulb')+($('hint').hidden?'Ver pista':'Ocultar pista');
  };
  $('solution').onclick=()=>popup('Solución guiada',
    '<p>'+item.hint+'</p><pre>'+escapeHTML(item.flow.join(' → ').replace('?',nice(item.nodes[0])))+'\n'+escapeHTML(item.field+' = '+item.answer)+'</pre><p>Salida esperada</p><pre>'+escapeHTML(format(item.simulate(item.answer,item.rows)))+'</pre><p>'+item.example+'</p>');
}
function draw(){
  $('flow').innerHTML=item.flow.map((label,i)=>{
    const missing=label==='?'&&!selected;
    return '<div class="block '+(i===1?'pick ':'')+(missing?'empty':'')+'">'+
      (missing?'?':icon(['bolt','routes','box'][i],21)+escapeHTML(i===1?nice(selected):label))+'</div>';
  }).join('<div class="wire"></div>');
  document.querySelectorAll('[data-node]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.node===selected)));
}
function feedback(text,kind=''){
  $('output').textContent='';
  $('follow').replaceChildren();
  $('message').className=kind;
  $('message').textContent=text;
}
function change(){
  state.drafts[item.id]={selected,value:$('value').value};
  save();draw();
  feedback('Probá el flujo para ver la salida.');
}
function show(s){
  item=s;state.current=s.id;
  $('toggle').setAttribute('aria-expanded','false');
  document.querySelector('aside').classList.remove('open');
  notes();outline();
  const draft=state.drafts[s.id];
  selected=s.nodes.includes(draft?.selected)?draft.selected:'';
  const options=[...s.nodes];
  options.splice((s.num*7+s.module)%3,0,options.shift());
  $('options').innerHTML=options.map(n=>'<button type="button" data-node="'+n+'">'+nice(n)+'</button>').join('');
  document.querySelectorAll('[data-node]').forEach(btn=>btn.onclick=()=>{selected=btn.dataset.node;change()});
  $('setting').textContent='2. '+s.field;
  const control=$('control');
  if(Array.isArray(s.choices))
    control.innerHTML='<select id="value"><option value="">Seleccioná una opción</option>'+s.choices.map(c=>'<option>'+c+'</option>').join('')+'</select>';
  else control.innerHTML='<input id="value" autocomplete="off" spellcheck="false" maxlength="100" '+(s.choices===null?'inputmode="numeric" placeholder="Ingresá un número"':s.choices==='expression'?'placeholder="{{ $json.campo }}"':'placeholder="Ingresá el texto"')+'>';
  $('value').value=typeof draft?.value==='string'?draft.value:'';
  $('value').oninput=change;
  $('input').textContent=format(s.rows);
  $('inputData').open=['expresion','alerta','espera','reanudar','cruzar','conciliar'].includes(s.id);
  draw();save();
  feedback('Probá el flujo para ver la salida.');
  window.scrollTo(0,0);
}
function advance(){
  const next=steps[item.num]||steps.find(s=>!solved(s));
  if(next)show(next);else projects();
}
function normalize(v){
  if(item.choices==='expression')return v.replace(/\s/g,'');
  if(item.choices===null)return String(Number(v));
  return v;
}
$('exercise').onsubmit=e=>{
  e.preventDefault();
  const v=$('value').value.trim();
  if(!selected)return feedback('Seleccioná un nodo para completar el flujo.','bad');
  if(selected!==item.nodes[0])return feedback(nice(selected)+' no cumple el objetivo de este paso. '+item.hint,'bad');
  if(!v)return feedback('Completá el segundo paso para probar el flujo.','bad');
  if(item.choices===null && (!/^\d{1,6}$/.test(v) || (item.id==='lotes'&&+v<1) || (item.id==='calendario'&&+v>23)))
    return feedback('Revisá el número. Usá un entero válido para '+item.field.toLowerCase()+'.','bad');
  if(item.choices==='expression'&&!/^\{\{\s*\$json(\.\w+)+\s*\}\}$/.test(v))
    return feedback('Para esta práctica usá una ruta simple entre dobles llaves, por ejemplo {{ $json.campo }}.','bad');
  const hit=normalize(v)===normalize(item.answer);
  if(hit){
    if(!solved(item))state.done.push(item.id);
    save();outline();
    feedback('✓ '+(state.done.length===steps.length?'¡Completaste el curso!':count(item.module)===3?'Módulo completo':'¡Ejercicio resuelto!'),'good');
    if(count(item.module)===3){
      const review=document.createElement('button');
      review.textContent='Repasar módulo';
      review.onclick=()=>quiz(item.module);
      $('follow').append(review);
    }
    const button=document.createElement('button');
    button.textContent=state.done.length===steps.length?'Elegir proyecto →':'Continuar →';
    button.onclick=state.done.length===steps.length?projects:advance;
    $('follow').append(button);
  }else feedback('El nodo es correcto. Revisá la configuración. '+item.hint,'bad');
  $('output').textContent=format(item.simulate(v,item.rows));
  $('result').scrollIntoView({block:'nearest'});
};
$('reset').onclick=()=>{
  selected='';$('value').value='';change();
};
$('toggle').onclick=()=>$('toggle').setAttribute('aria-expanded',document.querySelector('aside').classList.toggle('open'));
$('cases').onclick=projects;
$('prev').onclick=()=>show(steps[item.num-2]);
$('next').onclick=advance;
show(lookup(state.current));
