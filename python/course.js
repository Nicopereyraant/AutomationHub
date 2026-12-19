// Each exercise defines a visible goal and a check run against the student's namespace.
const tracks = {
  base: ['Python desde cero', 'Fundamentos', 'Empezá con un mensaje y terminá creando un resumen de ventas.', 'book'],
  auto: ['Automatización', 'Automatización', 'Organizá archivos y prepará un lote de avisos sin duplicados.', 'bolt'],
  data: ['Análisis de datos', 'Datos', 'Leé un CSV, limpiá importes y compará ventas por canal.', 'chart'],
  apps: ['Desarrollo de apps', 'Apps', 'Programá la lógica de una app de tareas y guardá su estado en JSON.', 'box']
};
const lessons = [];
function lesson(track, title, minutes, video, theory, example, note, task, start, hint, solution, check, feedback) {
  const num = lessons.filter(l => l.track === track).length + 1;
  lessons.push({id:track + num, track, title, minutes, video, theory, example, note, task, start, hint, solution, check, feedback, num});
}

lesson('base', 'Tu primer programa', 5, 1518,
  'Python lee tu programa de arriba hacia abajo. Con la función `print()` podés mostrar un mensaje en la consola.',
  'print("¡Hola, mundo!")',
  'El texto entre comillas se llama cadena o `str`. Las comillas indican dónde empieza y termina el mensaje. En la consola solo vas a ver el texto.',
  'Cambiá el saludo del editor para que la consola muestre exactamente `¡Hola, Python!`. Después, ejecutá tu código.',
  '# Tu primer programa en Python\nprint("¡Hola, mundo!")',
  'Reemplazá mundo por Python entre las comillas. Mantené los dos signos de exclamación y la P mayúscula.',
  'print("¡Hola, Python!")', 'out == "¡Hola, Python!"', 'Compará tu salida con ¡Hola, Python! Revisá la P, la coma, el espacio y los signos.');
lesson('base', 'Variables y tipos', 7, 2938,
  'Una variable le da un nombre a un valor. Usá `=` para asignarlo y después escribí el nombre sin comillas para recuperar su valor.',
  'curso = "Python"\nclases = 12\nprint(curso, clases)',
  'El número 12 es un entero (`int`). Con comillas sería texto. Al pasar varios valores a print, Python los separa con un espacio.',
  'Guardá el texto `Ana` en `nombre` y el entero `3` en `nivel`. Mostralos juntos para obtener `Ana 3`.',
  'nombre = ""\nnivel = 0\nprint(nombre, nivel)', 'Usá comillas solo para Ana. No cambies el print.',
  'nombre = "Ana"\nnivel = 3\nprint(nombre, nivel)', 'nombre == "Ana" and type(nivel) is int and nivel == 3 and out == "Ana 3"', 'Revisá los nombres, el tipo de nivel y la salida Ana 3.');
lesson('base', 'Operaciones numéricas', 7, 5665,
  'Con números podés sumar `+`, restar `-`, multiplicar `*` o dividir `/`. La multiplicación se calcula antes que la suma.',
  'precio = 10\nenvio = 5\nprint(precio * 2 + envio)  # 25',
  'Lo que sigue a # es un comentario. Usá paréntesis para cambiar el orden del cálculo, por ejemplo `(10 + 5) * 2` da 30.',
  'Calculá el `total` de 4 unidades a 75 cada una con un descuento fijo de 20 sobre la compra. Mostrá el resultado.',
  'precio = 75\nunidades = 4\ndescuento = 20\ntotal = 0\nprint(total)', 'Multiplicá precio por unidades y restá descuento una sola vez.',
  'precio = 75\nunidades = 4\ndescuento = 20\ntotal = precio * unidades - descuento\nprint(total)', 'total == 280 and out == "280" and variant("precio", 100) == "380" and variant("unidades", 1)=="55"', 'El subtotal es 300. Usá las variables del editor para que el cálculo funcione con otros precios y cantidades.');
lesson('base', 'Texto y formato', 8, 8643,
  'Los textos tienen métodos. `.strip()` quita espacios de los extremos y `.title()` pasa la primera letra de cada palabra a mayúscula. Podés encadenarlos.',
  'zona = " sur ".strip().title()\nprint(f"Zona {zona}")  # Zona Sur',
  'La f antes de las comillas crea una cadena con formato. Python reemplaza cada expresión entre llaves por su valor.',
  'Limpiá el valor de `cliente` y guardalo en `nombre`. Usalo en un saludo que imprima `Hola, Ana Ruiz`.',
  'cliente = "  ana ruiz  "\nnombre = cliente\nprint(nombre)', 'Encadená los dos métodos del ejemplo y usá {nombre} en una cadena con f.',
  'cliente = "  ana ruiz  "\nnombre = cliente.strip().title()\nprint(f"Hola, {nombre}")', 'nombre == "Ana Ruiz" and out == "Hola, Ana Ruiz" and variant("cliente"," sol ")=="Hola, Sol"', 'Revisá los espacios, las mayúsculas y la coma del saludo.');
lesson('base', 'Condicionales', 10, 21442,
  'Una comparación devuelve `True` o `False`. Con `if` ejecutás un bloque si la condición se cumple. Con `else` cubrís el otro caso.',
  'stock = 2\nif stock > 0:\n    print("Disponible")\nelse:\n    print("Agotado")',
  'Cerrá cada encabezado con dos puntos y usá cuatro espacios para el bloque. El operador >= incluye el límite. Para comparar igualdad usá ==.',
  'Con un monto de 100 o más, imprimí `Gratis`. En otro caso imprimí `Con cargo`. Probá 99 y volvé a 100 para aprobar.',
  'monto = 100\n# Escribí las dos ramas\n', 'Usá if monto >= 100 y else. Cada print va con sangría.',
  'monto = 100\nif monto >= 100:\n    print("Gratis")\nelse:\n    print("Con cargo")', 'monto == 100 and out == "Gratis" and branch(99) == "Con cargo" and branch(150) == "Gratis"', 'Conservá monto = 100 al inicio. Probamos también 99 y 150 para verificar ambas ramas.');
lesson('base', 'Listas', 8, 10872,
  'Una lista guarda valores en orden. El primer elemento ocupa la posición 0. Con el índice -1 podés leer el último.',
  'dias = ["lun", "mar"]\ndias.append("mié")\nprint(dias[0], len(dias))  # lun 3',
  'El método append modifica la lista y devuelve None. Si asignás su resultado a la variable, perdés la referencia a la lista.',
  'Agregá `Rosario` al final de `ciudades`. Mostrá la última ciudad y la cantidad de ciudades en una línea.',
  'ciudades = ["Salta", "Mendoza"]\n', 'Agregá el elemento y luego pasá ciudades[-1] y len(ciudades) a print.',
  'ciudades = ["Salta", "Mendoza"]\nciudades.append("Rosario")\nprint(ciudades[-1], len(ciudades))', 'ciudades == ["Salta","Mendoza","Rosario"] and out == "Rosario 3" and variant("ciudades",[])=="Rosario 1"', 'Conservá las dos ciudades iniciales. La salida esperada es Rosario 3.');
lesson('base', 'Bucles y filtros', 12, 23822,
  'Un bucle `for` repite el bloque una vez por elemento. Combiná for con if para procesar solo los valores que te interesan.',
  'pares = []\nfor n in [1, 2, 4]:\n    if n % 2 == 0:\n        pares.append(n)\nprint(pares)',
  'El operador % da el resto de una división. En el ejemplo solo se agregan los pares. Cada bloque anidado suma un nivel de sangría.',
  'Recorré `ventas` y agregá a `grandes` los importes de 100 o más en el orden original. Imprimí la lista al terminar.',
  'ventas = [80, 100, 220, 10, 130]\ngrandes = []\n\nprint(grandes)', 'Dentro del for evaluá if importe >= 100. El print queda afuera del bucle.',
  'ventas = [80, 100, 220, 10, 130]\ngrandes = []\nfor importe in ventas:\n    if importe >= 100:\n        grandes.append(importe)\nprint(grandes)', 'grandes == [100,220,130] and out == "[100, 220, 130]" and variant("ventas",[1,100,102])=="[100, 102]"', 'Incluí el 100. Mostrá una sola vez la lista [100, 220, 130].');
lesson('base', 'Diccionarios', 10, 18506,
  'Un diccionario relaciona claves con valores. Podés leer una clave entre corchetes y asignarle un valor nuevo.',
  'fila = {"zona": "Sur", "ventas": 4}\nfila["ventas"] += 2\nprint(fila.get("mes", "Sin mes"))',
  'La operación += suma al valor actual. El método get devuelve el segundo argumento si la clave no existe. Con corchetes, una clave ausente genera KeyError.',
  'Sumá 3 al stock de `producto` y agregá la clave `activo` con el booleano `True`. Imprimí el nombre y el stock actualizado.',
  'producto = {"nombre": "Mate", "stock": 5}\n', 'Actualizá producto["stock"] con += y agregá producto["activo"] sin comillas alrededor de True.',
  'producto = {"nombre": "Mate", "stock": 5}\nproducto["stock"] += 3\nproducto["activo"] = True\nprint(producto["nombre"], producto["stock"])', 'producto["activo"] is True and producto["stock"] == 8 and out == "Mate 8" and variant("producto",dict(nombre="A",stock=2))=="A 5"', 'Comprobá activo, el stock numérico y la salida Mate 8.');
lesson('base', 'Funciones', 12, 26619,
  'Con `def` le das nombre a una tarea. Los parámetros representan los datos que recibe. Al llamar a la función, cada argumento toma el lugar de un parámetro.',
  'def doble(n):\n    return n * 2\n\nprint(doble(4))  # 8',
  'return termina la función y entrega un valor que podés utilizar en otro cálculo. print solo lo muestra en la consola.',
  'Completá `subtotal(precio, cantidad)` para devolver el producto de los dos valores. Mostrá el subtotal de 3 unidades de 50.',
  'def subtotal(precio, cantidad):\n    return 0\n\nprint(subtotal(50, 3))', 'En return usá los parámetros. Probamos también cantidades 0 y 2.',
  'def subtotal(precio, cantidad):\n    return precio * cantidad\n\nprint(subtotal(50, 3))', 'out == "150" and subtotal(50,3)==150 and subtotal(7,2)==14 and subtotal(5,0)==0', 'Verificá que la función devuelva 14 para (7, 2) y 0 para (5, 0).');
lesson('base', 'Manejo de errores', 10, 32030,
  'Un dato inválido puede interrumpir todo el proceso. Poné la operación que podría fallar dentro de `try` y capturá el error que esperás con `except`.',
  'try:\n    numero = int("tres")\nexcept ValueError:\n    print("Revisá el número")',
  'int convierte texto a entero. Si el texto no representa un entero, se produce ValueError. Capturar solo ese error deja visibles otros problemas.',
  'Hacé que `cantidad(texto)` devuelva el entero convertido o 0 si el texto es inválido. Mostrá los resultados para "8" y "x".',
  'def cantidad(texto):\n    return int(texto)\n\nprint(cantidad("8"), cantidad("x"))', 'Mové el return dentro de try y devolvé 0 dentro de except ValueError.',
  'def cantidad(texto):\n    try:\n        return int(texto)\n    except ValueError:\n        return 0\n\nprint(cantidad("8"), cantidad("x"))', 'out == "8 0" and cantidad("")==0 and cantidad("12")==12 and cantidad("x")==0', 'Un texto vacío también debe devolver 0. La salida del ejemplo es 8 0.');
lesson('base', 'Módulos y JSON', 12, 34583,
  'Un módulo agrupa funciones que podés reutilizar con `import`. El módulo json permite intercambiar datos con otras aplicaciones.',
  'import json\ndato = json.loads(\'{"id": 7}\')\nprint(dato["id"])  # 7',
  'json.loads transforma texto JSON en objetos de Python. json.dumps hace el recorrido inverso. En JSON las claves llevan comillas dobles y true se escribe en minúscula.',
  'Convertí `texto` en el diccionario `pedido`. Imprimí su id y el valor de pagado.',
  'import json\ntexto = \'{"id": 42, "pagado": true}\'\n', 'Pasá texto a json.loads. Accedé a las claves "id" y "pagado" con corchetes.',
  'import json\ntexto = \'{"id": 42, "pagado": true}\'\npedido = json.loads(texto)\nprint(pedido["id"], pedido["pagado"])', 'pedido["id"]==42 and pedido["pagado"] is True and out=="42 True"', 'El booleano true de JSON se vuelve True en Python. La salida debe ser 42 True.');
lesson('base', 'Resumen de ventas', 15, 26619,
  'Tu primer proyecto combina una función, un bucle y un filtro. Pensá qué debería devolver la función para una lista vacía antes de escribir el bucle.',
  'def unidades(filas):\n    total = 0\n    for fila in filas:\n        total += fila["cantidad"]\n    return total\nprint(unidades([{"cantidad": 2}]))',
  'El acumulador empieza en cero. Si ponés return dentro del bucle, la función termina en la primera vuelta. Dejalo alineado con la inicialización.',
  'Completá `cobrado(ventas)` para sumar solo los montos con `pagada` en True. Una lista vacía debe devolver 0. Mostrá el total del ejemplo.',
  'def cobrado(ventas):\n    total = 0\n    return total\n\nventas = [{"monto": 60, "pagada": True},\n          {"monto": 25, "pagada": False},\n          {"monto": 50, "pagada": True}]\nprint(cobrado(ventas))',
  'Dentro del for usá if venta["pagada"] y acumulá venta["monto"] solo en esa rama.',
  'def cobrado(ventas):\n    total = 0\n    for venta in ventas:\n        if venta["pagada"]:\n            total += venta["monto"]\n    return total\n\nprint(cobrado([{"monto": 60, "pagada": True}, {"monto": 25, "pagada": False}, {"monto": 50, "pagada": True}]))',
  'out=="110" and cobrado([])==0 and cobrado([dict(monto=7,pagada=False)])==0 and cobrado([dict(monto=2,pagada=True),dict(monto=4,pagada=True)])==6', 'Probá con una lista vacía, una venta pendiente y dos cobradas. La salida del ejemplo es 110.');

// Short projects reuse the function from the previous step.
function project(track, title, video, theory, example, note, task, signature, demo, hint, body, check, feedback, prelude='') {
  const script = implementation => prelude + 'def ' + signature + ':\n    ' + implementation + '\n\nprint(' + demo + ')';
  lesson(track, title, 15, video, theory, example, note, task, script('pass'), hint, script(body), check, feedback);
}
project('auto','Nombres de archivo',8643,
  'En el editor, pass deja un bloque vacío. Reemplazalo por tu solución. Prepará una regla de renombrado antes de tocar archivos reales. Usá `.lower()` para pasar a minúsculas y `.replace(a, b)` para sustituir texto.',
  'print("A B.csv".lower().replace(" ", "-"))',
  'La función debe devolver un nombre nuevo. Esto permite revisar los cambios sin modificar el disco.',
  'Quitá los espacios de los extremos, pasá a minúsculas y reemplazá cada espacio interno por un guion bajo. Reemplazá `pass` por tu código.',
  'limpiar(nombre)','limpiar(" Ventas Enero.CSV ")','Encadená strip, lower y replace en ese orden.', 'return nombre.strip().lower().replace(" ", "_")',
  'out=="ventas_enero.csv" and limpiar(" A B.TXT ")=="a_b.txt" and limpiar("OK")=="ok"', 'Esperamos ventas_enero.csv y que " A B.TXT " dé a_b.txt.');
project('auto','Filtrar archivos',23822,
  'Procesá solo los archivos que necesita el flujo. `.endswith()` devuelve un booleano según el final del texto.',
  'if "nota.txt".endswith(".txt"):\n    print("Texto")',
  'Limpiar primero evita descartar extensiones en mayúsculas. La función de la lección anterior ya está en el editor.',
  'Devolvé una lista con los nombres limpios que terminen en `.csv`, en el orden en que llegaron.',
  'archivos(nombres)','archivos([" A.CSV", "b.txt"])','Creá una lista vacía y aplicá limpiar en cada vuelta antes de evaluar la extensión.',
  'lista = []\n    for n in nombres:\n        limpio = limpiar(n)\n        if limpio.endswith(".csv"):\n            lista.append(limpio)\n    return lista',
  'out=="[\'a.csv\']" and archivos([])==[] and archivos(["B.CSV ", "a.csv.tmp","Otro D.csv"])==["b.csv","otro_d.csv"]', 'No incluyas a.csv.tmp. Conservá el orden y devolvé [] si no hay nombres.',
  'def limpiar(nombre):\n    return nombre.strip().lower().replace(" ", "_")\n\n');
project('auto','Avisos sin duplicados',10872,
  'Si un evento llega dos veces, el flujo podría avisar dos veces. Usá `not in` para decidir si ya agregaste el mensaje al lote.',
  'lote = []\nif "Listo" not in lote:\n    lote.append("Listo")\nprint(lote)',
  'Preparar el lote es un paso previo al envío. En este ejercicio todo queda en memoria. En un flujo real necesitarías recordar también los lotes anteriores.',
  'Por cada CSV generá un texto como `Listo a.csv`. Devolvé la lista de avisos únicos en orden de aparición. Usá la función archivos incluida.',
  'avisos(nombres)','avisos(["a.csv", "A.CSV", "b.txt"])','Recorré archivos(nombres). Armá el mensaje con una f-string y comprobá que sea nuevo antes de agregarlo.',
  'lote = []\n    for n in archivos(nombres):\n        mensaje = f"Listo {n}"\n        if mensaje not in lote:\n            lote.append(mensaje)\n    return lote',
  'out=="[\'Listo a.csv\']" and avisos(["Z.CSV","z.csv","a.csv","nota.txt"])==["Listo z.csv","Listo a.csv"] and avisos([])==[]', 'Dos nombres equivalentes generan un solo aviso. Los archivos de texto se ignoran.',
  'def archivos(nombres):\n    lista = []\n    for n in nombres:\n        limpio = n.strip().lower().replace(" ", "_")\n        if limpio.endswith(".csv"):\n            lista.append(limpio)\n    return lista\n\n');
const csvImports = 'import csv\nfrom io import StringIO\n\n';
project('data','Leer una tabla CSV',34583,
  'Un CSV tiene filas de texto separadas por saltos de línea. El módulo csv interpreta los separadores y las comillas. StringIO permite leer texto como si fuera un archivo.',
  'import csv\nfrom io import StringIO\ntabla = StringIO("id,mes\\n1,abril")\nprint(list(csv.DictReader(tabla)))',
  'DictReader usa la primera fila como claves. Los valores se leen como texto. list materializa todas las filas para volver a recorrerlas.',
  'Convertí el texto en una lista de diccionarios con las claves de la cabecera y devolvela. El símbolo `\\n` separa las filas.',
  'leer(texto)','leer("zona,monto\\nSur,10")','Pasá texto a StringIO y seguí el ejemplo. Devolvé la lista con return.',
  'return list(csv.DictReader(StringIO(texto)))',
  'out and leer("a,b\\n1,2\\n3,4")==[{"a":"1","b":"2"},{"a":"3","b":"4"}] and leer("zona,monto")==[]', 'Conservá los valores como texto. La tabla con solo cabecera debe devolver una lista vacía.',csvImports);
project('data','Limpiar importes',32030,
  'Antes de calcular totales, convertí las cadenas a números. Con `float` podés leer decimales con punto. Si descartás filas, conviene contar cuántas quedaron afuera.',
  'try:\n    x = float("12.5")\nexcept ValueError:\n    x = None\nprint(x)',
  'None representa un valor ausente. Un cero real sí es un dato válido. Para evaluar la ausencia usá is None.',
  'Devolvé el importe como float o `None` si el texto es inválido o está vacío. Usaremos esta función al agrupar las ventas.',
  'importe(texto)','importe("12.5")','Probá devolver float(texto) dentro de try y capturá ValueError.',
  'try:\n        return float(texto)\n    except ValueError:\n        return None',
  'out=="12.5" and importe("x") is None and importe("") is None and importe("0")==0 and importe("7.25")==7.25', 'No reemplaces importes inválidos por 0. Conservá los decimales.');
project('data','Ventas por canal',18506,
  'Para comparar canales, usá un diccionario de acumuladores. Cada clave guarda su propio total. Si todavía no existe, su valor inicial es cero.',
  'totales = {}\nk = "web"\ntotales[k] = totales.get(k, 0) + 8\nprint(totales)',
  'Usá continue para saltar una fila inválida y seguir con la próxima. Una fila inválida por sí sola no debería crear un canal.',
  'Recorré `leer(texto)`. Sumá cada monto válido por canal usando `importe` y devolvé los totales. Ignorá los montos inválidos.',
  'resumen(texto)','resumen("canal,monto\\nweb,10\\nlocal,x\\nweb,5")','Si importe(fila["monto"]) es None, usá continue. La clave es fila["canal"].',
  'totales = {}\n    for fila in leer(texto):\n        valor = importe(fila["monto"])\n        if valor is None:\n            continue\n        k = fila["canal"]\n        totales[k] = totales.get(k, 0) + valor\n    return totales',
  'out and resumen("canal,monto\\na,2\\nb,0\\na,1.5\\nc,x")=={"a":3.5,"b":0} and resumen("canal,monto")=={}', 'Sumá los canales repetidos y conservá los ceros. En el ejemplo solo queda web con 15.',
  csvImports + 'def leer(texto):\n    return list(csv.DictReader(StringIO(texto)))\n\ndef importe(texto):\n    try:\n        return float(texto)\n    except ValueError:\n        return None\n\n');
project('apps','Crear una tarea',18506,
  'Empezá por el modelo de tu app. Cada tarea necesita un título y un indicador de finalización. Una función de creación mantiene las mismas claves en todos los registros.',
  'def perfil(nombre):\n    return {"nombre": nombre, "activo": True}\nprint(perfil("Ana"))',
  'Un título con solo espacios queda vacío después de strip. Una cadena vacía se evalúa como falsa en una condición.',
  'Devolvé un diccionario con `titulo` sin espacios en los extremos y `lista` en False. Para un título vacío devolvé None.',
  'crear(titulo)','crear(" Leer ")','Si not titulo.strip(), devolvé None. En otro caso devolvé el diccionario.',
  'titulo = titulo.strip()\n    if not titulo:\n        return None\n    return {"titulo": titulo, "lista": False}',
  'out and crear("  ") is None and crear(" Estudiar ")==dict(titulo="Estudiar",lista=False)', 'Usá las claves titulo y lista. Un título de solo espacios debe devolver None.');
project('apps','Actualizar el estado',21442,
  'Cuando alguien marca una tarea, la app actualiza un elemento de la lista. Verificá primero que la posición exista.',
  'filas = [{"activo": False}]\ni = 0\nif 0 <= i < len(filas):\n    filas[i]["activo"] = True\nprint(filas)',
  'Una comparación encadenada comprueba los dos límites. Acá descartamos índices negativos para evitar que -1 modifique el último elemento.',
  'Marcá `lista` en True para la tarea en la posición i y devolvé True. Si el índice es inválido, devolvé False sin cambiar nada.',
  'completar(tareas, i)','completar([{"titulo": "Leer", "lista": False}], 0)','Adaptá el ejemplo y devolvé True dentro del if. Dejá return False afuera.',
  'if 0 <= i < len(tareas):\n        tareas[i]["lista"] = True\n        return True\n    return False',
  'out=="True" and completar(sample, -1) is False and not sample[1]["lista"] and completar(sample,2) is False and completar(sample,1) is True and sample[1]["lista"] is True and not sample[0]["lista"]', 'Solo debe cambiar la tarea indicada. Verificá también el límite superior y los índices negativos.');
project('apps','Exportar pendientes',34583,
  'Separá la selección de datos del formato de salida. Primero reuní los títulos pendientes. Después convertí la lista en texto JSON para usarlo en otra aplicación.',
  'import json\nprint(json.dumps(["Café"], ensure_ascii=False))',
  'El parámetro ensure_ascii=False conserva letras como á y ñ en el texto. Los datos se exportan a la consola y podés copiarlos.',
  'Devolvé un texto JSON con los títulos de las tareas que tengan `lista` en False. Conservá el orden original.',
  'exportar(tareas)','exportar([{"titulo": "Leer", "lista": False}])','Usá if not tarea["lista"] para seleccionar. Aplicá dumps a la lista completa al final.',
  'titulos = []\n    for tarea in tareas:\n        if not tarea["lista"]:\n            titulos.append(tarea["titulo"])\n    return json.dumps(titulos, ensure_ascii=False)',
  'out==\'["Leer"]\' and json.loads(exportar([]))==[] and json.loads(exportar([dict(titulo="A",lista=True), dict(titulo="B",lista=False),dict(titulo="C",lista=False)]))==["B","C"]', 'El resultado debe ser texto JSON válido. Omití las tareas que ya se completaron.', 'import json\n\n');

function practice(title,video,theory,example,note,task,start,hint,solution,check,feedback){
  lesson('base',title,10,video,theory,example,note,task,start,hint,solution,check,feedback);
}
practice('Entrada y conversión',2938,
  'input() lee una línea de texto. En este laboratorio podés escribir los datos antes de ejecutar en el campo Entrada. Cada llamada consume una línea.',
  'edad = int(input())\nprint(edad + 1)',
  'int convierte la cadena en un entero. Sin esa conversión, "2" * 3 daría "222".',
  'Leé la cantidad de entradas con input(), guardala como entero en cantidad y mostrá el costo a 50 por entrada. Usá 3 para la entrega.',
  'cantidad = input()\nprint(cantidad * 50)','Envolvé input() en int().','cantidad = int(input())\nprint(cantidad * 50)',
  'cantidad == 3 and out=="150" and again("5")=="250"', 'Con 3 entradas esperamos 150 y con 5 esperamos 250.');
lessons.at(-1).input = '3';
practice('Comparaciones y lógica',5665,
  'Combiná condiciones con and cuando ambas sean necesarias. Usá or cuando alcance con una y not para invertir una condición.',
  'saldo = 20\nactivo = True\nprint(activo and saldo > 0)',
  'El operador == compara dos valores. Un solo = asigna un valor a un nombre.',
  'Guardá en puede el resultado de verificar que la edad sea al menos 18 y que tenga pase. Mostrá el booleano.',
  'edad = 18\npase = True\n','Combiná edad >= 18 con pase usando and.',
  'edad = 18\npase = True\npuede = edad >= 18 and pase\nprint(puede)',
  'puede is True and out=="True" and variant("edad",17)=="False" and variant("pase",False)=="False"', 'A los 18 con pase se ingresa. A los 17 o sin pase se rechaza.');
practice('Clasificar un envío',21442,
  'Con elif podés probar una condición adicional cuando la anterior no se cumple. Solo se ejecuta la primera rama verdadera.',
  'n = 5\nif n < 0:\n    print("Negativo")\nelif n == 0:\n    print("Cero")\nelse:\n    print("Positivo")',
  'El orden importa. Si comprobás un rango amplio primero, podrías dejar una rama sin uso.',
  'Leé el peso entero. Mostrá Liviano hasta 2 kg inclusive, Medio hasta 5 inclusive y Pesado para más de 5. Dejá 4 en la entrada.',
  'peso = int(input())\n','Probá primero peso <= 2 y después peso <= 5.',
  'peso = int(input())\nif peso <= 2:\n    print("Liviano")\nelif peso <= 5:\n    print("Medio")\nelse:\n    print("Pesado")',
  'out=="Medio" and again("2")=="Liviano" and again("5")=="Medio" and again("6")=="Pesado"', 'Verificá los límites de 2 y 5 kg. Una caja de 6 es Pesado.');
lessons.at(-1).input = '4';
practice('Tuplas y posiciones',14711,
  'Una tupla agrupa valores en orden y sus posiciones no pueden reasignarse. Podés desempaquetarla en varias variables en una línea.',
  'punto = (3, 7)\nx, y = punto\nprint(y)',
  'La cantidad de nombres debe coincidir con la cantidad de elementos. Para una tupla de un solo valor usá (3,).',
  'Desempaquetá pedido en articulo, precio y cantidad. Imprimí el artículo y el subtotal.',
  'pedido = ("Taza", 20, 4)\n','Usá tres nombres separados por comas antes del signo igual.',
  'pedido = ("Taza", 20, 4)\narticulo, precio, cantidad = pedido\nprint(articulo, precio * cantidad)',
  'articulo=="Taza" and precio==20 and cantidad==4 and out=="Taza 80" and variant("pedido",("Pan",10,2))=="Pan 20"', 'Respetá el orden de los datos. El ejemplo imprime Taza 80.');
practice('Clientes únicos',16335,
  'Un conjunto o set almacena valores sin repetir. Podés obtener los elementos compartidos entre dos conjuntos con el operador &.',
  'a = set([1, 1, 2])\nb = {2, 3}\nprint(a & b)  # {2}',
  'Un conjunto no garantiza el orden de los elementos. sorted devuelve una lista ordenada, útil para presentar resultados estables.',
  'Con las listas de clientes de dos días, guardá en comunes el conjunto de nombres que aparecen ambos días. Imprimí la lista ordenada.',
  'lunes = ["Luz", "Sol", "Luz", "Leo"]\nmartes = ["Sol", "Luz", "Ana"]\n','Convertí las dos listas en conjuntos antes de aplicar &.',
  'lunes = ["Luz", "Sol", "Luz", "Leo"]\nmartes = ["Sol", "Luz", "Ana"]\ncomunes = set(lunes) & set(martes)\nprint(sorted(comunes))',
  'comunes=={"Luz","Sol"} and out==str(["Luz","Sol"]) and variant("martes",["Leo"])==str(["Leo"])', 'Deberías ver Luz y Sol una sola vez, en orden alfabético.');
practice('Repetir con while',23822,
  'while repite un bloque mientras la condición sea verdadera. El estado debe cambiar en cada vuelta para acercarse al final.',
  'i = 0\nwhile i < 2:\n    print(i)\n    i += 1',
  'Si te olvidás de actualizar i, el bucle puede seguir para siempre. Podés detenerlo con el botón Detener.',
  'Imprimí una cuenta regresiva desde n hasta 1, un número por línea. Usá while y dejá n en 0 al final.',
  'n = 3\n','Restá 1 con n -= 1 después de imprimir dentro del bucle.',
  'n = 3\nwhile n > 0:\n    print(n)\n    n -= 1',
  'n==0 and out=="3\\n2\\n1" and variant("n",2)=="2\\n1" and has_while', 'El 0 queda en n pero no se imprime. Usá un bucle while.');
practice('Comprensión de listas',23822,
  'Una comprensión crea una lista a partir de otra secuencia. Primero indicá qué valor guardar, después de dónde sale y finalmente el filtro opcional.',
  'datos = [1, 2, 3]\npares = [n * 2 for n in datos if n > 1]\nprint(pares)',
  'range(1, 5) genera 1, 2, 3 y 4. El límite superior queda afuera. Usá un bucle normal si la transformación tiene muchos pasos.',
  'Guardá en cuadrados los cuadrados de los números pares entre 1 y 8 inclusive. Usá una comprensión y mostrá la lista.',
  'numeros = range(1, 9)\n','Usá n ** 2 para elevar al cuadrado y n % 2 == 0 como filtro.',
  'numeros = range(1, 9)\ncuadrados = [n ** 2 for n in numeros if n % 2 == 0]\nprint(cuadrados)',
  'has_comp and cuadrados==[4,16,36,64] and out==str(cuadrados) and variant("numeros",[3,10])=="[100]"','La lista esperada es [4, 16, 36, 64]. Recorré numeros en una comprensión.');
practice('Inventario bajo',23822,
  'Un registro puede combinar varios campos en un diccionario. Al recorrer una lista de registros, cada vuelta te da un diccionario completo.',
  'for item in [{"id": 1}]:\n    print(item["id"])',
  'El filtro usa un campo y la salida puede usar otro. Conservá el orden de entrada para que el resultado sea predecible.',
  'Guardá en reponer una lista con los nombres que tengan stock menor a 3. Mostrala en la consola.',
  'items = [{"nombre":"Té","stock":2},\n         {"nombre":"Pan","stock":3},\n         {"nombre":"Sal","stock":0}]\n',
  'Podés usar for con append o una comprensión con if.',
  'items = [{"nombre":"Té","stock":2},{"nombre":"Pan","stock":3},{"nombre":"Sal","stock":0}]\nreponer = [i["nombre"] for i in items if i["stock"] < 3]\nprint(reponer)',
  'reponer==["Té","Sal"] and out==str(reponer) and variant("items",[])=="[]" and variant("items",[dict(nombre="A",stock=3)])=="[]"','Incluí los de stock cero y excluí los que tienen exactamente 3.');
practice('Parámetros opcionales',26619,
  'Un parámetro puede tener un valor por defecto. Los parámetros obligatorios van primero. También podés especificar argumentos por nombre.',
  'def saludo(nombre, fin="!"):\n    return nombre + fin\nprint(saludo("Sol", fin="."))',
  'Los valores por defecto se crean una vez. Evitá usar una lista vacía como valor predeterminado si pensás modificarla.',
  'Creá precio_final(base, envio) que sume ambos valores. El envío por defecto es 10. Mostrá el resultado para base 30 sin pasar el envío.',
  'def precio_final(base, envio):\n    pass\n\nprint(precio_final(30))','Asigná el valor por defecto dentro de los paréntesis de def.',
  'def precio_final(base, envio=10):\n    return base + envio\n\nprint(precio_final(30))',
  'out=="40" and precio_final(20)==30 and precio_final(15,envio=0)==15 and precio_final(2,7)==9','El envío puede ser 0. Solo usá 10 cuando no se indica un valor.');
practice('Validar un lote',32030,
  'Dividí el problema en dos funciones. Una interpreta un dato y la otra reúne resultados. Así podés probar por separado los errores de conversión.',
  'def positivo(n):\n    return n > 0\nassert positivo(3)\nprint("Prueba superada")',
  'assert genera un error si la condición es falsa. Usalo para comprobar ejemplos mientras desarrollás. Para validar entradas mantené if y except.',
  'Creá convertir(x) que devuelva un entero o 0 ante ValueError. Usala en sumar(datos) para sumar solo los enteros positivos. Mostrá la suma del ejemplo.',
  'def convertir(x):\n    pass\n\ndef sumar(datos):\n    pass\n\nprint(sumar(["5", "x", "-1", "2"]))','Acumulá solo los valores convertidos mayores a 0.',
  'def convertir(x):\n    try:\n        return int(x)\n    except ValueError:\n        return 0\n\ndef sumar(datos):\n    total = 0\n    for x in datos:\n        n = convertir(x)\n        if n > 0:\n            total += n\n    return total\n\nprint(sumar(["5", "x", "-1", "2"]))',
  'out=="7" and convertir("x")==0 and convertir("-2")==-2 and sumar([])==0 and sumar(["1","-5","y","9"])==10','convertir debe conservar los negativos. sumar debe descartarlos.');
practice('Archivos de texto',34583,
  'open abre un archivo y with se encarga de cerrarlo. El modo w crea o reemplaza contenido. El modo r lo lee. Aquí trabajás en un disco virtual temporal.',
  'with open("dato.txt", "w") as f:\n    f.write("Hola")\nwith open("dato.txt") as f:\n    print(f.read())',
  'splitlines separa el texto en líneas sin incluir los saltos. El archivo de este ejercicio se prepara al ejecutar y no toca tu disco.',
  'Leé ventas.txt en modo lectura. Guardá en total la suma de los enteros de sus líneas y mostrá el resultado.',
  'with open("ventas.txt", "w") as f:\n    f.write("8\\n12\\n4")\n','Abrí el archivo de nuevo. Recorré f.read().splitlines() convirtiendo cada línea con int.',
  'with open("ventas.txt", "w") as f:\n    f.write("8\\n12\\n4")\nwith open("ventas.txt") as f:\n    total = sum([int(n) for n in f.read().splitlines()])\nprint(total)',
  'out=="24" and total==24 and reads_file','Leé el archivo con read, readlines o readline y sumá los números. El total es 24.');
practice('Clases y objetos',29327,
  'Una clase define cómo crear objetos que combinan datos y acciones. El método __init__ guarda el estado inicial. self identifica el objeto actual.',
  'class Caja:\n    def __init__(self, n):\n        self.valor = n\n\nc = Caja(2)\nprint(c.valor)',
  'Cada objeto tiene su propio estado. Cuando llamás a c.sumar(2), Python pasa c como primer argumento al método.',
  'Completá Contador para que cada instancia empiece en cero y sumar(n) aumente su atributo valor. Mostrá el valor tras sumar 3.',
  'class Contador:\n    def __init__(self):\n        pass\n    def sumar(self, n):\n        pass\n\nc = Contador()\nc.sumar(3)\nprint(c.valor)','Asigná self.valor en __init__ y usá += en sumar.',
  'class Contador:\n    def __init__(self):\n        self.valor = 0\n    def sumar(self, n):\n        self.valor += n\n\nc = Contador()\nc.sumar(3)\nprint(c.valor)',
  'out=="3" and counters(Contador)','Probamos dos contadores independientes y varias llamadas seguidas.');

project('auto','Fechas de ejecución',34583,
  'El módulo datetime permite transformar fechas de texto en objetos. Un timedelta representa una duración.',
  'from datetime import date, timedelta\ninicio = date.fromisoformat("2026-01-01")\nprint(inicio + timedelta(days=2))','isoformat devuelve texto en formato año-mes-día. El cálculo contempla los cambios de mes y año.',
  'Devolvé la fecha ISO que corresponde a sumar dias a la fecha recibida como texto.',
  'programar(fecha, dias)','programar("2025-12-31", 1)','Sumá timedelta a la fecha convertida y aplicá isoformat().',
  'd = date.fromisoformat(fecha)\n    return (d + timedelta(days=dias)).isoformat()',
  'out=="2026-01-01" and programar("2024-02-28",1)=="2024-02-29" and programar("2025-01-01",0)=="2025-01-01"', 'Revisá el cambio de año y el 29 de febrero de 2024.', 'from datetime import date, timedelta\n\n');
project('auto','Procesar por lotes',23822,
  'En vez de enviar todo junto, dividí el trabajo en listas más pequeñas. range recibe un tercer argumento que indica el salto entre posiciones.',
  'for i in range(0, 5, 2):\n    print(i)  # 0, 2, 4','La porción datos[i:i+n] excluye el extremo final. Si faltan elementos, devuelve solo los disponibles.',
  'Devolvé grupos de hasta n elementos sin perder el último grupo incompleto. Para n menor o igual a cero devolvé [].',
  'lotes(datos, n)','lotes([1,2,3], 2)','Recorré los índices de 0 a len(datos) con salto n.',
  'if n <= 0:\n        return []\n    return [datos[i:i+n] for i in range(0, len(datos), n)]',
  'out=="[[1, 2], [3]]" and lotes([],2)==[] and lotes([1],0)==[] and lotes([1,2,3,4],3)==[[1,2,3],[4]]','Probamos una lista vacía, un tamaño inválido y un resto.');
project('auto','Agenda de envíos',34583,
  'Armá la planificación de un envío diario. enumerate entrega un índice junto a cada elemento. Ese índice sirve para calcular días desde el inicio.',
  'for i, nombre in enumerate(["Ana", "Luz"]):\n    print(i, nombre)','Usá el día cero para el primer lote. Esta planificación es una simulación local.',
  'Recibís una lista de lotes. Devolvé un diccionario que asigne cada fecha ISO a su lote, empezando en inicio y avanzando un día por lote.',
  'agenda(inicio, lotes)','agenda("2026-01-01", [["Ana"], ["Luz"]])','Convertí inicio con date.fromisoformat y sumá timedelta(days=i) a cada paso.',
  'base = date.fromisoformat(inicio)\n    plan = {}\n    for i, lote in enumerate(lotes):\n        plan[(base + timedelta(days=i)).isoformat()] = lote\n    return plan',
  'out and agenda("2024-12-31",[[1],[2]])=={"2024-12-31":[1],"2025-01-01":[2]} and agenda("2025-01-01",[])=={}','El día inicial lleva el primer lote. Conservá los lotes como listas.', 'from datetime import date, timedelta\n\n');
project('auto','Interpretar eventos',34583,
  'Una notificación de otra app puede llegar como texto JSON. Decodificá el mensaje antes de consultar sus campos.',
  'import json\nobj = json.loads("{}")\nprint(obj.get("tipo"))','El método get sin valor alternativo devuelve None. Podés capturar json.JSONDecodeError para un JSON mal formado.',
  'Devolvé el campo id del objeto recibido o None si falta o falla la lectura del JSON. Recibís objetos o texto inválido.',
  'identificar(texto)','identificar(\'{"id": 4}\')','Envolvé json.loads(texto).get("id") en try.',
  'try:\n        return json.loads(texto).get("id")\n    except json.JSONDecodeError:\n        return None',
  'out=="4" and identificar("{}") is None and identificar("x") is None and identificar(\'{"id":0}\')==0','El identificador 0 es válido.', 'import json\n\n');
project('auto','Reintentos acotados',23822,
  'Un servicio puede fallar temporalmente. Simulá sus respuestas con una lista. Detené los intentos al primer éxito o al agotar el límite.',
  'codigos = [503, 200, 500]\nfor codigo in codigos[:3]:\n    if codigo == 200:\n        break\nprint(codigo)','break corta el bucle. return permite salir de toda la función devolviendo un resultado.',
  'Devolvé el número del primer intento con código 200 dentro de los primeros tres, contando desde 1. Sin éxito devolvé 0.',
  'intento(codigos)','intento([503,200,500])','Usá enumerate(codigos[:3], start=1).',
  'for i, codigo in enumerate(codigos[:3], start=1):\n        if codigo == 200:\n            return i\n    return 0',
  'out=="2" and intento([])==0 and intento([500]*3+[200])==0 and intento([200,200])==1 and intento([500,500,200])==3','El cuarto intento queda fuera del límite.');
project('auto','Procesador de eventos',18506,
  'Diseñá un flujo que pueda ejecutarse dos veces sin duplicar los avisos exitosos. Llevá un registro de los identificadores procesados.',
  'vistos = set()\nvistos.add(7)\nprint(7 in vistos)','Guardá el identificador solo después del éxito. Un evento fallido todavía puede recuperarse en otra entrega.',
  'Cada evento tiene id y codigos. Devolvé los ids exitosos sin repetir, por orden de éxito. Usá intento para evaluar cada evento.',
  'procesar(eventos)','procesar([{"id": 7, "codigos": [500, 200]}])','Sumá un id a la salida si intento devuelve un valor positivo y el id aún no está.',
  'ok = []\n    for e in eventos:\n        if intento(e["codigos"]) and e["id"] not in ok:\n            ok.append(e["id"])\n    return ok',
  'out=="[7]" and procesar([])==[] and procesar([dict(id=i,codigos=c) for i,c in [(1,[500]),(2,[200]),(1,[200]),(2,[200]),(3,[500]*3+[200])]])==[2,1]','Una falla seguida de un éxito se cuenta una vez. Dos éxitos del mismo id también.',
  'def intento(codigos):\n    for i, c in enumerate(codigos[:3], 1):\n        if c == 200:\n            return i\n    return 0\n\n');
project('data','Media y mediana',34583,
  'La media divide el total por la cantidad. La mediana es el centro de los datos ordenados. Frente a valores extremos pueden diferir mucho.',
  'import statistics as st\nprint(st.median([1,2,90]))','Con cantidad par, la mediana promedia los dos valores centrales. Para una lista vacía definí una salida explícita.',
  'Devolvé una tupla (media, mediana) con st.mean y st.median. Si la lista está vacía devolvé None.',
  'centro(datos)','centro([1, 2, 90])','Usá if not datos antes de llamar a las funciones.',
  'if not datos:\n        return None\n    return st.mean(datos), st.median(datos)',
  'out and centro([]) is None and centro([0,2,4,90])==(24,3) and centro([1,1,7])==(3,1)','Para [1,1,7] la media es 3 y la mediana es 1.','import statistics as st\n\n');
project('data','Variación porcentual',5665,
  'El cambio relativo compara la diferencia con el valor de partida. Multiplicá por 100 para expresarlo como porcentaje.',
  'print(round(10/3, 2))  # 3.33','El denominador cero requiere una decisión explícita. None evita confundir un cambio indefinido con una variación nula.',
  'Calculá el cambio porcentual de antes a ahora y redondeá a dos decimales. Si antes vale cero, devolvé None.',
  'cambio(antes, ahora)','cambio(100, 120)','Dividí ahora menos antes por antes.',
  'if antes == 0:\n        return None\n    return round((ahora - antes) / antes * 100, 2)',
  'out and cambio(0,5) is None and cambio(3,4)==33.33 and cambio(200,100)==-50','Una caída a la mitad es -50. El paso de 3 a 4 da 33.33.');
project('data','Ranking de canales',26619,
  'sorted acepta una función key que calcula el criterio de orden. Una expresión lambda define una función corta en una sola línea.',
  'print(sorted(["sol","a"], key=lambda s: len(s)))','Una tupla como clave ordena por el primer componente y usa el segundo para desempatar. Negar un número invierte su orden.',
  'Devolvé hasta tres nombres de canal ordenados por ventas de mayor a menor y alfabéticamente en empates. Recibís un diccionario de totales.',
  'ranking(ventas)','ranking({"web": 5, "local": 7})','Ordená las claves con key=lambda k: (-ventas[k], k) y tomá [:3].',
  'return sorted(ventas, key=lambda k: (-ventas[k], k))[:3]',
  'out and ranking({})==[] and ranking(dict(b=3,a=3,c=6,d=1))==["c","a","b"]','Con dos ventas iguales, a va antes que b. Devolvé solo los nombres.');
project('data','Cruzar tablas',18506,
  'Un diccionario indexado por identificador permite agregar datos de otra tabla sin recorrerla para cada fila.',
  'nombres = {1: "Ana"}\nprint(nombres.get(2, "Sin dato"))','Un cruce que conserva todas las filas de origen evita que las ventas desaparezcan por datos incompletos.',
  'Para cada id de la lista devolvé el nombre del catálogo o "Sin dato". Conservá el orden y las repeticiones.',
  'cruzar(ids, catalogo)','cruzar([1, 2], {1: "Ana"})','Usá una comprensión con catalogo.get.',
  'return [catalogo.get(i, "Sin dato") for i in ids]',
  'out and cruzar([3,2,2],{2:"Sol"})==["Sin dato","Sol","Sol"] and cruzar([],{})==[]','Cada id debe generar exactamente una salida.');
project('data','Control de calidad',16335,
  'Los registros repetidos inflan las sumas. Para conservar una sola fila por pedido, recordá los ids que ya procesaste.',
  'vistos = set()\nvistos.add("A")\nprint(vistos)','Definí qué fila se conserva. Aquí la primera aparición es la que vale, incluso si la siguiente contiene otro monto.',
  'Recibís una lista de pares (id, monto). Devolvé una lista de pares únicos por id conservando la primera aparición.',
  'unicos(filas)','unicos([(1, 8), (1, 9)])','Usá un conjunto para buscar ids y otra lista para guardar las filas.',
  'vistos = set()\n    resultado = []\n    for i, monto in filas:\n        if i not in vistos:\n            vistos.add(i)\n            resultado.append((i, monto))\n    return resultado',
  'out and unicos([(2,5),(1,2),(2,8)])==[(2,5),(1,2)] and unicos([])==[]','Un mismo id con otro monto sigue siendo un duplicado.');
project('data','Informe de ventas',18506,
  'Un informe útil explica cuánto se vendió y qué volumen de datos se descartó. Calculá las métricas sobre la misma población de pedidos únicos.',
  'total, n = 12, 3\npromedio = total / n if n else 0\nprint(promedio)','Una expresión condicional permite definir el valor de una métrica para un período sin pedidos.',
  'Usá unicos para devolver un diccionario con total, promedio sin redondear y duplicados descartados. Si no hay filas, las tres métricas valen cero.',
  'informe(filas)','informe([(1, 8), (1, 9), (2, 4)])','Restá la longitud limpia a la original. Sumá con sum y dividí por la cantidad limpia.',
  'datos = unicos(filas)\n    total = sum([m for i,m in datos])\n    return {"total":total,"promedio":total/len(datos) if datos else 0,"duplicados":len(filas)-len(datos)}',
  'out and informe([])==dict(total=0,promedio=0,duplicados=0) and informe([(1,2),(1,9),(2,6)])==dict(total=8,promedio=4,duplicados=1)','Para dos pedidos de 2 y 6 con un duplicado esperamos total 8, promedio 4 y duplicados 1.',
  'def unicos(filas):\n    tabla = {}\n    for i,m in filas:\n        tabla.setdefault(i,m)\n    return list(tabla.items())\n\n');

project('apps','Buscar tareas',8643,
  'Una búsqueda flexible normaliza la consulta y cada título. El operador in permite encontrar un fragmento dentro de una cadena.',
  'print("py" in "Python".lower())','Conservá el texto original para mostrar resultados. Normalizá únicamente los valores que se comparan.',
  'Devolvé los títulos que contengan la consulta ignorando mayúsculas. Quitá espacios externos de la consulta. Si queda vacía, devolvé todos.',
  'buscar(titulos, consulta)','buscar(["Python", "SQL"], " py ")','La cadena vacía está contenida en cualquier texto.',
  'q = consulta.strip().lower()\n    return [t for t in titulos if q in t.lower()]',
  'out and buscar(["Leer","Ir"]," EE ")==["Leer"] and buscar(["A"],"")==["A"] and buscar(["x"],"y")==[]','Mantené las mayúsculas originales y el orden.');
project('apps','Páginas de resultados',10872,
  'Mostrar una parte de una lista facilita recorrer resultados largos. El usuario cuenta páginas desde 1 y Python cuenta posiciones desde 0.',
  'print([1,2,3,4][2:4])','La posición inicial es la cantidad de páginas anteriores multiplicada por el tamaño de página.',
  'Devolvé la página n de datos con tam elementos como máximo. Para n o tam menores a 1, devolvé una lista vacía.',
  'pagina(datos, n, tam)','pagina([1,2,3], 2, 2)','Usá una porción que empiece en (n-1)*tam y termine en n*tam.',
  'if n < 1 or tam < 1:\n        return []\n    return datos[(n-1)*tam:n*tam]',
  'out and pagina([1,2,3],2,2)==[3] and pagina([1],3,2)==[] and pagina([1,2],0,1)==[] and pagina([1],1,1)==[1]','La última página puede tener menos elementos.');
project('apps','Vista de resultados',26619,
  'Combiná la búsqueda y la paginación. Primero filtrá todo el catálogo y recién después recortá los resultados.',
  'def buscar(ts, q):\n    return [t for t in ts if q in t.lower()]\ndatos = buscar(["A", "B"], "a")\nprint(len(datos))','La interfaz necesita saber cuántas coincidencias existen aunque solo muestre una página.',
  'Usá las funciones incluidas. Devolvé un diccionario con total de coincidencias y resultados de la página n, de dos en dos.',
  'vista(titulos, q, n)','vista(["Sol", "Sur", "Sal"], "s", 2)','Calculá len antes de llamar a pagina.',
  'datos = buscar(titulos, q)\n    return {"total":len(datos),"resultados":pagina(datos,n,2)}',
  'out and vista(["z","AA","Ba","Ca"],"a",2)==dict(total=3,resultados=["Ca"]) and vista([],"",1)==dict(total=0,resultados=[])','En la página 2 de tres coincidencias se ve solo la tercera y el total sigue siendo 3.',
  'def buscar(ts,q):\n    return [t for t in ts if q.strip().lower() in t.lower()]\n\ndef pagina(datos,n,tam):\n    return datos[(n-1)*tam:n*tam] if n>0 else []\n\n');
project('apps','Validar solicitudes',21442,
  'Una app recibe datos que pueden estar incompletos. Verificá el tipo de un campo antes de tratarlo como texto.',
  'print(isinstance("hola", str))','and evalúa de izquierda a derecha y se detiene en el primer valor falso. Esto evita ejecutar strip sobre None.',
  'Devolvé True solo si el campo titulo del diccionario es texto y contiene al menos un carácter distinto de un espacio.',
  'valida(datos)','valida({"titulo":"Leer"})','Usá get, isinstance y bool(t.strip()).',
  't = datos.get("titulo")\n    return isinstance(t, str) and bool(t.strip())',
  'out=="True" and valida({}) is False and valida({"titulo":3}) is False and valida({"titulo":" "}) is False and valida({"titulo":"x"}) is True','Una clave ausente, un número y un título en blanco deben devolver False.');
project('apps','Respuestas de una API',18506,
  'Simulá la respuesta de un servicio. El código 200 representa éxito y el 404 indica que no se encontró el recurso.',
  'return_code = (200, {"ok": True})\nprint(return_code)','Distinguí una clave ausente de un valor vacío. Una lista vacía puede ser un recurso válido.',
  'Devolvé la tupla (200, valor) si la clave existe en la tabla o (404, None) si falta.',
  'obtener(tabla, clave)','obtener({1: "Leer"}, 1)','Evaluá clave in tabla en lugar de comprobar si el valor es verdadero.',
  'if clave in tabla:\n        return 200, tabla[clave]\n    return 404, None',
  'out and obtener({},1)==(404,None) and obtener({2:[]},2)==(200,[]) and obtener({1:"A"},1)==(200,"A")','Un valor vacío con clave existente devuelve 200.');
project('apps','Servicio de tareas',26619,
  'Un controlador elige qué acción ejecutar y arma una respuesta consistente. Probalo en memoria con la misma lista en varias llamadas.',
  'tareas = []\ntareas.append("Leer")\nprint(len(tareas))','Para devolver una copia de la lista usá tareas.copy(). Así las altas posteriores no cambian una respuesta anterior.',
  'Con acción "crear" y título válido, agregá el título limpio y devolvé (201, título). Con "listar" devolvé (200, copia de tareas). En cualquier otro caso devolvé (400, None).',
  'servicio(tareas, accion, datos)','servicio([], "crear", {"titulo":" Leer "})','Comprobá primero listar. Para crear usá valida antes de guardar y devolver el título.',
  'if accion == "listar":\n        return 200, tareas.copy()\n    if accion == "crear" and valida(datos):\n        t = datos["titulo"].strip()\n        tareas.append(t)\n        return 201, t\n    return 400, None',
  'out and service_test(servicio)','Se prueban altas válidas, datos inválidos, una operación desconocida y que una respuesta anterior se conserve.',
  'def valida(datos):\n    t = datos.get("titulo")\n    return isinstance(t,str) and bool(t.strip())\n\n');

const modules = {
  base: [
    ['Primeros pasos',1,2,3,4],
    ['Decisiones',13,14,5,15],
    ['Colecciones',6,16,8,17],
    ['Bucles y filtros',7,18,19,20],
    ['Funciones y errores',9,21,10,22],
    ['Archivos y objetos',11,23,24,12]
  ],
  auto: [['Archivos y avisos',1,2,3],['Planificación',4,5,6],['Eventos y reintentos',7,8,9]],
  data: [['Limpieza y CSV',1,2,3],['Métricas',4,5,6],['Calidad e informes',7,8,9]],
  apps: [['Modelo de tareas',1,2,3],['Búsqueda y vistas',4,5,6],['Servicio en memoria',7,8,9]]
};
const course = Object.fromEntries(Object.entries(modules).map(([key,groups]) => {
  const items = groups.flatMap(([group,...ids],i) => ids.map((n,j) => ({
    ...lessons.find(l=>l.id===key+n), group, module:i+1, challenge:j===ids.length-1
  })));
  return [key,items.map((l,i)=>({...l,num:i+1}))];
}));

const reviews = {
  base: [
    ['¿Qué muestra print("3" * 2)?', ['6','33','Un error'],1,'Las comillas hacen que 3 sea texto. Multiplicar una cadena por 2 repite su contenido.'],
    ['Si peso vale 2, ¿qué rama se ejecuta primero?', ['if peso <= 2','elif peso <= 5','else'],0,'Aunque ambas comparaciones se cumplen, Python toma la primera rama verdadera.'],
    ['¿Qué tipo elimina nombres repetidos al construirlo?', ['list','tuple','set'],2,'Cada elemento aparece una sola vez en un conjunto. El orden de entrada puede perderse.'],
    ['¿Qué números produce range(1, 6, 2)?', ['1, 3, 5, 6','1, 3, 5','2, 4, 6'],1,'La secuencia parte de 1, avanza de dos en dos y se detiene antes de 6.'],
    ['¿Qué devuelve una función que llega al final después de imprimir un 5 sin usar return?', ['None','5','True'],0,'print escribe en la consola. Al llegar al final de la función sin return, Python devuelve None.'],
    ['¿Dónde debe ir el return que entrega el total de todas las ventas?', ['Dentro del if','Dentro del for','Después del for'],2,'Un return dentro del bucle terminaría la función antes de procesar las ventas restantes.']
  ],
  auto: [
    ['¿Qué orden evita perder un archivo llamado INFORME.CSV con espacios al final?', ['Filtrar y luego limpiar','Limpiar y luego filtrar','Filtrar solo por el nombre'],1,'Normalizá espacios y mayúsculas antes de comparar la extensión.'],
    ['¿Cuántos lotes se necesitan para 7 avisos con un máximo de 3 por lote?', ['2','4','3'],2,'Hay dos lotes de 3 y un último lote de 1.'],
    ['¿Cuándo conviene registrar un aviso como entregado?', ['Al confirmar el éxito','Al leer el id','Antes del primer intento'],0,'Registrar la entrega antes de confirmarla impediría reintentar un aviso fallido.']
  ],
  data: [
    ['¿Qué recibe DictReader para una celda con 12.5 en un CSV convencional?', ['Un entero','Un decimal','Texto'],2,'La lectura estándar devuelve una cadena. Para sumar ese importe primero hay que convertirlo.'],
    ['¿Qué medida cambia menos si el último dato de [1, 2, 5] pasa a 500?', ['Media','Mediana','Máximo'],1,'La mediana sigue siendo 2. La media y el máximo crecen con el valor extremo.'],
    ['Si un pedido aparece dos veces con el mismo id, ¿qué hacés antes de calcular el promedio por pedido?', ['Conservar una fila según una regla','Dividir el promedio por dos','Eliminar todos los montos iguales'],0,'La unidad de análisis es el pedido. Dos pedidos distintos pueden tener el mismo monto.']
  ],
  apps: [
    ['¿Qué pasa si usás el índice -1 en una lista con tareas?', ['Siempre falla','Accede a la última','Accede a la primera'],1,'Python admite índices negativos. Validá ambos extremos si tu interfaz solo acepta posiciones desde cero.'],
    ['¿Qué paso debe ocurrir antes de recortar la página de resultados?', ['Contar páginas vacías','Elegir los primeros dos títulos','Filtrar todas las coincidencias'],2,'Recortar primero podría ocultar coincidencias del resto del catálogo.'],
    ['¿Por qué devolver una copia de la lista de tareas?', ['Para preservar la respuesta anterior ante nuevas altas','Para ordenar las tareas','Para validar el título'],0,'Una copia separa el contenedor de la respuesta de la lista que sigue modificando el servicio.']
  ]
};
