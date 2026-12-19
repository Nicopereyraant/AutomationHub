// Each level has its own outline, review questions and progress.
const tracks={
  inicial:['Inicial','Inicial','Consultá, filtrá y resumí datos de una tienda.','book'],
  intermedio:['Intermedio','Intermedio','Relacioná tablas, trabajá con fechas y actualizá datos.','box'],
  avanzado:['Avanzado','Avanzado','Armá informes con CTE, ventanas y métricas de negocio.','chart']
};
const byLevel=()=>Object.fromEntries(Object.keys(tracks).map(k=>[k,[]]));
const modules=byLevel(), reviews=byLevel(), course=byLevel();
let level;
function block(track,name,question,choices,answer,why){
  level=track;
  modules[level].push([name]);
  reviews[level].push([question,choices,answer,why]);
}
function lesson(id,title,video,theory,example,task,hint,solution,options={}){
  const num=course[level].length+1, challenge=num%4===0;
  const table=options.table||solution.match(/FROM (\w+)/i)?.[1]||'ventas';
  course[level].push({id,title,video,theory,example,task,hint,solution,track:level,
    module:modules[level].length,num,challenge,minutes:({inicial:5,intermedio:8,avanzado:12})[level]+(challenge?4:0),
    start:'SELECT *\nFROM '+table+';', ...options});
}

block('inicial','Primeras consultas','¿Qué hace DISTINCT al pedir ciudad y nombre?',
  ['Elimina clientes de la tabla','Devuelve cada combinación una sola vez','Ordena por ciudad'],1,
  'DISTINCT compara todas las columnas que seleccionaste. Dos personas de la misma ciudad pueden seguir en el resultado.');
lesson('seleccion','Tu primera consulta',5618,
  'Una tabla organiza datos en filas y columnas. Cada fila de `clientes` representa una persona. Con `SELECT` elegís las columnas y con `FROM` indicás de qué tabla salen. El asterisco trae todas las columnas.',
  'SELECT nombre, precio\nFROM productos;',
  'La tienda necesita una lista de clientes. Mostrá solo `nombre` y `ciudad` de todos los registros de `clientes`, en ese orden.',
  'Reemplazá el asterisco por los dos nombres de columna separados por una coma.',
  'SELECT nombre, ciudad\nFROM clientes;',
  {note:'Abrí Ver tablas para consultar los datos de la tienda. Modificá la consulta del editor y pulsá Ejecutar.'});
lesson('alias','Encabezados claros',8667,
  'Un alias cambia el encabezado del resultado sin modificar la tabla. Es útil cuando exportás un informe con nombres que entiende otro equipo.',
  'SELECT ciudad AS localidad FROM clientes;',
  'En `productos`, mostrales a tus colegas `nombre` como `articulo` y `precio` como `precio_lista`.',
  'Escribí AS después de cada columna y usá los dos alias exactos.',
  'SELECT nombre AS articulo, precio AS precio_lista\nFROM productos;',{aliases:true});
lesson('distintos','Valores únicos',6089,
  'Antes de crear un filtro conviene conocer los valores disponibles. `DISTINCT` elimina combinaciones repetidas del resultado.',
  'SELECT DISTINCT categoria FROM productos;',
  'Averiguá por qué canales vende la tienda. Devolvé cada `canal` de `ventas` una sola vez.',
  'Usá DISTINCT delante de canal. Si también pedís el id, cada fila será distinta.',
  'SELECT DISTINCT canal FROM ventas;');
lesson('top','Los tres más caros',6592,
  '`ORDER BY` ordena de menor a mayor por defecto. `DESC` invierte el sentido. Una segunda columna resuelve empates y `LIMIT` acota la cantidad de filas.',
  'SELECT nombre, stock FROM productos\nORDER BY stock ASC, nombre ASC LIMIT 2;',
  'Prepará un listado con `nombre` y `precio` de los tres productos más caros. Ordená por precio descendente y, si empatan, por nombre alfabético.',
  'Usá ORDER BY precio DESC, nombre ASC antes del límite.',
  'SELECT nombre, precio FROM productos\nORDER BY precio DESC, nombre ASC LIMIT 3;',{ordered:true});

block('inicial','Filtros de negocio','¿Cómo encontrás emails sin registrar en una columna que admite NULL?',
  ['email = NULL','email = 0','email IS NULL'],2,'NULL indica ausencia de valor. Una comparación ordinaria con NULL no resulta verdadera.');
lesson('filtro','Reposición de stock',6384,
  '`WHERE` evalúa una condición para cada fila. Los operadores `<` y `>` excluyen el límite. Sumá un signo igual para incluirlo.',
  'SELECT nombre FROM productos WHERE precio >= 50;',
  'Mostrá `nombre` y `stock` de los productos con menos de 10 unidades disponibles, incluidos los agotados.',
  'Filtrá por stock usando una desigualdad estricta.',
  'SELECT nombre, stock FROM productos WHERE stock < 10;');
lesson('rango','Ventas dentro de un rango',8559,
  '`AND` exige que se cumplan ambas condiciones. `OR` admite cualquiera de ellas. `BETWEEN` incluye los dos extremos del intervalo. Los textos se escriben entre comillas simples.',
  "SELECT id FROM ventas WHERE canal = 'web'\nAND unidades BETWEEN 1 AND 2;",
  'Listá `id` e `importe` de las ventas con estado `pagada` cuyo importe esté entre 50 y 150 inclusive.',
  'Combiná el estado y el rango con AND.',
  "SELECT id, importe FROM ventas\nWHERE estado = 'pagada' AND importe BETWEEN 50 AND 150;");
lesson('patron','Buscar en el catálogo',6894,
  'Con `LIKE` podés buscar un patrón de texto. El signo `%` representa cero o más caracteres y el guion bajo representa uno solo.',
  "SELECT nombre FROM clientes WHERE nombre LIKE 'A%';",
  'Buscá variantes de un artículo. Devolvé solo el `nombre` de los productos que empiecen por Cable.',
  'Colocá el comodín al final de la palabra.',
  "SELECT nombre FROM productos WHERE nombre LIKE 'Cable%';");
lesson('faltantes','Contactos incompletos',7615,
  '`NULL` representa un dato ausente y se detecta con `IS NULL`. Con `IN` podés aceptar una lista de valores en una condición.',
  "SELECT nombre FROM clientes\nWHERE ciudad IN ('Salta', 'Mendoza') AND email IS NOT NULL;",
  'El equipo comercial va a completar datos. Mostrá `nombre` y `ciudad` de los clientes de Córdoba o Rosario cuyo `email` sea NULL.',
  'Usá IN para las dos ciudades y AND para exigir que falte el email.',
  "SELECT nombre, ciudad FROM clientes\nWHERE ciudad IN ('Córdoba', 'Rosario') AND email IS NULL;");

block('inicial','Columnas calculadas','Si dos condiciones de CASE se cumplen, ¿cuál se usa?',
  ['La primera verdadera','La última verdadera','Se suman los resultados'],0,'CASE revisa los WHEN de arriba hacia abajo y se queda con el primero que coincide.');
lesson('valor','Capital en inventario',8667,
  'SQL permite operar con columnas de una misma fila. Podés multiplicar cantidades por precios para calcular cuánto vale cada línea del inventario.',
  'SELECT nombre, precio * 2 AS par FROM productos;',
  'Devolvé `nombre` y el valor de todas las unidades disponibles de cada producto a precio de lista. Llamá `valor` al cálculo.',
  'Multiplicá stock por precio y agregá AS valor.',
  'SELECT nombre, stock * precio AS valor FROM productos;',{aliases:true});
lesson('descuento','Simular un descuento',8667,
  'En SQLite, dividir dos enteros descarta la parte decimal. Usá un número decimal para los porcentajes. `ROUND(valor, 2)` redondea el resultado a dos decimales.',
  'SELECT nombre, ROUND(precio * 1.15, 2) AS nuevo\nFROM productos;',
  'Calculá una promoción del 12 % para todo el catálogo. Mostrá `nombre` y el precio final redondeado a dos decimales.',
  'Conservás el 88 % del precio original. Redondeá después de multiplicar.',
  'SELECT nombre, ROUND(precio * 0.88, 2) FROM productos;');
lesson('contacto','Completar etiquetas',10023,
  '`COALESCE` devuelve el primer valor que no sea NULL. En SQLite, el operador `||` une textos. Si alguna parte falta, toda la concatenación da NULL.',
  "SELECT nombre || ' · ' || ciudad FROM clientes;",
  'Devolvé una única columna con el nombre, un espacio, un guion, otro espacio y el email de cada cliente. En los faltantes usá `sin email`.',
  "Concatená nombre, ' - ' y COALESCE(email, 'sin email').",
  "SELECT nombre || ' - ' || COALESCE(email, 'sin email')\nFROM clientes;");
lesson('alertas','Alertas de inventario',9486,
  '`CASE WHEN` convierte reglas de negocio en etiquetas. Cada `THEN` asigna un valor. `ELSE` cubre el resto y `END` cierra la expresión.',
  "SELECT nombre, CASE WHEN precio >= 100\n  THEN 'alto' ELSE 'normal' END FROM productos;",
  'Mostrá el `nombre` de cada producto y una etiqueta. Usá `agotado` con stock cero, `reponer` con 1 a 9 unidades y `ok` en los demás casos.',
  'Evaluá el cero primero. Después basta con comprobar si el stock es menor que 10.',
  "SELECT nombre, CASE\n  WHEN stock = 0 THEN 'agotado'\n  WHEN stock < 10 THEN 'reponer'\n  ELSE 'ok' END AS alerta\nFROM productos;");

block('inicial','Resúmenes de ventas','¿Dónde se filtra la suma de importes por canal?',
  ['WHERE','LIMIT','HAVING'],2,'WHERE selecciona las filas que participan. HAVING decide qué grupos se muestran después de sumar.');
lesson('contar','Cobertura de contactos',8043,
  '`COUNT(*)` cuenta filas. `COUNT(columna)` ignora los valores NULL y `COUNT(DISTINCT columna)` cuenta valores diferentes presentes.',
  'SELECT COUNT(DISTINCT ciudad) FROM clientes;',
  'Devolvé una sola fila con la cantidad total de clientes y la cantidad de clientes que tienen email registrado, en ese orden.',
  'Combiná ambos conteos en el mismo SELECT.',
  'SELECT COUNT(*), COUNT(email) FROM clientes;');
lesson('ticket','Facturación y ticket medio',8293,
  '`SUM` acumula importes y `AVG` calcula la media de los valores presentes. En esta tienda cada venta tiene un único producto y el importe ya incluye las unidades.',
  "SELECT SUM(unidades), AVG(unidades)\nFROM ventas WHERE canal = 'web';",
  'Para ventas pagadas, calculá en una fila la facturación total y el importe promedio por venta redondeado a dos decimales.',
  'Filtrá antes de agregar. Envolvé AVG(importe) en ROUND.',
  "SELECT SUM(importe), ROUND(AVG(importe), 2)\nFROM ventas WHERE estado = 'pagada';");
lesson('agrupar','Un total por canal',8960,
  '`GROUP BY` divide las filas en grupos. En cada grupo se calcula un resultado por función. Seleccioná la clave de agrupación junto a las métricas.',
  'SELECT estado, COUNT(*) FROM ventas GROUP BY estado;',
  'Mostrá cada `canal` con el total de unidades vendidas en operaciones pagadas.',
  'Sumá unidades para cada grupo después de filtrar por estado.',
  "SELECT canal, SUM(unidades) FROM ventas\nWHERE estado = 'pagada' GROUP BY canal;");
lesson('canales','Informe comercial',9265,
  '`HAVING` permite filtrar por un resultado agregado. Por ejemplo, permite ignorar grupos demasiado chicos para un informe.',
  'SELECT ciudad, COUNT(*) FROM clientes\nGROUP BY ciudad HAVING COUNT(*) > 1;',
  'Para canales con al menos tres ventas pagadas, devolvé canal, cantidad de ventas pagadas y suma de sus importes. Ordená por suma descendente y luego por canal ascendente.',
  'Usá WHERE para el estado y HAVING para el mínimo de tres ventas.',
  "SELECT canal, COUNT(*), SUM(importe) AS total\nFROM ventas WHERE estado = 'pagada'\nGROUP BY canal HAVING COUNT(*) >= 3\nORDER BY total DESC, canal;",{ordered:true});

block('intermedio','Relaciones entre tablas','¿Cómo conservás a los clientes sin ventas al unir las dos tablas?',
  ['Con clientes LEFT JOIN ventas','Con ventas INNER JOIN clientes','Con ventas LEFT JOIN clientes'],0,'LEFT JOIN conserva cada fila de la tabla izquierda aunque falte una coincidencia.');
lesson('unir','Quién hizo la compra',16101,
  'Una clave primaria identifica una fila. Una clave externa apunta a la clave de otra tabla. `JOIN` combina filas que cumplen la condición de `ON`. Las letras v y p son alias de tablas.',
  'SELECT v.id, p.nombre FROM ventas v\nJOIN productos p ON p.id = v.producto_id;',
  'Para cada venta, mostrá su `id`, el nombre del cliente y el importe. Incluí todos los estados.',
  'Uní ventas.cliente_id con clientes.id. Indicá de qué tabla sale cada id.',
  'SELECT v.id, c.nombre, v.importe FROM ventas v\nJOIN clientes c ON c.id = v.cliente_id;');
lesson('izquierda','Clientes sin actividad',17045,
  '`LEFT JOIN` conserva todas las filas de la izquierda. Cuando falta una coincidencia, las columnas del lado derecho quedan en NULL.',
  'SELECT p.nombre, v.id FROM productos p\nLEFT JOIN ventas v ON p.id = v.producto_id;',
  'Identificá clientes sin ninguna venta registrada. Devolvé su id y nombre, incluso si comparten nombre con otra persona.',
  'Partí de clientes y, después de unir, pedí que v.id sea NULL.',
  'SELECT c.id, c.nombre FROM clientes c\nLEFT JOIN ventas v ON v.cliente_id = c.id\nWHERE v.id IS NULL;');
lesson('ceros','Contar sin perder ceros',17045,
  'Para contar coincidencias con un filtro, podés agregarlo en `ON`. Un filtro de la tabla derecha en WHERE podría descartar filas sin coincidencia.',
  "SELECT p.id, COUNT(v.id) FROM productos p\nLEFT JOIN ventas v ON p.id = v.producto_id\n  AND v.canal = 'web' GROUP BY p.id;",
  'Mostrá el id de cada cliente y su cantidad de ventas pagadas. Conservá a quienes tengan cero.',
  'Agregá el estado al ON y contá los id de ventas. COUNT(*) incluiría la fila sin coincidencias.',
  "SELECT c.id, COUNT(v.id) FROM clientes c\nLEFT JOIN ventas v ON c.id = v.cliente_id\n  AND v.estado = 'pagada' GROUP BY c.id;");
lesson('cruce','Demanda por ciudad',16013,
  'Una tabla de operaciones permite conectar dimensiones como clientes y productos. Si cada referencia apunta a una clave única, se conserva una fila por venta.',
  'SELECT v.id, c.nombre, p.nombre FROM ventas v\nJOIN clientes c ON c.id = v.cliente_id\nJOIN productos p ON p.id = v.producto_id;',
  'Mostrá ciudad del cliente, categoría del producto y suma de unidades pagadas por cada combinación que tuvo ventas pagadas.',
  'Usá dos JOIN, filtrá el estado y agrupá por ciudad y categoría juntas.',
  "SELECT c.ciudad, p.categoria, SUM(v.unidades)\nFROM ventas v JOIN clientes c ON c.id = v.cliente_id\nJOIN productos p ON p.id = v.producto_id\nWHERE v.estado = 'pagada' GROUP BY c.ciudad, p.categoria;");

const dates='K5WLDlpHA-Y';
block('intermedio','Fechas y períodos','¿Qué rango incluye todo febrero de 2025 aunque aparezcan horas?',
  ['Hasta el 28 a las 00 horas','Desde el 1 de febrero inclusive hasta el 1 de marzo exclusivo','Solo fechas que terminan en 02'],1,'El límite superior exclusivo también incluye las operaciones del último día a cualquier hora.');
lesson('periodo','Corte mensual',dates,
  'Las fechas de ventas están como texto `AAAA-MM-DD`. En este formato el orden alfabético coincide con el cronológico. Usá un límite inferior incluido y otro superior excluido.',
  "SELECT id FROM ventas WHERE fecha >= '2025-01-01'\nAND fecha < '2025-02-01';",
  'Devolvé `id` y `fecha` de todas las operaciones registradas en febrero de 2025.',
  'Incluí el primer día del mes y excluí el primer día de marzo.',
  "SELECT id, fecha FROM ventas WHERE fecha >= '2025-02-01'\nAND fecha < '2025-03-01';");
lesson('mes','Serie mensual',dates,
  '`strftime` extrae partes de una fecha en SQLite. Agrupar solo por mes mezcla años distintos. Conservá también el año con el formato `%Y-%m`.',
  "SELECT fecha, strftime('%Y', fecha) FROM ventas;",
  'Para cada mes con ventas pagadas, devolvé año y mes en formato AAAA-MM y la suma de importes pagados. Ordená del más antiguo al más reciente.',
  'Poné un alias al período para reutilizarlo en GROUP BY y ORDER BY.',
  "SELECT strftime('%Y-%m', fecha) AS mes, SUM(importe)\nFROM ventas WHERE estado = 'pagada'\nGROUP BY mes ORDER BY mes;",{ordered:true});
lesson('ultima','Última compra',7834,
  '`MIN` y `MAX` encuentran los extremos de un grupo. Con fechas normalizadas podés detectar la primera y la última operación de cada cliente.',
  'SELECT MIN(fecha), MAX(fecha) FROM ventas;',
  'Para cada cliente con compras pagadas, mostrá `cliente_id` y fecha de su compra pagada más reciente.',
  'Agrupá por cliente_id y buscá el máximo de fecha después de filtrar.',
  "SELECT cliente_id, MAX(fecha) FROM ventas\nWHERE estado = 'pagada' GROUP BY cliente_id;");
lesson('recencia','Campaña de reactivación',dates,
  '`julianday` convierte una fecha a un número de días. La diferencia entre dos fechas a medianoche da los días transcurridos. `CAST(valor AS INTEGER)` expresa la cifra como entero.',
  "SELECT CAST(julianday('2025-04-01') -\n  julianday('2025-03-01') AS INTEGER) AS dias;",
  'Al 1 de abril de 2025, ¿qué clientes llevaban al menos 45 días sin pagar una compra? Devolvé cliente_id y días desde el último pago. Considerá solo compras pagadas anteriores al corte y excluí a quienes nunca pagaron.',
  'Restá el máximo de las fechas pagadas al corte. En SQLite podés filtrar el alias dias con HAVING.',
  "SELECT cliente_id, CAST(julianday('2025-04-01') -\n  julianday(MAX(fecha)) AS INTEGER) AS dias\nFROM ventas WHERE estado = 'pagada' AND fecha < '2025-04-01'\nGROUP BY cliente_id HAVING dias >= 45;");

block('intermedio','Subconsultas y conjuntos','¿Qué devuelve EXISTS cuando la subconsulta encuentra tres filas?',
  ['El valor 3','Las tres filas','Verdadero'],2,'EXISTS solo comprueba si existe al menos una coincidencia.');
lesson('promedio','Por encima de la media','H7EAoryo10I',
  'Una subconsulta entre paréntesis puede producir un valor para una comparación. En este caso el promedio se calcula sobre todo el catálogo.',
  'SELECT nombre FROM productos\nWHERE stock > (SELECT AVG(stock) FROM productos);',
  'Mostrá id e importe de las ventas pagadas que superan estrictamente el importe medio de todas las ventas pagadas.',
  'El filtro de estado va tanto en la consulta exterior como en el cálculo del promedio.',
  "SELECT id, importe FROM ventas WHERE estado = 'pagada'\nAND importe > (SELECT AVG(importe) FROM ventas\n  WHERE estado = 'pagada');");
lesson('existe','Clientes del canal web','HgqjhAJS8Vg',
  '`EXISTS` responde si una subconsulta encuentra alguna fila. Cuando la consulta interna usa una columna externa, la búsqueda queda asociada a la fila que se evalúa.',
  "SELECT p.nombre FROM productos p WHERE EXISTS\n(SELECT 1 FROM ventas v WHERE v.producto_id = p.id);",
  'Devolvé id y nombre de cada cliente que tenga alguna compra pagada en el canal web. Una fila por cliente.',
  'Buscá ventas de ese cliente con canal web y estado pagada dentro de EXISTS.',
  "SELECT c.id, c.nombre FROM clientes c WHERE EXISTS\n(SELECT 1 FROM ventas v WHERE v.cliente_id = c.id\n AND v.canal = 'web' AND v.estado = 'pagada');");
lesson('union','Unificar audiencias',17536,
  '`UNION` apila resultados con igual cantidad de columnas y elimina duplicados. `UNION ALL` conserva las repeticiones. Alineá el significado de las columnas por posición.',
  "SELECT ciudad FROM clientes WHERE email IS NULL\nUNION SELECT ciudad FROM clientes WHERE nombre LIKE 'A%';",
  'Armá una única lista sin duplicados de cliente_id con ventas por web o por local en cualquier estado.',
  'Uní dos listas de ids o combiná DISTINCT con IN.',
  "SELECT cliente_id FROM ventas WHERE canal = 'web'\nUNION SELECT cliente_id FROM ventas WHERE canal = 'local';");
lesson('ausentes','Productos sin ingresos','HgqjhAJS8Vg',
  '`NOT EXISTS` conserva las filas para las que no aparece ninguna coincidencia. Permite distinguir la ausencia de una venta pagada de la mera existencia de una cancelación.',
  'SELECT c.id FROM clientes c WHERE NOT EXISTS\n(SELECT 1 FROM ventas v WHERE v.cliente_id = c.id);',
  'Listá id y nombre de productos que todavía no tengan ninguna venta pagada. Incluí los que solo registran cancelaciones y los que nunca se vendieron.',
  'Dentro de NOT EXISTS buscá únicamente ventas pagadas del producto actual.',
  "SELECT p.id, p.nombre FROM productos p WHERE NOT EXISTS\n(SELECT 1 FROM ventas v WHERE v.producto_id = p.id\n AND v.estado = 'pagada');");

block('intermedio','Modificar datos','¿Cómo deshacés cambios de una transacción abierta antes de confirmarla?',
  ['ROLLBACK','COMMIT','SELECT'],0,'ROLLBACK revierte los cambios pendientes. COMMIT los confirma.');
const write={table:'productos',write:true,note:'Cada ejecución empieza con una copia nueva. Al corregir verás cómo quedó la tabla.'};
lesson('alta','Alta de producto',10370,
  '`INSERT INTO` indica la tabla y sus columnas. `VALUES` aporta los valores en el mismo orden. Una clave primaria identifica un registro y no puede repetirse.',
  "INSERT INTO productos (id,nombre,categoria,precio,stock)\nVALUES (80,'Funda','Accesorios',16,8);\nSELECT * FROM productos;",
  'Agregá un único producto con id 90, nombre Soporte, categoría Oficina, precio 35 y stock de 12 unidades. Conservá los demás registros.',
  'Usá el orden de columnas del ejemplo y comillas simples para los textos.',
  "INSERT INTO productos (id,nombre,categoria,precio,stock)\nVALUES (90,'Soporte','Oficina',35,12);",write);
lesson('cambio','Registrar una entrega',10621,
  '`UPDATE` modifica las filas elegidas. Con `SET` podés calcular un valor desde el anterior. Probá primero el filtro con SELECT para verificar a quién afecta.',
  'UPDATE productos SET stock = stock + 2 WHERE id = 3;\nSELECT * FROM productos WHERE id = 3;',
  'Llegaron siete unidades del producto con id 2. Sumalas al stock existente y dejá intactos los demás datos.',
  'Sumá 7 al stock actual. Evitá escribir el valor final a mano.',
  'UPDATE productos SET stock = stock + 7 WHERE id = 2;',write);
lesson('baja','Retirar un artículo',10920,
  '`DELETE FROM` quita filas. Sin WHERE alcanza toda la tabla. Las claves externas activas impiden borrar un producto al que apunta una venta.',
  'SELECT * FROM productos WHERE id = 8;\nDELETE FROM productos WHERE id = 8;',
  'Retirá el producto con id 8 solo si está agotado. Conservá cualquier producto con stock o con otro id.',
  'Usá AND para combinar la clave y stock igual a cero.',
  'DELETE FROM productos WHERE id = 8 AND stock = 0;',write);
lesson('transferencia','Ajuste de inventario',20501,
  '`BEGIN` abre una transacción. `COMMIT` confirma los cambios en conjunto y `ROLLBACK` los revierte. Ejecutá todas las sentencias en el mismo bloque.',
  'BEGIN;\nUPDATE productos SET stock = 0 WHERE id = 1;\nROLLBACK;\nSELECT stock FROM productos WHERE id = 1;',
  'Corregí un error de carga en una transacción. Quitá dos unidades al producto 1 y sumalas al producto 2. Confirmá los cambios.',
  'Escribí un UPDATE con WHERE para cada id entre BEGIN y COMMIT.',
  'BEGIN;\nUPDATE productos SET stock = stock - 2 WHERE id = 1;\nUPDATE productos SET stock = stock + 2 WHERE id = 2;\nCOMMIT;',{...write,transaction:true});

const cte='elynYYqyU2Q', windows='ogrXs3C-iuY';
block('avanzado','Consultas por etapas','¿Durante cuánto tiempo podés usar una CTE definida con WITH?',
  ['Hasta cerrar la pestaña','Durante la sentencia que la define','Hasta borrar la tabla'],1,'La CTE permite ponerle nombre a un resultado intermedio dentro de una sentencia.');
lesson('cte','Separar pasos con WITH',cte,
  'Una expresión de tabla común o CTE da nombre a un resultado intermedio. Después de `WITH nombre AS (...)` podés consultarlo como una tabla dentro de la misma sentencia.',
  "WITH web AS (SELECT * FROM ventas WHERE canal = 'web')\nSELECT COUNT(*) FROM web;",
  'Creá una CTE para ventas pagadas. Mostrá por producto_id la suma de unidades pagadas solo cuando supere tres unidades.',
  'En la CTE filtrá el estado. Afuera agrupá y aplicá HAVING.',
  "WITH cobros AS (SELECT * FROM ventas WHERE estado = 'pagada')\nSELECT producto_id, SUM(unidades) FROM cobros\nGROUP BY producto_id HAVING SUM(unidades) > 3;",{table:'ventas'});
lesson('dosetapas','Promedio por cliente',cte,
  'Antes de elegir un promedio, definí qué representa una fila. Para medir gasto por cliente, primero calculá el gasto total de cada persona.',
  'WITH actividad AS (SELECT cliente_id, COUNT(*) AS n\n  FROM ventas GROUP BY cliente_id)\nSELECT MAX(n) FROM actividad;',
  'Calculá el promedio de los totales pagados por cliente, redondeado a dos decimales. Excluí clientes sin pagos. Devolvé una sola cifra.',
  'En la CTE agrupá los pagos por cliente. Afuera aplicá AVG a esa suma.',
  "WITH gasto AS (SELECT cliente_id, SUM(importe) AS total\n  FROM ventas WHERE estado = 'pagada' GROUP BY cliente_id)\nSELECT ROUND(AVG(total), 2) FROM gasto;");
lesson('cadena','Comparar canales',cte,
  'Podés encadenar varias CTE separándolas con una coma. Cada una puede leer la anterior. Separar el cálculo de un indicador y su referencia ayuda a revisarlos.',
  'WITH stock_total AS (SELECT SUM(stock) AS n FROM productos),\nmitad AS (SELECT n / 2.0 AS tope FROM stock_total)\nSELECT tope FROM mitad;',
  'Devolvé el canal y su facturación pagada para canales que superan la media de facturación de los canales con pagos.',
  'Primero sumá por canal. Compará cada suma con el promedio de esas sumas.',
  "WITH totales AS (SELECT canal, SUM(importe) AS total\n  FROM ventas WHERE estado = 'pagada' GROUP BY canal),\nmedia AS (SELECT AVG(total) AS valor FROM totales)\nSELECT canal, total FROM totales WHERE total > (SELECT valor FROM media);");
lesson('auditoria','Auditar importes',cte,
  'Un control de calidad puede comparar el importe registrado con el precio de lista multiplicado por unidades. Una diferencia también puede ser un descuento válido que requiere revisión.',
  'WITH lista AS (SELECT id, precio * stock AS valor FROM productos)\nSELECT * FROM lista WHERE valor > 100;',
  'Para ventas pagadas cuyo importe difiera del valor de lista, devolvé id de venta y diferencia firmada (importe menos precio por unidades) redondeada a dos decimales.',
  'Calculá la diferencia en una CTE con JOIN y filtrá las diferencias distintas de cero en la consulta exterior.',
  "WITH control AS (SELECT v.id, ROUND(v.importe - p.precio * v.unidades, 2) AS dif\n  FROM ventas v JOIN productos p ON p.id = v.producto_id\n  WHERE v.estado = 'pagada')\nSELECT id, dif FROM control WHERE dif <> 0;");

block('avanzado','Funciones de ventana','¿Qué permite PARTITION BY en una función de ventana?',
  ['Eliminar duplicados','Reducir el resultado a una fila por grupo','Reiniciar el cálculo por grupo y conservar las filas'],2,'Una ventana calcula sobre un conjunto de filas relacionadas y conserva el detalle individual.');
lesson('orden','Numerar compras',windows,
  '`ROW_NUMBER() OVER` asigna un número por fila. `PARTITION BY` reinicia la cuenta por grupo y `ORDER BY` fija el orden interno. Para fechas iguales, usá el id como desempate.',
  'SELECT id, ROW_NUMBER() OVER (ORDER BY fecha, id) AS n\nFROM ventas;',
  'Para cada venta pagada mostrá cliente_id, id de venta y número de compra del cliente empezando en 1. Numerá por fecha ascendente y luego id ascendente.',
  'Filtrá por estado y usá PARTITION BY cliente_id dentro de OVER.',
  "SELECT cliente_id, id, ROW_NUMBER() OVER (\n  PARTITION BY cliente_id ORDER BY fecha, id) AS n\nFROM ventas WHERE estado = 'pagada';");
lesson('ranking','Ranking con empates',windows,
  '`DENSE_RANK` asigna la misma posición a valores iguales y continúa sin saltos. Incluir una clave única en el orden de la ventana rompería los empates.',
  'SELECT id, DENSE_RANK() OVER (ORDER BY stock DESC)\nFROM productos;',
  'Mostrá categoría, nombre y posición de precio dentro de cada categoría. El más caro ocupa el puesto 1. Compartí posición en los empates y seguí sin saltos.',
  'Particioná por categoria y ordená solo por precio descendente en OVER.',
  'SELECT categoria, nombre, DENSE_RANK() OVER (\n  PARTITION BY categoria ORDER BY precio DESC) AS puesto\nFROM productos;');
lesson('acumulado','Facturación acumulada',windows,
  '`SUM(...) OVER` permite acumular sin perder filas. El marco `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` incluye todas las filas desde la primera hasta la actual.',
  'SELECT id, SUM(unidades) OVER (ORDER BY id\n  ROWS UNBOUNDED PRECEDING) FROM ventas;',
  'Para cada venta pagada mostrá id y facturación pagada acumulada de toda la tienda. Calculá y ordená por fecha ascendente y luego por id ascendente.',
  'Usá el mismo orden en la ventana y en el ORDER BY final.',
  "SELECT id, SUM(importe) OVER (ORDER BY fecha, id\n  ROWS UNBOUNDED PRECEDING) AS acumulado\nFROM ventas WHERE estado = 'pagada' ORDER BY fecha, id;",{ordered:true});
lesson('variacion','Cambio entre meses',windows,
  '`LAG` permite leer la fila anterior según el orden de la ventana. La primera fila devuelve NULL si no definís un valor por defecto. Agrupá antes de comparar meses.',
  'SELECT fecha, importe, LAG(importe) OVER (ORDER BY fecha, id)\nFROM ventas;',
  'Mostrá mes AAAA-MM, total pagado y diferencia entre ese total y el del mes anterior con pagos. Conservá NULL en la primera diferencia. Ordená por mes ascendente.',
  'Armá una CTE mensual. Restá LAG(total) al total actual.',
  "WITH meses AS (SELECT strftime('%Y-%m', fecha) AS mes, SUM(importe) AS total\n  FROM ventas WHERE estado = 'pagada' GROUP BY mes)\nSELECT mes, total, total - LAG(total) OVER (ORDER BY mes)\nFROM meses ORDER BY mes;",{ordered:true});

block('avanzado','Indicadores de negocio','Al medir el porcentaje de clientes que repiten compra entre compradores, ¿cuál es el denominador?',
  ['Clientes distintos con al menos una compra pagada','Todas las ventas pagadas','Todos los clientes registrados'],0,'El denominador usa personas que ya hicieron una compra pagada. Cada una cuenta una sola vez.');
lesson('tasa','Porcentaje de cancelación',9486,
  'Si un CASE asigna uno a una condición y cero al resto, su promedio representa la proporción de filas que cumplen la condición. Multiplicá por 100 para expresarla como porcentaje.',
  "SELECT AVG(CASE WHEN email IS NULL THEN 1 ELSE 0 END)\nFROM clientes;",
  'Mostrá canal y porcentaje de operaciones con estado cancelada sobre todas sus operaciones. Redondeá a dos decimales e incluí canales con cero cancelaciones.',
  'Agrupá por canal y multiplicá el promedio de la bandera de cancelación por 100.',
  "SELECT canal, ROUND(100.0 * AVG(CASE WHEN estado = 'cancelada'\n  THEN 1 ELSE 0 END), 2) FROM ventas GROUP BY canal;");
lesson('peso','Participación por canal',windows,
  'Una ventana con `OVER ()` usa todas las filas del resultado. Sirve para dividir cada subtotal por el total general. `NULLIF(total, 0)` convierte un denominador cero en NULL.',
  'SELECT nombre, ROUND(100.0 * stock / NULLIF(SUM(stock) OVER (), 0), 2)\nFROM productos;',
  'Devolvé canal y porcentaje del total facturado que aporta cada canal con pagos. Usá solo ventas pagadas y redondeá a dos decimales.',
  'Calculá totales por canal en una CTE y dividí por SUM(total) OVER ().',
  "WITH canales AS (SELECT canal, SUM(importe) AS total FROM ventas\n  WHERE estado = 'pagada' GROUP BY canal)\nSELECT canal, ROUND(total * 100.0 / NULLIF(SUM(total) OVER (), 0), 2)\nFROM canales;");
lesson('recompra','Clientes que vuelven',cte,
  'La tasa de recompra usa clientes como unidad de análisis. Primero resumí las ventas de cada persona. Después medí cuántas personas compraron más de una vez.',
  'WITH grupos AS (SELECT ciudad, COUNT(*) AS n FROM clientes GROUP BY ciudad)\nSELECT COUNT(*) FROM grupos WHERE n > 1;',
  'Calculá una sola cifra. ¿Qué porcentaje de clientes con alguna venta pagada tiene al menos dos ventas pagadas? Redondeá a dos decimales.',
  'Contá pagos por cliente en una CTE. En la consulta final promediá un CASE con 1 si hay al menos dos y 0 en el resto.',
  "WITH compras AS (SELECT cliente_id, COUNT(*) AS n FROM ventas\n  WHERE estado = 'pagada' GROUP BY cliente_id)\nSELECT ROUND(100.0 * AVG(CASE WHEN n >= 2 THEN 1 ELSE 0 END), 2)\nFROM compras;");
lesson('segmentos','Segmentar la cartera',9486,
  'Los segmentos deben cubrir a toda la población sin solaparse. Definí la unidad de análisis antes de contar y mantené a quienes todavía no compraron.',
  "SELECT CASE WHEN stock = 0 THEN 'sin stock' ELSE 'disponible' END AS grupo,\nCOUNT(*) FROM productos GROUP BY grupo;",
  'Clasificá a todos los clientes por cantidad de compras pagadas. Devolvé etiqueta y cantidad de clientes en cada grupo presente. Usá `sin compras`, `una` y `recurrente` para cero, una y dos o más, respectivamente.',
  'Partí de clientes con LEFT JOIN. Contá pagos por id antes de agrupar por la etiqueta.',
  "WITH clientes_pago AS (SELECT c.id, COUNT(v.id) AS n FROM clientes c\n  LEFT JOIN ventas v ON v.cliente_id = c.id AND v.estado = 'pagada' GROUP BY c.id)\nSELECT CASE WHEN n = 0 THEN 'sin compras' WHEN n = 1 THEN 'una'\n  ELSE 'recurrente' END AS grupo, COUNT(*) FROM clientes_pago GROUP BY grupo;",{table:'clientes'});

block('avanzado','Proyecto de cierre','¿Cómo evitás duplicar el importe de una venta al armar un reporte?',
  ['Sumando solo importes distintos','Verificando la cantidad de filas por venta después de cada unión','Ordenando por importe'],1,'Dos ventas pueden tener el mismo importe. Revisá primero la clave y el nivel de detalle de las tablas que unís.');
lesson('cierre','Cierre por canal',9265,
  'Un cierre comercial puede distinguir el volumen de operaciones y el dinero efectivamente cobrado. La suma condicional permite obtener ambas cifras en una sola agrupación.',
  "SELECT canal, SUM(CASE WHEN estado = 'pendiente' THEN importe ELSE 0 END)\nFROM ventas GROUP BY canal;",
  'Para marzo de 2025, devolvé por canal con actividad el canal, cantidad de operaciones de cualquier estado, importe pagado e importe pendiente. Si un estado no aparece, mostrá cero.',
  'Aplicá el rango de fechas a todas las ventas y sumá un CASE para cada estado solicitado.',
  "SELECT canal, COUNT(*),\n  SUM(CASE WHEN estado = 'pagada' THEN importe ELSE 0 END),\n  SUM(CASE WHEN estado = 'pendiente' THEN importe ELSE 0 END)\nFROM ventas WHERE fecha >= '2025-03-01' AND fecha < '2025-04-01' GROUP BY canal;");
lesson('reposicion','Plan de reposición',17045,
  'Compras necesita una estimación simple. Tomá las unidades pagadas de marzo como demanda esperada de abril. Si el stock alcanza, la necesidad de compra es cero.',
  'SELECT nombre, MAX(10 - stock, 0) AS faltante FROM productos;',
  'Para cada producto, mostrá nombre y cantidad a reponer. Restá el stock a las unidades pagadas durante marzo de 2025. Devolvé cero si sobra stock o no hubo pagos.',
  'Filtrá fecha y estado en el ON de un LEFT JOIN. Usá COALESCE para una suma ausente y MAX(expresión, 0) en SQLite.',
  "SELECT p.nombre, MAX(COALESCE(SUM(v.unidades), 0) - p.stock, 0)\nFROM productos p LEFT JOIN ventas v ON v.producto_id = p.id\n AND v.estado = 'pagada' AND v.fecha >= '2025-03-01' AND v.fecha < '2025-04-01'\nGROUP BY p.id, p.nombre, p.stock;");
lesson('lideres','Producto líder por categoría',windows,
  'Para encontrar líderes por grupo, primero calculá la métrica de cada producto. Después asigná posiciones dentro de su categoría y filtrá el primer puesto desde una consulta externa.',
  'WITH orden AS (SELECT nombre, ROW_NUMBER() OVER (ORDER BY precio, id) AS n\n  FROM productos) SELECT nombre FROM orden WHERE n = 1;',
  'Por cada categoría con ventas pagadas, devolvé categoría, nombre del producto y facturación pagada de cada líder. Conservá todos los empates en el primer puesto.',
  'Agrupá por producto, aplicá DENSE_RANK por categoría con el total descendente y filtrá puesto 1.',
  "WITH ingresos AS (SELECT p.categoria, p.nombre, SUM(v.importe) AS total\n  FROM productos p JOIN ventas v ON p.id = v.producto_id\n  WHERE v.estado = 'pagada' GROUP BY p.id, p.categoria, p.nombre),\nposiciones AS (SELECT *, DENSE_RANK() OVER (PARTITION BY categoria ORDER BY total DESC) AS n\n  FROM ingresos) SELECT categoria, nombre, total FROM posiciones WHERE n = 1;");
lesson('directorio','Informe para dirección',windows,
  'Dirección quiere ver si crecen los ingresos y cuántos clientes los sostienen. Contá compradores distintos por mes y compará cada facturación con la del mes previo con actividad.',
  'WITH serie AS (SELECT 100 AS monto UNION ALL SELECT 120)\nSELECT monto, LAG(monto) OVER (ORDER BY monto) FROM serie;',
  'Entregá por mes con pagos, en orden cronológico, cuatro columnas. Mes AAAA-MM, clientes únicos que pagaron, importe total pagado y variación porcentual respecto del mes anterior con pagos. Redondeá la variación a dos decimales. Usá NULL si falta el anterior o vale cero.',
  'Resumí por mes y obtené el monto anterior con LAG en otra CTE. La variación es 100.0 por la diferencia dividida por NULLIF(anterior, 0).',
  "WITH mensual AS (\n  SELECT strftime('%Y-%m', fecha) AS mes, COUNT(DISTINCT cliente_id) AS clientes,\n    SUM(importe) AS total FROM ventas WHERE estado = 'pagada' GROUP BY mes\n), serie AS (SELECT *, LAG(total) OVER (ORDER BY mes) AS anterior FROM mensual)\nSELECT mes, clientes, total, ROUND(100.0 * (total - anterior) / NULLIF(anterior, 0), 2)\nFROM serie ORDER BY mes;",{ordered:true});
