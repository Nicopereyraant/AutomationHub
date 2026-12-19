"use strict";
const quizLevels = [
  {
    id: "low",
    name: "Bajo",
    description: "Nodos, items y expresiones",
    questions: [
      {
        id: "items",
        topic: "Datos",
        q: "Un nodo recibe 3 items. ¿Qué representa $json.email en una expresión?",
        options: [
          "Los emails de todos los items juntos.",
          "El email del item que se está procesando.",
          "Siempre el email del primer item.",
        ],
        answer: 1,
        why: "$json accede al JSON del item actual. Para trabajar con todos los items en Code podés usar $input.all().",
        node: "Code",
        doc: "https://docs.n8n.io/data/data-structure/",
      },
      {
        id: "trigger-manual",
        topic: "Triggers",
        q: "Querés armar y probar un flujo que se ejecute solo cuando hacés clic en Execute Workflow. ¿Cuál es el primer nodo adecuado?",
        options: [
          "Schedule Trigger con el workflow publicado.",
          "Manual Trigger.",
          "Respond to Webhook sin Webhook.",
        ],
        answer: 1,
        why: "Manual Trigger inicia una ejecución desde el editor. Schedule Trigger espera el horario programado en un workflow publicado.",
        node: "Manual Trigger",
        doc: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.manualworkflowtrigger/",
      },
      {
        id: "if",
        topic: "Flujo",
        q: "Querés separar leads con score ≥ 70 y conservar también los demás. ¿Qué nodo elegís?",
        options: [
          "IF: una salida true y otra false.",
          "Filter: devuelve las dos ramas.",
          "Aggregate: separa los puntajes.",
        ],
        answer: 0,
        why: "IF separa los items según una condición. Filter conserva solo los que la cumplen; no genera una segunda salida para los descartados.",
        node: "IF",
        doc: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.if/",
      },
      {
        id: "filter-output",
        topic: "Flujo",
        q: "Filter recibe cuatro pedidos. Dos tienen total > 100 y dos tienen total ≤ 100. Configurás el filtro como total > 100. ¿Cuántos items recibe el siguiente nodo?",
        options: [
          "Cuatro con un campo nuevo que indica si pasan.",
          "Dos, los que tienen total ≤ 100.",
          "Dos, los que tienen total > 100.",
        ],
        answer: 2,
        why: "Filter deja pasar únicamente los items que cumplen su condición. Para separar los cuatro items en dos salidas usarías IF.",
        node: "Filter",
        doc: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.filter/",
      },
      {
        id: "email",
        topic: "Expresiones",
        q: 'email contiene " ANA@EJEMPLO.COM ". ¿Qué expresión lo convierte en "ana@ejemplo.com"?',
        options: [
          "{{ $json.email.toUpperCase() }}",
          "{{ $json.email.length }}",
          "{{ $json.email.trim().toLowerCase() }}",
        ],
        answer: 2,
        why: "trim() quita espacios al principio y al final; toLowerCase() convierte a minúsculas. Si el campo puede faltar, necesitás un valor alternativo o una validación.",
        node: "Set / Edit Fields",
        doc: "https://docs.n8n.io/code/expressions/",
      },
      {
        id: "webhook",
        topic: "Triggers",
        q: "Un servicio externo debe iniciar tu workflow al recibir un formulario. ¿Cuál es el punto de entrada adecuado?",
        options: [
          "Schedule Trigger cada segundo.",
          "Webhook con el método y la autenticación adecuados.",
          "Respond to Webhook como primer nodo.",
        ],
        answer: 1,
        why: "Webhook recibe la petición entrante e inicia el flujo. Respond to Webhook personaliza la respuesta de un flujo que ya comenzó.",
        node: "Webhook",
        doc: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/",
      },
      {
        id: "set-fields",
        topic: "Datos",
        q: "Un item tiene nombre, email y ciudad. En Edit Fields asignás solo email y activás Keep Only Set Fields. ¿Qué sale?",
        options: [
          "Un item con email solamente.",
          "Un item con nombre, email y ciudad.",
          "Un item por cada campo de entrada.",
        ],
        answer: 0,
        why: "Keep Only Set Fields conserva los campos asignados en ese nodo. Para retener nombre y ciudad, incluí los campos originales en la salida.",
        node: "Set / Edit Fields",
        doc: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.set/",
      },
      {
        id: "split",
        topic: "Datos",
        q: "Un solo item contiene un array de 20 productos. Necesitás un item por producto. ¿Qué usás?",
        options: [
          "Split Out sobre el campo del array.",
          "Aggregate sobre todos los items.",
          "Wait durante 20 segundos.",
        ],
        answer: 0,
        why: "Split Out convierte los elementos de un array en items separados. Aggregate hace el recorrido inverso cuando agrupa varios items.",
        node: "Split Out",
        doc: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.splitout/",
      },
      {
        id: "switch-routes",
        topic: "Flujo",
        q: "Un pedido puede estar pendiente, pagado o cancelado. Querés una salida por estado con reglas explícitas en un solo nodo. ¿Qué elegís?",
        options: [
          "Merge con un input por estado.",
          "Switch con tres reglas.",
          "IF con sus dos salidas estándar.",
        ],
        answer: 1,
        why: "Switch admite varias salidas según reglas. IF tiene dos salidas estándar y Merge combina entradas.",
        node: "Switch",
        doc: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.switch/",
      },
      {
        id: "credentials",
        topic: "APIs",
        q: "Vas a llamar una API que requiere una clave. ¿Dónde la configurás?",
        options: [
          "En un campo de texto que después compartís en el workflow.",
          "En el nombre del nodo para encontrarla fácil.",
          "En una credencial de n8n adecuada para esa API.",
        ],
        answer: 2,
        why: "Las credenciales separan los datos de acceso de la lógica del flujo. Evitá incluir claves en ejemplos, capturas o JSON que compartas.",
        node: "HTTP Request",
        doc: "https://docs.n8n.io/credentials/",
      },
    ],
  },
  {
    id: "mid",
    name: "Intermedio",
    description: "Datos, ramas y ejecuciones",
    questions: [
      {
        id: "empty",
        topic: "Validación",
        q: 'Un email puede ser null o no existir. ¿Qué hace {{ ($json.email ?? "").trim().toLowerCase() }}?',
        options: [
          "Inventa un email válido.",
          "Elimina automáticamente el item.",
          "Usa texto vacío si falta el email y luego normaliza el texto.",
        ],
        answer: 2,
        why: "?? usa el valor alternativo para null o undefined. Evita ese error al llamar trim(), pero no valida que el email tenga un formato correcto ni cubre otros tipos de datos.",
        node: "Set / Edit Fields",
        doc: "https://docs.n8n.io/code/expressions/",
      },
      {
        id: "if-equality",
        topic: "Flujo",
        q: "El IF numérico usa score > 70. Entran valores 69, 70 y 71. ¿Qué valores van a false?",
        options: ["69 y 70.", "Solo 69.", "Solo 70."],
        answer: 0,
        why: "El operador > excluye el valor igual al umbral. Con ≥, solo 69 quedaría en false.",
        node: "IF",
        doc: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.if/",
      },
      {
        id: "pagination",
        topic: "APIs",
        q: "Una API devuelve 100 resultados y un cursor para la página siguiente. Necesitás todos los registros. ¿Qué falta?",
        options: [
          "Aumentar el tiempo de espera.",
          "Configurar paginación siguiendo el cursor hasta el final.",
          "Ejecutar una sola petición GET.",
        ],
        answer: 1,
        why: "Una respuesta exitosa no significa que recibiste todos los datos. La paginación debe seguir el mecanismo de la API y tener una condición de finalización.",
        node: "HTTP Request",
        doc: "https://docs.n8n.io/code/cookbook/http-node/pagination/",
      },
      {
        id: "merge-by-key",
        topic: "Datos",
        q: "Tenés clientes {id: 12}, {id: 7} y pedidos {clienteId: 7}, {clienteId: 12}. Querés unir cada registro con el ID correspondiente. ¿Qué modo de Merge usarías?",
        options: [
          "Append, porque ambos inputs tienen la misma cantidad de items.",
          "Combine by Position, porque une por el orden de entrada.",
          "Combine by Matching Fields, usando id y clienteId.",
        ],
        answer: 2,
        why: "La posición no representa la identidad del cliente. Matching Fields relaciona por valores y evita cruzar registros solo porque llegaron en el mismo índice.",
        node: "Merge",
        doc: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.merge/",
      },
      {
        id: "webhook-post-body",
        topic: "Triggers",
        q: 'Tu Webhook recibe un POST JSON cuya salida tiene body: { email: "ana@example.com" }. ¿Cómo leés el campo en el nodo siguiente?',
        options: [
          "{{ $json.email }}",
          "{{ $json.body.email }}",
          "{{ $json.query.email }}",
        ],
        answer: 1,
        why: "La ruta de la expresión debe seguir la estructura observada en el item. En este ejemplo email está dentro de body.",
        node: "Webhook",
        doc: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/",
      },
      {
        id: "errors",
        topic: "Producción",
        q: "Querés centralizar las alertas de workflows que fallan automáticamente. ¿Qué configurás?",
        options: [
          "Un workflow con Error Trigger asignado como error workflow.",
          "Un Manual Trigger en cada workflow.",
          "Un nodo que ignore todos los errores.",
        ],
        answer: 0,
        why: "Un error workflow permite centralizar el manejo de fallos. Probalo con ejecuciones automáticas: Error Trigger no se dispara por una ejecución manual de prueba.",
        node: "Error Trigger",
        doc: "https://docs.n8n.io/flow-logic/error-handling/",
      },
      {
        id: "edit-missing-score",
        topic: "Datos",
        q: "Edit Fields usa {{ $json.score ?? 0 }}. Recibe tres items con score 0, score null y score 42. ¿Qué puntajes devuelve en ese orden?",
        options: ["0, 0, 42.", "null, 0, 42.", "0, null, 42."],
        answer: 0,
        why: "?? usa el valor alternativo para null o undefined. El 0 se conserva como valor válido.",
        node: "Set / Edit Fields",
        doc: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.set/",
      },
      {
        id: "log-after-loop",
        topic: "Flujo",
        q: "Loop Over Items procesa 12 items en lotes de 4. Querés enviar un único resumen después de procesar todo. ¿En qué salida conectás el resumen?",
        options: [
          "En loop, después del nodo que trabaja cada lote.",
          "En loop, antes del nodo que trabaja cada lote.",
          "En done, agregando primero los datos en un solo item para el resumen.",
        ],
        answer: 2,
        why: "loop se ejecuta por lote. done se activa al terminar y puede entregar varios items. Agregarlos en uno evita que un nodo posterior envíe un mensaje por item.",
        node: "Loop Over Items",
        doc: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.splitinbatches/",
      },
      {
        id: "schedule-timezone",
        topic: "Triggers",
        q: "El reporte debe salir todos los días a las 09:00 de Buenos Aires. La instancia está en UTC. ¿Qué revisarías primero?",
        options: [
          "La zona horaria del workflow y su horario publicado.",
          "El orden de conexiones entre Schedule Trigger y Edit Fields.",
          "La zona horaria de la computadora desde la que abrís n8n.",
        ],
        answer: 0,
        why: "Schedule Trigger usa la zona del workflow, o la de la instancia si el workflow no tiene una propia. La computadora del navegador no controla la ejecución programada.",
        node: "Schedule Trigger",
        doc: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.scheduletrigger/",
      },
      {
        id: "code-all-items",
        topic: "Datos",
        q: "Un Code recibe 8 items. Querés sumar todos sus importes y devolver un único item con el total. ¿Cómo lo configurarías?",
        options: [
          "Run Once for Each Item y sumar $json.importe dentro de cada ejecución.",
          "Run Once for All Items, leer $input.all() y devolver un item de resumen.",
          "Run Once for All Items y devolver los ocho items sin agrupar.",
        ],
        answer: 1,
        why: "El modo All Items permite calcular un total sobre la colección completa. La forma de la salida también importa: devolvé un array con un solo item de resumen.",
        node: "Code",
        doc: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.code/",
      },
    ],
  },
  {
    id: "high",
    name: "Alto",
    description: "Volumen, errores y recuperación",
    questions: [
      {
        id: "idempotency",
        topic: "Producción",
        q: "Tu webhook recibe dos veces el mismo evento de pago. ¿Cómo evitás procesarlo dos veces?",
        options: [
          "Usando un nombre distinto para cada nodo.",
          "Guardando el ID del evento con unicidad y verificando si ya fue procesado.",
          "Añadiendo un Wait de cinco segundos.",
        ],
        answer: 1,
        why: "Diseñá el flujo para que repetir un evento no duplique efectos. Una restricción única y un registro persistente del estado ayudan incluso con llamadas concurrentes; una espera no evita duplicados.",
        node: "Webhook",
        doc: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.webhook/",
      },
      {
        id: "paging-before-batch",
        topic: "Volumen",
        q: "Una consulta trae un millón de filas en el primer nodo. Agregás Loop Over Items de 500 filas después. ¿Qué problema sigue presente?",
        options: [
          "El primer nodo todavía tiene que recibir el millón de filas.",
          "El nodo SQL devuelve 500 filas a partir del momento en que conectás el loop.",
          "El loop deja de emitir la salida done por tener más de un lote.",
        ],
        answer: 0,
        why: "El loop divide los items que ya llegaron. Aplicá filtros y paginación en la fuente para acotar la lectura inicial, además del procesamiento posterior.",
        node: "Loop Over Items",
        doc: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.splitinbatches/",
      },
      {
        id: "write-timeout",
        topic: "Confiabilidad",
        q: "Google Sheets devuelve timeout al ejecutar Append Row. No tenés confirmación de si se añadió la fila. ¿Cómo reintentás?",
        options: [
          "Reenviás Append de inmediato porque el timeout garantiza que no se escribió.",
          "Cambiás el ID del pedido antes de volver a escribir.",
          "Buscás la clave única del pedido en destino y conciliás antes de repetir el Append.",
        ],
        answer: 2,
        why: "El cliente puede haber perdido la respuesta después de que el servicio escribió. Una clave estable permite verificar la operación y evitar filas duplicadas.",
        node: "Google Sheets",
        doc: "https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.googlesheets/",
      },
      {
        id: "parent-time-budget",
        topic: "Subworkflows",
        q: "El workflow padre espera 40 subworkflows en serie. Cada hijo demora 8 segundos. El padre tiene un presupuesto total de 300 segundos. ¿Qué esperás?",
        options: [
          "Cabe en el presupuesto porque cada hijo usa menos de 300 segundos.",
          "El trabajo suma al menos 320 segundos. Hay que reducir trabajo por ejecución o reanudar desde un checkpoint.",
          "El padre termina al primer hijo porque se usa una ejecución por lote.",
        ],
        answer: 1,
        why: "Esperar cada hijo consume tiempo dentro del presupuesto del padre. El cálculo base es 40 × 8 = 320 segundos, antes de pausas, reintentos y coordinación.",
        node: "Execute Workflow",
        doc: "https://docs.n8n.io/flow-logic/subworkflows/",
      },
      {
        id: "drive-create-race",
        topic: "Concurrencia",
        q: "Dos ejecuciones buscan al mismo tiempo la carpeta de octubre. Ambas reciben cero coincidencias. ¿Qué riesgo hay y cómo lo reducís?",
        options: [
          "Pueden crear dos carpetas. Serializá la búsqueda y creación por proceso y período, o usá un bloqueo persistente.",
          "Drive conserva solo una carpeta porque el nombre actúa como clave única.",
          "El riesgo desaparece si cada ejecución llama a su propio nodo IF.",
        ],
        answer: 0,
        why: "La búsqueda y la creación son operaciones separadas. Dos ejecuciones pueden tomar la misma decisión con el mismo estado. El control debe cubrir el tramo completo.",
        node: "Google Drive",
        doc: "https://docs.n8n.io/integrations/builtin/app-nodes/n8n-nodes-base.googledrive/",
      },
      {
        id: "cursor-complete",
        topic: "Volumen",
        q: "Una respuesta de BigQuery tiene jobComplete: true, 12 filas y pageToken. Pediste hasta 100 filas por página. ¿Podés cerrar el proceso?",
        options: [
          "Sí, porque jobComplete indica que ya consumiste todas las páginas.",
          "Sí, porque la página tiene menos de 100 filas.",
          "Todavía falta seguir pageToken. jobComplete indica que terminó la consulta, no que ya recorriste todos sus resultados.",
        ],
        answer: 2,
        why: "El cursor indica que hay otra página, incluso si la respuesta trae menos filas de las solicitadas. Verificá cada página antes de marcar el reporte como completo.",
        node: "Google BigQuery",
        doc: "https://cloud.google.com/bigquery/docs/paging-results",
      },
      {
        id: "retry-rate-limit",
        topic: "Confiabilidad",
        q: "Una API devuelve 429 y da Retry-After. Varias ejecuciones comparten la misma cuota. ¿Cuál es la reacción más razonable?",
        options: [
          "Reintentar todos los pedidos inmediatamente para mantener el tiempo.",
          "Reducir concurrencia, respetar Retry-After y acotar los reintentos.",
          "Aumentar la concurrencia mientras cada petición tarda menos.",
        ],
        answer: 1,
        why: "429 indica que se alcanzó una cuota de solicitudes. Espaciar los intentos y limitar cuántos se ejecutan juntos reduce la presión sobre la API.",
        node: "HTTP Request",
        doc: "https://docs.n8n.io/integrations/builtin/rate-limits/",
      },
      {
        id: "checkpoint-order",
        topic: "Confiabilidad",
        q: "Un subworkflow guarda el cursor de la página siguiente antes de escribir la página actual. Se cae justo entre ambas operaciones. ¿Qué pasa al reanudar?",
        options: [
          "Puede saltar filas. El cursor debe avanzar después de verificar la escritura de la página y registrar su estado.",
          "El cursor queda automáticamente vinculado a la escritura de Sheets.",
          "La API reenvía la página anterior porque el padre todavía no terminó.",
        ],
        answer: 0,
        why: "El cursor indica desde dónde seguís. Si se guarda por adelantado, al retomar podés omitir una página pendiente. Registrá la escritura por una clave estable y conciliá antes de avanzar.",
        node: "Execute Workflow",
        doc: "https://docs.n8n.io/flow-logic/subworkflows/",
      },
      {
        id: "parallel-handoff",
        topic: "Subworkflows",
        q: "El padre usa Execute Sub-workflow sin esperar a los hijos. Ya lanzó diez lotes. ¿Cuándo conviene enviar el correo de éxito?",
        options: [
          "Al terminar el nodo que lanzó todos los lotes.",
          "Apenas uno de los hijos confirme escritura.",
          "Cuando un coordinador comprueba todos los resultados confirmados del run y que no quedan lotes pendientes.",
        ],
        answer: 2,
        why: "Lanzar una ejecución indica que se programó el trabajo. Para informar éxito necesitás verificar la finalización y la escritura de cada lote.",
        node: "Execute Workflow",
        doc: "https://docs.n8n.io/flow-logic/subworkflows/",
      },
      {
        id: "count-vs-ids",
        topic: "Validación",
        q: "El reporte esperaba las filas con claves A, B y C. Leés tres filas, con claves A, A y C. ¿Por qué falla la verificación?",
        options: [
          "Solo fallaría si el total de importes fuera distinto.",
          "Hay un duplicado y falta B, aunque la cantidad coincida.",
          "El problema se resuelve ordenando las filas antes de contar.",
        ],
        answer: 1,
        why: "Conciliá claves y duplicados además de cantidad y totales. El conteo por sí solo no distingue una fila faltante de una duplicada.",
        node: "Remove Duplicates",
        doc: "https://docs.n8n.io/integrations/builtin/core-nodes/n8n-nodes-base.removeduplicates/",
      },
    ],
  },
];
const questions = quizLevels.flatMap((level) => level.questions);
const businessExamples = [
  {
    id: "pedidos",
    area: "fundamentos",
    level: "Primer flujo",
    title: "Separar pedidos por importe",
    need: "Un comercio quiere priorizar los pedidos de 10.000 o más sin perder los demás.",
    result:
      "Dos pedidos salen por true y uno por false. Todavía no se llama a ningún servicio.",
    pattern: "Iniciar → preparar → separar items → decidir",
    requires: [
      "No necesitás credenciales. Creá un workflow nuevo para practicar.",
    ],
    steps: [
      {
        node: "Manual Trigger",
        title: "Iniciar a mano",
        why: "Arrancá la prueba cuando vos lo decidas.",
        setup: [
          "Agregá Manual Trigger y ejecutá el workflow desde el editor.",
          "El trigger inicia el flujo; los pedidos se preparan en el siguiente paso.",
        ],
        input: [],
        output: [
          {
            json: {},
          },
        ],
        outputLabel: "Salida esperada del paso",
      },
      {
        node: "Set / Edit Fields",
        title: "Preparar los pedidos",
        why: "Creamos un item con un array de pedidos, sin escribir código.",
        setup: [
          "Elegí el modo JSON Output y pegá el JSON del ejemplo de esta guía.",
          "El resultado todavía es un solo item: pedidos es una lista dentro de ese item.",
        ],
        input: [
          {
            json: {},
          },
        ],
        output: [
          {
            json: {
              pedidos: [
                {
                  id: "P-101",
                  importe: 15000,
                },
                {
                  id: "P-102",
                  importe: 4000,
                },
                {
                  id: "P-103",
                  importe: 10000,
                },
              ],
            },
          },
        ],
        outputLabel: "Salida esperada del paso",
      },
      {
        node: "Split Out",
        title: "Crear un item por pedido",
        why: "IF necesita evaluar cada pedido como un item separado.",
        setup: [
          "Field to Split Out: pedidos. Include: No Other Fields.",
          "En Options, configurá Destination Field Name como pedido. Cada item tendrá un objeto pedido con id e importe.",
        ],
        input: [
          {
            json: {
              pedidos: [
                {
                  id: "P-101",
                  importe: 15000,
                },
                {
                  id: "P-102",
                  importe: 4000,
                },
                {
                  id: "P-103",
                  importe: 10000,
                },
              ],
            },
          },
        ],
        output: [
          {
            json: {
              pedido: {
                id: "P-101",
                importe: 15000,
              },
            },
          },
          {
            json: {
              pedido: {
                id: "P-102",
                importe: 4000,
              },
            },
          },
          {
            json: {
              pedido: {
                id: "P-103",
                importe: 10000,
              },
            },
          },
        ],
        outputLabel: "Salida esperada del paso",
      },
      {
        node: "IF",
        title: "Separar por importe",
        why: "Cada pedido se compara individualmente contra el mismo mínimo.",
        setup: [
          "Valor izquierdo: {{ $json.pedido.importe }}. Tipo: Number.",
          "Operación: is greater than or equal to. Valor derecho: 10000.",
        ],
        input: [
          {
            json: {
              pedido: {
                id: "P-101",
                importe: 15000,
              },
            },
          },
          {
            json: {
              pedido: {
                id: "P-102",
                importe: 4000,
              },
            },
          },
          {
            json: {
              pedido: {
                id: "P-103",
                importe: 10000,
              },
            },
          },
        ],
        output: {
          true: [
            {
              json: {
                pedido: {
                  id: "P-101",
                  importe: 15000,
                },
              },
            },
            {
              json: {
                pedido: {
                  id: "P-103",
                  importe: 10000,
                },
              },
            },
          ],
          false: [
            {
              json: {
                pedido: {
                  id: "P-102",
                  importe: 4000,
                },
              },
            },
          ],
        },
        outputLabel: "Salidas true y false (vista didáctica)",
        branch:
          "IF tiene dos salidas. Conectá true al procesamiento prioritario y false al procesamiento normal; esta guía termina en la decisión.",
      },
    ],
    exercise:
      "¿A qué rama va un pedido cuyo importe es exactamente 10.000?",
    answer:
      "A true, porque la comparación incluye la igualdad. Si cambiás a “is greater than”, ese mismo pedido irá a false.",
    production:
      "Antes de conectar una tienda, probá importe 0, datos ausentes y números que llegan como texto. Este ejemplo usa únicamente números.",
    snippet:
      '{\n  "pedidos": [\n    {\n      "id": "P-101",\n      "importe": 15000\n    },\n    {\n      "id": "P-102",\n      "importe": 4000\n    },\n    {\n      "id": "P-103",\n      "importe": 10000\n    }\n  ]\n}',
    snippetLabel: "JSON para pegar en Edit Fields → JSON Output",
  },
  {
    id: "leads",
    area: "ventas",
    level: "Básico",
    title: "Captar y calificar un lead",
    need: "Un equipo comercial recibe formularios y quiere guardar los contactos con puntaje alto.",
    result:
      "El contacto se normaliza y, si su score es 70 o más, se agrega a una planilla.",
    pattern: "Recibir → normalizar → calificar → registrar",
    requires: [
      "Credencial de Google Sheets y una hoja con columnas name, email y score.",
      "Una fuente de formularios que envíe JSON por POST al Webhook.",
    ],
    steps: [
      {
        node: "Webhook",
        title: "Recibir el formulario",
        why: "Un evento externo inicia el flujo sin consultar periódicamente el formulario.",
        setup: [
          "Elegí POST y enviá un body JSON con name, email y score.",
          "Usá la URL de prueba mientras escuchás un evento de prueba. Para automatizar, publicá el workflow y usá la URL de producción.",
        ],
        input: {
          name: "Ana",
          email: " ANA@CLIENTE.EXAMPLE ",
          score: 85,
        },
        output: [
          {
            json: {
              body: {
                name: "Ana",
                email: " ANA@CLIENTE.EXAMPLE ",
                score: 85,
              },
            },
          },
        ],
        outputLabel: "Campos relevantes de la salida del Webhook",
      },
      {
        node: "Set / Edit Fields",
        title: "Normalizar los campos",
        why: "El body del Webhook pasa a un contacto con campos en la raíz del item.",
        setup: [
          "Modo Manual Mapping. Creá name = {{ $json.body.name }}.",
          'Creá email = {{ ($json.body.email ?? "").trim().toLowerCase() }}.',
          "Creá score = {{ $json.body.score }} como Number. Conservá solo estos campos. Este ejemplo recibe email de tipo texto y score numérico.",
        ],
        input: [
          {
            json: {
              body: {
                name: "Ana",
                email: " ANA@CLIENTE.EXAMPLE ",
                score: 85,
              },
            },
          },
        ],
        output: [
          {
            json: {
              name: "Ana",
              email: "ana@cliente.example",
              score: 85,
            },
          },
        ],
        outputLabel: "Salida esperada del paso",
      },
      {
        node: "IF",
        title: "Calificar el contacto",
        why: "La condición elige qué contactos avanzan a la planilla comercial.",
        setup: [
          "Compará {{ $json.score }} como Number con is greater than or equal to 70.",
        ],
        input: [
          {
            json: {
              name: "Ana",
              email: "ana@cliente.example",
              score: 85,
            },
          },
        ],
        output: {
          true: [
            {
              json: {
                name: "Ana",
                email: "ana@cliente.example",
                score: 85,
              },
            },
          ],
          false: [],
        },
        outputLabel: "Salidas true y false (vista didáctica)",
        branch:
          "Google Sheets se conecta solo a true. Para false, armá una revisión o seguimiento de menor prioridad; no lo conectes al mismo registro de leads calificados.",
      },
      {
        node: "Google Sheets",
        title: "Registrar el lead calificado",
        why: "Los contactos que pasaron la regla se guardan para seguimiento.",
        setup: [
          "Elegí Sheet Within Document → Append Row y seleccioná tu documento y pestaña.",
          "Mapeá name, email y score desde el item recibido por la salida true.",
        ],
        input: [
          {
            json: {
              name: "Ana",
              email: "ana@cliente.example",
              score: 85,
            },
          },
        ],
        output: [
          {
            json: {
              name: "Ana",
              email: "ana@cliente.example",
              score: 85,
            },
          },
        ],
        outputLabel: "Fila que se guardaría en la planilla",
      },
    ],
    exercise: "¿Qué pasa si el score baja de 85 a 45?",
    answer:
      "El item sale por false y no llega a esta operación de Google Sheets. Podés comprobar esa regla con los mismos datos en el laboratorio.",
    production:
      "Validá el email y el puntaje antes de guardar. Definí un ID o clave de contacto para controlar duplicados: Append Row agrega una fila cada vez que se ejecuta.",
    lab: [
      {
        json: {
          name: "Ana",
          email: "ana@cliente.example",
          score: 85,
        },
      },
    ],
  },
  {
    id: "stock",
    area: "operaciones",
    level: "Básico",
    title: "Avisar cuando falta stock",
    need: "Una tienda necesita detectar productos por debajo del mínimo antes de quedarse sin mercadería.",
    result:
      "Solo SKU-01 genera una alerta. Tener stock exactamente igual al mínimo no dispara este aviso.",
    pattern: "Programar → leer → comparar → avisar",
    requires: [
      "Planilla de inventario con columnas sku, stock y minimo; las cantidades deben ser numéricas.",
      "Credenciales de Google Sheets y Slack, con acceso al canal de prueba.",
    ],
    steps: [
      {
        node: "Schedule Trigger",
        title: "Revisar cada mañana",
        why: "La revisión se ejecuta en un horario definido.",
        setup: [
          "Configurá una ejecución diaria a las 09:00.",
          "Revisá la zona horaria del workflow, por ejemplo America/Argentina/Buenos_Aires, y publicalo para que el horario se ejecute.",
        ],
        input: [],
        output: [
          {
            json: {
              timestamp: "2026-01-15T09:00:00-03:00",
            },
          },
        ],
        outputLabel: "Timestamp ilustrativo del trigger",
      },
      {
        node: "Google Sheets",
        title: "Leer el inventario",
        why: "Cada fila se convierte en un item que IF puede evaluar.",
        setup: [
          "Elegí Get Row(s) en la pestaña de inventario.",
          "Verificá que stock y minimo lleguen como números; si llegan como texto, convertí y validá antes de compararlos.",
        ],
        input: [
          {
            json: {
              timestamp: "2026-01-15T09:00:00-03:00",
            },
          },
        ],
        output: [
          {
            json: {
              sku: "SKU-01",
              stock: 3,
              minimo: 5,
            },
          },
          {
            json: {
              sku: "SKU-02",
              stock: 12,
              minimo: 5,
            },
          },
          {
            json: {
              sku: "SKU-03",
              stock: 5,
              minimo: 5,
            },
          },
        ],
        outputLabel: "Salida esperada del paso",
      },
      {
        node: "IF",
        title: "Buscar faltantes",
        why: "El umbral puede ser distinto para cada producto.",
        setup: [
          "Compará {{ $json.stock }} como Number con is less than {{ $json.minimo }}.",
        ],
        input: [
          {
            json: {
              sku: "SKU-01",
              stock: 3,
              minimo: 5,
            },
          },
          {
            json: {
              sku: "SKU-02",
              stock: 12,
              minimo: 5,
            },
          },
          {
            json: {
              sku: "SKU-03",
              stock: 5,
              minimo: 5,
            },
          },
        ],
        output: {
          true: [
            {
              json: {
                sku: "SKU-01",
                stock: 3,
                minimo: 5,
              },
            },
          ],
          false: [
            {
              json: {
                sku: "SKU-02",
                stock: 12,
                minimo: 5,
              },
            },
            {
              json: {
                sku: "SKU-03",
                stock: 5,
                minimo: 5,
              },
            },
          ],
        },
        outputLabel: "Salidas true y false (vista didáctica)",
        branch:
          "Solo true se conecta a Slack. Los productos con stock suficiente terminan en false y no generan mensaje.",
      },
      {
        node: "Slack",
        title: "Preparar el aviso de reposición",
        why: "Un mensaje útil identifica qué producto necesita atención.",
        setup: [
          "Conectá la salida true a la acción de enviar un mensaje al canal de inventario.",
          "Texto sugerido: Reponer {{ $json.sku }}: stock {{ $json.stock }}, mínimo {{ $json.minimo }}.",
        ],
        input: [
          {
            json: {
              sku: "SKU-01",
              stock: 3,
              minimo: 5,
            },
          },
        ],
        output: {
          canal: "#inventario-demo",
          texto: "Reponer SKU-01: stock 3, mínimo 5.",
        },
        outputLabel:
          "Mensaje que se enviaría; no se envía desde esta página",
      },
    ],
    exercise:
      "¿Por qué SKU-03, con stock 5 y mínimo 5, no genera alerta?",
    answer:
      "La regla es menor que, no menor o igual. Si el negocio quiere avisar también al llegar al mínimo, cambiá esa operación y probá ambos casos.",
    production:
      "La revisión diaria puede repetir avisos. Guardá el estado de alerta por SKU y definí cuándo se habilita una nueva notificación, por ejemplo después de reponer.",
  },
  {
    id: "ventas",
    area: "ventas",
    level: "Básico",
    title: "Enviar un resumen de ventas",
    need: "La persona a cargo del negocio quiere recibir un total diario sin abrir la planilla.",
    result:
      "Dos ventas pagadas suman 20.000. La venta pendiente no se incluye en el resumen.",
    pattern: "Programar → leer → filtrar → sumar → informar",
    requires: [
      "Planilla con venta, fecha, estado e importe; usá una sola moneda para este ejercicio.",
      "Credenciales de Google Sheets y Gmail. La fecha fija de práctica es 2026-01-15.",
    ],
    steps: [
      {
        node: "Schedule Trigger",
        title: "Elegir el corte del reporte",
        why: "El horario del resumen debe coincidir con el cierre del negocio.",
        setup: [
          "Configurá el horario diario y la zona horaria del workflow.",
          "La guía usa una fecha fija para que el resultado sea reproducible; al automatizar, calculá el período del reporte.",
        ],
        input: [],
        output: [
          {
            json: {
              timestamp: "2026-01-15T09:00:00-03:00",
            },
          },
        ],
        outputLabel: "Timestamp ilustrativo del trigger",
      },
      {
        node: "Google Sheets",
        title: "Leer las ventas",
        why: "Traemos filas con fecha, estado e importe para decidir cuáles pertenecen al reporte.",
        setup: [
          "Elegí Get Row(s) en la hoja de ventas.",
          "Verificá que importe sea numérico y las fechas tengan el mismo formato.",
        ],
        input: [
          {
            json: {
              timestamp: "2026-01-15T09:00:00-03:00",
            },
          },
        ],
        output: [
          {
            json: {
              venta: "V-01",
              fecha: "2026-01-15",
              estado: "pagada",
              importe: 12000,
            },
          },
          {
            json: {
              venta: "V-02",
              fecha: "2026-01-15",
              estado: "pagada",
              importe: 8000,
            },
          },
          {
            json: {
              venta: "V-03",
              fecha: "2026-01-15",
              estado: "pendiente",
              importe: 5000,
            },
          },
        ],
        outputLabel: "Salida esperada del paso",
      },
      {
        node: "Filter",
        title: "Conservar las ventas pagadas del día",
        why: "Filter deja continuar únicamente las filas que cumplen las condiciones.",
        setup: [
          "Combiná con AND: estado es igual a pagada y fecha es igual a 2026-01-15.",
          "En este ejercicio las fechas son texto ISO YYYY-MM-DD. Al pasar a producción, definí el rango y la zona horaria del corte.",
        ],
        input: [
          {
            json: {
              venta: "V-01",
              fecha: "2026-01-15",
              estado: "pagada",
              importe: 12000,
            },
          },
          {
            json: {
              venta: "V-02",
              fecha: "2026-01-15",
              estado: "pagada",
              importe: 8000,
            },
          },
          {
            json: {
              venta: "V-03",
              fecha: "2026-01-15",
              estado: "pendiente",
              importe: 5000,
            },
          },
        ],
        output: [
          {
            json: {
              venta: "V-01",
              fecha: "2026-01-15",
              estado: "pagada",
              importe: 12000,
            },
          },
          {
            json: {
              venta: "V-02",
              fecha: "2026-01-15",
              estado: "pagada",
              importe: 8000,
            },
          },
        ],
        outputLabel: "Salida esperada del paso",
      },
      {
        node: "Summarize",
        title: "Sumar el importe",
        why: "Los dos items pagados se convierten en un resumen.",
        setup: [
          "Fields to Summarize: Aggregation = Sum; Field = importe.",
          "Dejá Fields to Split By vacío para obtener un total general. Inspeccioná el nombre del campo resultante antes de mapear el email.",
        ],
        input: [
          {
            json: {
              venta: "V-01",
              fecha: "2026-01-15",
              estado: "pagada",
              importe: 12000,
            },
          },
          {
            json: {
              venta: "V-02",
              fecha: "2026-01-15",
              estado: "pagada",
              importe: 8000,
            },
          },
        ],
        output: [
          {
            json: {
              sum_importe: 20000,
            },
          },
        ],
        outputLabel: "Resumen ilustrativo: suma de importe",
      },
      {
        node: "Gmail",
        title: "Preparar el reporte",
        why: "El email usa el total del resumen, no el importe de una sola venta.",
        setup: [
          "Usá la acción Send a message con un destinatario de prueba.",
          "Mapeá en el cuerpo el campo que devuelve Summarize; en el ejemplo es sum_importe.",
        ],
        input: [
          {
            json: {
              sum_importe: 20000,
            },
          },
        ],
        output: {
          para: "gerencia@empresa.example",
          asunto: "Ventas del 2026-01-15",
          cuerpo: "Total pagado del día: 20.000.",
        },
        outputLabel:
          "Contenido propuesto del email; no se envía desde esta página",
      },
    ],
    exercise:
      "¿Qué sucede si primero sumás todas las ventas y después intentás filtrar las pendientes?",
    answer:
      "El total ya incluiría los 5.000 pendientes y la información por venta podría perderse. Primero filtrá las filas que corresponden y después resumí.",
    production:
      "Probá también un día sin ventas: decidí si el reporte debe decir 0 o no enviarse. No asumas que un flujo sin items llegará al nodo de email.",
  },
  {
    id: "facturas",
    area: "administracion",
    level: "Siguiente paso",
    title: "Recordar una factura vencida",
    need: "Administración quiere recordar facturas pendientes, sin avisar por las pagadas o las que todavía no vencieron.",
    result:
      "Solo F-01 se selecciona para el recordatorio. F-02 está pagada y F-03 vence después del corte.",
    pattern: "Programar → consultar → filtrar → recordar",
    requires: [
      "Planilla con factura, email, vencimiento, estado y recordatorio_enviado.",
      "Credenciales de Google Sheets y Gmail. Fecha fija de práctica: 2026-01-15.",
    ],
    steps: [
      {
        node: "Schedule Trigger",
        title: "Revisar vencimientos",
        why: "La búsqueda se hace a una hora definida para administración.",
        setup: [
          "Configurá una ejecución diaria y la zona horaria del negocio.",
          "Para practicar usá el corte fijo 2026-01-15; no depende de la fecha de tu computadora.",
        ],
        input: [],
        output: [
          {
            json: {
              timestamp: "2026-01-15T09:00:00-03:00",
            },
          },
        ],
        outputLabel: "Timestamp ilustrativo del trigger",
      },
      {
        node: "Google Sheets",
        title: "Leer las facturas",
        why: "Necesitamos el estado de pago además de la fecha de vencimiento.",
        setup: [
          "Elegí Get Row(s) en la hoja de facturas.",
          "Prepará vencimiento en YYYY-MM-DD y recordatorio_enviado como booleano para estos datos de prueba.",
        ],
        input: [
          {
            json: {
              timestamp: "2026-01-15T09:00:00-03:00",
            },
          },
        ],
        output: [
          {
            json: {
              factura: "F-01",
              email: "compras@cliente.example",
              vencimiento: "2026-01-10",
              estado: "pendiente",
              recordatorio_enviado: false,
            },
          },
          {
            json: {
              factura: "F-02",
              email: "compras@cliente.example",
              vencimiento: "2026-01-10",
              estado: "pagada",
              recordatorio_enviado: false,
            },
          },
          {
            json: {
              factura: "F-03",
              email: "compras@cliente.example",
              vencimiento: "2026-01-20",
              estado: "pendiente",
              recordatorio_enviado: false,
            },
          },
        ],
        outputLabel: "Salida esperada del paso",
      },
      {
        node: "Filter",
        title: "Elegir qué facturas recordar",
        why: "Una factura debe cumplir las tres condiciones para continuar.",
        setup: [
          "Combiná con AND: estado = pendiente; vencimiento anterior a 2026-01-15; recordatorio_enviado = false.",
          "Usá comparación Date & Time para el vencimiento y verificá cómo se interpreta la fecha.",
        ],
        input: [
          {
            json: {
              factura: "F-01",
              email: "compras@cliente.example",
              vencimiento: "2026-01-10",
              estado: "pendiente",
              recordatorio_enviado: false,
            },
          },
          {
            json: {
              factura: "F-02",
              email: "compras@cliente.example",
              vencimiento: "2026-01-10",
              estado: "pagada",
              recordatorio_enviado: false,
            },
          },
          {
            json: {
              factura: "F-03",
              email: "compras@cliente.example",
              vencimiento: "2026-01-20",
              estado: "pendiente",
              recordatorio_enviado: false,
            },
          },
        ],
        output: [
          {
            json: {
              factura: "F-01",
              email: "compras@cliente.example",
              vencimiento: "2026-01-10",
              estado: "pendiente",
              recordatorio_enviado: false,
            },
          },
        ],
        outputLabel: "Salida esperada del paso",
      },
      {
        node: "Gmail",
        title: "Preparar un recordatorio",
        why: "Cada factura seleccionada genera un mensaje dirigido a su contacto.",
        setup: [
          "Configurá Send a message con email como destinatario. Primero probá con tu propia casilla de pruebas.",
          "Incluí el identificador de factura y la fecha de vencimiento; no hace falta compartir otros datos del cliente.",
        ],
        input: [
          {
            json: {
              factura: "F-01",
              email: "compras@cliente.example",
              vencimiento: "2026-01-10",
              estado: "pendiente",
              recordatorio_enviado: false,
            },
          },
        ],
        output: {
          para: "compras@cliente.example",
          asunto: "Recordatorio de factura F-01",
          cuerpo:
            "La factura F-01 figura pendiente con vencimiento 2026-01-10.",
        },
        outputLabel:
          "Contenido propuesto del email; no se envía desde esta página",
      },
    ],
    exercise:
      "¿Qué ocurre si este flujo vuelve a ejecutarse mañana sin registrar el recordatorio enviado?",
    answer:
      "Puede volver a seleccionar la misma factura. Agregá un registro persistente por factura y actualizá el estado después de un envío exitoso, contemplando los reintentos.",
    production:
      "El flujo básico termina en el envío. Antes de automatizar recordatorios, agregá el registro de envíos: un fallo entre enviar el email y actualizar la planilla puede causar duplicados. Reconciliá también los pagos recientes.",
  },
  {
    id: "soporte",
    area: "soporte",
    level: "Básico",
    title: "Derivar consultas al equipo correcto",
    need: "Una empresa recibe consultas mezcladas y quiere dirigir soporte y facturación a equipos distintos.",
    result:
      "La consulta del ejemplo se enruta a soporte y prepara un aviso para ese equipo.",
    pattern: "Recibir → elegir ruta → avisar",
    requires: [
      "Formulario de n8n con tipo, asunto y email.",
      "Credencial de Slack y canales de prueba para cada equipo.",
    ],
    steps: [
      {
        node: "n8n Form Trigger",
        title: "Recibir una consulta",
        why: "Un formulario propio crea el evento con campos consistentes.",
        setup: [
          "Creá tipo como lista con soporte y facturacion.",
          "Agregá asunto y email. Probá el formulario antes de publicarlo.",
        ],
        input: {
          tipo: "soporte",
          asunto: "No puedo ingresar",
          email: "usuario@cliente.example",
        },
        output: [
          {
            json: {
              tipo: "soporte",
              asunto: "No puedo ingresar",
              email: "usuario@cliente.example",
            },
          },
        ],
        outputLabel: "Campos relevantes de la salida del formulario",
      },
      {
        node: "Switch",
        title: "Separar por tipo de consulta",
        why: "Switch permite más de dos rutas sin encadenar varios IF.",
        setup: [
          "Modo Rules: compará {{ $json.tipo }} con soporte y con facturacion.",
          "Nombrá las salidas soporte y facturacion. Configurá Fallback Output = Extra Output para los valores desconocidos.",
        ],
        input: [
          {
            json: {
              tipo: "soporte",
              asunto: "No puedo ingresar",
              email: "usuario@cliente.example",
            },
          },
        ],
        output: {
          soporte: [
            {
              json: {
                tipo: "soporte",
                asunto: "No puedo ingresar",
                email: "usuario@cliente.example",
              },
            },
          ],
          facturacion: [],
          otros: [],
        },
        outputLabel: "Rutas configuradas (vista didáctica)",
        branch:
          "El recorrido mostrado continúa por soporte. Conectá facturacion a su propio aviso y la salida extra a revisión; no mezcles todas las rutas en el mismo canal.",
      },
      {
        node: "Slack",
        title: "Preparar el aviso de soporte",
        why: "El equipo recibe el asunto necesario para empezar a responder.",
        setup: [
          "Conectá la salida soporte a un mensaje en el canal de soporte.",
          "Texto sugerido: Nueva consulta: {{ $json.asunto }}.",
        ],
        input: [
          {
            json: {
              tipo: "soporte",
              asunto: "No puedo ingresar",
              email: "usuario@cliente.example",
            },
          },
        ],
        output: {
          canal: "#soporte-demo",
          texto: "Nueva consulta: No puedo ingresar.",
        },
        outputLabel:
          "Mensaje que se enviaría; no se envía desde esta página",
      },
    ],
    exercise:
      "¿A dónde iría un valor tipo = ventas si no agregás una regla para él?",
    answer:
      "A la salida extra de fallback configurada en esta guía. Sin ese fallback, el comportamiento predeterminado puede dejar ese item sin una salida que lo procese.",
    production:
      "Configurá también las otras rutas y probá cada una. Enviá al canal solo la información que el equipo necesita para atender la consulta.",
  },
  {
    id: "errores",
    area: "operaciones",
    level: "Siguiente paso",
    title: "Avisar cuando falla una automatización",
    need: "Un negocio necesita enterarse cuando una sincronización automática deja de funcionar.",
    result:
      "El aviso identifica el workflow, el último nodo ejecutado y el mensaje de error.",
    pattern: "Capturar error → resumir → alertar",
    requires: [
      "Un workflow automático de prueba y otro workflow para manejar errores.",
      "Credencial de Slack. El caso representa un fallo de ejecución, no un fallo dentro del trigger.",
    ],
    steps: [
      {
        node: "Error Trigger",
        title: "Recibir el fallo",
        why: "Un workflow separado centraliza los errores de otros flujos.",
        setup: [
          "Creá y guardá el workflow de errores con Error Trigger al inicio.",
          "En el workflow principal, abrí Settings → Error workflow y elegí este manejador. Publicá los workflows que deban funcionar automáticamente.",
          "Probá provocando un fallo en una ejecución automática: una ejecución manual no dispara Error Trigger.",
        ],
        input: {
          evento: "Fallo automático del workflow Reporte de ventas",
        },
        output: [
          {
            json: {
              workflow: {
                id: "demo-ventas",
                name: "Reporte de ventas",
              },
              execution: {
                id: "demo-42",
                error: {
                  message: "La API no respondió",
                },
                lastNodeExecuted: "HTTP Request",
                mode: "trigger",
              },
            },
          },
        ],
        outputLabel: "Campos relevantes de un error de ejecución",
      },
      {
        node: "Set / Edit Fields",
        title: "Preparar un resumen útil",
        why: "Extraemos lo necesario para diagnosticar sin enviar todo el evento.",
        setup: [
          "Conservá solo estos campos: flujo = {{ $json.workflow.name }}; nodo = {{ $json.execution.lastNodeExecuted }}; mensaje = {{ $json.execution.error.message }}.",
          "Estos caminos corresponden al fallo de ejecución mostrado. Los errores del trigger pueden tener otra estructura: inspeccioná el evento recibido.",
        ],
        input: [
          {
            json: {
              workflow: {
                id: "demo-ventas",
                name: "Reporte de ventas",
              },
              execution: {
                id: "demo-42",
                error: {
                  message: "La API no respondió",
                },
                lastNodeExecuted: "HTTP Request",
                mode: "trigger",
              },
            },
          },
        ],
        output: [
          {
            json: {
              flujo: "Reporte de ventas",
              nodo: "HTTP Request",
              mensaje: "La API no respondió",
            },
          },
        ],
        outputLabel: "Salida esperada del paso",
      },
      {
        node: "Slack",
        title: "Preparar la alerta",
        why: "La persona responsable puede identificar dónde empezar a revisar.",
        setup: [
          "Enviá un mensaje al canal de operaciones.",
          "Texto sugerido: Falló {{ $json.flujo }} en {{ $json.nodo }}: {{ $json.mensaje }}.",
        ],
        input: [
          {
            json: {
              flujo: "Reporte de ventas",
              nodo: "HTTP Request",
              mensaje: "La API no respondió",
            },
          },
        ],
        output: {
          canal: "#operaciones-demo",
          texto:
            "Falló Reporte de ventas en HTTP Request: La API no respondió.",
        },
        outputLabel:
          "Mensaje que se enviaría; no se envía desde esta página",
      },
    ],
    exercise:
      "¿Por qué no aparece la alerta al probar manualmente el workflow principal?",
    answer:
      "Error Trigger se activa ante fallos de ejecuciones automáticas. Para comprobarlo, usá un evento real de prueba o una programación del workflow publicado.",
    production:
      "No reintentes de forma ilimitada. Revisá qué información de error compartís y prepará una alternativa si el propio servicio de alertas está caído.",
  },
];
// All Drive IDs, dates, rows and receipts below are fictitious teaching fixtures.
const monthlyScenario = {
  year: true,
  month: false,
  report: false,
  source: "bigquery",
  verified: true,
};
const demoItems = (...rows) => rows.map((json) => ({ json }));
function monthlyStep(
  key,
  phase,
  node,
  title,
  why,
  setup,
  input,
  output,
  extra = {},
) {
  return {
    key,
    phase,
    node,
    title,
    why,
    setup,
    input,
    output,
    outputLabel: "Salida ilustrativa del paso",
    ...extra,
  };
}
function buildMonthlyExample(scenario) {
  const context = {
    proceso: "Ventas",
    periodo: "2026-10",
    anio: "2026",
    mes: "10",
    rootFolderId: "demo-proceso",
    templateId: "demo-template",
    runId: "ventas-2026-10",
    desde: "2026-10-01",
    hasta: "2026-11-01",
  };
  const steps = [
    monthlyStep(
      "schedule",
      "01 · Período",
      "Schedule Trigger",
      "Iniciar el cierre mensual",
      "El disparador corre al comenzar el mes; el reporte corresponde al mes anterior.",
      [
        "Programá el día 1 a las 09:00 y configurá America/Argentina/Buenos_Aires. Publicá el workflow para habilitar la programación.",
        "En este ejemplo el disparo es 2026-11-01 y el período cerrado es 2026-10; no se usa la fecha de tu computadora.",
      ],
      [],
      demoItems({ timestamp: "2026-11-01T09:00:00-03:00" }),
    ),
    monthlyStep(
      "context",
      "01 · Período",
      "Set / Edit Fields",
      "Contexto del reporte",
      "Conservamos nombres e IDs aunque Drive o una consulta reemplacen los datos del item.",
      [
        "Nombrá este nodo Contexto del reporte. Definí proceso, rootFolderId, templateId, runId y el intervalo [desde, hasta).",
        'Para el mes anterior: {{ $now.startOf("month").minus({ months: 1 }).toFormat("yyyy-MM") }} en la zona del workflow. Para reejecuciones, usá el período guardado del run, no recalcules con $now.',
        "La plantilla debe ser un Google Spreadsheet nativo con pestañas Datos y Control. Una copia de XLSX no se convierte automáticamente en un documento de Google Sheets.",
      ],
      demoItems({ timestamp: "2026-11-01T09:00:00-03:00" }),
      demoItems(context),
    ),
  ];
  let resolved = { ...context },
    contextNode = "Contexto del reporte";
  for (const spec of [
    {
      key: "year",
      phase: "02 · Carpeta del año",
      name: "2026",
      parent: "rootFolderId",
      field: "yearFolderId",
      kind: "folder",
    },
    {
      key: "month",
      phase: "03 · Carpeta del mes",
      name: "10",
      parent: "yearFolderId",
      field: "monthFolderId",
      kind: "folder",
    },
    {
      key: "report",
      phase: "04 · Archivo del reporte",
      name: "Reporte Ventas 2026-10",
      parent: "monthFolderId",
      field: "reportId",
      kind: "report",
    },
  ]) {
    const exists = scenario[spec.key],
      id = "demo-" + spec.key + "-" + (exists ? "existing" : "created");
    const mime =
      spec.kind === "folder"
        ? "application/vnd.google-apps.folder"
        : "application/vnd.google-apps.spreadsheet";
    const query =
      "name = '" +
      spec.name +
      "' and '" +
      resolved[spec.parent] +
      "' in parents and mimeType = '" +
      mime +
      "' and trashed = false";
    const searchOutput = exists
      ? demoItems({ id, name: spec.name })
      : demoItems({});
    steps.push(
      monthlyStep(
        spec.key + "-search",
        spec.phase,
        "Google Drive",
        "Buscar " +
          (spec.kind === "folder" ? "carpeta: " : "reporte: ") +
          spec.name,
        "Buscamos dentro del padre correcto con nombre exacto, tipo de archivo y fuera de la papelera.",
        [
          "Elegí File/Folder → Search y Advanced Search / Query. Pedí id y name, Return All desactivado y Limit = 2 para detectar nombres duplicados.",
          "Consulta del ejemplo: " + query,
          "En Settings activá Always Output Data. Sin coincidencias, el siguiente nodo recibe un item vacío; sin esa opción, el IF podría no ejecutarse.",
          "Search → Create no es atómico. Serializá ejecuciones o usá un bloqueo persistente por proceso/período para evitar creaciones concurrentes.",
        ],
        demoItems(resolved),
        searchOutput,
        {
          outputLabel: exists
            ? "Coincidencia encontrada"
            : "Item vacío por Always Output Data",
        },
      ),
    );
    const normalized = {
      ...resolved,
      matchCount: exists ? 1 : 0,
      candidateId: exists ? id : null,
    };
    const code =
      "const context = $('" +
      contextNode +
      "').first().json;\nconst matches = $input.all().map(item => item.json)\n  .filter(file => typeof file.id === 'string' && file.id.length > 0);\nif (matches.length > 1) throw new Error('Nombre duplicado: revisar antes de continuar');\nreturn [{ json: { ...context, matchCount: matches.length, candidateId: matches[0]?.id ?? null } }];";
    steps.push(
      monthlyStep(
        spec.key + "-normalize",
        spec.phase,
        "Code",
        "Validar coincidencias y recuperar contexto",
        "Normalizamos cero o una coincidencia y detenemos el flujo si el nombre es ambiguo.",
        [
          "Modo JavaScript → Run Once for All Items. Usá el código de este paso; sus referencias apuntan a los nombres de nodo de la guía.",
          "El filtro descarta el item vacío. Dos coincidencias provocan un error: no se toma arbitrariamente el primer ID.",
        ],
        searchOutput,
        demoItems(normalized),
        {
          snippet: code,
          snippetLabel: "Normalización (Code · JavaScript)",
          snippetLanguage: "javascript",
        },
      ),
    );
    steps.push(
      monthlyStep(
        spec.key + "-if",
        spec.phase,
        "IF",
        "¿Existe " +
          (spec.kind === "folder" ? "la carpeta" : "el reporte") +
          "?",
        "True reutiliza el recurso; false crea solo lo que falta.",
        [
          "Condición: {{ $json.candidateId }} → String → is not empty.",
          spec.kind === "report"
            ? "True → Fijar reportId. False → Google Drive Copy File → Fijar reportId."
            : "True → Set del ID. False → Create Folder → el mismo Set del ID.",
          "Las rutas son excluyentes. No uses un Merge que espere dos ramas que nunca llegan juntas.",
        ],
        demoItems(normalized),
        {
          true: exists ? demoItems(normalized) : [],
          false: exists ? [] : demoItems(normalized),
        },
        {
          outputLabel: "Salidas true / false (vista didáctica)",
          route: exists ? "true · reutilizar" : "false · crear",
          branch: exists
            ? "Ruta activa: existe → fijar el ID encontrado. Se omite la creación."
            : "Ruta activa: no existe → crear o copiar → fijar el ID devuelto.",
          alternative: {
            node: exists ? "Google Drive" : "Set / Edit Fields",
            label: exists
              ? spec.kind === "report"
                ? "false → Copy File"
                : "false → Create Folder"
              : "true → reutilizar ID",
          },
        },
      ),
    );
    if (!exists)
      steps.push(
        monthlyStep(
          spec.key + "-create",
          spec.phase,
          "Google Drive",
          spec.kind === "report"
            ? "Copiar la plantilla del reporte"
            : "Crear la carpeta que falta",
          "La ruta false devuelve el ID del nuevo recurso.",
          spec.kind === "report"
            ? [
                "Elegí File → Copy. File By ID = templateId; Name = Reporte Ventas 2026-10.",
                "Desactivá Copy in the same folder / Same Folder y elegí monthFolderId como carpeta destino.",
                "No copies la plantilla en cada reejecución. Si el reporte existe, conservá reportId y revisá las páginas del run que ya se cargaron.",
              ]
            : [
                "Elegí Folder → Create. Name = " +
                  spec.name +
                  "; Parent Folder By ID = " +
                  resolved[spec.parent] +
                  ".",
                "La carpeta del año va dentro del proceso; la del mes, dentro del año.",
              ],
          demoItems(normalized),
          demoItems({ id, name: spec.name, mimeType: mime }),
          { route: "false · crear" },
        ),
      );
    resolved = { ...resolved, [spec.field]: id };
    steps.push(
      monthlyStep(
        spec.key + "-set",
        spec.phase,
        "Set / Edit Fields",
        "Fijar " + spec.field,
        "El resto del flujo recibe el mismo campo, tanto si el recurso existía como si se creó.",
        [
          "Nombrá este nodo Fijar " +
            spec.field +
            ". Conservá el contexto de la normalización anterior y definí " +
            spec.field +
            " con candidateId (true) o id devuelto por Drive (false).",
          "ID de muestra: " +
            id +
            ". En el workflow real, mapeá el ID recibido; no pegues este valor ficticio.",
          spec.kind === "report"
            ? "reportId es el ID del archivo y también el spreadsheetId. El ID de la pestaña (gid) es diferente."
            : "Preservá período, runId y los IDs ya resueltos: la respuesta de Drive no contiene ese contexto.",
        ],
        exists
          ? demoItems(normalized)
          : demoItems({ id, name: spec.name }),
        demoItems(resolved),
      ),
    );
    contextNode = "Fijar " + spec.field;
  }
  const queryRows = demoItems(
    { fecha: "2026-10-01", total: 12000 },
    { fecha: "2026-10-02", total: 8000 },
    { fecha: "2026-10-03", total: 5000 },
  );
  const tick = String.fromCharCode(96);
  const bqQuery =
    "SELECT fecha, SUM(importe) AS total\nFROM " +
    tick +
    "demo-project.reportes.ventas" +
    tick +
    "\nWHERE fecha >= DATE(@desde) AND fecha < DATE(@hasta)\nGROUP BY fecha\nORDER BY fecha";
  const sqlQuery =
    "SELECT fecha, SUM(importe) AS total\nFROM ventas\nWHERE fecha >= $1::date AND fecha < $2::date\nGROUP BY fecha\nORDER BY fecha;";
  steps.push(
    monthlyStep(
      "query",
      "05 · Consultar y escribir",
      scenario.source === "bigquery"
        ? "Google BigQuery"
        : "Postgres / MySQL",
      "Consultar el período",
      "Filtrar columnas y período y agregar en el motor reduce lo que viaja hacia n8n.",
      [
        scenario.source === "bigquery"
          ? "Google BigQuery → Execute Query y GoogleSQL. Parámetros nombrados desde y hasta como strings, con DATE() en la consulta; configurá proyecto, ubicación y credencial."
          : "Esta variante usa PostgreSQL: Execute Query con $1 y $2 enlazados a desde y hasta. Adaptá placeholders y tipos para MySQL; no interpoles texto del usuario en SQL.",
        "La consulta agrupa por día y devuelve tres filas de muestra para [2026-10-01, 2026-11-01).",
        "Para resultados grandes, usá el caso de paginación y subworkflows. Loop Over Items después de cargar todo no reduce el payload inicial.",
        "En BigQuery, maxResults limita cada página, no el total que puede devolver el nodo. timeoutMs es la espera de la consulta, no el timeout global del workflow.",
      ],
      demoItems(resolved),
      queryRows,
      {
        snippet: scenario.source === "bigquery" ? bqQuery : sqlQuery,
        snippetLabel:
          scenario.source === "bigquery"
            ? "Consulta ilustrativa (GoogleSQL)"
            : "Consulta ilustrativa (PostgreSQL)",
        snippetLanguage: "sql",
      },
    ),
  );
  const sheetRows = queryRows.map(({ json }) => ({
    json: {
      runId: context.runId,
      rowKey: context.runId + "|" + json.fecha,
      ...json,
    },
  }));
  steps.push(
    monthlyStep(
      "map",
      "05 · Consultar y escribir",
      "Set / Edit Fields",
      "Preparar las filas del reporte",
      "Las claves estables permiten identificar filas al validar o reintentar.",
      [
        'Nombrá este nodo Preparar las filas del reporte. Conservá fecha y total. Agregá runId desde Fijar reportId y rowKey = runId + "|" + fecha.',
        "Definí tipos de columna y una sola moneda. No lleves JSON anidados o campos que el reporte no utiliza.",
      ],
      queryRows,
      sheetRows,
    ),
  );
  steps.push(
    monthlyStep(
      "append",
      "05 · Consultar y escribir",
      "Google Sheets",
      "Anexar datos al archivo resuelto",
      "El destino es reportId, tanto para un reporte nuevo como para uno existente.",
      [
        'Append Row. Document → By ID: {{ $("Fijar reportId").first().json.reportId }}. Pestaña: Datos. Mapeá runId, rowKey, fecha y total.',
        "Antes de reanudar, consultá las páginas ya confirmadas. Append no es idempotente: ante timeout de escritura, reconciliá el destino antes de reenviar.",
        "Append or Update Row con rowKey es una alternativa por fila, pero no ofrece una garantía transaccional frente a ejecuciones concurrentes.",
      ],
      sheetRows,
      sheetRows,
      {
        outputLabel:
          "Filas propuestas para Append; no se escribe desde esta página",
      },
    ),
  );
  const readback = scenario.verified ? sheetRows : sheetRows.slice(0, 2);
  steps.push(
    monthlyStep(
      "readback",
      "06 · Confirmar y notificar",
      "Google Sheets",
      "Verificar lo escrito",
      "Comprobamos el destino, no solo el éxito del nodo de envío.",
      [
        "Leé las filas de Datos filtradas por runId después de terminar la carga. Activá Always Output Data para que la conciliación también se ejecute si la lectura no encuentra filas.",
        "Esta muestra es pequeña. En grandes volúmenes conciliá por lote, rango y manifiesto, sin volver a cargar toda la hoja en memoria.",
        "Compará claves, duplicados, cantidad y totales con los controles esperados de la fuente.",
      ],
      demoItems({ reportId: resolved.reportId, runId: context.runId }),
      readback,
      {
        outputLabel: scenario.verified
          ? "Tres filas recuperadas de muestra"
          : "Carga incompleta: falta una fila",
      },
    ),
  );
  const receipt = {
    ...resolved,
    expectedRows: 3,
    rowsWritten: readback.length,
    expectedTotal: 25000,
    writtenTotal: scenario.verified ? 25000 : 20000,
    duplicateKeys: 0,
    verified: scenario.verified,
  };
  const verifyCode =
    'const expected = $("Preparar las filas del reporte").all().map(i => i.json);\nconst actual = $input.all().map(i => i.json).filter(r => r.rowKey);\nconst keys = rows => rows.map(r => r.rowKey).sort();\nconst sum = rows => rows.reduce((n, r) => n + Number(r.total), 0);\nconst duplicateKeys = actual.length - new Set(keys(actual)).size;\nconst verified = duplicateKeys === 0 && JSON.stringify(keys(expected)) === JSON.stringify(keys(actual)) && sum(expected) === sum(actual);\nreturn [{ json: { ...$("Fijar reportId").first().json, expectedRows: expected.length, rowsWritten: actual.length, expectedTotal: sum(expected), writtenTotal: sum(actual), duplicateKeys, verified } }];';
  steps.push(
    monthlyStep(
      "verify",
      "06 · Confirmar y notificar",
      "Code",
      "Conciliar el reporte",
      "Una respuesta exitosa no demuestra que el reporte esté completo.",
      [
        "Run Once for All Items. El código concilia claves y totales de esta muestra; validá números y redondeo monetario según el modelo real.",
        "Con páginas, además deben estar confirmadas todas las entradas del manifiesto, sin escrituras ambiguas ni pendientes.",
      ],
      readback,
      demoItems(receipt),
      {
        snippet: verifyCode,
        snippetLabel: "Conciliación de la muestra (Code · JavaScript)",
        snippetLanguage: "javascript",
      },
    ),
  );
  steps.push(
    monthlyStep(
      "confirmed",
      "06 · Confirmar y notificar",
      "IF",
      "¿La carga está confirmada?",
      "El email final sale únicamente por la rama verificada.",
      [
        "Condición Boolean: {{ $json.verified }} is true.",
        "True → registrar cierre/notificación y enviar email. False → Stop and Error o revisión; no se envía el email de éxito.",
      ],
      demoItems(receipt),
      {
        true: scenario.verified ? demoItems(receipt) : [],
        false: scenario.verified ? [] : demoItems(receipt),
      },
      {
        route: scenario.verified
          ? "true · confirmado"
          : "false · detener",
        branch: scenario.verified
          ? "Las comprobaciones de esta muestra coinciden. Se habilita la notificación."
          : "Falta una fila. No se considera completo el reporte y no se habilita Gmail.",
        alternative: {
          node: scenario.verified ? "Stop and Error" : "Gmail",
          label: scenario.verified
            ? "false → detener"
            : "true → enviar email",
        },
      },
    ),
  );
  steps.push(
    scenario.verified
      ? monthlyStep(
          "email",
          "06 · Confirmar y notificar",
          "Gmail",
          "Notificar el reporte confirmado",
          "Se envía un enlace al documento verificado, no el dataset entero.",
          [
            "Send a message con el enlace https://docs.google.com/spreadsheets/d/{reportId}/edit, reemplazando el ID ficticio por el real.",
            "Registrá la notificación por runId y reconciliá envíos ambiguos. Un reintento no debería repetir el mismo correo.",
            "Configurá permisos del documento antes de compartir el enlace.",
          ],
          demoItems(receipt),
          {
            para: "reportes@empresa.example",
            asunto: "Reporte Ventas 2026-10 confirmado",
            reportId: resolved.reportId,
            rows: 3,
          },
          {
            outputLabel: "Email propuesto; no se envía desde esta página",
          },
        )
      : monthlyStep(
          "stop",
          "06 · Confirmar y notificar",
          "Stop and Error",
          "Detener por carga incompleta",
          "Conservamos el checkpoint para investigar o reanudar sin duplicar lo escrito.",
          [
            "Lanzá un error con runId y la diferencia esperada/obtenida. El error workflow puede avisar al equipo.",
            "No marques completo ni envíes el email de éxito. Reconciliá lo pendiente antes de reanudar.",
          ],
          demoItems(receipt),
          {
            status: "incomplete",
            emailSent: false,
            expectedRows: 3,
            rowsWritten: 2,
          },
          { outputLabel: "Estado ilustrativo; la ruta termina aquí" },
        ),
  );
  return {
    id: "reporte-mensual",
    area: "administracion",
    level: "Proceso completo",
    title: "Construir el reporte mensual desde una plantilla",
    need: "Cada mes, un proceso necesita su carpeta del año, la del mes y un reporte único que se carga desde BigQuery o SQL.",
    result: scenario.verified
      ? "Se resuelven yearFolderId, monthFolderId y reportId; se anexan y verifican tres filas antes del email."
      : "Se resuelve el documento, pero la validación detecta una fila faltante: no hay email de éxito.",
    pattern:
      "Buscar / crear → fijar IDs → consultar → anexar → confirmar → email",
    requires: [
      "Credenciales de Drive, Sheets, Gmail y BigQuery o PostgreSQL; acceso al proceso y a la plantilla.",
      "Google Spreadsheet nativo con pestaña Datos (runId, rowKey, fecha, total) y un registro de control persistente.",
      "Un run por proceso/período, con bloqueo o serialización y checkpoints para retomar sin repetir efectos.",
    ],
    tags: [
      "BigQuery",
      "SQL",
      "mensual",
      "carpetas",
      "template",
      "copy file",
      "subworkflows",
      "paginación",
    ],
    steps,
    exercise:
      "Si el reporte existe y la carga anterior quedó a medias, ¿copiamos de nuevo la plantilla y anexamos todo?",
    answer:
      "No. Reutilizá reportId, consultá páginas confirmadas y reconciliá escrituras ambiguas. Reanudá lo pendiente y verificá el resultado antes del email.",
    production:
      "Encontrar un archivo no significa que la carga esté completa. Search/Create puede competir con otra ejecución; Append y email pueden duplicarse al reintentar. Conservá un manifiesto por runId y página y conciliá antes de declarar éxito.",
    monthly: true,
    performance: true,
  };
}
const chunkContext = {
  runId: "ventas-2026-10",
  reportId: "demo-report-existing",
  projectId: "demo-project",
  jobId: "demo-job",
  location: "US",
  pageToken: null,
  pageSize: 2,
};
const chunkAck = {
  runId: chunkContext.runId,
  chunkKey: "demo-job:page-1",
  rowsWritten: 2,
  nextPageToken: "demo-page-2",
  done: false,
};
const chunkExample = {
  id: "lotes-subworkflows",
  area: "operaciones",
  level: "Volumen y recuperación",
  title: "Paginar grandes resultados con subworkflows",
  need: "Un resultado grande no debe viajar entero entre nodos ni entre el workflow padre y sus hijos.",
  result:
    "La fuente entrega páginas; el hijo escribe una página y devuelve un recibo pequeño. El padre confirma el manifiesto al terminar.",
  pattern: "Cursor → subworkflow → página → escritura → recibo → repetir",
  requires: [
    "Workflow padre e hijo con Execute Sub-workflow Trigger, credenciales de fuente/destino y registro persistente.",
    "Un resultado BigQuery con jobId y location, o una consulta SQL con cursor estable y un período cerrado.",
    "Registro por runId y pageKey: lectura, escritura confirmada, reintentos y casos ambiguos.",
  ],
  tags: [
    "BigQuery",
    "SQL",
    "chunks",
    "payload",
    "timeout",
    "paginación",
    "Loop Over Items",
  ],
  performance: true,
  steps: [
    monthlyStep(
      "parent-context",
      "PADRE · Coordinar",
      "Set / Edit Fields",
      "Preparar un descriptor de página",
      "El padre no descarga primero todas las filas.",
      [
        "Guardá runId, reportId, jobId, location, pageToken y pageSize. Dos registros por página son solo una muestra didáctica, no una recomendación de tamaño.",
        "Filtrá columnas y período en la fuente. En BigQuery ejecutá el job una vez y leé su resultado por páginas; no repitas la consulta completa por cada página.",
        "Para SQL usá clave estable, orden determinista y límite superior del snapshot. Evitá OFFSET creciente cuando un cursor por clave sea viable.",
      ],
      [],
      demoItems(chunkContext),
    ),
    monthlyStep(
      "parent-call",
      "PADRE · Coordinar",
      "Execute Workflow",
      "Llamar al trabajador de una página",
      "Al hijo viajan IDs y un cursor, no el array del reporte.",
      [
        "En el editor se llama Execute Sub-workflow. Elegí el hijo y Run once with all items para pasar un único descriptor.",
        "Configurá el trigger del hijo con esos campos o Accept all data. Para este ejemplo secuencial activá Wait for Sub-Workflow Completion.",
        "Esperar al hijo no elimina el timeout del padre: el presupuesto incluye lectura, escritura, esperas y reintentos de todos los lotes.",
      ],
      demoItems(chunkContext),
      demoItems(chunkContext),
      {
        outputLabel:
          "Contrato de entrada del hijo; no es el resultado del nodo padre",
      },
    ),
    monthlyStep(
      "child-trigger",
      "HIJO · Procesar una página",
      "Execute Sub-workflow Trigger",
      "Recibir el descriptor",
      "Cada ejecución del hijo trabaja con una página y contexto mínimo.",
      [
        "Agregá When Executed by Another Workflow / Execute Sub-workflow Trigger.",
        "Validá que el workflow llamador esté permitido y que IDs, pageSize y cursor correspondan al run.",
      ],
      demoItems(chunkContext),
      demoItems(chunkContext),
    ),
    monthlyStep(
      "child-fetch",
      "HIJO · Procesar una página",
      "HTTP Request",
      "Leer una página desde BigQuery",
      "Controlamos la lectura en la fuente; partir el array después de descargarlo entero llega tarde.",
      [
        "BigQuery: API jobs.getQueryResults con proyecto, jobId y location. Enviá maxResults = pageSize y pageToken solo cuando exista.",
        "Si jobComplete=false, esperá y consultá otra vez con reintentos acotados. Un job pendiente no equivale a final de datos.",
        "El nodo nativo BigQuery puede devolver todas las páginas aunque maxResults sea pequeño. Para esta frontera por página controlá la API o verificá el comportamiento de tu versión.",
        "En SQL usá las columnas necesarias con WHERE id > cursor AND id <= highWatermark ORDER BY id LIMIT tamaño, parámetros enlazados y un snapshot/clave estable.",
      ],
      demoItems(chunkContext),
      {
        jobComplete: true,
        totalRows: "5",
        rows: [
          { id: "1", fecha: "2026-10-01", total: 12000 },
          { id: "2", fecha: "2026-10-02", total: 8000 },
        ],
        pageToken: "demo-page-2",
      },
      {
        outputLabel:
          "Página normalizada para enseñar el patrón; la API real usa schema y rows.f.v",
        snippet:
          "SELECT id, fecha, total\nFROM reporte_snapshot\nWHERE periodo = $1\n  AND id > $2\n  AND id <= $3\nORDER BY id\nLIMIT $4;",
        snippetLabel: "Alternativa SQL por cursor (PostgreSQL)",
        snippetLanguage: "sql",
      },
    ),
    monthlyStep(
      "child-write",
      "HIJO · Procesar una página",
      "Google Sheets",
      "Escribir y conciliar este lote",
      "Se normalizan solo las filas de la página y se usan claves estables.",
      [
        "Convertí schema y rows.f.v de BigQuery a columnas tipadas antes de Sheets. No envíes la respuesta cruda como una sola celda.",
        "Escribí al reportId y pestaña resueltos. Incluí runId y rowKey estable por fila.",
        "Acotá cada petición por bytes además de filas; verificá cuántas llamadas realiza tu versión del nodo para ese lote.",
        "Registrá chunkKey, rango y cantidad confirmada. Ante timeout de escritura, conciliá antes de repetir Append: el servidor pudo haber escrito.",
      ],
      demoItems(
        {
          runId: chunkContext.runId,
          rowKey: "ventas-2026-10|1",
          fecha: "2026-10-01",
          total: 12000,
        },
        {
          runId: chunkContext.runId,
          rowKey: "ventas-2026-10|2",
          fecha: "2026-10-02",
          total: 8000,
        },
      ),
      {
        chunkKey: "demo-job:page-1",
        confirmedRows: 2,
        status: "confirmed",
      },
      {
        outputLabel:
          "Recibo del registro de control; no es una respuesta nativa de Sheets",
      },
    ),
    monthlyStep(
      "child-return",
      "HIJO · Procesar una página",
      "Set / Edit Fields",
      "Devolver solo el recibo",
      "Los datos pesados no vuelven al padre.",
      [
        "El último nodo del hijo devuelve solo runId, chunkKey, rowsWritten, nextPageToken y done.",
        "Emití el recibo después de la escritura confirmada y su checkpoint. No conviertas un error en un recibo de éxito.",
        "No devuelvas rows, valores de celdas, binarios ni el objeto completo de la consulta.",
      ],
      demoItems({
        chunkKey: "demo-job:page-1",
        confirmedRows: 2,
        status: "confirmed",
        pageToken: "demo-page-2",
      }),
      demoItems(chunkAck),
    ),
    monthlyStep(
      "parent-next",
      "PADRE · Repetir o finalizar",
      "IF",
      "¿Quedan páginas?",
      "La próxima llamada usa el cursor confirmado de la anterior.",
      [
        "Boolean: done is false. True → guardar nextPageToken, pasar por Wait/revisión de presupuesto y volver a Execute Sub-workflow. False → conciliar el manifiesto.",
        "Evaluá el final después de jobComplete=true y de confirmar la página actual; una página corta no implica necesariamente final.",
        "Loop Over Items sirve para descriptores o particiones pequeños ya conocidos. No cargues todas las filas para luego intentar ahorrar memoria partiéndolas.",
      ],
      demoItems(chunkAck),
      {
        true: demoItems({
          ...chunkContext,
          pageToken: chunkAck.nextPageToken,
        }),
        false: [],
      },
      {
        route: "true · siguiente cursor",
        branch:
          "True pasa por la espera/presupuesto y vuelve a Execute Sub-workflow. Cuando done=true, false permite la conciliación final. Este recorrido muestra una iteración y luego la condición de cierre.",
      },
    ),
    monthlyStep(
      "parent-wait",
      "PADRE · Repetir o finalizar",
      "Wait",
      "Respetar cuotas y presupuesto",
      "Una pausa regula el ritmo, pero también consume tiempo del proceso.",
      [
        "Para 429 y errores transitorios usá backoff exponencial con jitter, máximo de intentos y presupuesto total.",
        "Antes de otra página, revisá el tiempo restante. Si no alcanza, persistí el cursor y continuá en una nueva ejecución controlada.",
        "Con hijos asíncronos, un coordinador persistente debe esperar todos los estados confirmados. Lanzarlos sin esperar no habilita el email de éxito.",
      ],
      demoItems({ ...chunkContext, pageToken: "demo-page-2" }),
      {
        cursorPersistido: "demo-page-2",
        accion: "continuar o reprogramar según presupuesto",
      },
      {
        outputLabel:
          "Decisión del coordinador; esta guía no implementa una cola",
      },
    ),
    monthlyStep(
      "parent-confirm",
      "PADRE · Confirmar",
      "IF",
      "Confirmar todas las páginas",
      "El padre consulta un manifiesto compacto de resultados confirmados.",
      [
        "La muestra completa tiene tres páginas: 2, 2 y 1 filas. Comprobá 5 esperadas, 5 escritas, todas las páginas confirmadas y cero escrituras ambiguas.",
        "Guardá el control en almacenamiento persistente; no acumules la respuesta completa de cada lote en el padre.",
        "Totales coincidentes no detectan por sí solos duplicados: conciliá claves/rangos y un control independiente de la fuente.",
      ],
      {
        expectedRows: 5,
        confirmedRows: 5,
        confirmedPages: 3,
        pendingPages: 0,
        ambiguousWrites: 0,
        allPagesComplete: true,
      },
      {
        true: demoItems({
          runId: chunkContext.runId,
          reportId: chunkContext.reportId,
          verified: true,
        }),
        false: [],
      },
      {
        branch:
          "Solo true continúa. Si falta una página se detiene o reanuda, sin email de éxito.",
      },
    ),
    monthlyStep(
      "parent-email",
      "PADRE · Confirmar",
      "Gmail",
      "Enviar una sola confirmación",
      "La notificación depende del cierre confirmado de todo el run.",
      [
        "Enviá el enlace y las filas verificadas; registrá la notificación por runId.",
        "No envíes un email por página ni declares completo el reporte apenas se lanzó un hijo asíncrono.",
      ],
      demoItems({
        runId: chunkContext.runId,
        reportId: chunkContext.reportId,
        verified: true,
      }),
      {
        para: "reportes@empresa.example",
        asunto: "Carga confirmada",
        filasVerificadas: 5,
      },
      { outputLabel: "Email propuesto; no se envía desde esta página" },
    ),
  ],
  exercise:
    "¿Loop Over Items con batch size 500 evita exceder el payload si antes descargaste un millón de filas?",
  answer:
    "No. Ya cargaste todo el resultado. Paginá en la fuente, pasá solo el descriptor al hijo y devolvé un recibo. El tamaño depende de bytes, memoria, cuotas y duración, no solo de filas.",
  production:
    "No existe un tamaño universal seguro de chunk. Medí bytes serializados, memoria máxima, duración y llamadas reales. Acotá concurrencia, intentos y tiempo. Si el hijo devuelve todos los datos o el padre espera todos los lotes, todavía pueden superarse límites.",
};
businessExamples.push(buildMonthlyExample(monthlyScenario), chunkExample);


const saved = readSaved();
const allowed = new Set(questions.map(q=>q.id));
state.solved = Array.isArray(saved.solved)
  ? [...new Set(saved.solved.filter(id=>allowed.has(id)))] : [];
state.attempts = readQuizAttempts(saved.attempts);
let currentView = "lab";
function showView(view, focus = true) {
  if (view === "roadmap") view = "examples";
  if (!["lab", "quiz", "examples"].includes(view))
    view = "lab";
  currentView = view;
  document.querySelectorAll("main > section").forEach((section) => {
    section.hidden = section.id !== `view-${view}`;
  });
  document.querySelectorAll(".view-tab").forEach((btn) => {
    if (btn.dataset.view === view)
      btn.setAttribute("aria-current", "page");
    else btn.removeAttribute("aria-current");
  });
  if (location.hash !== `#${view}`)
    history.replaceState(null, "", `#${view}`);
  if (focus)
    document
      .querySelector(`#view-${view} h2`)
      .focus({ preventScroll: true });
}
document.querySelectorAll("[data-view]").forEach((btn) =>
  btn.addEventListener("click", () => {
    showView(btn.dataset.view);
    $("main").scrollIntoView({ behavior: "instant", block: "start" });
  }),
);
window.addEventListener("hashchange", () =>
  showView(location.hash.slice(1)),
);
// The lab simulates Edit Fields and IF without evaluating expressions from input.
const samples = {
  normal: [
    { json: { name: "Ana", email: " ANA@EJEMPLO.COM ", score: 85 } },
    { json: { name: "Bruno", email: "bruno@ejemplo.com", score: 45 } },
    { json: { name: "Carla", email: " Carla@Ejemplo.com ", score: 70 } },
  ],
  missing: [
    { json: { name: "Ana", email: null, score: 85 } },
    { json: { name: "Bruno" } },
    { json: { name: "Carla", email: " CARLA@EJEMPLO.COM ", score: 70 } },
  ],
  empty: [],
};
let labItems = [];
let labStep = 2;
let labJsonDirty = false;

function labName(data, index) {
  return typeof data.name === "string" && data.name.trim()
    ? data.name
    : "Lead " + (index + 1);
}

function renderLeadEditors() {
  const container = $("labLeads");
  container.innerHTML = labItems
    .map(({ json: lead }, index) => {
      const number = index + 1;
      return (
        '<fieldset class="lab-lead" data-lead="' +
        index +
        '">' +
        "<legend>Lead " +
        number +
        "</legend>" +
        '<label>Nombre<input data-field="name" value="' +
        escapeHTML(typeof lead.name === "string" ? lead.name : "") +
        '" /></label>' +
        '<label>Email<input data-field="email" inputmode="email" value="' +
        escapeHTML(lead.email ?? "") +
        '" /></label>' +
        '<label>Puntaje<input data-field="score" type="number" step="any" value="' +
        (lead.score ?? "") +
        '" /></label>' +
        '<button class="small ghost" data-remove-lead aria-label="Quitar lead ' +
        number +
        '">×</button>' +
        "</fieldset>"
      );
    })
    .join("");
  if (!labItems.length)
    container.innerHTML =
      '<p class="lab-empty">Todavía no hay leads. Agregá uno o cargá los datos de ejemplo.</p>';
  $("addLead").disabled = labItems.length >= 100;
}

function syncLabJson() {
  if (!labJsonDirty)
    $("labInput").value = JSON.stringify(labItems, null, 2);
}

function setLabItems(items) {
  labItems = structuredClone(items);
  labJsonDirty = false;
  $("labInput").removeAttribute("aria-invalid");
  $("labJsonError").hidden = true;
  syncLabJson();
  renderLeadEditors();
  renderLab();
}

function loadSample(key) {
  setLabItems(samples[key]);
}

function readLabInput() {
  const input = $("labInput").value;
  if (input.length > 100000)
    throw new Error("Usá un JSON de hasta 100.000 caracteres.");
  let items;
  try {
    items = JSON.parse(input);
  } catch {
    throw new Error(
      "Revisá las comillas, las comas y los corchetes del JSON.",
    );
  }
  if (!Array.isArray(items) || items.length > 100)
    throw new Error("Usá un array con un máximo de 100 items.");
  for (const [index, item] of items.entries()) {
    const data = item?.json;
    const label = "Item " + (index + 1) + ": ";
    if (!data || typeof data !== "object" || Array.isArray(data))
      throw new Error(label + 'debe contener un objeto "json".');
    if (data.email != null && typeof data.email !== "string")
      throw new Error(
        label + "email debe ser texto, null o estar ausente.",
      );
    if (data.score != null && !Number.isFinite(data.score))
      throw new Error(
        label +
          'score debe ser numérico, null o estar ausente. Probá 85 en lugar de "85".',
      );
  }
  return items;
}

function leadValue(value) {
  if (value == null) return "Sin valor";
  if (typeof value === "string") return escapeHTML(JSON.stringify(value));
  return escapeHTML(value);
}

function leadList(rows, renderItem) {
  if (!rows.length) return '<p class="lab-empty">Sin items</p>';
  return (
    '<ul class="lab-output-list">' +
    rows
      .map(
        ({ source, item, index }) =>
          '<li data-lab-result="' +
          index +
          '"><strong>' +
          escapeHTML(labName(item.json, index)) +
          "</strong>" +
          renderItem(source.json, item.json) +
          "</li>",
      )
      .join("") +
    "</ul>"
  );
}

function fieldChange(label, before, after) {
  const oldValue = leadValue(before);
  const newValue = leadValue(after);
  const change =
    before === after
      ? newValue
      : oldValue +
        ' → <span class="lab-value-changed">' +
        newValue +
        "</span>";
  return '<span class="lab-value">' + label + " " + change + "</span>";
}

function leadRows(input, output) {
  return output.map((item, index) => ({
    source: input[index],
    item,
    index,
  }));
}

function partitionLeads(rows, threshold, inclusive) {
  const branches = { true: [], false: [] };
  for (const row of rows) {
    const score = row.item.json.score;
    const passes = inclusive ? score >= threshold : score > threshold;
    branches[passes].push(row);
  }
  return branches;
}

function renderLeadBranches(
  branches,
  threshold,
  operator,
  scope = "lab",
) {
  const labels =
    scope === "mission"
      ? ["true · Ventas", "false · Revisión"]
      : ["true · Pasa", "false · No pasa"];
  return (
    '<div class="lab-branches">' +
    [true, false]
      .map((passed, index) => {
        const branch = branches[passed];
        const items = leadList(
          branch,
          (_, item) =>
            '<span class="lab-decision">' +
            escapeHTML(item.score + " " + operator + " " + threshold) +
            (passed ? " · cumple" : " · no cumple") +
            "</span>",
        );
        return (
          '<section class="lab-branch' +
          (passed ? "" : " is-false") +
          '" data-' +
          scope +
          '-branch="' +
          passed +
          '"><h4>' +
          labels[index] +
          " (" +
          branch.length +
          ")</h4>" +
          items +
          "</section>"
        );
      })
      .join("") +
    "</div>"
  );
}

function renderLab() {
  const thresholdInput = $("threshold");
  const threshold = thresholdInput.valueAsNumber;
  const validRule =
    Number.isInteger(threshold) && thresholdInput.validity.valid;
  const invalidScore = $("labLeads").querySelector("input:invalid");
  const inclusive = $("labOperator").value === "gte";
  const operator = inclusive ? "≥" : ">";
  const transformed = labItems.map((item) => ({
    json: {
      ...item.json,
      email: (item.json.email ?? "").trim().toLowerCase(),
      score: item.json.score ?? 0,
    },
  }));
  const rows = leadRows(labItems, transformed);
  const branches =
    validRule && !invalidScore
      ? partitionLeads(rows, threshold, inclusive)
      : { true: [], false: [] };
  const { true: accepted, false: rejected } = branches;
  const error = invalidScore
    ? "Ingresá un puntaje numérico o dejá el campo vacío."
    : !validRule
      ? "El mínimo debe ser un entero entre 0 y 100."
      : "";
  $("labError").textContent = error;
  $("labError").hidden = !error;
  thresholdInput.setAttribute("aria-invalid", String(!validRule));
  $("labInputCount").textContent = labItems.length + " items";
  $("labEditCount").textContent = transformed.length + " items";
  $("labIfCount").textContent = error
    ? "Revisá la entrada"
    : accepted.length + " true · " + rejected.length + " false";

  const titles = [
    "Datos de entrada",
    "Antes y después",
    "Decisión del IF",
  ];
  const descriptions = [
    "Cada lead entra como un item. Los datos de ejemplo se muestran tal como llegan al flujo.",
    "Edit Fields quita espacios del email, lo convierte a minúsculas y usa 0 cuando falta el puntaje.",
    "IF evalúa el puntaje de cada item y lo envía a una de las dos ramas.",
  ];
  $("labStepTitle").textContent = titles[labStep];
  $("labHelp").textContent = descriptions[labStep];
  document.querySelectorAll(".lab-node").forEach((button) => {
    if (Number(button.dataset.step) === labStep)
      button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  });

  let output;
  let expression;
  if (labStep === 0) {
    $("labVisual").innerHTML = leadList(
      rows,
      (input) =>
        '<span class="lab-value">Email ' +
        leadValue(input.email) +
        "</span>" +
        '<span class="lab-value">Puntaje ' +
        leadValue(input.score) +
        "</span>",
    );
    output = labItems;
    expression = "{{ $json.email }}";
  } else if (labStep === 1) {
    $("labVisual").innerHTML = leadList(
      rows,
      (input, item) =>
        fieldChange("Email", input.email, item.email) +
        fieldChange("Puntaje", input.score, item.score),
    );
    output = transformed;
    expression =
      'email: {{ ($json.email ?? "").trim().toLowerCase() }}\nscore: {{ $json.score ?? 0 }}';
  } else if (error) {
    $("labVisual").innerHTML =
      '<p class="lab-empty">Corregí el puntaje para ver las dos ramas.</p>';
  } else {
    $("labVisual").innerHTML = renderLeadBranches(
      branches,
      threshold,
      operator,
    );
    output = {
      true: accepted.map(({ item }) => item),
      false: rejected.map(({ item }) => item),
    };
    expression =
      "Valor izquierdo: {{ $json.score }}\nTipo: Number · Operación: " +
      (inclusive ? "is greater than or equal to" : "is greater than") +
      "\nValor derecho: " +
      threshold;
  }
  $("labOutput").textContent =
    output === undefined
      ? "Corregí el puntaje para inspeccionar la salida."
      : JSON.stringify(output, null, 2);
  $("labExpression").textContent = expression || "";
  $("copyExpression").disabled = !expression;
  const status =
    labStep === 2 && !error
      ? "Rama true: " +
        accepted.length +
        ". Rama false: " +
        rejected.length +
        "."
      : "";
  if ($("labStatus").textContent !== status)
    $("labStatus").textContent = status;
}

document
  .querySelectorAll("[data-sample]")
  .forEach((button) =>
    button.addEventListener("click", () =>
      loadSample(button.dataset.sample),
    ),
  );
document.querySelectorAll(".lab-node").forEach((button) => {
  button.querySelector(".lab-node-icon").innerHTML = nodeIcon(
    button.dataset.labIcon,
  );
  button.addEventListener("click", () => {
    labStep = Number(button.dataset.step);
    renderLab();
  });
});
$("labLeads").addEventListener("input", (event) => {
  const input = event.target;
  const lead =
    labItems[Number(input.closest("[data-lead]").dataset.lead)].json;
  const field = input.dataset.field;
  if (input.validity.badInput) {
    renderLab();
    return;
  }
  if (field === "score") {
    if (input.value === "") delete lead.score;
    else lead.score = input.valueAsNumber;
  } else {
    lead[field] = input.value;
  }
  syncLabJson();
  renderLab();
});
$("labLeads").addEventListener("click", (event) => {
  const button = event.target.closest("[data-remove-lead]");
  if (!button) return;
  const index = Number(button.closest("[data-lead]").dataset.lead);
  labItems.splice(index, 1);
  syncLabJson();
  renderLeadEditors();
  renderLab();
  const nextIndex = Math.min(index, labItems.length - 1);
  (
    $("labLeads").querySelector(
      '[data-lead="' + nextIndex + '"] [data-remove-lead]',
    ) || $("addLead")
  ).focus();
});
$("addLead").addEventListener("click", () => {
  if (labItems.length >= 100) return;
  labItems.push({ json: { name: "", email: "", score: 0 } });
  syncLabJson();
  renderLeadEditors();
  renderLab();
  $("labLeads").querySelector(".lab-lead:last-child input").focus();
});
$("resetLab").addEventListener("click", () => {
  $("threshold").value = 70;
  $("labOperator").value = "gte";
  labStep = 2;
  loadSample("normal");
});
$("threshold").addEventListener("input", renderLab);
$("labOperator").addEventListener("change", renderLab);
$("labInput").addEventListener("input", () => {
  labJsonDirty = true;
  $("labInput").removeAttribute("aria-invalid");
  $("labJsonError").hidden = true;
});
$("runLab").addEventListener("click", () => {
  try {
    setLabItems(readLabInput());
  } catch (error) {
    $("labInput").setAttribute("aria-invalid", "true");
    $("labJsonError").textContent = error.message;
    $("labJsonError").hidden = false;
  }
});
$("copyExpression").addEventListener("click", async () => {
  // The IF inspector includes a configuration guide, so copy its text as displayed.
  try {
    await navigator.clipboard.writeText($("labExpression").textContent);
    toast("Copiado al portapapeles");
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("labExpression"));
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    toast("Seleccionado. Usá Ctrl+C o ⌘C para copiar.");
  }
});
const missionChoices = [
  {
    name: "IF",
    explanation:
      "IF conserva los items en dos ramas. Ahora elegí qué dato querés comparar.",
  },
  {
    name: "Filter",
    explanation:
      "Filter dejaría pasar los que cumplen y descartaría los demás. Buscá un nodo con ramas true y false.",
  },
  {
    name: "Set / Edit Fields",
    explanation:
      "Edit Fields cambia campos del item. Para tomar una decisión necesitás un nodo que separe los resultados.",
  },
];
const missionItems = samples.normal.map(({ json: { name, score } }) => ({
  json: { name, score },
}));
const missionGoal = 70;
const missionConfiguration = $("missionConfig");

function setLabMode(mode) {
  $("labMission").hidden = mode !== "mission";
  $("labFree").hidden = mode !== "free";
  document.querySelectorAll("[data-lab-mode]").forEach((button) => {
    button.setAttribute(
      "aria-pressed",
      String(button.dataset.labMode === mode),
    );
  });
}

document
  .querySelectorAll("[data-lab-mode]")
  .forEach((button) =>
    button.addEventListener("click", () =>
      setLabMode(button.dataset.labMode),
    ),
  );

$("missionLeads").innerHTML = missionItems
  .map(
    ({ json: item }) =>
      "<li><strong>" +
      escapeHTML(item.name) +
      "</strong><span>" +
      item.score +
      " puntos</span></li>",
  )
  .join("");
$("missionNodes").innerHTML = missionChoices
  .map(
    ({ name }, index) =>
      '<button type="button" data-mission-node="' +
      index +
      '" aria-pressed="false">' +
      nodeIcon(name) +
      escapeHTML(nodeLabel(name)) +
      "</button>",
  )
  .join("");
$("missionInput").textContent = JSON.stringify(missionItems, null, 2);

function showMissionResult(
  message,
  complete = false,
  branches = null,
  config = null,
) {
  $("missionResult").textContent = message;
  $("missionResult").dataset.complete = String(complete);
  $("missionTransfer").hidden = !complete;
  $("missionBranches").innerHTML = branches
    ? renderLeadBranches(
        branches,
        config.valor,
        config.operador === "is greater than" ? ">" : "≥",
        "mission",
      )
    : "";
  $("missionOutput").textContent = config
    ? JSON.stringify(
        {
          condicion: config,
          salidas: {
            true: branches.true.map(({ item }) => item),
            false: branches.false.map(({ item }) => item),
          },
        },
        null,
        2,
      )
    : "Ejecutá la regla para inspeccionar su configuración y sus salidas.";
}
showMissionResult(
  "Elegí un nodo y ejecutá una regla para ver las dos ramas.",
);

$("missionNodes").addEventListener("click", (event) => {
  const button = event.target.closest("[data-mission-node]");
  if (!button) return;
  const choice = missionChoices[Number(button.dataset.missionNode)];
  const isIf = choice.name === "IF";
  $("missionNodes")
    .querySelectorAll("button")
    .forEach((option) => {
      option.setAttribute("aria-pressed", String(option === button));
    });
  $("missionNodeFeedback").textContent = choice.explanation;
  $("missionNodeFeedback").hidden = false;
  missionConfiguration.hidden = !isIf;
  $("missionPrediction").hidden = !isIf;
  showMissionResult(
    isIf
      ? "Configurá una regla y probala con los tres leads."
      : "Volvé a elegir un nodo con dos salidas.",
  );
});
missionConfiguration.addEventListener("input", () => {
  if ($("missionBranches").hasChildNodes())
    showMissionResult(
      "Volvé a ejecutar para actualizar las ramas y comprobar tu predicción.",
    );
});
missionConfiguration.addEventListener("submit", (event) => {
  event.preventDefault();
  const field = $("missionField").value;
  const type = $("missionType").value;
  const operator = $("missionOperator").value;
  const minimum = $("missionThreshold").valueAsNumber;
  if (field !== "score") {
    showMissionResult(
      "Elegiste " +
        field +
        ". Buscá el campo que contiene los puntos de cada lead.",
    );
    return;
  }
  if (type !== "number") {
    showMissionResult(
      "Los puntajes entran como números. Elegí Number para compararlos como cantidades.",
    );
    return;
  }

  const branches = partitionLeads(
    leadRows(missionItems, missionItems),
    minimum,
    operator === "gte",
  );
  const complete = operator === "gte" && minimum === missionGoal;
  const passesBoundary = branches.true.some(
    ({ item }) => item.json.score === missionGoal,
  );
  const prediction = $("missionExpected").value;
  const predictionFeedback = prediction
    ? " Tu predicción para Carla " +
      (prediction === String(passesBoundary)
        ? "coincidió"
        : "no coincidió") +
      " con la ejecución."
    : "";
  let feedback;
  if (complete) {
    feedback =
      "Misión resuelta. Carla va a true porque 70 es igual al mínimo y tu regla incluye la igualdad.";
  } else if (minimum !== missionGoal) {
    feedback =
      "Tu regla usa " +
      minimum +
      " como mínimo. El negocio pide 70. Corregí el valor y volvé a ejecutar.";
  } else {
    feedback =
      "Con > 70, Carla queda en false. La consigna dice «70 o más». Probá un operador que incluya el valor 70.";
  }
  showMissionResult(feedback + predictionFeedback, complete, branches, {
    campo: "{{ $json.score }}",
    tipo: "Number",
    operador:
      operator === "gte"
        ? "is greater than or equal to"
        : "is greater than",
    valor: minimum,
  });
  $("missionResult").focus();
});

$("resetMission").addEventListener("click", () => {
  missionConfiguration.reset();
  $("missionExpected").value = "";
  missionConfiguration.querySelector("details").open = false;
  missionConfiguration.hidden = true;
  $("missionPrediction").hidden = true;
  $("missionNodeFeedback").hidden = true;
  $("missionNodes")
    .querySelectorAll("button")
    .forEach((button) => button.setAttribute("aria-pressed", "false"));
  showMissionResult(
    "Elegí un nodo y ejecutá una regla para ver las dos ramas.",
  );
  $("missionNodes").querySelector("button").focus();
});

const workflowStarter = {
  name: "Misión n8n · Separar leads para ventas",
  nodes: [
    {
      id: "0b6f0f62-6f38-4062-9b3f-ef2d38cd85a6",
      name: "Manual Trigger",
      type: "n8n-nodes-base.manualTrigger",
      typeVersion: 1,
      position: [0, 0],
      parameters: {},
    },
    {
      id: "389c0c2d-97a8-4b55-b954-cc7130856a1b",
      name: "Leads de prueba",
      type: "n8n-nodes-base.code",
      typeVersion: 2,
      position: [240, 0],
      parameters: {
        mode: "runOnceForAllItems",
        language: "javaScript",
        jsCode: "return " + JSON.stringify(missionItems, null, 2) + ";",
      },
    },
  ],
  connections: {
    "Manual Trigger": {
      main: [[{ node: "Leads de prueba", type: "main", index: 0 }]],
    },
  },
  settings: { executionOrder: "v1" },
  active: false,
};
$("missionDownload").href =
  "data:application/json;charset=utf-8," +
  encodeURIComponent(JSON.stringify(workflowStarter, null, 2));

const emptyQuizAttempt = (level) => ({
  picks: level.questions.map(() => null),
  submitted: false,
});

function readQuizAttempts(saved) {
  const attempts = {};
  for (const level of quizLevels) {
    const attempt = saved?.[level.id];
    if (
      !Array.isArray(attempt?.picks) ||
      attempt.picks.length !== level.questions.length
    )
      continue;
    const picks = attempt.picks.map((pick, index) =>
      Number.isInteger(pick) &&
      pick >= 0 &&
      pick < level.questions[index].options.length
        ? pick
        : null,
    );
    attempts[level.id] = {
      picks,
      submitted:
        attempt.submitted === true &&
        picks.every((pick) => pick !== null),
    };
  }
  return attempts;
}

let quizLevel = quizLevels[0];
const quizPositions = {};
const quizAttempt = () =>
  state.attempts[quizLevel.id] || emptyQuizAttempt(quizLevel);
const quizPosition = (attempt) =>
  quizPositions[quizLevel.id] ?? Math.max(0, attempt.picks.indexOf(null));

function quizScore(level, attempt) {
  return level.questions.filter(
    (question, index) => attempt.picks[index] === question.answer,
  ).length;
}

function renderQuizLevels() {
  $("quizLevels").innerHTML = quizLevels
    .map((level) => {
      const attempt = state.attempts[level.id];
      const answered =
        attempt?.picks.filter((pick) => pick !== null).length ?? 0;
      const score = attempt?.submitted
        ? quizScore(level, attempt) + " de 10 correctas"
        : answered
          ? answered + " de 10 respondidas"
          : "10 preguntas";
      return (
        '<button class="quiz-level" data-quiz-level="' +
        level.id +
        '" aria-pressed="' +
        (level === quizLevel) +
        '">' +
        "<strong>Nivel " +
        level.name.toLowerCase() +
        "</strong><span>" +
        level.description +
        "</span><small>" +
        score +
        "</small></button>"
      );
    })
    .join("");
}

function renderQuestion() {
  const attempt = quizAttempt();
  const index = quizPosition(attempt);
  const question = quizLevel.questions[index];
  const pick = attempt.picks[index];
  const answeredCount = attempt.picks.filter(
    (value) => value !== null,
  ).length;
  const submitted = attempt.submitted;
  const score = submitted ? quizScore(quizLevel, attempt) : null;
  const options = question.options
    .map((option, optionIndex) => {
      const selected = pick === optionIndex;
      let resultClass = "";
      let status = "";
      if (submitted && optionIndex === question.answer) {
        resultClass = " correct";
        status = selected
          ? " · Tu respuesta, correcta"
          : " · Respuesta correcta";
      } else if (submitted && selected) {
        resultClass = " incorrect";
        status = " · Tu respuesta";
      }
      return (
        '<button class="answer' +
        resultClass +
        '" data-answer="' +
        optionIndex +
        '" aria-pressed="' +
        selected +
        '"' +
        (submitted ? " disabled" : "") +
        '><span aria-hidden="true">' +
        "ABC"[optionIndex] +
        "</span><strong>" +
        escapeHTML(option) +
        "</strong>" +
        (status ? "<small>" + status + "</small>" : "") +
        "</button>"
      );
    })
    .join("");
  const feedback = submitted
    ? '<div class="feedback" id="quizFeedback"><strong>' +
      (pick === question.answer ? "Correcto" : "Revisá esta respuesta") +
      "</strong><p>" +
      escapeHTML(question.why) +
      '</p><div class="actions"><button class="small" id="quizNode">Ver ' +
      escapeHTML(question.node) +
      '</button><a href="' +
      question.doc +
      '" target="_blank" rel="noopener noreferrer">Documentación →</a></div></div>'
    : "";
  $("quizPanel").innerHTML =
    '<p class="question-number">PREGUNTA ' +
    (index + 1) +
    " DE 10 · " +
    escapeHTML(question.topic.toUpperCase()) +
    "</p>" +
    '<h3 class="question-title" id="currentQuestion" tabindex="-1">' +
    escapeHTML(question.q) +
    "</h3>" +
    '<div class="answers" role="group" aria-labelledby="currentQuestion">' +
    options +
    "</div>" +
    feedback +
    '<div class="actions quiz-actions">' +
    '<button class="small" id="quizPrev"' +
    (index === 0 ? " disabled" : "") +
    ">← Anterior</button>" +
    '<button class="small" id="quizNext"' +
    (index === quizLevel.questions.length - 1 ? " disabled" : "") +
    ">Siguiente →</button></div>";
  $("quizSummary").textContent = submitted
    ? score + "/10 correctas"
    : answeredCount + "/10 respondidas";
  $("quizProgress").style.width =
    (submitted ? score : answeredCount) * 10 + "%";
  $("quizStatus").textContent = submitted
    ? "Elegí una pregunta para revisar su explicación."
    : "Podés cambiar tus respuestas antes de entregar.";
  $("submitQuiz").hidden = submitted;
  $("submitQuiz").disabled = answeredCount !== quizLevel.questions.length;
  $("retryQuiz").hidden = !submitted;
  $("questionMap").innerHTML = quizLevel.questions
    .map((item, itemIndex) => {
      const answered = attempt.picks[itemIndex] !== null;
      const correct =
        submitted && attempt.picks[itemIndex] === item.answer;
      const status = submitted
        ? correct
          ? ", correcta"
          : ", incorrecta"
        : answered
          ? ", respondida"
          : "";
      const marker = submitted
        ? correct
          ? " ✓"
          : " ×"
        : answered
          ? " •"
          : "";
      return (
        '<button class="' +
        (answered ? "done" : "") +
        '" data-question="' +
        itemIndex +
        '" aria-current="' +
        (index === itemIndex) +
        '" aria-label="Pregunta ' +
        (itemIndex + 1) +
        status +
        '">' +
        (itemIndex + 1) +
        marker +
        "</button>"
      );
    })
    .join("");
  renderQuizLevels();
}

function goToQuestion(index) {
  quizPositions[quizLevel.id] = index;
  renderQuestion();
  $("currentQuestion").focus();
}

$("quizLevels").addEventListener("click", (event) => {
  const button = event.target.closest("[data-quiz-level]");
  if (!button) return;
  quizLevel = quizLevels.find(
    (level) => level.id === button.dataset.quizLevel,
  );
  renderQuestion();
  $("quizLevels")
    .querySelector('[aria-pressed="true"]')
    .focus({ preventScroll: true });
});
$("quizPanel").addEventListener("click", (event) => {
  const attempt = quizAttempt();
  const index = quizPosition(attempt);
  const answer = event.target.closest("[data-answer]");
  if (answer && !attempt.submitted) {
    attempt.picks[index] = Number(answer.dataset.answer);
    state.attempts[quizLevel.id] = attempt;
    quizPositions[quizLevel.id] = index;
    saveState("quiz");
    renderQuestion();
    $("quizPanel")
      .querySelector('[aria-pressed="true"]')
      .focus({ preventScroll: true });
  }
  if (event.target.closest("#quizPrev") && index > 0)
    goToQuestion(index - 1);
  if (
    event.target.closest("#quizNext") &&
    index < quizLevel.questions.length - 1
  )
    goToQuestion(index + 1);
  if (event.target.closest("#quizNode")) {
    const nodeIndex = nodes.findIndex(
      (node) => node.name === quizLevel.questions[index].node,
    );
    if (nodeIndex >= 0) openModal(nodeIndex);
  }
});
$("questionMap").addEventListener("click", (event) => {
  const button = event.target.closest("[data-question]");
  if (button) goToQuestion(Number(button.dataset.question));
});
$("submitQuiz").addEventListener("click", () => {
  const attempt = quizAttempt();
  if (attempt.submitted || attempt.picks.some((pick) => pick === null))
    return;
  attempt.submitted = true;
  state.attempts[quizLevel.id] = attempt;
  const solved = new Set(state.solved);
  quizLevel.questions.forEach((question, index) => {
    if (attempt.picks[index] === question.answer) solved.add(question.id);
  });
  state.solved = [...solved];
  goToQuestion(
    Math.max(
      0,
      quizLevel.questions.findIndex(
        (question, index) => attempt.picks[index] !== question.answer,
      ),
    ),
  );
  saveState("quiz");
  $("quizSummary").focus();
});
$("retryQuiz").addEventListener("click", () => {
  state.attempts[quizLevel.id] = emptyQuizAttempt(quizLevel);
  saveState("quiz");
  goToQuestion(0);
});

$("resetProgress").addEventListener("click", () => {
  if (!window.confirm("¿Borrar las respuestas y resultados de los desafíos?")) return;
  state.solved = [];
  state.attempts = {};
  for (const level of quizLevels) delete quizPositions[level.id];
  quizLevel = quizLevels[0];
  saveState("quiz");
  renderQuestion();
  toast("Resultados borrados");
});
// Business recipes are illustrative snapshots, not an n8n execution engine.
const exampleAreas = {
  all: "Todos",
  fundamentos: "Flujos básicos",
  ventas: "Ventas",
  operaciones: "Operaciones",
  administracion: "Administración",
  soporte: "Soporte",
};
const exampleDocPaths = {
  "Google Drive": "app-nodes/n8n-nodes-base.googledrive",
  "Google BigQuery": "app-nodes/n8n-nodes-base.googlebigquery",
  "Postgres / MySQL": "app-nodes/n8n-nodes-base.postgres",
  Code: "core-nodes/n8n-nodes-base.code",
  "Execute Workflow": "core-nodes/n8n-nodes-base.executeworkflow",
  "Execute Sub-workflow Trigger":
    "core-nodes/n8n-nodes-base.executeworkflowtrigger",
  "Loop Over Items": "core-nodes/n8n-nodes-base.splitinbatches",
  Wait: "core-nodes/n8n-nodes-base.wait",
  "Stop and Error": "core-nodes/n8n-nodes-base.stopanderror",
  "Manual Trigger": "core-nodes/n8n-nodes-base.manualworkflowtrigger",
  "Set / Edit Fields": "core-nodes/n8n-nodes-base.set",
  "Split Out": "core-nodes/n8n-nodes-base.splitout",
  IF: "core-nodes/n8n-nodes-base.if",
  Webhook: "core-nodes/n8n-nodes-base.webhook",
  "Schedule Trigger": "core-nodes/n8n-nodes-base.scheduletrigger",
  Filter: "core-nodes/n8n-nodes-base.filter",
  Summarize: "core-nodes/n8n-nodes-base.summarize",
  "Google Sheets": "app-nodes/n8n-nodes-base.googlesheets",
  Gmail: "app-nodes/n8n-nodes-base.gmail",
  Slack: "app-nodes/n8n-nodes-base.slack",
  "n8n Form Trigger": "core-nodes/n8n-nodes-base.formtrigger",
  Switch: "core-nodes/n8n-nodes-base.switch",
  "Error Trigger": "core-nodes/n8n-nodes-base.errortrigger",
};
const exampleDoc = (name) =>
  `https://docs.n8n.io/integrations/builtin/${exampleDocPaths[name]}/`;
let exampleArea = "all",
  selectedExample = businessExamples[0].id,
  exampleStep = 0;
const currentExample = () =>
  businessExamples.find((example) => example.id === selectedExample);
$("exampleAreas").innerHTML = Object.entries(exampleAreas)
  .map(
    ([id, label]) =>
      `<button class="category" data-example-area="${id}" aria-pressed="${id === "all"}">${label}</button>`,
  )
  .join("");
function renderExamples() {
  const query = normalize($("exampleSearch").value);
  const visible = businessExamples.filter(
    (example) =>
      (exampleArea === "all" || example.area === exampleArea) &&
      (!query ||
        normalize(
          [
            example.title,
            example.need,
            example.result,
            example.pattern,
            ...(example.tags || []),
            ...example.steps.map((step) => step.node),
          ].join(" "),
        ).includes(query)),
  );
  if (
    visible.length &&
    !visible.some((example) => example.id === selectedExample)
  ) {
    selectedExample = visible[0].id;
    exampleStep = 0;
  }
  $("exampleCards").innerHTML = visible
    .map(
      (example) =>
        `<button class="case-card" data-example="${example.id}" aria-pressed="${example.id === selectedExample}" aria-controls="exampleDetail"><span class="case-label"><span>${exampleAreas[example.area]}</span><span>${example.level}</span></span><strong>${escapeHTML(example.title)}</strong><p>${escapeHTML(example.need)}</p><span class="case-pattern">${escapeHTML(example.pattern)}</span><span class="muted" style="font-size:10px">${example.steps.length} pasos · Explorar flujo →</span></button>`,
    )
    .join("");
  $("exampleCount").textContent =
    `${visible.length} de ${businessExamples.length} ejemplos`;
  $("exampleEmpty").hidden = visible.length > 0;
  $("exampleDetail").hidden = visible.length === 0;
  document
    .querySelectorAll("[data-example-area]")
    .forEach((button) =>
      button.setAttribute(
        "aria-pressed",
        String(button.dataset.exampleArea === exampleArea),
      ),
    );
  if (visible.length) renderExampleDetail();
}
function renderExampleDetail() {
  const example = currentExample();
  $("exampleLevel").textContent =
    `${exampleAreas[example.area].toUpperCase()} / ${example.level.toUpperCase()}`;
  $("exampleName").textContent = example.title;
  $("exampleNeed").textContent = example.need;
  $("exampleResult").textContent = example.result;
  $("exampleRequires").innerHTML = example.requires
    .map((text) => `<li>${escapeHTML(text)}</li>`)
    .join("");
  renderMonthlyControls(example);
  renderExampleFlow(example);
  $("exampleQuestion").textContent = example.exercise;
  $("exampleAnswer").textContent = example.answer;
  $("exampleProduction").textContent = example.production;
  $("exampleExercise").open = false;
  $("exampleSnippet").hidden = !example.snippet;
  $("exampleSnippet").open = false;
  $("exampleSnippetText").textContent = example.snippet || "";
  $("exampleSnippetLabel").textContent = example.snippetLabel || "";
  $("exampleToLab").hidden = !example.lab;
  renderExampleStep();
}
function renderExampleStep() {
  const example = currentExample(),
    step = example.steps[exampleStep];
  $("exampleStepStatus").textContent =
    `PASO ${exampleStep + 1} DE ${example.steps.length} · ${step.node}`;
  $("exampleStepTitle").textContent = step.title;
  $("exampleWhy").textContent = step.why;
  $("exampleSetup").innerHTML = step.setup
    .map((text) => `<li>${escapeHTML(text)}</li>`)
    .join("");
  const snippet = step.snippet || example.snippet;
  $("exampleSnippet").hidden = !snippet;
  $("exampleSnippet").open = false;
  $("exampleSnippetText").textContent = snippet || "";
  $("exampleSnippetLabel").textContent =
    step.snippetLabel || example.snippetLabel || "";
  $("exampleInput").textContent = JSON.stringify(step.input, null, 2);
  $("exampleOutput").textContent = JSON.stringify(step.output, null, 2);
  $("exampleOutputLabel").textContent = step.outputLabel;
  $("exampleBranch").textContent = step.branch || "";
  $("exampleBranch").hidden = !step.branch;
  $("exampleDocs").href = exampleDoc(step.node);
  $("exampleNode").textContent = `Ver ${step.node} en biblioteca →`;
  $("examplePrev").disabled = exampleStep === 0;
  $("exampleNext").disabled = exampleStep === example.steps.length - 1;
  document.querySelectorAll("[data-example-step]").forEach((button) => {
    if (Number(button.dataset.exampleStep) === exampleStep)
      button.setAttribute("aria-current", "step");
    else button.removeAttribute("aria-current");
  });
}
$("exampleSearch").addEventListener("input", renderExamples);
$("exampleAreas").addEventListener("click", (event) => {
  const button = event.target.closest("[data-example-area]");
  if (button) {
    exampleArea = button.dataset.exampleArea;
    renderExamples();
  }
});
$("clearExampleFilters").addEventListener("click", () => {
  exampleArea = "all";
  $("exampleSearch").value = "";
  renderExamples();
  $("exampleSearch").focus();
});
$("exampleCards").addEventListener("click", (event) => {
  const button = event.target.closest("[data-example]");
  if (!button) return;
  selectedExample = button.dataset.example;
  exampleStep = 0;
  renderExamples();
  $("exampleDetail").scrollIntoView({
    behavior: "instant",
    block: "start",
  });
  $("exampleName").focus({ preventScroll: true });
});
$("exampleJourney").addEventListener("click", (event) => {
  const button = event.target.closest("[data-example-step]");
  if (button) {
    exampleStep = Number(button.dataset.exampleStep);
    renderExampleStep();
  }
});
$("examplePrev").addEventListener("click", () => {
  if (exampleStep > 0) {
    exampleStep--;
    renderExampleStep();
    if ($("examplePrev").disabled)
      $("exampleNext").focus({ preventScroll: true });
  }
});
$("exampleNext").addEventListener("click", () => {
  if (exampleStep < currentExample().steps.length - 1) {
    exampleStep++;
    renderExampleStep();
    if ($("exampleNext").disabled)
      $("examplePrev").focus({ preventScroll: true });
  }
});
$("exampleNode").addEventListener("click", () => {
  const name = currentExample().steps[exampleStep].node;
  const index = nodes.findIndex((node) => node.name === name);
  if (index >= 0) openModal(index);
});
$("exampleToLab").addEventListener("click", () => {
  const example = currentExample();
  if (!example.lab) return;
  $("threshold").value = 70;
  $("labOperator").value = "gte";
  labStep = 2;
  setLabItems(example.lab);
  setLabMode("free");
  showView("lab");
  $("main").scrollIntoView({ behavior: "instant", block: "start" });
  toast("Datos del ejemplo cargados en el laboratorio");
});
function exampleGuide(example) {
  const lines = [
    `# ${example.title}`,
    "",
    "Guía de práctica con datos ficticios. No es un workflow JSON importable. Los mensajes y filas son contenidos propuestos, no acciones ejecutadas.",
    "",
    `## Necesidad del negocio`,
    example.need,
    "",
    `## Resultado esperado`,
    example.result,
    "",
    `## Qué necesitás`,
    ...example.requires.map((text) => `- ${text}`),
    "",
    `## Recorrido`,
    example.pattern,
  ];
  for (const [index, step] of example.steps.entries()) {
    lines.push(
      "",
      `### ${index + 1}. ${step.node} — ${step.title}`,
      "",
      step.why,
      "",
      ...step.setup.map((text) => `- ${text}`),
      "",
      "Entrada:",
      "```json",
      JSON.stringify(step.input, null, 2),
      "```",
      "",
      `${step.outputLabel}:`,
      "```json",
      JSON.stringify(step.output, null, 2),
      "```",
    );
    if (step.branch) lines.push("", step.branch);
    if (step.snippet) {
      const fence = String.fromCharCode(96).repeat(3);
      lines.push(
        "",
        step.snippetLabel,
        fence + (step.snippetLanguage || "text"),
        step.snippet,
        fence,
      );
    }
    lines.push("", `Documentación: ${exampleDoc(step.node)}`);
  }
  if (example.snippet)
    lines.push(
      "",
      `## ${example.snippetLabel}`,
      "```json",
      example.snippet,
      "```",
    );
  lines.push(
    "",
    "## Practicá",
    example.exercise,
    "",
    example.answer,
    "",
    "## Al llevarlo a un negocio",
    example.production,
    "",
  );
  return lines.join("\n");
}
$("downloadExample").addEventListener("click", () => {
  const example = currentExample();
  const url = URL.createObjectURL(
    new Blob([exampleGuide(example)], {
      type: "text/markdown;charset=utf-8",
    }),
  );
  const link = document.createElement("a");
  link.href = url;
  link.download = `n8n-ejemplo-${example.id}.md`;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
});
$("modalExamples").addEventListener("click", () => {
  const name = nodes[modalIndex].name;
  $("nodeDialog").addEventListener(
    "close",
    () => {
      exampleArea = "all";
      $("exampleSearch").value = name;
      exampleStep = 0;
      renderExamples();
      showView("examples");
      $("main").scrollIntoView({ behavior: "instant", block: "start" });
    },
    { once: true },
  );
  $("nodeDialog").close();
});

function renderExampleFlow(example) {
  const groups = [];
  example.steps.forEach((step, i) => {
    const phase = step.phase || "";
    if (!groups.length || groups[groups.length - 1].phase !== phase)
      groups.push({ phase, steps: [] });
    groups[groups.length - 1].steps.push({ step, i });
  });
  $("exampleJourney").classList.toggle(
    "grouped-flow",
    groups.some((group) => group.phase),
  );
  $("exampleJourney").innerHTML = groups
    .map((group) => {
      const buttons = group.steps
        .map(
          ({ step, i }) =>
            '<button class="flow-node" data-example-step="' +
            i +
            '" data-step-key="' +
            escapeHTML(step.key || String(i)) +
            '" data-node="' +
            escapeHTML(step.node) +
            '" aria-label="Paso ' +
            (i + 1) +
            ": " +
            escapeHTML(nodeLabel(step.node)) +
            " · " +
            escapeHTML(step.title) +
            '">' +
            nodeIcon(step.node) +
            '<span class="flow-caption"><span class="flow-count">PASO ' +
            String(i + 1).padStart(2, "0") +
            "</span><strong>" +
            escapeHTML(nodeLabel(step.node)) +
            '</strong><span class="flow-operation">' +
            escapeHTML(step.title) +
            "</span></span></button>",
        )
        .join("");
      const alternate = group.steps
        .filter(({ step }) => step.alternative)
        .map(
          ({ step }) =>
            '<div class="flow-alternative">' +
            nodeIcon(step.alternative.node) +
            "<span>Otra rama: " +
            escapeHTML(step.alternative.label) +
            " · cambiá el escenario para explorarla</span></div>",
        )
        .join("");
      return (
        '<div class="flow-stage">' +
        (group.phase
          ? '<p class="flow-stage-title">' +
            escapeHTML(group.phase) +
            "</p>"
          : "") +
        '<div class="flow-track">' +
        buttons +
        "</div>" +
        alternate +
        "</div>"
      );
    })
    .join("");
}
function renderMonthlyControls(example) {
  $("monthlyControls").hidden = !example.monthly;
  $("performancePanel").hidden = !example.performance;
  if (example.monthly) {
    $("monthlyYear").checked = monthlyScenario.year;
    $("monthlyMonth").checked = monthlyScenario.month;
    $("monthlyReport").checked = monthlyScenario.report;
    $("monthlyVerified").checked = monthlyScenario.verified;
    $("monthlyMonth").disabled = !monthlyScenario.year;
    $("monthlyReport").disabled = !monthlyScenario.month;
    $("monthlySource").value = monthlyScenario.source;
    $("monthlyStatus").textContent =
      "Año " +
      (monthlyScenario.year ? "reutilizado" : "creado") +
      " · Mes " +
      (monthlyScenario.month ? "reutilizado" : "creado") +
      " · Reporte " +
      (monthlyScenario.report ? "reutilizado" : "copiado") +
      " · " +
      (monthlyScenario.verified
        ? "Carga completa"
        : "Carga incompleta: sin email de éxito");
  }
}
function rebuildMonthly() {
  const previousKey = currentExample().steps[exampleStep]?.key;
  const index = businessExamples.findIndex(
    (example) => example.id === "reporte-mensual",
  );
  businessExamples[index] = buildMonthlyExample(monthlyScenario);
  if (selectedExample === "reporte-mensual") {
    const next = businessExamples[index].steps.findIndex(
      (step) => step.key === previousKey,
    );
    exampleStep = Math.max(0, next);
  }
  renderExamples();
}
$("monthlyControls").addEventListener("change", (event) => {
  const field = {
    monthlyYear: "year",
    monthlyMonth: "month",
    monthlyReport: "report",
    monthlyVerified: "verified",
  }[event.target.id];
  if (field) monthlyScenario[field] = event.target.checked;
  if (event.target.id === "monthlySource")
    monthlyScenario.source = event.target.value;
  if (!monthlyScenario.year) monthlyScenario.month = false;
  if (!monthlyScenario.month) monthlyScenario.report = false;
  rebuildMonthly();
});
$("monthlyControls").addEventListener("click", (event) => {
  const button = event.target.closest("[data-monthly-preset]");
  if (!button) return;
  const preset = button.dataset.monthlyPreset;
  monthlyScenario.year = preset !== "new";
  monthlyScenario.month = preset === "existing";
  monthlyScenario.report = preset === "existing";
  rebuildMonthly();
});
function updateBatchBudget() {
  const fields = {
    rows: "budgetRows",
    batch: "budgetBatch",
    bytes: "budgetBytes",
    seconds: "budgetSeconds",
    pause: "budgetPause",
    timeout: "budgetTimeout",
    payload: "budgetPayload",
  };
  const values = {};
  let invalid = false;
  for (const [key, id] of Object.entries(fields)) {
    const input = $(id),
      value = input.valueAsNumber;
    values[key] = value;
    const valid = Number.isFinite(value) && input.validity.valid;
    input.setAttribute("aria-invalid", String(!valid));
    invalid ||= !valid;
  }
  $("budgetError").hidden = !invalid;
  $("budgetResults").hidden = invalid;
  $("budgetAdvice").hidden = invalid;
  if (invalid) {
    $("budgetError").textContent =
      "Completá valores válidos: filas y bytes enteros positivos, tiempos de trabajo y presupuesto positivos, y pausa de cero o más.";
    return;
  }
  const count = Math.ceil(values.rows / values.batch);
  const payload =
    (Math.min(values.rows, values.batch) * values.bytes) / 1024;
  const duration =
    count * values.seconds + Math.max(0, count - 1) * values.pause;
  $("budgetBatchCount").textContent = count.toLocaleString("es-AR");
  $("budgetBatchSize").textContent = payload.toLocaleString("es-AR", {
    maximumFractionDigits: 1,
  });
  $("budgetDuration").textContent = duration.toLocaleString("es-AR", {
    maximumFractionDigits: 1,
  });
  const notes = [];
  if (payload > values.payload)
    notes.push(
      "El payload estimado supera tu objetivo. Reducí filas por lote o columnas; medí también el envoltorio JSON y la memoria real.",
    );
  else
    notes.push(
      "El payload de filas queda bajo tu objetivo, sin contar envoltorio JSON ni copias en memoria.",
    );
  if (duration >= values.timeout)
    notes.push(
      "La duración estimada alcanza o supera el presupuesto del padre. Persistí cursor/estado y planificá continuación en otra ejecución; esperar a los hijos no reinicia ese presupuesto.",
    );
  else
    notes.push(
      "La duración estimada cabe en el presupuesto ingresado. Reservá margen para latencia, consultas, validaciones, cuotas y reintentos.",
    );
  notes.push(
    "Menos filas reduce el payload por llamada, pero aumenta las páginas y sus costos de coordinación. Validá ambos límites.",
  );
  $("budgetAdvice").textContent = notes.join(" ");
}
document
  .querySelectorAll(".budget-inputs input")
  .forEach((input) => input.addEventListener("input", updateBatchBudget));
updateBatchBudget();

$("examplesNavCount").textContent = businessExamples.length;
$("examplesGuideCount").textContent =
  businessExamples.length + " GUÍAS PRÁCTICAS";
updateStats();
renderExamples();
renderQuestion();
loadSample("normal");
// Direct links from the course and the hub. Keep the original hash navigation.
const params = new URLSearchParams(location.search);
const targetCase = businessExamples.find((c) => c.id === params.get("case"));
const targetLevel = quizLevels.find((l) => l.id === params.get("level"));
if (targetCase) {
  selectedExample = targetCase.id;
  renderExamples();
}
if (targetLevel) {
  quizLevel = targetLevel;
  renderQuestion();
}

const section = targetCase ? "examples" : targetLevel ? "quiz" : "lab";
showView(location.hash.slice(1) || section, false);
if (targetCase && currentView === "examples") $("exampleDetail").scrollIntoView();
