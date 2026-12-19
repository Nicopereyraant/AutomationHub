// The videos link to their original channels. No third-party player is loaded.
const units = [
  ['Primeros pasos','Inicial','pedidos',['MkpseikVOKY','MoureDev · n8n y Make'],['4BVTkqbn_tY','Introducción a la automatización'],
    ['¿Qué inicia un flujo que debe correr todos los lunes?',['Manual Trigger','Schedule Trigger','Edit Fields'],1,'Schedule Trigger sigue un calendario. Revisá la zona horaria y publicá el flujo cuando esté probado.']],
  ['Datos y expresiones','Inicial','leads',['toMrsrofPlU','Datos, listas y nodos'],['2YfWuNziPE4','Cómo procesa los datos n8n'],
    ['Un nodo recibe tres contactos. ¿Qué representa $json.email?',['Todos los correos juntos','El primer correo siempre','El correo del contacto actual'],2,'En una expresión por ítem, $json apunta al objeto del ítem actual.']],
  ['Decisiones y ramas','Inicial','stock',['drvUcSNgsxw','Platzi · Flujos y filtros'],['Rmi-ckbMOQE','Nodos útiles'],
    ['¿Qué nodo conserva dos salidas según una condición?',['IF','Filter','Sort'],0,'IF separa los casos verdaderos y falsos. Filter solo deja pasar coincidencias.']],
  ['Webhooks y API','Intermedio','soporte',['4Q0OUs9Vspc','Pau Berenguer · Webhooks'],['y_cpFMF1pzk','Introducción a las API y los webhooks'],
    ['¿Cómo consultás una API desde un flujo ya iniciado?',['Respond to Webhook','HTTP Request','Manual Trigger'],1,'HTTP Request inicia la solicitud saliente. Webhook recibe una solicitud entrante.']],
  ['Ventas y planillas','Intermedio','ventas',['UaQgM1uJIZc','Julio Arciniega · Facturas y Sheets'],['TFTLMQLozCI','Flujos de datos complejos'],
    ['¿Qué identifica un pedido en una planilla si dos clientes tienen el mismo nombre?',['Nombre','Número de fila','ID único del pedido'],2,'La clave de negocio evita confundir homónimos y sigue siendo útil si las filas cambian de lugar.']],
  ['Reportes y control','Intermedio','reporte-mensual',['nQwnooo0Es0','Curso práctico de n8n'],['kkrA7tGHYNo','Conceptos de un workflow'],
    ['El origen tiene 100 filas y el reporte 98. ¿Qué hacés antes del envío?',['Detener y conciliar','Enviar igual','Duplicar dos filas'],0,'Compará claves, recuentos y montos. Un total correcto por sí solo tampoco garantiza que estén todos los pedidos.']],
  ['Errores y recuperación','Avanzado','errores',['4WYt0-I3X3w','Monitoreo y alertas por email'],['77Ewdaby47M','Flujos de error'],
    ['Una escritura agotó su tiempo de espera. ¿Qué evitás con una consulta por ID antes de repetirla?',['La paginación','Duplicar una escritura ya realizada','El uso de credenciales'],1,'Un timeout deja el resultado incierto. Comprobá si el registro existe y reintentá solo si es necesario.']],
  ['Volumen y subflujos','Avanzado','lotes-subworkflows',['lbNtvV9HQks','Nicolas Dubois · Concurrencia'],['xr05Ie_Hkyg','Subflujos'],
    ['¿Qué debería recibir el padre al completar un lote grande?',['Todas las filas originales','Las credenciales del destino','Conteo, estado y siguiente cursor'],2,'Una confirmación pequeña evita volver a acumular todas las filas en el flujo padre.']]
];
const steps=[];
function step(id,title,concept,example,task,flow,nodes,rows,field,choices,answer,simulate,hint) {
  const i=steps.length, module=Math.floor(i/3);
  steps.push({id,title,concept,example,task,flow,nodes,rows,field,choices,answer:String(answer),simulate,hint,
    module,unit:units[module],num:i+1,challenge:i%3===2});
}
const manual='Manual Trigger', edit='Set / Edit Fields', timer='Schedule Trigger';
const data=[{id:41,cliente:'Luz',total:120},{id:42,cliente:'Leo',total:80}];
step('primer-flujo','Tu primer flujo',
  'Un workflow conecta pasos llamados nodos. El primero se llama disparador o trigger. Para ensayar un pedido cuando vos decidas, usá Manual Trigger.',
  'Al pulsar Execute Workflow, la prueba arranca una vez. Un nodo siguiente puede preparar datos ficticios sin contactar a un cliente.',
  'Iniciá una prueba a mano para revisar los pedidos juntos, sin publicar el flujo. Elegí el nodo de inicio y la acción del editor.',
  ['Inicio','?', 'Pedidos'],[manual,timer,'Webhook'],data,'Acción de prueba',['Publicar','Execute Workflow','Esperar una solicitud'],'Execute Workflow',
  v=>v==='Execute Workflow'?data:[],'Manual Trigger espera que alguien ejecute el workflow desde el editor.');
step('calendario','Un informe cada mañana',
  'Schedule Trigger inicia un flujo según una frecuencia. La hora depende de la zona horaria del workflow o de la instancia. Para que se ejecute automáticamente, el flujo debe estar publicado.',
  'Una revisión diaria a las 08:00 usa un intervalo de un día, hora 8 y minuto 0.',
  'El equipo abre a las 09:00 y necesita el informe una hora antes. Configurá el disparador diario a la hora local correcta.',
  ['Diario','?', 'Reporte'],[timer,'Webhook',manual],[{zona:'America/Argentina/Buenos_Aires',apertura:'09:00'}],'Hora local (0 a 23)',null,8,
  v=>({inicio:pad(+v)+':00',frecuencia:'Diaria'}),'Restá una hora a las 9. Escribí solo el número de hora.');
step('estado','Preparar pedidos',
  'Edit Fields permite crear o reemplazar campos. Usá un valor fijo cuando deba repetirse en todos los registros. Conservá los otros campos si el siguiente nodo necesita sus datos.',
  'Si agregás canal con el valor web a dos pedidos, ambos conservan su ID y reciben la misma etiqueta.',
  'Después de cargar los pedidos, agregá el campo estado con el texto pendiente a ambos, sin quitar los datos originales.',
  ['Pedidos','?', 'Revisión'],[edit,'IF','Filter'],data,'Valor fijo de estado', 'text','pendiente',
  v=>data.map(p=>({...p,estado:v})),'Usá Edit Fields con los otros campos incluidos. Escribí pendiente en minúscula, sin comillas.');
const contacts=[{nombre:'Luz',email:'luz@example.org',puntos:70},{nombre:'Sol',email:'sol@example.org',puntos:55}];
step('expresion','El dato de cada contacto',
  'Cada registro viaja como un ítem. En el editor de expresiones, $json representa los datos del ítem actual. Las llaves dobles delimitan el cálculo.',
  'La expresión {{ $json.nombre }} produce Luz para el primer contacto y Sol para el segundo.',
  'Creá un campo destino con el email de cada persona. Escribí una expresión simple con $json y el nombre del campo.',
  ['Contactos','?', 'Destino'],[edit,'Sort','Aggregate'],contacts,'Expresión de destino','expression','{{ $json.email }}',
  v=>contacts.map(p=>({destino:p[v.replace(/[{}\s]/g,'').split('.')[1]]??null})),'En el ejemplo reemplazá nombre por email. Usá las dobles llaves.');
const pack=[{pedido:41,productos:['Té','Mate'],etiquetas:['web']}];
step('separar','Una fila por producto',
  'Una lista dentro de un ítem sigue siendo parte de ese ítem. Split Out convierte cada elemento de la lista elegida en un ítem separado.',
  'Al separar tres productos, el nodo siguiente recibe tres ítems. Podés conservar el ID del pedido en todos.',
  'Prepará una fila por producto y conservá pedido. Elegí el campo que contiene los artículos de la compra.',
  ['Pedido','?', 'Filas'],['Split Out','Aggregate','Merge'],pack,'Campo que se va a separar',['etiquetas','productos'],'productos',
  v=>pack[0][v].map(x=>({pedido:41,[v]:x})),'Separá productos. El campo etiquetas solo contiene el canal.');
step('reunir','Lista para el equipo',
  'Aggregate reúne información de varios ítems. En el modo de campos individuales, elegís qué valores juntar en una lista.',
  'Al reunir el campo nombre, obtenés un ítem con la lista de los dos nombres.',
  'El equipo de ventas necesita un único ítem con una lista de correos para revisar. Seleccioná el campo correcto. No se enviará ningún mensaje.',
  ['Contactos','?', 'Lista'],['Aggregate','Split Out','Sort'],contacts,'Campo para agregar',['puntos','nombre','email'],'email',
  v=>[{[v]:contacts.map(c=>c[v])}],'Buscá el nodo que agrupa y elegí el campo email.');
step('umbral','Priorizar oportunidades',
  'IF evalúa una condición por ítem. Los que cumplen salen por true y el resto por false. La comparación numérica mayor o igual incluye el límite.',
  'Con un corte de 60, una persona con 60 puntos pasa por true y otra con 59 pasa por false.',
  'Separá los contactos en dos ramas. El equipo atiende primero a quienes tengan 70 puntos o más. Configurá el límite exacto.',
  ['Contactos','?', 'Dos ramas'],['IF','Filter','Merge'],contacts,'puntos ≥',null,70,
  v=>({true:contacts.filter(c=>c.puntos>=+v),false:contacts.filter(c=>c.puntos<+v)}),'Elegí IF y escribí 70. Un límite cercano podría dar el mismo resultado con esta muestra.');
const stock=[{sku:'A',stock:0},{sku:'B',stock:3},{sku:'C',stock:8}];
step('faltantes','Avisos de stock',
  'Filter deja pasar solo los registros que cumplen la condición. Usalo si los demás no necesitan otra acción en esta rama.',
  'stock < 5 deja pasar tanto 0 como 3. El 5 exacto queda afuera.',
  'Conservá únicamente artículos con menos de 3 unidades. Usá el operador menor que con el límite solicitado.',
  ['Stock','?', 'Reponer'],['Filter','IF','Limit'],stock,'stock <',null,3,
  v=>stock.filter(r=>r.stock<+v),'Usá Filter. La comparación estricta debe excluir al artículo B.');
const tickets=[{id:1,area:'pagos',canal:'web'},{id:2,area:'soporte',canal:'web'},{id:3,area:'ventas',canal:'mail'}];
step('rutas','Derivar consultas',
  'Switch permite más de dos rutas. Definí reglas para valores concretos y una salida de respaldo para no perder los casos nuevos.',
  'Si las rutas representan web y mail, compararías el campo canal. Si representan departamentos, necesitás otro dato.',
  'Enviá cada consulta a pagos, soporte o ventas según el departamento. Las reglas ya están creadas. Elegí qué campo comparar.',
  ['Consultas','?', 'Equipos'],['Switch','Filter','IF'],tickets,'Campo de las reglas',['canal','id','area'],'area',
  v=>tickets.map(t=>({id:t.id,ruta:['pagos','soporte','ventas'].includes(t[v])?t[v]:'revisión'})),'Con Switch compará el campo area con cada departamento.');
const eventRows=[{body:{ticket:82,tema:'Cambio'},method:'POST'}];
step('recibir','Recibir un formulario',
  'Webhook empieza el flujo cuando llega una solicitud HTTP. El método y la ruta deben coincidir con el emisor. Usá la URL de prueba mientras el nodo está escuchando.',
  'Un formulario puede enviar los campos en el cuerpo de una solicitud POST. La dirección de producción se usa al publicar.',
  'El formulario de soporte envía un cuerpo JSON por POST. Prepará la entrada para aceptar ese método.',
  ['Formulario','?', 'Ticket'],['Webhook','HTTP Request','Respond to Webhook'],eventRows,'Método HTTP',['GET','POST','DELETE'],'POST',
  v=>v==='POST'?eventRows:[{error:'El método del formulario no coincide.'}],'Webhook recibe la solicitud. Hacé coincidir su método con POST.');
step('consultar','Consultar una API',
  'HTTP Request llama a un servicio desde el workflow. La API define el método, la URL, la autenticación y la forma de los datos.',
  'En esta API de prueba, GET consulta el detalle y POST crea un ticket. En producción, configurá las credenciales en n8n.',
  'Consultá el detalle del ticket 82 sin crearlo ni modificarlo. Usá el método de lectura que ofrece esta API.',
  ['Ticket','?', 'Detalle'],['HTTP Request','Webhook','Respond to Webhook'],[{ruta:'/tickets/82'}],'Método de consulta',['PATCH','POST','GET'],'GET',
  v=>v==='GET'?[{ticket:82,estado:'abierto'}]:[{estado:'El simulador omite las escrituras.'}],'La consulta es saliente. Elegí HTTP Request con GET.');
step('responder','Confirmar la recepción',
  'Respond to Webhook permite definir la respuesta HTTP del flujo. Configurá primero Webhook para que responda mediante ese nodo.',
  'El código 200 indica una respuesta exitosa. Un 202 permite comunicar que la solicitud fue aceptada para procesamiento posterior.',
  'El ticket quedó en cola. Respondé al formulario con el código de aceptación para procesamiento diferido.',
  ['Webhook','?', 'Cliente'],['Respond to Webhook','HTTP Request','Webhook'],[{ticket:82,cola:true}],'Código HTTP',null,202,
  v=>({status:+v,body:{ticket:82}}),'Devolvé 202 con Respond to Webhook. No hace falta otra solicitud saliente.');
const sales=[{id:1,cliente:'Ana',monto:30},{id:2,cliente:'Ana',monto:50},{id:1,cliente:'Ana',monto:30}];
step('deduplicar','Evitar ventas repetidas',
  'Remove Duplicates puede comparar ítems dentro de una entrada. Elegí los campos que identifican una venta. Dos compras legítimas pueden tener el mismo cliente.',
  'Una clave de venta repetida puede aparecer tras una reimportación. Revisá el alcance de la comparación antes de quitar filas.',
  'Quitá las repeticiones dentro del lote por identificador de venta. Conservá las dos compras de Ana.',
  ['Ventas','?', 'Limpias'],['Remove Duplicates','Filter','Sort'],sales,'Campo único',['monto','id','cliente'],'id',
  v=>sales.filter((r,i)=>sales.findIndex(x=>r[v]===x[v])===i),'Compará por id. Dos pedidos también podrían costar lo mismo.');
const crm=[{id:2,cliente:'Ana',zona:'Sur'},{id:1,cliente:'Ana',zona:'Norte'}];
step('cruzar','Cruzar dos fuentes',
  'Merge combina entradas. En el modo de coincidencia por campos, una clave compartida vincula registros aunque estén en distinto orden.',
  'Si la primera venta corresponde al ID 1 y la primera zona al ID 2, unir por posición asignaría la zona equivocada.',
  'Combiná las dos ventas con su zona mediante una clave que evite mezclar compras del mismo cliente. Conservá todas las coincidencias.',
  ['Dos listas','?', 'Cruce'],['Merge','Aggregate','Split Out'],[{ventas:sales.slice(0,2),zonas:crm}],'Campo común',['cliente','id'],'id',
  v=>sales.slice(0,2).flatMap(r=>crm.filter(x=>x[v]===r[v]).map(x=>({...r,zona:x.zona}))),'Usá Merge y compará id. Con cliente se generan cuatro combinaciones.');
step('planilla','Actualizar una planilla',
  'Google Sheets permite agregar una fila o actualizarla si ya hay una coincidencia. Con Append or Update Row necesitás una columna de búsqueda estable.',
  'Si la fila del pedido 1 existe y cambia su importe, buscala por ID para actualizarla. Agregar siempre generaría un duplicado.',
  'Usá Append or Update Row. Elegí la columna que permite actualizar el pedido 1 e insertar el 2 sin pisar otras ventas del mismo cliente.',
  ['Ventas','?', 'Planilla'],['Google Sheets','Google Drive','Merge'],[{existente:{id:1,cliente:'Ana',monto:28},entradas:sales.slice(0,2)}],'Columna de coincidencia',['cliente','monto','id'],'id',
  v=>{const sheet=[{id:1,cliente:'Ana',monto:28}];for(const r of sales.slice(0,2)){const i=sheet.findIndex(x=>x[v]===r[v]);if(i<0)sheet.push(r);else sheet[i]=r}return sheet},
  'La clave es id. Una búsqueda por cliente sobrescribiría una compra. Evitá escrituras simultáneas sobre la misma clave.');
const month=[{canal:'web',monto:50},{canal:'local',monto:20},{canal:'web',monto:40}];
step('agrupar','Ventas por canal',
  'Summarize calcula métricas sobre ítems. Para comparar canales, agrupá por canal y elegí qué operación aplicar a monto.',
  'Dos ventas de 50 y 40 dan cantidad 2, promedio 45 y suma 90.',
  'El área comercial necesita la facturación de cada canal. Agrupá por canal y calculá el importe total.',
  ['Ventas','?', 'Totales'],['Summarize','Sort','Filter'],month,'Operación sobre monto',['Count','Sum','Average'],'Sum',
  v=>['web','local'].map(c=>{const values=month.filter(r=>r.canal===c);const total=values.reduce((s,r)=>s+r.monto,0);return {canal:c,resultado:v==='Count'?values.length:v==='Sum'?total:total/values.length}}),
  'Usá Sum en Summarize. La facturación web debe ser 90.');
step('ordenar','Ordenar resultados',
  'Sort ordena ítems y mantiene sus campos. Una columna numérica debe contener números para evitar un orden alfabético inesperado.',
  'Un ranking de ventas suele comenzar por el monto más alto. Para ver el de menor venta primero, invertirías la dirección.',
  'Prepará el ranking del mes ordenado por importe de mayor a menor.',
  ['Resumen','?', 'Ranking'],['Sort','Limit','Summarize'],[{canal:'local',total:20},{canal:'web',total:90}],'Orden de total',['Ascendente','Descendente'],'Descendente',
  (v,rows)=>[...rows].sort((a,b)=>(v==='Descendente'?-1:1)*(a.total-b.total)),'Ordená el campo total en sentido descendente.');
step('conciliar','Control antes de enviar',
  'Una conciliación compara lo esperado con lo que quedó registrado. Usá dos salidas para que un desvío llegue a revisión en lugar de continuar al envío.',
  'El número de filas puede coincidir aunque cambien los importes. Validá ambas cifras y, cuando sea posible, las claves de los registros.',
  'Definí la regla para autorizar el envío solo cuando coincidan tanto filas como total. Probala con los tres cierres.',
  ['Cierre','?', 'Envío o revisión'],['IF','Filter','Merge'],[{mes:'enero',filasOK:true,totalOK:false},{mes:'febrero',filasOK:true,totalOK:true},{mes:'marzo',filasOK:false,totalOK:true}],'Combinar condiciones',['OR','AND'],'AND',
  (v,rows)=>rows.map(r=>({mes:r.mes,ruta:(v==='AND'?r.filasOK&&r.totalOK:r.filasOK||r.totalOK)?'enviar':'revisar'})),
  'Usá IF con AND. Solo febrero puede continuar.');
step('fallar','Frenar un cobro inválido',
  'Stop and Error termina la ejecución como fallida. Ubicalo en la rama inválida para que una regla de negocio incumplida sea visible.',
  'Si falta un identificador, un mensaje claro facilita localizar el problema. Evitá incluir datos privados en las alertas.',
  'El pedido llegó sin ID. Detené la rama inválida con el mensaje de error acordado FALTA_ID.',
  ['IF inválido','?', 'Ejecución fallida'],['Stop and Error','Wait','Error Trigger'],[{pedido:null,monto:35}],'Mensaje de error','text','FALTA_ID',
  v=>({estado:'fallido',motivo:v}),'Usá Stop and Error con el mensaje fijo FALTA_ID, respetando la mayúscula.');
step('alerta','Notificar una falla',
  'Error Trigger inicia un workflow de errores separado. Asignalo en los ajustes del flujo principal. Para probar una falla de producción usá una ejecución automática controlada.',
  'El evento de error puede contener workflow.name y execution.id. Los datos disponibles cambian si falló el propio disparador.',
  'En el flujo de errores, recuperá el nombre del workflow que falló. Escribí la expresión con $json para este evento.',
  ['Falla','?', 'Aviso'],['Error Trigger','Stop and Error','Schedule Trigger'],[{workflow:{name:'Reporte diario'},execution:{id:908}}],'Expresión del nombre','expression','{{ $json.workflow.name }}',
  (v,rows)=>({aviso:v.replace(/[{}\s]/g,'')==='$json.workflow.name'?rows[0].workflow.name:null}),'Empezá el flujo aparte con Error Trigger. El campo name está dentro de workflow.');
step('espera','Reintentar sin duplicar',
  'Después de una respuesta 429, revisá el tiempo de espera indicado por la API. Limitá la cantidad de intentos. Para escrituras inciertas consultá el estado antes de repetir.',
  'Si Retry-After vale 15 segundos, usá una pausa de al menos 15 segundos antes de volver a consultar.',
  'La consulta de lectura falló por exceso de solicitudes. Agregá una pausa usando exactamente los segundos indicados por el servicio.',
  ['HTTP 429','?', 'Reintento'],['Wait','Loop Over Items','Stop and Error'],[{status:429,'Retry-After':30,intentosRestantes:1}],'Pausa en segundos',null,30,
  v=>({espera:+v,respetado:+v>=30,proximoIntento:2}),'Seleccioná Wait y tomá el valor de Retry-After en segundos.');
step('lotes','Controlar cada lote',
  'Loop Over Items divide ítems que ya están cargados en lotes. Conectá el último paso de cada vuelta al bucle y continuá por done cuando termine. Para evitar una descarga inicial gigante, paginá en la fuente.',
  'Con cinco registros y lotes de dos, se procesan tres tandas de tamaños 2, 2 y 1.',
  'El servicio admite hasta 3 elementos por llamada. Dividí siete registros en los lotes más grandes posibles sin superar ese límite.',
  ['7 registros','?', 'Servicio'],['Loop Over Items','Limit','Split Out'],[1,2,3,4,5,6,7].map(id=>({id})),'Tamaño de lote',null,3,
  (v,r)=>Array.from({length:Math.ceil(r.length/+v)},(_,i)=>r.slice(i*v,(i+1)*v).map(x=>x.id)),'Elegí Loop Over Items y un tamaño de 3. Limit descartaría registros.');
step('hijo','Delegar a un subflujo',
  'Execute Sub-workflow, llamado Execute Workflow en la biblioteca, permite delegar tareas. El flujo hijo recibe entradas definidas y puede devolver una confirmación pequeña.',
  'Si el padre necesita saber cuántas filas se escribieron, debe esperar a que el hijo termine y devuelva ese resultado.',
  'Llamá al subflujo responsable de guardar el lote. El padre necesita el conteo antes de conciliar. Configurá la espera.',
  ['Padre','?', 'Confirmación'],['Execute Workflow','Loop Over Items','Wait'],[{lote:'L3',filas:75}],'Esperar al subflujo',['No','Sí'],'Sí',
  v=>v==='Sí'?{lote:'L3',escritas:75,estado:'ok'}:{estado:'Sin confirmación del hijo'},"Elegí Execute Workflow y habilitá la espera. Una pausa fija no confirma que el trabajo terminó.");
step('reanudar','Retomar una carga',
  'Guardá el último cursor confirmado fuera de la ejecución. Si una página falla, reanudá desde la última confirmación y usá una clave estable para evitar duplicados.',
  'Con IDs consecutivos y páginas de 100, después de confirmar hasta el 200 la siguiente consulta pide IDs mayores a 200.',
  'La fuente usa un cursor exclusivo llamado after. Se confirmaron los primeros 300 registros y falló la página siguiente. Pedí la próxima página con HTTP usando el último cursor confirmado.',
  ['Control','?', 'Página siguiente'],['HTTP Request','Limit','Execute Workflow'],[{confirmado:300,intentado:400,tamano:100}],'Parámetro after',null,300,
  v=>({desde:+v+1,hasta:+v+100,control:+v===300?'Continuidad':+v<300?'Repetición':'Salto de filas'}),'Elegí HTTP Request. after debe ser 300 para retomar en 301. No avances el cursor hasta confirmar el lote.');
