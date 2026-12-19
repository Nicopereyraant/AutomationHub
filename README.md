# AutomationHub

[Abrí AutomationHub](https://nicopereyraant.github.io/AutomationHub/) para elegir entre [Python](./python-lab.html), [n8n](./n8n-lab.html) y [SQL](./sql-lab.html), continuar el recorrido o buscar un nodo en la [cheatsheet](./n8n-cheatsheet.html). Cada curso conserva su propio progreso local en el navegador. Para desarrollo local usá `python -m http.server 4173` y visitá <http://localhost:4173/>.

## SQL Lab

[Entrá al curso de SQL](https://nicopereyraant.github.io/AutomationHub/sql-lab.html). Cada nivel incluye cuatro módulos de cuatro ejercicios y un repaso por módulo. Podés pasar de un nivel a otro desde **Niveles**. Los borradores y el avance se guardan en `automationhub.sql.v1` en el navegador.

| Nivel | Módulos | Caso de negocio |
| --- | --- | --- |
| Inicial | Primeras consultas, filtros de negocio, columnas calculadas y resúmenes de ventas | Informe comercial por canal |
| Intermedio | Relaciones entre tablas, fechas y períodos, subconsultas y conjuntos, modificación de datos | Campaña de reactivación y ajustes de inventario |
| Avanzado | Consultas por etapas, funciones de ventana, indicadores de negocio y proyecto de cierre | Reposición, líderes de ventas e informe mensual para dirección |

Cada ejercicio tiene una explicación, ejemplo ejecutable, consigna, pista, solución y enlace en español. Los videos incluyen capítulos de [MoureDev](https://github.com/mouredev/hello-sql) y material sobre [fechas](https://www.youtube.com/watch?v=K5WLDlpHA-Y), [subconsultas](https://www.youtube.com/watch?v=H7EAoryo10I), [CTE](https://www.youtube.com/watch?v=elynYYqyU2Q) y [ventanas](https://www.youtube.com/watch?v=ogrXs3C-iuY). Los ejemplos del editor usan la sintaxis de SQLite. Consultá las referencias de [SELECT](https://www.sqlite.org/lang_select.html), [WITH](https://www.sqlite.org/lang_with.html) y [funciones de ventana](https://www.sqlite.org/windowfunctions.html).

**Ver tablas** muestra la tienda ficticia y permite descargar su esquema y datos. En **Playground** podés escribir varias sentencias y descargar la consulta. Usá Ctrl + Enter para ejecutar. En cada ejecución el navegador crea una copia temporal de la tienda con [sql.js](https://github.com/sql-js/sql.js) 1.13.0, que descarga desde jsDelivr al iniciar el motor. El límite es de seis segundos y 200 filas por resultado. La corrección compara los resultados con una solución de referencia en dos conjuntos de datos. Respeta los duplicados y solo exige el orden de las filas cuando la consigna lo pide. Para las escrituras comprueba el estado final de las tablas. Es una ayuda de práctica y no califica el rendimiento de una consulta.

## Curso de n8n

Ocho módulos con tres ejercicios por módulo y una pregunta de repaso. Cada ejercicio trae teoría, un ejemplo, datos ficticios, un simulador, pista y solución. El simulador reproduce la lógica del caso en JavaScript dentro del navegador. No ejecuta una instancia de n8n, no acepta expresiones arbitrarias ni se conecta con cuentas o servicios externos.

| Nivel | Módulo | Práctica para llevar a n8n |
| --- | --- | --- |
| Inicial | Primeros pasos | Preparar pedidos |
| Inicial | Datos y expresiones | Reunir contactos |
| Inicial | Decisiones y ramas | Derivar consultas |
| Intermedio | Webhooks y API | Preparar una respuesta |
| Intermedio | Ventas y planillas | Distinguir altas y actualizaciones |
| Intermedio | Reportes y control | Conciliar un cierre |
| Avanzado | Errores y recuperación | Evaluar una pausa por límite de solicitudes |
| Avanzado | Volumen y subflujos | Retomar una página desde el último cursor confirmado |

- **Plantilla para n8n** ofrece un JSON por módulo, con inicio manual, un nodo Code que entrega datos de ejemplo y una nota con la consigna. Importalo en un workflow nuevo para practicar. Las plantillas requieren una instancia de n8n y los nodos indicados. No contienen credenciales ni dejan flujos activos.
- Los enlaces abren un recurso en español y una clase del [canal oficial de n8n](https://www.youtube.com/@n8n-io) en inglés por módulo. Se indica cómo activar los subtítulos si están disponibles. El audio y los subtítulos dependen de YouTube. Los videos no se descargan ni se redistribuyen.
- Referencias para profundizar en [estructura de datos](https://docs.n8n.io/data/data-structure/), [combinación de entradas](https://docs.n8n.io/flow-logic/merging/), [bucles](https://docs.n8n.io/flow-logic/looping/), [errores](https://docs.n8n.io/flow-logic/error-handling/) e [importación](https://docs.n8n.io/workflows/export-import/).
- El temario está en `n8n/course.js` y el simulador en `n8n/lab.js`. El progreso se guarda bajo `automationhub.n8n.course.v1`. La biblioteca original conserva por separado favoritos, desafíos e historial. Si se bloquea el almacenamiento, se puede practicar durante la sesión.
- El enlace del logotipo vuelve al inicio. Las páginas de curso usan recursos compartidos en `hub-art.js` y `python/lab.css`.

## Python Lab

Los 24 ejercicios de fundamentos se distribuyen en seis módulos. Cada módulo incluye ejemplos editables, un desafío integrador y una pregunta de repaso con explicación. Las pistas y soluciones son opcionales. Al terminar la base aparece el selector de rutas. Desde **Rutas** también podés explorar los tres recorridos en cualquier momento.

| Ruta | Módulos | Ejercicios |
| --- | --- | ---: |
| Fundamentos | Primeros pasos, decisiones, colecciones, bucles, funciones y errores, archivos y objetos | 24 |
| Automatización | Archivos y avisos, planificación de lotes, eventos y reintentos simulados | 9 |
| Análisis de datos | CSV, métricas, control de calidad e informes | 9 |
| Desarrollo de apps | Modelo de tareas, búsqueda y paginación, servicio en memoria | 9 |

- Usá **Ejecutar** o Ctrl + Enter. Para `input()`, cargá una línea por respuesta en Entrada. Esc sale de la ampliación o permite mover el foco fuera del editor. Los ejemplos se abren en un espacio temporal. El Playground libre conserva su propio borrador y permite descargar un archivo .py.
- [Pyodide 0.27.7](https://pyodide.org/en/0.27.7/usage/webworker.html) se descarga desde jsDelivr al ejecutar. Necesitás internet para la primera carga. El código se ejecuta en un Web Worker con un límite de seis segundos después de la carga. Cada intento recibe variables nuevas. Los archivos virtuales pueden durar hasta que se reinicie el intérprete. Usá código de confianza y datos de práctica. El worker permite interrumpir el cálculo y no constituye un entorno de seguridad para código ajeno.
- Progreso y borradores se guardan localmente bajo `automationhub.python.v1`, por navegador y origen. El modo sin almacenamiento funciona en memoria. Las respuestas de repaso son de autoevaluación y no afectan el progreso. Las comprobaciones didácticas incluyen salidas, estados o casos adicionales, según la consigna.
- Las explicaciones y los ejercicios son originales. Los enlaces opcionales abren clases relacionadas en YouTube según el [índice del autor, Brais Moure](https://github.com/mouredev/Hello-Python#clases-en-vídeo). No se alojan copias de los videos.
- El temario vive en `python/course.js`. Los identificadores guardados dependen del orden de alta de cada ejercicio en su ruta. Para agregar contenido, añadilo al final y ordenalo en `modules`. Mantené la carpeta `python/` junto a `python-lab.html`.

## Biblioteca de n8n

La [cheatsheet](./n8n-cheatsheet.html) reúne 53 nodos. Buscá por nombre, descripción u operación, filtrá por categoría y guardá tus favoritos. El atajo `/` enfoca el buscador. Cada ficha explica el nodo, sus operaciones y consejos de uso.

## Prácticas del curso de n8n

Desde el [curso](./n8n-lab.html) se accede al [laboratorio](./n8n-practica.html#lab), los [desafíos](./n8n-practica.html#quiz) y los [casos](./n8n-practica.html#examples). Los enlaces antiguos a esas actividades siguen funcionando.

- Laboratorio con una misión guiada: elegí el nodo, configurá el IF, anticipá una rama y verificá el resultado. Descargá el workflow inicial para repetir el caso en n8n. El modo libre permite explorar con tus propios datos. Ambos modos muestran JSON y configuración en un panel desplegable.
- Cuestionario de 30 desafíos, diez por nivel (bajo, intermedio y alto). El puntaje y las explicaciones aparecen al entregar cada bloque. Podés revisar o repetir un nivel.
- Nueve ejemplos de flujos básicos y necesidades de negocio, con iconos SVG, configuración, entradas y salidas ilustrativas, ejercicios y guías descargables en Markdown.
- Reporte mensual con escenarios interactivos: buscar/crear año y mes, reutilizar/copiar el reporte desde una plantilla, fijar IDs, consultar BigQuery o SQL, anexar y conciliar antes del email.
- Patrón de paginación con subworkflows y estimador de lotes por bytes y tiempo del padre.

## Abrir la página

La navegación de las seis páginas se comparte en `navigation.js` y `navigation.css`. Conservá los archivos y las subcarpetas juntos. Podés servir la raíz sin compilación.

```sh
python3 -m http.server 4173
```

Después visitá <http://localhost:4173/n8n-cheatsheet.html>.

La ruta publicada en GitHub Pages se conserva: <https://nicopereyraant.github.io/AutomationHub/n8n-cheatsheet.html>. Los cambios se publican al integrarse en la rama que sirve GitHub Pages.

El laboratorio simula una transformación y un IF en el navegador. La descarga de la misión contiene Manual Trigger y un nodo que genera datos de prueba. Importala y agregá el IF para completar el ejercicio en n8n. Los ejemplos de negocio son guías con datos ficticios: no ejecutan acciones en servicios externos ni son workflows JSON importables. El caso de leads permite llevar los datos al laboratorio.

Los iconos y las fichas de los nodos se comparten en `n8n/catalog.js`. No requieren llamadas a imágenes externas. La atribución, adaptaciones y licencia de origen figuran también en [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

Favoritos, nodos aprendidos, desafíos resueltos y el intento actual de cada nivel se guardan en `localStorage` bajo `automationhub.n8n.learning.v1`. Son locales a cada navegador y origen. Si el almacenamiento está bloqueado, se informa y la sesión sigue funcionando en memoria. La biblioteca permite borrar favoritos y marcas. La página de práctica permite borrar los resultados de los desafíos por separado. Ambas acciones requieren confirmación y conservan el avance del curso.

## Verificar cambios

Requiere Node.js 20 o posterior. Las dependencias siguientes son solo para las pruebas:

```sh
npm ci
npx playwright install chromium
npm test
```

Si ya tenés Chromium instalado, podés usar `CHROMIUM_PATH=/ruta/a/chromium npm test`.

La prueba del hub verifica las 24 prácticas, los ocho repasos y el contenido de las plantillas, además del cambio de curso, la persistencia, la búsqueda, los enlaces a nodos y casos y cinco anchos de pantalla. La importación en una instancia externa queda fuera de las pruebas.

La prueba de SQL ejecuta los 48 ejemplos, consultas iniciales y soluciones. Comprueba los 12 repasos, el aislamiento de la tienda, los datos alternativos, los borradores y cinco anchos de pantalla. Usa la copia local de sql.js salvo que se indique `TEST_CDN=1`.

La prueba de Python usa la distribución local de Pyodide para ejecutar los 51 ejemplos, programas iniciales y soluciones en Chromium. También comprueba el repaso de los módulos, los borradores, la navegación, la cancelación y cinco anchos de pantalla. Con `TEST_CDN=1` usa la descarga real desde jsDelivr.

La prueba de n8n levanta un servidor temporal y verifica catálogo, búsqueda, filtros, teclado y modal, persistencia, validación y ramas del laboratorio, la misión, su descarga, los 30 desafíos y su corrección por nivel, borrado con confirmación, almacenamiento bloqueado o corrupto, los nueve casos de negocio y sus descargas, los escenarios de creación/reutilización y conciliación mensual, contratos pequeños de subworkflows, estimación de payload/tiempo, unicidad de IDs SVG y las cuatro vistas a 320, 375, 768 y 1440 píxeles.

## Contenido

El catálogo original se conserva con correcciones puntuales en Manual Trigger, Code, Respond to Webhook y Read/Write Files. No es una auditoría exhaustiva de cada integración. Las operaciones disponibles dependen de la versión del nodo y del servicio; los ejercicios y los ejemplos incluyen enlaces a la documentación oficial para continuar practicando en n8n.

## Criterios de los ejemplos con volumen

- Paginar en la fuente. Partir en lotes después de descargar todo no reduce la carga inicial. En el nodo BigQuery, maxResults controla cada página, no necesariamente el total devuelto.
- Pasar al hijo IDs, período y cursor; devolver un recibo pequeño y el siguiente cursor. No acumular todos los datos en el padre.
- Un padre que espera sus hijos puede exceder su presupuesto total. Acotar reintentos/concurrencia y persistir checkpoints para reanudar desde otra ejecución cuando haga falta.
- Search → Create, Append y email no son transacciones idempotentes. Serializar ejecuciones por período y conciliar escrituras o envíos ambiguos antes de repetir.
- El estimador es orientativo: no conoce la memoria, cuotas ni límites de tu instancia o de cada servicio. Considerar tamaño JSON, copias en memoria, latencia y reintentos.
