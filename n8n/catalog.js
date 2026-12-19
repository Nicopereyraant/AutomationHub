/* Embedded SVG node icons are from n8n-io/n8n (master).
Adaptations: aria-hidden/focusable attributes and presentation size/color, scalable viewBox and unique SVG IDs.
The original SVG artwork is otherwise retained. Brand logos belong to their owners.
Source URLs are preserved in nodeIcons. Applicable n8n license follows:
# License

Portions of this software are licensed as follows:

- Content of branches other than the main branch (i.e. "master") are not licensed.
- Source code files that contain ".ee." in their filename or ".ee" in their dirname are NOT licensed under
  the Sustainable Use License.
  To use source code files that contain ".ee." in their filename or ".ee" in their dirname you must hold a
	valid n8n Enterprise License specifically allowing you access to such source code files and as defined
	in "LICENSE_EE.md".
- All third party components incorporated into the n8n Software are licensed under the original license
  provided by the owner of the applicable component.
- Content outside of the above mentioned files or restrictions is available under the "Sustainable Use
  License" as defined below.

## Sustainable Use License

Version 1.0

### Acceptance

By using the software, you agree to all of the terms and conditions below.

### Copyright License

The licensor grants you a non-exclusive, royalty-free, worldwide, non-sublicensable, non-transferable license
to use, copy, distribute, make available, and prepare derivative works of the software, in each case subject
to the limitations below.

### Limitations

You may use or modify the software only for your own internal business purposes or for non-commercial or
personal use. You may distribute the software or provide it to others only if you do so free of charge for
non-commercial purposes. You may not alter, remove, or obscure any licensing, copyright, or other notices of
the licensor in the software. Any use of the licensor’s trademarks is subject to applicable law.

### Patents

The licensor grants you a license, under any patent claims the licensor can license, or becomes able to
license, to make, have made, use, sell, offer for sale, import and have imported the software, in each case
subject to the limitations and conditions in this license. This license does not cover any patent claims that
you cause to be infringed by modifications or additions to the software. If you or your company make any
written claim that the software infringes or contributes to infringement of any patent, your patent license
for the software granted under these terms ends immediately. If your company makes such a claim, your patent
license ends immediately for work on behalf of your company.

### Notices

You must ensure that anyone who gets a copy of any part of the software from you also gets a copy of these
terms. If you modify the software, you must include in any modified copies of the software a prominent notice
stating that you have modified the software.

### No Other Rights

These terms do not imply any licenses other than those expressly granted in these terms.

### Termination

If you use the software in violation of these terms, such use is not licensed, and your license will
automatically terminate. If the licensor provides you with a notice of your violation, and you cease all
violation of this license no later than 30 days after you receive that notice, your license will be reinstated
retroactively. However, if you violate these terms after such reinstatement, any additional violation of these
terms will cause your license to terminate automatically and permanently.

### No Liability

As far as the law allows, the software comes as is, without any warranty or condition, and the licensor will
not be liable to you for any damages arising out of these terms or the use or nature of the software, under
any kind of legal claim.

### Definitions

The “licensor” is the entity offering these terms.

The “software” is the software the licensor makes available under these terms, including any portion of it.

“You” refers to the individual or entity agreeing to these terms.

“Your company” is any legal entity, sole proprietorship, or other kind of organization that you work for, plus
all organizations that have control over, are under the control of, or are under common control with that
organization. Control means ownership of substantially all the assets of an entity, or the power to direct its
management and policies by vote, contract, or otherwise. Control can be direct or indirect.

“Your license” is the license granted to you for the software under these terms.

“Use” means anything you do with the software requiring your license.

“Trademark” means trademarks, service marks, and similar rights.


*/
"use strict";
const nodes = [
  // ═══════════ TRIGGERS ═══════════
  {
    name: "Webhook",
    cat: "trigger",
    icon: "⚡",
    iconBg: "rgba(247,201,72,.15)",
    desc: "Expone una URL HTTP única. Dispara el workflow al recibir una solicitud externa. Es el trigger más universal para integraciones, formularios y webhooks de terceros.",
    tags: ["HTTP", "POST/GET", "Entrada", "Externo"],
    barColor: "var(--accent4)",
    ops: [
      {
        badge: "GET",
        bc: "ob-green",
        name: "Recibir GET",
        desc: "Escucha peticiones GET con query params. Ideal para callbacks de servicios externos que envían datos en la URL (ej: confirmaciones de email).",
      },
      {
        badge: "POST",
        bc: "ob-orange",
        name: "Recibir POST",
        desc: "Acepta datos en el body (JSON, form-data, XML). El más usado para webhooks de Stripe, GitHub, Typeform, etc.",
      },
      {
        badge: "PUT/PATCH",
        bc: "ob-blue",
        name: "Recibir PUT o PATCH",
        desc: "Para actualizaciones parciales o completas de recursos. Útil cuando un sistema externo notifica cambios en entidades.",
      },
      {
        badge: "DELETE",
        bc: "ob-red",
        name: "Recibir DELETE",
        desc: "Escucha solicitudes de eliminación. Permite disparar flujos de borrado o archivado cuando se llama el endpoint.",
      },
      {
        badge: "AUTH",
        bc: "ob-purple",
        name: "Autenticación del Webhook",
        desc: "Protege el endpoint con Header Auth, Basic Auth o verificación de firma HMAC. Evita llamadas no autorizadas al workflow.",
      },
      {
        badge: "RESP",
        bc: "ob-gray",
        name: "Respuesta inmediata vs asíncrona",
        desc: "Puede responder al caller de inmediato (200 OK) mientras el workflow sigue corriendo, o esperar al nodo 'Respond to Webhook' para enviar datos elaborados.",
      },
    ],
    tips: [
      "💡 Usa el modo Test URL en desarrollo y Production URL en producción.",
      "🔒 Siempre protege webhooks públicos con algún tipo de autenticación.",
      "⚡ Combínalo con 'Respond to Webhook' para construir mini-APIs completas.",
    ],
  },
  {
    name: "Schedule Trigger",
    cat: "trigger",
    icon: "🕐",
    iconBg: "rgba(247,201,72,.15)",
    desc: "Ejecuta el workflow en intervalos definidos usando intervalos simples o expresiones CRON. Ideal para tareas programadas, reportes y sincronizaciones periódicas.",
    tags: ["CRON", "Periódico", "Timer", "Automatización"],
    barColor: "var(--accent4)",
    ops: [
      {
        badge: "INTERVAL",
        bc: "ob-yellow",
        name: "Cada X minutos/horas",
        desc: "Ejecuta el workflow cada N minutos, horas o días. Configuración simple sin necesidad de saber CRON. Ej: cada 30 minutos, cada 6 horas.",
      },
      {
        badge: "DAILY",
        bc: "ob-green",
        name: "Diario a hora específica",
        desc: "Corre el workflow una vez al día a la hora exacta que configures. Útil para reportes de fin de día o sincronizaciones nocturnas.",
      },
      {
        badge: "WEEKLY",
        bc: "ob-blue",
        name: "Semanal",
        desc: "Seleccionás día(s) de la semana y hora. Perfecto para resúmenes semanales o procesos que solo deben correr un día específico.",
      },
      {
        badge: "MONTHLY",
        bc: "ob-purple",
        name: "Mensual",
        desc: "Ejecuta en un día específico del mes (ej: día 1 de cada mes). Ideal para facturación, reportes mensuales o renovaciones.",
      },
      {
        badge: "CRON",
        bc: "ob-orange",
        name: "Expresión CRON personalizada",
        desc: "Control total con sintaxis CRON estándar (ej: '0 9 * * 1-5' = 9am lunes a viernes). Para schedules complejos o múltiples horarios.",
      },
      {
        badge: "TZ",
        bc: "ob-gray",
        name: "Timezone",
        desc: "Define en qué zona horaria se interpreta el horario. Crítico para evitar errores cuando el servidor corre en UTC pero el negocio está en otro huso horario.",
      },
    ],
    tips: [
      "💡 Usá crontab.guru para construir y validar expresiones CRON.",
      "🌍 Siempre especificá el timezone para evitar confusiones en producción.",
    ],
  },
  {
    name: "Manual Trigger",
    cat: "trigger",
    icon: "▶️",
    iconBg: "rgba(247,201,72,.15)",
    desc: "Permite iniciar el workflow manualmente con un clic desde la UI de n8n. No requiere evento externo. Perfecto para pruebas, flujos on-demand y workflows ejecutados por humanos.",
    tags: ["Manual", "Pruebas", "On-demand"],
    barColor: "var(--accent4)",
    ops: [
      {
        badge: "RUN",
        bc: "ob-yellow",
        name: "Ejecutar workflow",
        desc: "Al hacer clic en 'Test Workflow' o 'Execute Workflow' desde el editor de n8n, este nodo inicia una ejecución manual. Prepará datos de ejemplo con un nodo posterior como Edit Fields o con datos fijados (pin).",
      },
      {
        badge: "DATA",
        bc: "ob-green",
        name: "Datos de ejemplo",
        desc: "El Manual Trigger no es un editor de JSON. Para simular datos, agregá Edit Fields o Code después del trigger, o fijá la salida de un nodo durante las pruebas.",
      },
    ],
    tips: [
      "🧪 Ideal para probar el flujo completo antes de activar el trigger real.",
      "💡 Combinalo con datos de ejemplo para simular distintos escenarios.",
    ],
  },
  {
    name: "Email Trigger (IMAP)",
    cat: "trigger",
    icon: "📧",
    iconBg: "rgba(247,201,72,.15)",
    desc: "Monitorea una bandeja de correo vía IMAP y dispara el workflow cuando llegan nuevos emails. Soporta filtros por carpeta, remitente y asunto.",
    tags: ["Email", "IMAP", "Inbox"],
    barColor: "var(--accent4)",
    ops: [
      {
        badge: "POLL",
        bc: "ob-yellow",
        name: "Polling de bandeja",
        desc: "Revisa la bandeja de entrada cada N segundos/minutos (configurable). Detecta emails nuevos comparando con los ya procesados.",
      },
      {
        badge: "FOLDER",
        bc: "ob-blue",
        name: "Selección de carpeta",
        desc: "Monitorea cualquier carpeta IMAP: INBOX, Sent, carpetas personalizadas, etc. Útil para procesar solo emails ya clasificados.",
      },
      {
        badge: "FILTER",
        bc: "ob-green",
        name: "Filtros de email",
        desc: "Filtra por remitente, asunto o estado (leído/no leído). Solo dispara el workflow con emails que coincidan con los criterios definidos.",
      },
      {
        badge: "ATTACH",
        bc: "ob-orange",
        name: "Descargar adjuntos",
        desc: "Opción para descargar automáticamente los archivos adjuntos del email como datos binarios, listos para procesar o almacenar.",
      },
      {
        badge: "MARK",
        bc: "ob-gray",
        name: "Marcar como leído",
        desc: "Opcionalmente marca los emails procesados como leídos para no dispararlos en el próximo ciclo de polling.",
      },
    ],
    tips: [
      "📧 Configurá una cuenta dedicada solo para automatizaciones para no mezclar con tu email personal.",
      "🔐 Muchos proveedores requieren activar 'acceso IMAP' o generar una contraseña de aplicación.",
    ],
  },
  {
    name: "n8n Form Trigger",
    cat: "trigger",
    icon: "📋",
    iconBg: "rgba(247,201,72,.15)",
    desc: "Genera un formulario web personalizado hospedado en n8n. Cuando alguien lo envía, dispara el workflow con los datos ingresados.",
    tags: ["Formulario", "UI", "Input", "Sin código"],
    barColor: "var(--accent4)",
    ops: [
      {
        badge: "TEXT",
        bc: "ob-gray",
        name: "Campo de texto",
        desc: "Agrega inputs de texto corto o largo (textarea). Configurable como requerido u opcional, con placeholder y validación básica.",
      },
      {
        badge: "SELECT",
        bc: "ob-blue",
        name: "Dropdown / Selección",
        desc: "Crea listas desplegables con opciones predefinidas. Útil para categorías, tipos o rangos fijos.",
      },
      {
        badge: "NUMBER",
        bc: "ob-green",
        name: "Campo numérico",
        desc: "Acepta solo valores numéricos. Permite definir mínimo y máximo. Ideal para cantidades, edades o precios.",
      },
      {
        badge: "FILE",
        bc: "ob-orange",
        name: "Carga de archivos",
        desc: "Permite al usuario subir archivos (imágenes, PDFs, etc.) directamente desde el formulario. Los datos binarios quedan disponibles en el workflow.",
      },
      {
        badge: "DATE",
        bc: "ob-purple",
        name: "Fecha / Hora",
        desc: "Input de tipo fecha u hora con selector visual. Los datos llegan en formato ISO 8601 listo para procesar.",
      },
      {
        badge: "URL",
        bc: "ob-yellow",
        name: "URL personalizada del formulario",
        desc: "Podés definir una URL amigable para el formulario (ej: /contacto). Funciona con el dominio de tu instancia n8n.",
      },
    ],
    tips: [
      "🌐 Podés embeber el formulario en un iframe en tu web.",
      "💡 Combinalo con email o Slack para notificaciones instantáneas al recibir respuestas.",
    ],
  },
  {
    name: "RSS Feed Trigger",
    cat: "trigger",
    icon: "📡",
    iconBg: "rgba(247,201,72,.15)",
    desc: "Monitorea feeds RSS/Atom y dispara el workflow cuando aparecen nuevos artículos. Ideal para seguimiento de noticias y blogs sin APIs propietarias.",
    tags: ["RSS", "Feed", "Noticias"],
    barColor: "var(--accent4)",
    ops: [
      {
        badge: "POLL",
        bc: "ob-yellow",
        name: "Polling del feed",
        desc: "Consulta el feed RSS a intervalos regulares y detecta nuevos items comparando con los ya procesados. No requiere webhooks del sitio.",
      },
      {
        badge: "PARSE",
        bc: "ob-green",
        name: "Parsear artículos",
        desc: "Extrae automáticamente título, URL, fecha de publicación, autor, descripción y contenido de cada item del feed.",
      },
      {
        badge: "FILTER",
        bc: "ob-blue",
        name: "Sólo artículos nuevos",
        desc: "Mantiene registro de los artículos ya vistos. Solo dispara el workflow con items publicados después de la última ejecución.",
      },
    ],
    tips: [
      "📰 Combinalo con AI para resumir artículos y enviarlos a Slack o email.",
      "⚡ Podés monitorear múltiples feeds usando el nodo en paralelo con diferentes URLs.",
    ],
  },

  // ═══════════ FLOW ═══════════
  {
    name: "IF",
    cat: "flow",
    icon: "🔀",
    iconBg: "rgba(162,89,255,.15)",
    desc: "Bifurca el flujo en dos ramas (TRUE / FALSE) basado en condiciones definidas sobre los datos. El nodo condicional fundamental de n8n.",
    tags: ["Condicional", "Bifurcación", "Lógica"],
    barColor: "var(--accent2)",
    ops: [
      {
        badge: "STRING",
        bc: "ob-purple",
        name: "Comparar strings",
        desc: "Condiciones como: igual a, no igual, contiene, empieza con, termina con, está vacío, regex. Para validar textos, IDs o categorías.",
      },
      {
        badge: "NUMBER",
        bc: "ob-blue",
        name: "Comparar números",
        desc: "Mayor que, menor que, igual a, entre rango. Útil para validar precios, edades, cantidades o puntuaciones.",
      },
      {
        badge: "BOOL",
        bc: "ob-green",
        name: "Comparar booleanos",
        desc: "Es verdadero / es falso. Evalúa flags, estados activo/inactivo o campos que pueden ser true/false/null.",
      },
      {
        badge: "DATE",
        bc: "ob-yellow",
        name: "Comparar fechas",
        desc: "Antes de, después de, igual a una fecha específica. Permite verificar si algo está vencido, en el futuro o en un rango.",
      },
      {
        badge: "EXIST",
        bc: "ob-orange",
        name: "Existe / No existe",
        desc: "Verifica si un campo tiene valor o si es null/undefined. Crítico para validar que los datos necesarios estén presentes antes de continuar.",
      },
      {
        badge: "AND/OR",
        bc: "ob-gray",
        name: "Múltiples condiciones",
        desc: "Combina condiciones con AND (todas deben cumplirse) u OR (basta con una). Permite lógica compleja en un solo nodo IF.",
      },
    ],
    tips: [
      "💡 Para más de 2 rutas, usá el nodo Switch en su lugar.",
      "🔗 Podés combinar varios IF en cadena para árboles de decisión complejos.",
    ],
  },
  {
    name: "Switch",
    cat: "flow",
    icon: "🔃",
    iconBg: "rgba(162,89,255,.15)",
    desc: "Enruta items a múltiples salidas (N ramas) según reglas o valores. Similar al IF pero con salidas ilimitadas. Perfecto para enrutar por tipo, estado o categoría.",
    tags: ["Router", "Multi-ruta", "Switch-case"],
    barColor: "var(--accent2)",
    ops: [
      {
        badge: "RULES",
        bc: "ob-purple",
        name: "Modo Rules (reglas)",
        desc: "Define N condiciones, cada una con su salida. El item va por la primera regla que coincida. Si ninguna coincide, puede ir por una salida 'fallback'.",
      },
      {
        badge: "VALUE",
        bc: "ob-blue",
        name: "Modo Value (valor exacto)",
        desc: "Compara un campo contra valores específicos (como un switch-case). Ej: si status='activo' → salida 1, si status='pausado' → salida 2.",
      },
      {
        badge: "FALLBACK",
        bc: "ob-orange",
        name: "Salida por defecto",
        desc: "Configura una salida extra para items que no coinciden con ninguna regla. Evita que items se pierdan silenciosamente.",
      },
    ],
    tips: [
      "🧭 Ideal para workflows de tipo 'dispatcher' que reciben eventos de distinto tipo.",
      "💡 Cada salida puede conectar a una rama completamente distinta del flujo.",
    ],
  },
  {
    name: "Merge",
    cat: "flow",
    icon: "🔗",
    iconBg: "rgba(162,89,255,.15)",
    desc: "Combina datos de múltiples ramas en una sola salida. Esencial para reunir flujos paralelos o enriquecer datos cruzando dos fuentes.",
    tags: ["Combinar", "Join", "Paralelo", "Wait"],
    barColor: "var(--accent2)",
    ops: [
      {
        badge: "APPEND",
        bc: "ob-purple",
        name: "Append (concatenar)",
        desc: "Junta todos los items de ambas entradas en una sola lista. No cruza datos, solo concatena. Útil para unir resultados de dos búsquedas.",
      },
      {
        badge: "BY-KEY",
        bc: "ob-blue",
        name: "Merge by Key (JOIN)",
        desc: "Combina items de dos fuentes haciendo match por un campo clave (como un JOIN de SQL). Enriquece datos de la fuente A con datos de la fuente B.",
      },
      {
        badge: "BY-IDX",
        bc: "ob-green",
        name: "Merge by Index",
        desc: "Combina items por posición: el item 1 de la entrada A con el item 1 de la entrada B. Útil cuando ambas listas están sincronizadas.",
      },
      {
        badge: "MULTIPLEX",
        bc: "ob-orange",
        name: "Multiplex",
        desc: "Genera el producto cartesiano: cada item de A combinado con cada item de B. Si A tiene 3 y B tiene 4, genera 12 items.",
      },
      {
        badge: "WAIT",
        bc: "ob-yellow",
        name: "Wait (esperar ambas ramas)",
        desc: "Espera a que ambas ramas de entrada hayan terminado antes de continuar. Sincroniza flujos paralelos antes de un paso siguiente.",
      },
    ],
    tips: [
      "🔀 El modo 'Wait' es crucial cuando tenés dos ramas paralelas que deben terminar antes de continuar.",
      "⚠️ 'Merge by Key' es el más poderoso pero requiere que ambas fuentes tengan el campo clave.",
    ],
  },
  {
    name: "Loop Over Items",
    cat: "flow",
    icon: "🔁",
    iconBg: "rgba(162,89,255,.15)",
    desc: "Itera sobre items en lotes de tamaño configurable. Procesa N items por ciclo y vuelve a sí mismo hasta agotar la lista. Respeta rate limits de APIs.",
    tags: ["Loop", "Batch", "Iteración", "Rate limit"],
    barColor: "var(--accent2)",
    ops: [
      {
        badge: "BATCH",
        bc: "ob-purple",
        name: "Definir tamaño de batch",
        desc: "Configura cuántos items procesar por iteración (ej: 10 a la vez). El nodo vuelve a sí mismo automáticamente hasta procesar todos.",
      },
      {
        badge: "LOOP",
        bc: "ob-blue",
        name: "Salida Loop vs Done",
        desc: "Tiene dos salidas: 'Loop' (para el próximo batch, vuelve al cuerpo del loop) y 'Done' (cuando ya procesó todos los items, continúa el flujo principal).",
      },
      {
        badge: "STATE",
        bc: "ob-green",
        name: "Acumulación de resultados",
        desc: "Podés acumular resultados de cada iteración usando el nodo Merge con modo Append dentro del loop para tener un resultado final consolidado.",
      },
    ],
    tips: [
      "⏱ Agregá un nodo Wait dentro del loop para respetar rate limits de APIs.",
      "🔄 Combinalo con HTTP Request para llamadas en masa a APIs que limitan por minuto.",
    ],
  },
  {
    name: "Wait",
    cat: "flow",
    icon: "⏸️",
    iconBg: "rgba(162,89,255,.15)",
    desc: "Pausa la ejecución del workflow por tiempo definido, hasta una fecha/hora específica, o hasta recibir un webhook de reanudación. Permite flujos asincrónicos y aprobaciones humanas.",
    tags: ["Pausa", "Delay", "Aprobación", "Async"],
    barColor: "var(--accent2)",
    ops: [
      {
        badge: "TIME",
        bc: "ob-purple",
        name: "Esperar tiempo fijo",
        desc: "Pausa por N segundos, minutos, horas o días. Perfecto para respetar rate limits, enviar recordatorios diferidos o espaciar llamadas a APIs.",
      },
      {
        badge: "DATETIME",
        bc: "ob-blue",
        name: "Esperar hasta fecha/hora",
        desc: "Suspende hasta un timestamp específico. Útil para programar acciones a una hora exacta (ej: enviar email a las 9am del lunes).",
      },
      {
        badge: "WEBHOOK",
        bc: "ob-green",
        name: "Esperar webhook de reanudación",
        desc: "El workflow se suspende y espera una llamada HTTP a una URL única. Permite flujos de aprobación humana: el manager aprueba → el webhook reanuda el proceso.",
      },
    ],
    tips: [
      "✅ El modo Webhook es ideal para workflows de aprobación: enviás un email con un link que reanuda el proceso al hacer clic.",
      "💡 n8n persiste el estado del workflow mientras espera, incluso si el servidor se reinicia.",
    ],
  },
  {
    name: "Error Trigger",
    cat: "flow",
    icon: "🚨",
    iconBg: "rgba(162,89,255,.15)",
    desc: "Se activa cuando otro workflow falla. Recibe los datos del error para crear sistemas de manejo de errores centralizados con notificaciones o reintentos.",
    tags: ["Error", "Try/Catch", "Alertas"],
    barColor: "var(--accent2)",
    ops: [
      {
        badge: "CATCH",
        bc: "ob-red",
        name: "Capturar errores de workflow",
        desc: "En la configuración del workflow que puede fallar, se asigna este 'error workflow'. Si falla cualquier nodo, se dispara automáticamente con los datos del error.",
      },
      {
        badge: "DATA",
        bc: "ob-orange",
        name: "Datos del error disponibles",
        desc: "Recibe: mensaje del error, nombre del nodo donde ocurrió, timestamp, stack trace, y los datos de entrada que causaron el fallo.",
      },
      {
        badge: "NOTIFY",
        bc: "ob-blue",
        name: "Notificar y alertar",
        desc: "Conectalo a Slack, email o Telegram para recibir alertas inmediatas cuando algo falla en producción.",
      },
      {
        badge: "RETRY",
        bc: "ob-green",
        name: "Lógica de reintento",
        desc: "Podés implementar lógica de retry: guardar el error, esperar X minutos, y re-ejecutar el workflow fallido con los datos originales.",
      },
    ],
    tips: [
      "🏗 Crea un workflow de manejo de errores centralizado y asignalo a todos tus workflows de producción.",
      "📊 Loguea todos los errores en una Google Sheet o base de datos para análisis posterior.",
    ],
  },
  {
    name: "Stop and Error",
    cat: "flow",
    icon: "🛑",
    iconBg: "rgba(162,89,255,.15)",
    desc: "Detiene la ejecución y lanza un error personalizado. Ideal para validaciones: si una condición crítica no se cumple, termina el flujo con un mensaje claro.",
    tags: ["Error", "Validación", "Stop"],
    barColor: "var(--accent2)",
    ops: [
      {
        badge: "MSG",
        bc: "ob-red",
        name: "Mensaje de error personalizado",
        desc: "Define el texto exacto del error que se mostrará en los logs y que recibirá el Error Trigger si está configurado.",
      },
      {
        badge: "VAL",
        bc: "ob-orange",
        name: "Validación de datos",
        desc: "Úsalo después de un IF: si los datos requeridos no están presentes o son inválidos, detenés el flujo con un error descriptivo.",
      },
    ],
    tips: [
      "💡 Siempre incluí el ID del item o dato relevante en el mensaje de error para facilitar el debugging.",
    ],
  },

  // ═══════════ CORE ═══════════
  {
    name: "HTTP Request",
    cat: "core",
    icon: "🌐",
    iconBg: "rgba(255,109,59,.15)",
    desc: "Realiza peticiones HTTP a cualquier API o URL. El nodo más potente y universal de n8n: si un servicio tiene API, este nodo puede comunicarse con él.",
    tags: ["API", "REST", "HTTP", "Universal"],
    barColor: "var(--accent)",
    ops: [
      {
        badge: "GET",
        bc: "ob-green",
        name: "GET — Leer datos",
        desc: "Obtiene recursos de una API. Soporta query parameters dinámicos desde expresiones. Ideal para consultar estados, listas o un recurso por ID.",
      },
      {
        badge: "POST",
        bc: "ob-orange",
        name: "POST — Crear/Enviar",
        desc: "Envía datos al servidor (JSON, form-data, texto). Usado para crear recursos, enviar eventos, llamar webhooks o autenticar.",
      },
      {
        badge: "PUT/PATCH",
        bc: "ob-blue",
        name: "PUT/PATCH — Actualizar",
        desc: "Actualiza recursos existentes. PUT reemplaza completo, PATCH actualiza parcialmente. Enviás el body con los campos a modificar.",
      },
      {
        badge: "DELETE",
        bc: "ob-red",
        name: "DELETE — Eliminar",
        desc: "Elimina un recurso en la API. Generalmente incluye el ID en la URL (ej: /users/123) y a veces requiere confirmación en el body.",
      },
      {
        badge: "AUTH",
        bc: "ob-purple",
        name: "Autenticación integrada",
        desc: "Soporta: Header Auth (Bearer token, API Key), Basic Auth (usuario/contraseña), OAuth 2.0, Digest Auth, AWS Signature V4 y certificados SSL.",
      },
      {
        badge: "PAGINATION",
        bc: "ob-yellow",
        name: "Paginación automática",
        desc: "Puede seguir automáticamente paginaciones (por offset, cursor o link header) hasta traer todos los resultados de una API paginada.",
      },
      {
        badge: "BINARY",
        bc: "ob-gray",
        name: "Respuestas binarias",
        desc: "Descarga archivos (PDFs, imágenes, Excel) y los convierte en datos binarios disponibles para el siguiente nodo. También puede subir archivos.",
      },
    ],
    tips: [
      "🔑 Guardá credenciales en n8n Credentials, nunca como texto fijo en el nodo.",
      "📄 Usá el modo 'JSON/RAW parameters' para peticiones complejas con estructuras anidadas.",
      "🔄 La paginación automática es un game-changer para APIs que devuelven miles de registros.",
    ],
  },
  {
    name: "Code",
    cat: "core",
    icon: "💻",
    iconBg: "rgba(255,109,59,.15)",
    desc: "Ejecuta código JavaScript o Python directamente. Accede y transforma items con lógica personalizada. El nodo más flexible para transformaciones complejas.",
    tags: ["JavaScript", "Python", "Custom", "Lógica"],
    barColor: "var(--accent)",
    ops: [
      {
        badge: "JS",
        bc: "ob-yellow",
        name: "JavaScript (Node.js)",
        desc: "Escribe JS moderno con acceso a todos los items ($input.all()), item actual ($input.item), variables de entorno y helpers de n8n. Podés usar librerías built-in de Node.",
      },
      {
        badge: "PY",
        bc: "ob-blue",
        name: "Python",
        desc: "La disponibilidad, las librerías y la sintaxis de acceso a datos de Python dependen de la versión de n8n y del task runner. Revisá la documentación de tu versión antes de adaptar un ejemplo de JavaScript.",
      },
      {
        badge: "ALL",
        bc: "ob-green",
        name: "Modo: Run Once for All Items",
        desc: "El código recibe TODOS los items a la vez como array. Ideal para transformaciones que necesitan comparar o cruzar datos entre items.",
      },
      {
        badge: "EACH",
        bc: "ob-orange",
        name: "Modo: Run Once for Each Item",
        desc: "El código corre una vez por cada item individual. Más intuitivo para transformaciones independientes item por item.",
      },
      {
        badge: "RETURN",
        bc: "ob-purple",
        name: "Retornar items",
        desc: "En Run Once for All Items, retorná un array de items con forma [{json: {...}}]. En Run Once for Each Item, retorná el objeto del item actual. Los datos binarios usan la clave binary.",
      },
    ],
    tips: [
      "💡 Usá $('NombreNodo').item.json para acceder a datos de nodos anteriores.",
      "🐛 Añadí console.log() para debuggear — el output aparece en los logs de ejecución.",
      "⚡ Para transformaciones simples preferí Set/Edit Fields; guardá Code para lógica realmente compleja.",
    ],
  },
  {
    name: "Set / Edit Fields",
    cat: "core",
    icon: "✏️",
    iconBg: "rgba(255,109,59,.15)",
    desc: "Agrega, modifica o elimina campos en los items. Mapeo visual con expresiones dinámicas. El nodo de transformación de datos más usado en cualquier workflow.",
    tags: ["Variables", "Mapping", "Transformar"],
    barColor: "var(--accent)",
    ops: [
      {
        badge: "ADD",
        bc: "ob-green",
        name: "Agregar campo nuevo",
        desc: "Crea un campo que no existía con un valor fijo o calculado con expresiones (ej: timestamp actual, concatenación de strings, resultado de cálculo).",
      },
      {
        badge: "EDIT",
        bc: "ob-orange",
        name: "Modificar campo existente",
        desc: "Sobreescribe el valor de un campo que ya viene en el item. Podés usarlo para limpiar, formatear o transformar datos existentes.",
      },
      {
        badge: "DELETE",
        bc: "ob-red",
        name: "Eliminar campos",
        desc: "Borra campos específicos del item para limpiar datos sensibles, reducir payload o eliminar campos temporales usados en pasos anteriores.",
      },
      {
        badge: "RENAME",
        bc: "ob-blue",
        name: "Renombrar campo",
        desc: "Cambia el nombre de una clave (ej: 'email_address' → 'email'). Útil para normalizar datos entre sistemas con nomenclaturas distintas.",
      },
      {
        badge: "KEEP",
        bc: "ob-purple",
        name: "Keep Only Set",
        desc: "Opción para descartar TODOS los campos del item y quedarte solo con los que definiste en este nodo. Útil para limpiar payloads grandes.",
      },
      {
        badge: "EXPR",
        bc: "ob-yellow",
        name: "Expresiones dinámicas",
        desc: "Usá {{ $json.campo }}, funciones de fecha, matemáticas, string manipulation y más. El motor de expresiones de n8n es muy completo.",
      },
    ],
    tips: [
      "🗂 En el modo tabla podés ver todos los campos del item anterior y mapearlos visualmente.",
      "💡 $now para timestamp actual, $json para datos del item, $env para variables de entorno.",
    ],
  },
  {
    name: "Execute Workflow",
    cat: "core",
    icon: "⚙️",
    iconBg: "rgba(255,109,59,.15)",
    desc: "Llama a otro workflow de n8n y opcionalmente espera su respuesta. Permite modularizar lógica en sub-workflows reutilizables.",
    tags: ["Sub-workflow", "Modular", "Reutilizable"],
    barColor: "var(--accent)",
    ops: [
      {
        badge: "CALL",
        bc: "ob-orange",
        name: "Ejecutar sub-workflow",
        desc: "Seleccionás otro workflow activo de tu instancia n8n y lo llamas. Podés pasar datos del item actual como input del workflow hijo.",
      },
      {
        badge: "WAIT",
        bc: "ob-green",
        name: "Esperar respuesta",
        desc: "Modo síncrono: espera a que el sub-workflow termine y devuelve sus resultados. Ideal para sub-procesos que deben completarse antes de continuar.",
      },
      {
        badge: "ASYNC",
        bc: "ob-blue",
        name: "Lanzar sin esperar",
        desc: "Modo asíncrono: dispara el sub-workflow y continúa sin esperar resultado. Útil para procesos secundarios o notificaciones que no bloquean el flujo principal.",
      },
      {
        badge: "INPUT",
        bc: "ob-purple",
        name: "Pasar datos de entrada",
        desc: "Los datos del item actual se pasan automáticamente al sub-workflow, disponibles desde su trigger 'When called by another workflow'.",
      },
    ],
    tips: [
      "🧩 Creá workflows 'librería' con lógica reutilizable (ej: 'normalizar contacto', 'enviar email con retry').",
      "📐 Mantené los sub-workflows con una sola responsabilidad (Single Responsibility Principle).",
    ],
  },
  {
    name: "Respond to Webhook",
    cat: "core",
    icon: "↩️",
    iconBg: "rgba(255,109,59,.15)",
    desc: "Envía una respuesta HTTP personalizada al cliente que disparó el Webhook Trigger. Esencial para workflows que funcionan como APIs o que devuelven datos al caller.",
    tags: ["Response", "HTTP", "API"],
    barColor: "var(--accent)",
    ops: [
      {
        badge: "JSON",
        bc: "ob-green",
        name: "Responder con JSON",
        desc: "Devuelve un objeto JSON al caller. Configurable con status code (200, 201, 400, etc.) y headers personalizados.",
      },
      {
        badge: "TEXT",
        bc: "ob-blue",
        name: "Responder con texto",
        desc: "Devuelve texto plano, HTML o cualquier string como respuesta. Útil para respuestas simples o endpoints que devuelven HTML.",
      },
      {
        badge: "BINARY",
        bc: "ob-orange",
        name: "Responder con archivo",
        desc: "Devuelve datos binarios (PDF, imagen, Excel) como respuesta HTTP. El caller lo recibirá como descarga de archivo.",
      },
      {
        badge: "STATUS",
        bc: "ob-purple",
        name: "Código de estado HTTP",
        desc: "Configura el status code de la respuesta: 200 OK, 201 Created, 400 Bad Request, 401 Unauthorized, 500 Error, etc.",
      },
    ],
    tips: [
      "⚡ En el Webhook Trigger, configurá Respond como Using 'Respond to Webhook' node para que este nodo controle la respuesta.",
      "🔒 Validá los datos de entrada antes de responder con 200 para evitar aceptar datos inválidos.",
    ],
  },

  // ═══════════ DATA ═══════════
  {
    name: "Filter",
    cat: "data",
    icon: "🔍",
    iconBg: "rgba(0,212,170,.15)",
    desc: "Filtra items que cumplen condiciones definidas. Los que pasan continúan; los que no, se descartan. Soporta múltiples condiciones con AND/OR.",
    tags: ["Filtrar", "Condición", "WHERE"],
    barColor: "var(--accent3)",
    ops: [
      {
        badge: "COND",
        bc: "ob-green",
        name: "Condición simple",
        desc: "Define una condición sobre un campo (ej: precio > 100, status == 'activo'). Solo pasan los items que la cumplan.",
      },
      {
        badge: "AND",
        bc: "ob-blue",
        name: "Múltiples condiciones AND",
        desc: "Todos los filtros deben cumplirse. El item pasa solo si coincide con TODAS las condiciones definidas.",
      },
      {
        badge: "OR",
        bc: "ob-orange",
        name: "Múltiples condiciones OR",
        desc: "Basta con que una condición se cumpla. El item pasa si coincide con AL MENOS UNA condición.",
      },
      {
        badge: "TYPES",
        bc: "ob-purple",
        name: "Tipos de comparación",
        desc: "Soporta: igual, no igual, mayor/menor, contiene, empieza/termina con, regex, es nulo, está vacío, existe en array.",
      },
    ],
    tips: [
      "💡 El Filter es como un WHERE de SQL: mantiene items que cumplen la condición.",
      "🔀 Para separar en dos ramas (los que pasan y los que no), usá el nodo IF en su lugar.",
    ],
  },
  {
    name: "Aggregate",
    cat: "data",
    icon: "📦",
    iconBg: "rgba(0,212,170,.15)",
    desc: "Convierte múltiples items en uno solo. Agrupa valores en arrays, combina items o aplica funciones de agregación. Inverso del Split Out.",
    tags: ["Agrupar", "Reducir", "Array", "GROUP BY"],
    barColor: "var(--accent3)",
    ops: [
      {
        badge: "ARRAY",
        bc: "ob-green",
        name: "Agregar campo en array",
        desc: "Toma el valor de un campo de todos los items y los junta en un array: ['valor1','valor2','valor3']. El resultado es un único item con ese array.",
      },
      {
        badge: "ALL",
        bc: "ob-blue",
        name: "Combinar todos los items",
        desc: "Junta todos los items en un único item con una clave que contiene el array completo de objetos originales.",
      },
      {
        badge: "SUM",
        bc: "ob-orange",
        name: "Suma / Conteo",
        desc: "Calcula la suma de un campo numérico a través de todos los items y produce un item con el resultado.",
      },
    ],
    tips: [
      "📊 Ideal antes de enviar una lista completa por email o a una API que espera un array.",
      "↔️ Combine con Split Out para hacer round-trips: expandir → procesar → reagrupar.",
    ],
  },
  {
    name: "Split Out",
    cat: "data",
    icon: "📤",
    iconBg: "rgba(0,212,170,.15)",
    desc: "Expande un campo array: convierte cada elemento en un item individual. El inverso del Aggregate. Para procesar listas elemento por elemento.",
    tags: ["Expandir", "Unnest", "Array"],
    barColor: "var(--accent3)",
    ops: [
      {
        badge: "FIELD",
        bc: "ob-green",
        name: "Expandir campo array",
        desc: "Seleccionás el campo que contiene un array y cada elemento se convierte en un item separado que el workflow procesa individualmente.",
      },
      {
        badge: "KEEP",
        bc: "ob-blue",
        name: "Conservar otros campos",
        desc: "Opción para mantener el resto de los campos del item original en cada nuevo item generado. Evita perder el contexto.",
      },
    ],
    tips: [
      "⚡ Combinalo con Loop Over Items para procesar arrays grandes sin sobrecargar APIs.",
      "🔄 Patrón común: HTTP Request devuelve array → Split Out → procesar cada elemento → Aggregate.",
    ],
  },
  {
    name: "Sort",
    cat: "data",
    icon: "🔢",
    iconBg: "rgba(0,212,170,.15)",
    desc: "Ordena los items por uno o más campos de forma ascendente, descendente o aleatoria.",
    tags: ["Ordenar", "ASC", "DESC", "ORDER BY"],
    barColor: "var(--accent3)",
    ops: [
      {
        badge: "ASC",
        bc: "ob-green",
        name: "Ascendente",
        desc: "Ordena de menor a mayor (A-Z para strings, 0-9 para números, pasado al futuro para fechas).",
      },
      {
        badge: "DESC",
        bc: "ob-blue",
        name: "Descendente",
        desc: "Ordena de mayor a menor (Z-A, 9-0, futuro al pasado). Útil para mostrar los más recientes primero.",
      },
      {
        badge: "MULTI",
        bc: "ob-orange",
        name: "Múltiples campos",
        desc: "Ordena por un campo primario y si empatan, por un campo secundario. Similar al ORDER BY col1, col2 de SQL.",
      },
      {
        badge: "RANDOM",
        bc: "ob-purple",
        name: "Orden aleatorio (shuffle)",
        desc: "Desordena los items aleatoriamente. Útil para seleccionar un elemento al azar o randomizar listas de contenido.",
      },
    ],
    tips: [
      "💡 Para ordenar fechas en formato ISO 8601 (YYYY-MM-DD), el ordenamiento de strings funciona correctamente.",
    ],
  },
  {
    name: "Remove Duplicates",
    cat: "data",
    icon: "🧹",
    iconBg: "rgba(0,212,170,.15)",
    desc: "Elimina items duplicados por campos clave. También puede comparar con ejecuciones anteriores para procesar solo items nuevos.",
    tags: ["Dedup", "Unique", "DISTINCT"],
    barColor: "var(--accent3)",
    ops: [
      {
        badge: "KEY",
        bc: "ob-green",
        name: "Deduplicar por campo(s)",
        desc: "Define uno o más campos como clave única. Si dos items tienen el mismo valor en esos campos, solo uno pasa (el primero o el último, configurable).",
      },
      {
        badge: "CROSS-RUN",
        bc: "ob-blue",
        name: "Deduplicar entre ejecuciones",
        desc: "Modo avanzado: n8n recuerda los items procesados entre ejecuciones. Solo pasan items con IDs que no fueron vistos antes. Ideal para RSS o polls de APIs.",
      },
      {
        badge: "CLEAN",
        bc: "ob-orange",
        name: "Limpiar historial",
        desc: "Podés limpiar el historial de items vistos si necesitás reprocesar todo desde cero.",
      },
    ],
    tips: [
      "🔄 El modo 'entre ejecuciones' es perfecto para triggers de polling que no querés reprocesar.",
      "⚠️ El historial persiste en la base de datos de n8n, no en el item.",
    ],
  },
  {
    name: "Summarize",
    cat: "data",
    icon: "📊",
    iconBg: "rgba(0,212,170,.15)",
    desc: "Agrupa items y calcula estadísticas por grupo. Similar a un GROUP BY con funciones de agregación en SQL.",
    tags: ["GROUP BY", "Estadísticas", "Suma", "Media"],
    barColor: "var(--accent3)",
    ops: [
      {
        badge: "SUM",
        bc: "ob-green",
        name: "Suma (Sum)",
        desc: "Suma los valores de un campo numérico dentro de cada grupo. Ej: total de ventas por región.",
      },
      {
        badge: "AVG",
        bc: "ob-blue",
        name: "Promedio (Average)",
        desc: "Calcula el promedio de un campo numérico por grupo. Ej: ticket promedio por cliente.",
      },
      {
        badge: "COUNT",
        bc: "ob-orange",
        name: "Conteo (Count)",
        desc: "Cuenta cuántos items hay en cada grupo, opcionalmente contando solo valores únicos.",
      },
      {
        badge: "MIN/MAX",
        bc: "ob-purple",
        name: "Mínimo / Máximo",
        desc: "Encuentra el valor más pequeño o más grande de un campo dentro de cada grupo.",
      },
      {
        badge: "UNIQUE",
        bc: "ob-yellow",
        name: "Valores únicos",
        desc: "Lista todos los valores únicos de un campo por grupo o en general. Similar a un DISTINCT.",
      },
    ],
    tips: [
      "📈 Perfecto para generar reportes con métricas antes de enviarlos por email o guardarlos en Sheets.",
    ],
  },
  {
    name: "Limit",
    cat: "data",
    icon: "✂️",
    iconBg: "rgba(0,212,170,.15)",
    desc: "Limita cuántos items pasan al siguiente nodo. Mantiene los primeros N o los últimos N.",
    tags: ["Límite", "Paginación", "LIMIT"],
    barColor: "var(--accent3)",
    ops: [
      {
        badge: "FIRST",
        bc: "ob-green",
        name: "Primeros N items",
        desc: "Deja pasar solo los primeros N items y descarta el resto. Equivalente a LIMIT en SQL.",
      },
      {
        badge: "LAST",
        bc: "ob-blue",
        name: "Últimos N items",
        desc: "Mantiene solo los últimos N items de la lista. Útil para procesar solo los registros más recientes.",
      },
    ],
    tips: [
      "🧪 Muy útil durante desarrollo para testear con pocos items sin procesar la lista completa.",
    ],
  },
  {
    name: "Crypto",
    cat: "data",
    icon: "🔐",
    iconBg: "rgba(0,212,170,.15)",
    desc: "Aplica funciones criptográficas: hashing, HMAC y firmas. Útil para verificar webhooks, generar tokens o firmar solicitudes.",
    tags: ["Hash", "SHA256", "HMAC", "Firma"],
    barColor: "var(--accent3)",
    ops: [
      {
        badge: "MD5",
        bc: "ob-gray",
        name: "Hash MD5",
        desc: "Genera el hash MD5 de un string. No recomendado para seguridad pero aún usado para verificar integridad de archivos o como ID único.",
      },
      {
        badge: "SHA",
        bc: "ob-green",
        name: "Hash SHA (1/256/512)",
        desc: "Genera hashes SHA-1, SHA-256 o SHA-512. SHA-256 es el estándar moderno para verificar firmas de webhooks (ej: GitHub, Stripe).",
      },
      {
        badge: "HMAC",
        bc: "ob-orange",
        name: "HMAC",
        desc: "Hash-based Message Authentication Code. Combina una clave secreta con el mensaje para verificar autenticidad. El método más común para webhooks seguros.",
      },
      {
        badge: "BASE64",
        bc: "ob-blue",
        name: "Base64 encode/decode",
        desc: "Codifica o decodifica strings en Base64. Necesario para Basic Auth headers, transferencia de datos binarios en JSON, o interfaces que requieren este formato.",
      },
    ],
    tips: [
      "🔒 Para verificar webhooks de Stripe/GitHub: calcula HMAC-SHA256 con tu secret y compará con el header de firma.",
      "💡 También podés usar el nodo Code para crypto con más control usando la librería 'crypto' de Node.",
    ],
  },

  // ═══════════ AI ═══════════
  {
    name: "AI Agent",
    cat: "ai",
    icon: "🤖",
    iconBg: "rgba(162,89,255,.15)",
    desc: "Crea un agente AI autónomo con acceso a herramientas (tools). El agente decide qué usar, las ejecuta en ciclos y produce una respuesta final.",
    tags: ["LLM", "Agente", "Tools", "ReAct", "Autónomo"],
    barColor: "linear-gradient(90deg, var(--accent), var(--accent2))",
    ops: [
      {
        badge: "REACT",
        bc: "ob-purple",
        name: "Agente ReAct (Reasoning+Acting)",
        desc: "El modelo razona, decide qué tool usar, la ejecuta, observa el resultado y repite hasta tener la respuesta. El tipo de agente más flexible y potente.",
      },
      {
        badge: "OPENAI",
        bc: "ob-green",
        name: "OpenAI Functions Agent",
        desc: "Usa la funcionalidad de function calling nativa de OpenAI. Más predecible que ReAct para tareas estructuradas. Compatible con GPT-4o y GPT-4.",
      },
      {
        badge: "TOOLS",
        bc: "ob-orange",
        name: "Herramientas conectadas",
        desc: "El agente puede usar: HTTP Request, Code, nodos de bases de datos, Google Sheets, búsqueda web, calculadora, Wikipedia, y cualquier nodo de n8n como tool.",
      },
      {
        badge: "MEMORY",
        bc: "ob-blue",
        name: "Memoria de conversación",
        desc: "Conectá un nodo Memory para que el agente recuerde mensajes anteriores en conversaciones multi-turno. Soporta Buffer, Window y Summary Memory.",
      },
      {
        badge: "SYSTEM",
        bc: "ob-yellow",
        name: "System Prompt",
        desc: "Define el rol, personalidad, limitaciones y contexto del agente con un prompt de sistema. Determina cómo razona y qué puede/no puede hacer.",
      },
      {
        badge: "PARSE",
        bc: "ob-gray",
        name: "Output Parser",
        desc: "Fuerza al agente a devolver una estructura JSON específica en lugar de texto libre. Útil cuando el output debe alimentar otro nodo de forma predecible.",
      },
    ],
    tips: [
      "🛡 Siempre limitá las tools disponibles al mínimo necesario (principio de menor privilegio).",
      "📝 Un buen system prompt es la clave: define el rol, contexto, limitaciones y formato de respuesta esperado.",
      "🔄 Para agentes con muchos pasos, el modo ReAct puede generar muchas iteraciones — limitá max_iterations.",
    ],
  },
  {
    name: "Basic LLM Chain",
    cat: "ai",
    icon: "💬",
    iconBg: "rgba(162,89,255,.15)",
    desc: "La cadena más simple: prompt → modelo → respuesta. Para casos sin herramientas ni agentes, cuando solo necesitás generar texto o procesar un input.",
    tags: ["LLM", "Prompt", "Chat", "Completions"],
    barColor: "linear-gradient(90deg, var(--accent), var(--accent2))",
    ops: [
      {
        badge: "PROMPT",
        bc: "ob-purple",
        name: "Prompt dinámico",
        desc: "El prompt puede incluir expresiones de n8n para insertar datos del workflow: 'Resume este texto: {{ $json.article }}'. Se construye dinámicamente por item.",
      },
      {
        badge: "SYSTEM",
        bc: "ob-blue",
        name: "System prompt",
        desc: "Configura el comportamiento base del modelo: su rol, tono, restricciones y contexto. Se mantiene constante entre items.",
      },
      {
        badge: "MODEL",
        bc: "ob-green",
        name: "Selección de modelo",
        desc: "Elegís qué LLM usar: GPT-4o, GPT-3.5, Claude 3, Gemini, Llama (via Ollama), Mistral, y muchos más según las credenciales configuradas.",
      },
      {
        badge: "TEMP",
        bc: "ob-orange",
        name: "Temperatura y parámetros",
        desc: "Controlá creatividad (temperatura), longitud máxima (max_tokens), y otros parámetros del modelo para ajustar el comportamiento de generación.",
      },
      {
        badge: "PARSER",
        bc: "ob-yellow",
        name: "Output Parser",
        desc: "Podés conectar un parser para extraer JSON estructurado, listas o valores específicos de la respuesta del LLM.",
      },
    ],
    tips: [
      "⚡ Más simple y rápido que el AI Agent cuando no necesitás tools ni razonamiento multi-paso.",
      "💸 Más barato en tokens que un agente, ya que solo hace una llamada al LLM.",
    ],
  },
  {
    name: "OpenAI",
    cat: "ai",
    icon: "🧠",
    iconBg: "rgba(162,89,255,.15)",
    desc: "Integración nativa con la API de OpenAI. Un solo nodo para chat, imágenes, audio, embeddings y moderación.",
    tags: ["GPT-4", "DALL-E", "Embeddings", "Whisper"],
    barColor: "linear-gradient(90deg, var(--accent), var(--accent2))",
    ops: [
      {
        badge: "CHAT",
        bc: "ob-purple",
        name: "Chat Completions (GPT)",
        desc: "Genera texto con GPT-4o, GPT-4-turbo, GPT-3.5-turbo. Soporta mensajes multi-turno, system prompt y function calling. El más usado.",
      },
      {
        badge: "IMAGE",
        bc: "ob-orange",
        name: "Generación de imágenes (DALL-E 3)",
        desc: "Genera imágenes desde prompts de texto con DALL-E 3. Configurable en tamaño (1024x1024, etc.), calidad y estilo (natural/vivid).",
      },
      {
        badge: "EMBED",
        bc: "ob-green",
        name: "Embeddings (text-embedding-3)",
        desc: "Convierte texto en vectores numéricos de alta dimensión. Esencial para sistemas RAG, búsqueda semántica y clasificación de textos.",
      },
      {
        badge: "AUDIO",
        bc: "ob-blue",
        name: "Transcripción (Whisper)",
        desc: "Transcribe archivos de audio a texto (speech-to-text). Soporta múltiples idiomas y formatos (mp3, wav, m4a, etc.).",
      },
      {
        badge: "TTS",
        bc: "ob-yellow",
        name: "Texto a voz (TTS)",
        desc: "Convierte texto a audio MP3 con voces naturales (alloy, echo, nova, shimmer, etc.). Útil para generar podcasts, respuestas de voz o contenido de audio.",
      },
      {
        badge: "MOD",
        bc: "ob-red",
        name: "Moderación de contenido",
        desc: "Analiza texto para detectar contenido dañino, odio, violencia o sexual. Devuelve scores por categoría para filtrar contenido generado por usuarios.",
      },
    ],
    tips: [
      "💰 Monitorea el uso de tokens en el dashboard de OpenAI para controlar costos.",
      "🎯 Para producción, especificá siempre el modelo exacto (ej: gpt-4o-2024-11-20) para evitar cambios de comportamiento por actualizaciones de modelos.",
    ],
  },
  {
    name: "Vector Store",
    cat: "ai",
    icon: "🗄️",
    iconBg: "rgba(162,89,255,.15)",
    desc: "Inserta o consulta documentos en bases de datos vectoriales. Fundamental para RAG (Retrieval Augmented Generation) y búsqueda semántica.",
    tags: ["RAG", "Embeddings", "Semántica", "Pinecone"],
    barColor: "linear-gradient(90deg, var(--accent), var(--accent2))",
    ops: [
      {
        badge: "INSERT",
        bc: "ob-green",
        name: "Insertar documentos",
        desc: "Toma texto (chunks), genera embeddings automáticamente y los almacena en la BD vectorial con metadata. Primera fase del pipeline RAG.",
      },
      {
        badge: "QUERY",
        bc: "ob-blue",
        name: "Buscar por similitud",
        desc: "Recibe una query en lenguaje natural, la convierte a embedding y busca los documentos más similares en la base de datos. Devuelve los top-K más relevantes.",
      },
      {
        badge: "DELETE",
        bc: "ob-red",
        name: "Eliminar vectores",
        desc: "Borra documentos del store por ID o por metadata. Útil para mantener la base de conocimiento actualizada.",
      },
      {
        badge: "STORES",
        bc: "ob-purple",
        name: "Backends soportados",
        desc: "Pinecone, Qdrant, Supabase (pgvector), PGVector, Weaviate, Chroma, Redis, In-Memory (dev). Cada uno con su nodo específico.",
      },
    ],
    tips: [
      "📚 El pipeline RAG típico: cargar doc → chunk → embed → store. Luego: query → retrieve → inject en prompt → LLM.",
      "🎯 El tamaño del chunk y el overlap son críticos para la calidad del retrieval — experimentá con diferentes valores.",
    ],
  },
  {
    name: "Memory",
    cat: "ai",
    icon: "🧩",
    iconBg: "rgba(162,89,255,.15)",
    desc: "Almacena y recupera historial de conversación para agentes. Tipos: Buffer (completo), Window (últimos N), Summary (comprimido).",
    tags: ["Memoria", "Historia", "Conversación", "Context"],
    barColor: "linear-gradient(90deg, var(--accent), var(--accent2))",
    ops: [
      {
        badge: "BUFFER",
        bc: "ob-purple",
        name: "Buffer Memory",
        desc: "Guarda TODA la conversación en memoria. Simple pero puede volverse muy costoso en tokens en conversaciones largas.",
      },
      {
        badge: "WINDOW",
        bc: "ob-blue",
        name: "Window Buffer Memory",
        desc: "Guarda solo los últimos N mensajes. Balance entre contexto y costo. El más usado en producción.",
      },
      {
        badge: "SUMMARY",
        bc: "ob-green",
        name: "Summary Memory",
        desc: "Usa el LLM para comprimir conversaciones largas en un resumen que se incluye como contexto. Ideal para conversaciones muy extensas.",
      },
      {
        badge: "KEY",
        bc: "ob-orange",
        name: "Session Key (ID de sesión)",
        desc: "Cada conversación se identifica por una clave única (ej: ID de usuario). Permite memoria por usuario independiente.",
      },
    ],
    tips: [
      "💡 Usá Window Memory con 10-20 mensajes para la mayoría de chatbots: buen balance costo/contexto.",
      "🔑 La session key es crítica: si todos los usuarios comparten la misma clave, sus conversaciones se mezclan.",
    ],
  },
  {
    name: "Document Loader / Text Splitter",
    cat: "ai",
    icon: "📄",
    iconBg: "rgba(162,89,255,.15)",
    desc: "Carga documentos y los divide en chunks para ingesta en vector stores. El primer paso de cualquier pipeline RAG.",
    tags: ["PDF", "Chunking", "RAG", "Ingesta"],
    barColor: "linear-gradient(90deg, var(--accent), var(--accent2))",
    ops: [
      {
        badge: "PDF",
        bc: "ob-red",
        name: "Cargar PDF",
        desc: "Extrae texto de archivos PDF (incluyendo PDFs con texto seleccionable). Convierte el documento en texto plano para su procesamiento.",
      },
      {
        badge: "TEXT",
        bc: "ob-gray",
        name: "Cargar texto / HTML / JSON",
        desc: "Procesa archivos de texto plano, HTML (extrayendo solo el contenido) o JSON como fuente de documentos para RAG.",
      },
      {
        badge: "CHAR",
        bc: "ob-green",
        name: "Character Text Splitter",
        desc: "Divide el texto en chunks por cantidad de caracteres con un overlap configurable. Simple y efectivo para la mayoría de casos.",
      },
      {
        badge: "TOKEN",
        bc: "ob-blue",
        name: "Token Text Splitter",
        desc: "Divide por cantidad de tokens (más preciso para controlar costos de embedding). Usa el tokenizador del modelo específico.",
      },
      {
        badge: "RECUR",
        bc: "ob-orange",
        name: "Recursive Character Splitter",
        desc: "Divide primero por párrafos, luego por oraciones, luego por palabras. Intenta mantener unidades semánticas completas. Recomendado para la mayoría de casos.",
      },
    ],
    tips: [
      "📏 Chunk size típico: 500-1000 tokens. Overlap: 10-20%. Ajustá según la naturaleza del documento.",
      "🧪 Experimentá con distintos splitters: el Recursive suele dar los mejores resultados para texto narrativo.",
    ],
  },
  {
    name: "Information Extractor",
    cat: "ai",
    icon: "💡",
    iconBg: "rgba(162,89,255,.15)",
    desc: "Usa un LLM para extraer información estructurada de texto libre. Define un schema y el modelo completa los valores a partir del texto de entrada.",
    tags: ["Extracción", "Structured Output", "Schema"],
    barColor: "linear-gradient(90deg, var(--accent), var(--accent2))",
    ops: [
      {
        badge: "SCHEMA",
        bc: "ob-purple",
        name: "Definir schema de salida",
        desc: "Especificás qué campos extraer, su tipo (string, number, boolean, array) y descripción. El LLM los completa a partir del texto de entrada.",
      },
      {
        badge: "TEXT",
        bc: "ob-green",
        name: "Input de texto libre",
        desc: "El nodo recibe cualquier texto (email, reseña, artículo, mensaje) y extrae los campos definidos en el schema, aunque no estén expresamente en el texto.",
      },
      {
        badge: "VALID",
        bc: "ob-orange",
        name: "Validación automática",
        desc: "Si la extracción produce un tipo incorrecto, el nodo reintenta automáticamente con el LLM para obtener el formato correcto.",
      },
    ],
    tips: [
      "📧 Caso de uso clásico: extraer nombre, empresa, teléfono y consulta de emails de leads.",
      "🌟 Más confiable que regex o parsers manuales para texto no estructurado o con formato variable.",
    ],
  },

  // ═══════════ INTEGRATIONS ═══════════
  {
    name: "Google Drive",
    cat: "integration",
    icon: "📁",
    iconBg: "rgba(74,158,255,.15)",
    desc: "Gestiona archivos y carpetas en Google Drive. Sube, descarga, organiza y comparte con permisos granulares. Trigger para cambios en carpetas.",
    tags: ["Archivos", "Cloud", "Google"],
    barColor: "var(--accent5)",
    ops: [
      {
        badge: "COPY",
        bc: "ob-blue",
        name: "Copy File — Copiar archivo",
        desc: "Crea una copia de un archivo existente en Drive, en la misma carpeta u otra destino. Útil para clonar plantillas antes de personalizarlas.",
      },
      {
        badge: "CREATE",
        bc: "ob-green",
        name: "Create File — Subir archivo",
        desc: "Sube un nuevo archivo a Drive desde datos binarios del workflow. Soporta cualquier tipo de archivo: PDF, imagen, Excel, etc. Podés especificar la carpeta destino.",
      },
      {
        badge: "DELETE",
        bc: "ob-red",
        name: "Delete File — Eliminar",
        desc: "Mueve un archivo a la papelera de Drive. El archivo no se elimina permanentemente de inmediato; puede restaurarse desde la papelera.",
      },
      {
        badge: "DOWNLOAD",
        bc: "ob-orange",
        name: "Download File — Descargar",
        desc: "Descarga el contenido de un archivo de Drive como datos binarios. Para Google Docs/Sheets exporta en el formato que elijas (PDF, xlsx, docx, etc.).",
      },
      {
        badge: "METADATA",
        bc: "ob-purple",
        name: "Get File Metadata — Info",
        desc: "Obtiene información del archivo: nombre, tamaño, tipo MIME, fecha de creación/modificación, propietario, ID y URL de acceso.",
      },
      {
        badge: "PERMS",
        bc: "ob-yellow",
        name: "Get/Update Permissions — Compartir",
        desc: "Lee o modifica los permisos de un archivo: compartir con email específico, hacer público, asignar rol (viewer/editor/owner), restringir acceso.",
      },
      {
        badge: "LIST",
        bc: "ob-gray",
        name: "List Files — Listar",
        desc: "Lista archivos en una carpeta con filtros opcionales: por nombre, tipo MIME, fecha o propiedades personalizadas. Soporta paginación para carpetas grandes.",
      },
      {
        badge: "SEARCH",
        bc: "ob-blue",
        name: "Search Files — Buscar",
        desc: "Busca archivos en Drive usando la sintaxis de query de la API (ej: name contains 'informe' and mimeType='application/pdf'). Muy potente.",
      },
      {
        badge: "READ",
        bc: "ob-green",
        name: "Read File Content — Leer contenido",
        desc: "Lee el contenido de un archivo de texto, Google Doc o CSV directamente como string. Sin necesidad de descargarlo como binario primero.",
      },
      {
        badge: "TRIGGER",
        bc: "ob-orange",
        name: "Trigger — Monitorear cambios",
        desc: "Dispara el workflow cuando se crean, modifican o eliminan archivos en una carpeta específica de Drive. Ideal para pipelines de procesamiento automático.",
      },
    ],
    tips: [
      "🗂 Usá IDs de archivo/carpeta en lugar de nombres para evitar problemas con archivos que tienen el mismo nombre.",
      "📄 Para Google Docs, usá el modo export al descargar para elegir el formato de salida (PDF, docx, etc.).",
      "🔔 El trigger de Drive tiene un polling interno — no es instantáneo, puede tardar unos minutos.",
    ],
  },
  {
    name: "Gmail",
    cat: "integration",
    icon: "📩",
    iconBg: "rgba(74,158,255,.15)",
    desc: "Lee, envía, mueve y gestiona emails en Gmail. Soporta etiquetas, búsquedas avanzadas y adjuntos.",
    tags: ["Email", "Google", "Adjuntos"],
    barColor: "var(--accent5)",
    ops: [
      {
        badge: "SEND",
        bc: "ob-green",
        name: "Send Email — Enviar",
        desc: "Envía emails con asunto, body HTML o texto plano, To/CC/BCC múltiples, adjuntos de datos binarios del workflow y headers personalizados.",
      },
      {
        badge: "GET",
        bc: "ob-blue",
        name: "Get Message — Leer email",
        desc: "Obtiene el contenido completo de un email por ID: asunto, remitente, body HTML/texto, adjuntos y metadata.",
      },
      {
        badge: "GETMANY",
        bc: "ob-purple",
        name: "Get Many Messages — Listar",
        desc: "Lista emails con filtros: no leídos, de un remitente, con etiqueta específica, en rango de fechas. Soporta query de Gmail (ej: 'from:cliente@gmail.com is:unread').",
      },
      {
        badge: "REPLY",
        bc: "ob-orange",
        name: "Reply — Responder",
        desc: "Responde a un email existente manteniendo el hilo de conversación. El reply se encadena al mensaje original en Gmail.",
      },
      {
        badge: "LABEL",
        bc: "ob-yellow",
        name: "Add/Remove Labels — Etiquetar",
        desc: "Agrega o quita etiquetas de Gmail a uno o más mensajes. Permite clasificar emails automáticamente según el contenido procesado en el workflow.",
      },
      {
        badge: "MOVE",
        bc: "ob-gray",
        name: "Move to Mailbox — Mover",
        desc: "Mueve emails entre carpetas/mailboxes: Inbox, Spam, Trash, Sent, o carpetas personalizadas.",
      },
      {
        badge: "DELETE",
        bc: "ob-red",
        name: "Delete Message — Eliminar",
        desc: "Elimina permanentemente un email (sin papelera) o lo mueve a la papelera dependiendo de la configuración.",
      },
      {
        badge: "ATTACH",
        bc: "ob-blue",
        name: "Get Attachment — Descargar adjunto",
        desc: "Descarga los archivos adjuntos de un email como datos binarios para procesarlos (guardar en Drive, extraer datos, etc.).",
      },
      {
        badge: "TRIGGER",
        bc: "ob-orange",
        name: "Trigger — Email entrante",
        desc: "Monitorea la bandeja y dispara el workflow cuando llega un nuevo email que cumple los filtros configurados. Más simple que el IMAP Trigger.",
      },
    ],
    tips: [
      "🔍 La sintaxis de búsqueda de Gmail es muy potente: 'from:noticias has:attachment newer_than:1d'.",
      "📎 Para procesar adjuntos de múltiples emails, combinalo con Loop Over Items.",
      "🏷 Crear un sistema de etiquetado automático (factura → label 'Contabilidad') es un caso de uso clásico.",
    ],
  },
  {
    name: "Google Sheets",
    cat: "integration",
    icon: "📗",
    iconBg: "rgba(74,158,255,.15)",
    desc: "Lee, escribe y gestiona datos en Google Sheets. El 'mini-database' más popular en flujos n8n. CRUD completo con soporte para múltiples hojas.",
    tags: ["Spreadsheet", "Google", "Database", "CRUD"],
    barColor: "var(--accent5)",
    ops: [
      {
        badge: "READ",
        bc: "ob-green",
        name: "Read Rows — Leer filas",
        desc: "Lee filas de una hoja. Puede leer todas o filtrar por valor en una columna clave. Los headers de la primera fila se usan como nombres de campo.",
      },
      {
        badge: "APPEND",
        bc: "ob-blue",
        name: "Append Row — Agregar fila",
        desc: "Agrega una nueva fila al final de la hoja. El mapping de columnas es automático por nombre de campo. La operación más común para registrar datos.",
      },
      {
        badge: "UPDATE",
        bc: "ob-orange",
        name: "Update Row — Actualizar fila",
        desc: "Actualiza filas existentes haciendo match por un campo clave (ej: email o ID). Si el match existe, actualiza; si no, puede insertarlo (upsert).",
      },
      {
        badge: "DELETE",
        bc: "ob-red",
        name: "Delete Row — Eliminar fila",
        desc: "Elimina filas que coincidan con un criterio de búsqueda, o por número de fila específico.",
      },
      {
        badge: "CLEAR",
        bc: "ob-gray",
        name: "Clear — Limpiar hoja",
        desc: "Borra todo el contenido de un rango o de la hoja completa. Útil antes de reescribir datos desde cero en reportes periódicos.",
      },
      {
        badge: "CREATE",
        bc: "ob-purple",
        name: "Create Sheet — Crear hoja",
        desc: "Crea una nueva pestaña (hoja) dentro de un spreadsheet existente, con nombre configurable.",
      },
      {
        badge: "LOOKUP",
        bc: "ob-yellow",
        name: "Lookup — Buscar por valor",
        desc: "Busca una fila específica por el valor de una columna y devuelve toda la fila. Similar a un VLOOKUP pero como item de n8n.",
      },
    ],
    tips: [
      "📊 Usá Google Sheets como base de datos simple para flujos que no justifican una DB real.",
      "🔄 Patrón común: leer lista de emails de Sheets → enviar campañas → actualizar estado en la misma hoja.",
      "⚠️ La API de Sheets tiene límites de rate — usá batches con el Loop Over Items para grandes volúmenes.",
    ],
  },
  {
    name: "Slack",
    cat: "integration",
    icon: "💬",
    iconBg: "rgba(74,158,255,.15)",
    desc: "Envía mensajes, gestiona canales, usuarios y archivos en Slack. Soporta Block Kit para mensajes enriquecidos con botones e imágenes.",
    tags: ["Mensajes", "Notificación", "Block Kit"],
    barColor: "var(--accent5)",
    ops: [
      {
        badge: "SEND",
        bc: "ob-green",
        name: "Send Message — Enviar mensaje",
        desc: "Envía un mensaje a un canal o usuario por DM. Soporta texto plano, Markdown de Slack y Block Kit para layouts visuales complejos.",
      },
      {
        badge: "BLOCKS",
        bc: "ob-blue",
        name: "Block Kit — Mensajes enriquecidos",
        desc: "Crea mensajes con secciones, imágenes, botones interactivos, dividers y campos de dos columnas. El formato visual premium de Slack.",
      },
      {
        badge: "UPDATE",
        bc: "ob-orange",
        name: "Update Message — Editar mensaje",
        desc: "Modifica el texto de un mensaje ya enviado usando su timestamp (ts). Útil para actualizar estados en tiempo real ('🔄 Procesando... → ✅ Completado').",
      },
      {
        badge: "DELETE",
        bc: "ob-red",
        name: "Delete Message — Borrar",
        desc: "Elimina un mensaje enviado. Requiere el timestamp del mensaje y el canal donde fue enviado.",
      },
      {
        badge: "REACT",
        bc: "ob-yellow",
        name: "Add Reaction — Emoji",
        desc: "Agrega un emoji de reacción a un mensaje. Puede usarse para señalizar que un bot procesó ese mensaje (✅ = procesado, ❌ = error).",
      },
      {
        badge: "FILE",
        bc: "ob-purple",
        name: "Upload File — Subir archivo",
        desc: "Sube un archivo (imagen, PDF, CSV) directamente a un canal de Slack con mensaje opcional de descripción.",
      },
      {
        badge: "CHANNEL",
        bc: "ob-gray",
        name: "Create/Get Channel — Canales",
        desc: "Crea canales nuevos, obtiene info de canales existentes o lista todos los canales del workspace.",
      },
      {
        badge: "USER",
        bc: "ob-blue",
        name: "Get User — Usuarios",
        desc: "Obtiene información de un usuario por email o ID: nombre, timezone, estado, ID de DM. Útil para enviar mensajes directos por email.",
      },
      {
        badge: "TRIGGER",
        bc: "ob-orange",
        name: "Trigger — Eventos de Slack",
        desc: "Dispara el workflow ante eventos: mensaje nuevo en canal, mención al bot, click en botón de Block Kit, slash command. Requiere configurar Event Subscriptions.",
      },
    ],
    tips: [
      "🎨 El Block Builder de Slack (app.slack.com/block-kit-builder) es ideal para diseñar los bloques visualmente.",
      "🤖 Para chatbots en Slack, el Trigger de 'message' + AI Agent + respuesta al mismo canal es el patrón estándar.",
      "⚡ Usá Update Message para crear efectos de 'cargando...' mientras el workflow procesa algo complejo.",
    ],
  },
  {
    name: "Postgres / MySQL",
    cat: "integration",
    icon: "🗃️",
    iconBg: "rgba(74,158,255,.15)",
    desc: "Ejecuta consultas SQL en bases de datos relacionales. CRUD completo con queries personalizadas. También SQLite, MS SQL, MariaDB.",
    tags: ["SQL", "Database", "PostgreSQL", "MySQL"],
    barColor: "var(--accent5)",
    ops: [
      {
        badge: "SELECT",
        bc: "ob-green",
        name: "Execute Query — SELECT",
        desc: "Ejecuta cualquier SELECT con WHERE, JOIN, GROUP BY, ORDER BY. Los resultados se convierten en items de n8n con un item por fila.",
      },
      {
        badge: "INSERT",
        bc: "ob-blue",
        name: "Insert — Insertar filas",
        desc: "Inserta uno o múltiples registros. El mapping columna-valor es automático desde los campos del item. Soporta inserción en batch.",
      },
      {
        badge: "UPDATE",
        bc: "ob-orange",
        name: "Update — Actualizar filas",
        desc: "Actualiza registros que coincidan con una condición WHERE. Configurable qué columnas actualizar y cuál es la clave de matching.",
      },
      {
        badge: "DELETE",
        bc: "ob-red",
        name: "Delete — Eliminar filas",
        desc: "Elimina registros que cumplan la condición especificada. Cuidado con condiciones muy amplias — siempre incluí un WHERE específico.",
      },
      {
        badge: "UPSERT",
        bc: "ob-purple",
        name: "Upsert — Insertar o actualizar",
        desc: "Si el registro existe (por clave única), lo actualiza. Si no existe, lo inserta. Ideal para sincronizaciones donde no sabés si el registro ya existe.",
      },
      {
        badge: "QUERY",
        bc: "ob-yellow",
        name: "Execute Query — Custom SQL",
        desc: "Modo de mayor control: escribís el SQL completo con parámetros dinámicos (ej: SELECT * FROM users WHERE id = $1). Los parámetros evitan SQL injection.",
      },
    ],
    tips: [
      "🔐 Nunca interpolés variables directamente en SQL — usá parámetros ($1, ?) para evitar SQL injection.",
      "📊 Para reportes complejos, es mejor escribir el SQL completo que usar las operaciones simples del nodo.",
      "🔄 Combiná con Loop Over Items para insertar o actualizar miles de registros en batches.",
    ],
  },
  {
    name: "Airtable",
    cat: "integration",
    icon: "🗂️",
    iconBg: "rgba(74,158,255,.15)",
    desc: "Lee, crea, actualiza y elimina registros en Airtable. Soporte para fórmulas de búsqueda, archivos y trigger de cambios.",
    tags: ["NoCode DB", "CRM", "CRUD"],
    barColor: "var(--accent5)",
    ops: [
      {
        badge: "LIST",
        bc: "ob-green",
        name: "List Records — Listar registros",
        desc: "Trae todos los registros de una tabla con filtros por fórmula, orden, campos específicos y límite. Soporta paginación automática.",
      },
      {
        badge: "GET",
        bc: "ob-blue",
        name: "Get Record — Obtener uno",
        desc: "Obtiene un registro específico por su ID. Devuelve todos sus campos y adjuntos.",
      },
      {
        badge: "CREATE",
        bc: "ob-orange",
        name: "Create Record — Crear",
        desc: "Crea uno o múltiples registros. Los campos del item de n8n se mapean automáticamente a las columnas de la tabla.",
      },
      {
        badge: "UPDATE",
        bc: "ob-purple",
        name: "Update Record — Actualizar",
        desc: "Actualiza campos de un registro existente por ID. Solo actualiza los campos que especificás, el resto queda intacto.",
      },
      {
        badge: "UPSERT",
        bc: "ob-yellow",
        name: "Upsert — Crear o actualizar",
        desc: "Busca un registro por un campo clave; si existe lo actualiza, si no lo crea. Perfecto para sincronizaciones.",
      },
      {
        badge: "DELETE",
        bc: "ob-red",
        name: "Delete Record — Eliminar",
        desc: "Elimina un registro por ID. Los registros eliminados en Airtable no van a una papelera — se borran permanentemente.",
      },
      {
        badge: "TRIGGER",
        bc: "ob-gray",
        name: "Trigger — Cambios en base",
        desc: "Dispara el workflow cuando se crea o modifica un registro en una vista específica de Airtable. Hace polling cada N minutos.",
      },
    ],
    tips: [
      "🔑 Para buscar por campo (no por ID), usá List con filtro de fórmula: filterByFormula={email}='test@mail.com'.",
      "📎 Los campos de adjunto devuelven URLs temporales de descarga — descargalos de inmediato si necesitás el archivo.",
    ],
  },
  {
    name: "Notion",
    cat: "integration",
    icon: "📒",
    iconBg: "rgba(74,158,255,.15)",
    desc: "Crea, lee, actualiza y busca páginas y entradas en bases de datos de Notion. Soporta todos los tipos de bloques y propiedades.",
    tags: ["Pages", "Database", "PKM"],
    barColor: "var(--accent5)",
    ops: [
      {
        badge: "CREATEPAGE",
        bc: "ob-green",
        name: "Create Page — Crear página",
        desc: "Crea una nueva página en Notion, como hijo de otra página o como entrada en una base de datos. Podés incluir el contenido completo con bloques.",
      },
      {
        badge: "GETPAGE",
        bc: "ob-blue",
        name: "Get Page — Leer página",
        desc: "Obtiene las propiedades de una página o entrada de base de datos por ID. No incluye el contenido de bloques (requiere otro llamado).",
      },
      {
        badge: "UPDATE",
        bc: "ob-orange",
        name: "Update Page — Actualizar",
        desc: "Modifica las propiedades de una página existente (título, fecha, select, checkbox, etc.). No modifica los bloques de contenido.",
      },
      {
        badge: "ARCHIVE",
        bc: "ob-gray",
        name: "Archive Page — Archivar",
        desc: "Marca una página como archivada (equivalente a eliminar en Notion). La página deja de ser visible pero se puede recuperar.",
      },
      {
        badge: "DBQUERY",
        bc: "ob-purple",
        name: "Query Database — Buscar en BD",
        desc: "Busca entradas en una base de datos de Notion con filtros (por propiedad) y ordenamiento. Soporta paginación para bases grandes.",
      },
      {
        badge: "BLOCKS",
        bc: "ob-yellow",
        name: "Get Blocks — Leer contenido",
        desc: "Obtiene todos los bloques de contenido de una página (párrafos, headings, listas, tablas, etc.) para extraer o transformar el texto.",
      },
      {
        badge: "ADDBLOCK",
        bc: "ob-orange",
        name: "Append Block — Agregar contenido",
        desc: "Agrega nuevos bloques al final de una página existente: texto, headings, bullets, to-dos, imágenes, código, etc.",
      },
    ],
    tips: [
      "🔑 Necesitás integrar tu integration de Notion con cada página/base de datos desde la UI de Notion.",
      "📋 Para crear entradas en una base de datos, la página padre es la base de datos (no una página regular).",
      "⚙️ La API de Notion tiene rate limits bajos (~3 req/seg) — usá delays si procesás muchas páginas.",
    ],
  },
  {
    name: "Telegram",
    cat: "integration",
    icon: "✈️",
    iconBg: "rgba(74,158,255,.15)",
    desc: "Envía mensajes, fotos y documentos vía Telegram Bot. Trigger para mensajes entrantes. Ideal para bots y notificaciones.",
    tags: ["Bot", "Mensajes", "Notificación"],
    barColor: "var(--accent5)",
    ops: [
      {
        badge: "MSG",
        bc: "ob-blue",
        name: "Send Message — Texto",
        desc: "Envía texto a un chat_id (usuario, grupo o canal). Soporta formato Markdown y HTML (negritas, cursivas, links). Podés silenciarlo con disable_notification.",
      },
      {
        badge: "PHOTO",
        bc: "ob-green",
        name: "Send Photo — Imagen",
        desc: "Envía una imagen desde URL o datos binarios. Podés incluir un caption de hasta 1024 caracteres con formato Markdown.",
      },
      {
        badge: "DOC",
        bc: "ob-orange",
        name: "Send Document — Archivo",
        desc: "Envía cualquier archivo (PDF, Excel, ZIP, etc.) desde datos binarios o URL. Aparece en el chat como archivo descargable.",
      },
      {
        badge: "KEYBOARD",
        bc: "ob-purple",
        name: "Reply Keyboard / Inline Keyboard",
        desc: "Envía botones bajo el mensaje (reply keyboard) o botones inline con callbacks. Permite crear flujos interactivos en el bot.",
      },
      {
        badge: "EDIT",
        bc: "ob-yellow",
        name: "Edit Message — Editar",
        desc: "Modifica el texto de un mensaje ya enviado. Útil para actualizar el estado de un proceso en tiempo real.",
      },
      {
        badge: "DELETE",
        bc: "ob-red",
        name: "Delete Message — Eliminar",
        desc: "Borra un mensaje del chat. El bot debe ser administrador en grupos para poder borrar mensajes de otros usuarios.",
      },
      {
        badge: "TRIGGER",
        bc: "ob-gray",
        name: "Trigger — Mensajes entrantes",
        desc: "Recibe mensajes, comandos (/start, /help), fotos, documentos y callbacks de botones inline. El webhook se configura automáticamente con el bot token.",
      },
    ],
    tips: [
      "🤖 Creá tu bot con @BotFather en Telegram para obtener el token de API.",
      "💬 Para bots conversacionales, el chat_id es el identificador único de cada usuario — guardalo en tu DB.",
      "📣 Para notificaciones broadcast a muchos usuarios, necesitás tener guardado el chat_id de cada uno.",
    ],
  },
  {
    name: "GitHub",
    cat: "integration",
    icon: "🐙",
    iconBg: "rgba(74,158,255,.15)",
    desc: "Interactúa con repos de GitHub: issues, pull requests, commits, releases y archivos. Trigger para eventos de repo.",
    tags: ["Issues", "PR", "DevOps", "CI/CD"],
    barColor: "var(--accent5)",
    ops: [
      {
        badge: "ISSUE",
        bc: "ob-green",
        name: "Create/Update Issue",
        desc: "Crea nuevos issues con título, body, etiquetas, asignados y milestone. O actualiza issues existentes cambiando estado, asignados o etiquetas.",
      },
      {
        badge: "PR",
        bc: "ob-blue",
        name: "Create/Get Pull Request",
        desc: "Crea pull requests entre ramas, obtiene el estado (open/merged/closed), lista PRs con filtros y agrega reviewers automáticamente.",
      },
      {
        badge: "COMMENT",
        bc: "ob-orange",
        name: "Create Comment — Comentar",
        desc: "Agrega comentarios a issues o pull requests. Útil para que bots reporten resultados de CI, añadan contexto automático o notifiquen stakeholders.",
      },
      {
        badge: "FILE",
        bc: "ob-purple",
        name: "Create/Edit File — Archivos",
        desc: "Crea o actualiza archivos directamente en el repo via API. Cada cambio genera un commit con mensaje configurable. Permite automatizar actualizaciones de documentación.",
      },
      {
        badge: "RELEASE",
        bc: "ob-yellow",
        name: "Create Release — Releases",
        desc: "Crea releases de GitHub con tag, título, descripción y assets adjuntos. Ideal para automatizar el proceso de release con changelogs generados por AI.",
      },
      {
        badge: "TRIGGER",
        bc: "ob-gray",
        name: "Trigger — Eventos del repo",
        desc: "Dispara el workflow ante: push, pull_request (opened/merged), issues (opened/closed), releases, comments y más. Configurado vía webhook en el repo.",
      },
    ],
    tips: [
      "🔄 Patrón popular: Issue creado → AI genera descripción completa → actualiza el issue → asigna label.",
      "📝 Automatizá el changelog: en cada merge a main, listá los PRs mergeados y generá notas de release con AI.",
    ],
  },
  {
    name: "Stripe",
    cat: "integration",
    icon: "💳",
    iconBg: "rgba(74,158,255,.15)",
    desc: "Gestiona clientes, pagos, suscripciones y facturas en Stripe. Trigger vía webhooks para automatizar post-compra.",
    tags: ["Pagos", "Suscripciones", "E-commerce"],
    barColor: "var(--accent5)",
    ops: [
      {
        badge: "CUSTOMER",
        bc: "ob-blue",
        name: "Create/Get Customer — Clientes",
        desc: "Crea clientes en Stripe con email, nombre y metadata. O busca clientes existentes por email para evitar duplicados.",
      },
      {
        badge: "CHARGE",
        bc: "ob-green",
        name: "Create Charge — Cobrar",
        desc: "Genera un cargo único a una tarjeta tokenizada. Especificás monto, moneda y descripción. Para one-time payments.",
      },
      {
        badge: "INTENT",
        bc: "ob-orange",
        name: "Create Payment Intent",
        desc: "Crea un PaymentIntent para el flujo moderno de pagos de Stripe (SCA-compatible). Más robusto que los cargos directos para pagos en web.",
      },
      {
        badge: "SUB",
        bc: "ob-purple",
        name: "Create/Cancel Subscription",
        desc: "Crea suscripciones a planes existentes, cancela suscripciones activas (inmediatamente o al final del período), o actualiza el plan.",
      },
      {
        badge: "INVOICE",
        bc: "ob-yellow",
        name: "Create/Get Invoice — Facturas",
        desc: "Genera facturas manualmente, las finaliza y las envía al cliente por email. O recupera facturas existentes con todos sus items.",
      },
      {
        badge: "REFUND",
        bc: "ob-red",
        name: "Create Refund — Reembolsar",
        desc: "Procesa reembolsos totales o parciales de un cargo. Podés especificar el monto a reembolsar y el motivo.",
      },
      {
        badge: "TRIGGER",
        bc: "ob-gray",
        name: "Trigger — Eventos de Stripe",
        desc: "Escucha eventos vía webhook: payment_intent.succeeded, customer.subscription.deleted, invoice.paid, etc. La base de flujos de post-pago.",
      },
    ],
    tips: [
      "🔒 Siempre verificá la firma del webhook de Stripe con el nodo Crypto (HMAC-SHA256) para autenticar los eventos.",
      "💰 Patrón clásico: payment_intent.succeeded → activar cuenta → enviar email de bienvenida → actualizar DB.",
    ],
  },
  {
    name: "HubSpot",
    cat: "integration",
    icon: "🏢",
    iconBg: "rgba(74,158,255,.15)",
    desc: "CRM completo: contactos, empresas, deals y tickets. Sincronizá leads entre sistemas de marketing y ventas.",
    tags: ["CRM", "Leads", "Marketing", "Sales"],
    barColor: "var(--accent5)",
    ops: [
      {
        badge: "CONTACT",
        bc: "ob-green",
        name: "Create/Update Contact — Contactos",
        desc: "Crea contactos con propiedades estándar (email, nombre, teléfono) y personalizadas. Actualiza por email existente (upsert automático).",
      },
      {
        badge: "COMPANY",
        bc: "ob-blue",
        name: "Create/Update Company — Empresas",
        desc: "Gestiona empresas en HubSpot con propiedades como dominio, industria, tamaño. Puede asociarse automáticamente con contactos del mismo dominio.",
      },
      {
        badge: "DEAL",
        bc: "ob-orange",
        name: "Create/Update Deal — Oportunidades",
        desc: "Crea deals en el pipeline de ventas con etapa, monto, fecha de cierre esperada y propietario asignado. Actualiza la etapa según progrese.",
      },
      {
        badge: "TICKET",
        bc: "ob-purple",
        name: "Create/Update Ticket — Soporte",
        desc: "Gestiona tickets de soporte con prioridad, pipeline, estado y contacto asociado. Ideal para automatizar la creación desde formularios o emails.",
      },
      {
        badge: "ASSOC",
        bc: "ob-yellow",
        name: "Create Association — Asociaciones",
        desc: "Vincula objetos entre sí: contacto ↔ empresa, contacto ↔ deal, deal ↔ empresa. Las asociaciones son fundamentales en el modelo de datos de HubSpot.",
      },
      {
        badge: "SEARCH",
        bc: "ob-gray",
        name: "Search — Buscar objetos",
        desc: "Busca contactos, companies o deals con filtros complejos (AND/OR) por cualquier propiedad. Devuelve los campos que especifiques.",
      },
    ],
    tips: [
      "🔗 Siempre creá la asociación entre contacto y empresa/deal después de crearlos, o usa el campo de asociación al crear.",
      "📧 Usá el email como clave de upsert para contactos — HubSpot lo trata como identificador único.",
    ],
  },
  {
    name: "WhatsApp Business",
    cat: "integration",
    icon: "📱",
    iconBg: "rgba(74,158,255,.15)",
    desc: "Envía mensajes vía la API oficial de WhatsApp Business. Texto, plantillas, imágenes y mensajes interactivos.",
    tags: ["WhatsApp", "Mensajes", "Plantillas"],
    barColor: "var(--accent5)",
    ops: [
      {
        badge: "TEXT",
        bc: "ob-green",
        name: "Send Text — Texto libre",
        desc: "Envía un mensaje de texto libre a un número de WhatsApp. Solo puedes enviar mensajes libres dentro de la ventana de 24h desde el último mensaje del usuario.",
      },
      {
        badge: "TEMPLATE",
        bc: "ob-blue",
        name: "Send Template — Plantilla",
        desc: "Envía mensajes con plantillas pre-aprobadas por Meta. La única forma de contactar usuarios fuera de la ventana de 24h. Soporta parámetros variables.",
      },
      {
        badge: "MEDIA",
        bc: "ob-orange",
        name: "Send Image/Document/Video",
        desc: "Envía archivos multimedia. La imagen o documento puede venir de una URL pública o de datos binarios del workflow. Incluye caption opcional.",
      },
      {
        badge: "INTERACT",
        bc: "ob-purple",
        name: "Send Interactive — Botones",
        desc: "Envía mensajes con botones de respuesta rápida (hasta 3) o listas desplegables (hasta 10 opciones). Crea experiencias conversacionales estructuradas.",
      },
      {
        badge: "TRIGGER",
        bc: "ob-gray",
        name: "Trigger — Mensajes entrantes",
        desc: "Recibe mensajes de texto, imágenes, audios, videos y respuestas a botones. Permite construir chatbots completos en WhatsApp.",
      },
    ],
    tips: [
      "⚠️ La API oficial de WhatsApp requiere cuenta Meta Business verificada y aprobación de plantillas (puede tomar días).",
      "🤖 Para chatbots en WhatsApp: trigger → verificar si tiene sesión activa → AI Agent → responder.",
    ],
  },

  // ═══════════ UTILITIES ═══════════
  {
    name: "Date & Time",
    cat: "util",
    icon: "📅",
    iconBg: "rgba(112,112,160,.15)",
    desc: "Formatea, convierte y calcula fechas y horas. Zonas horarias, intervalos, diferencias y componentes de fecha.",
    tags: ["Fechas", "Timezone", "Formateo"],
    barColor: "var(--muted)",
    ops: [
      {
        badge: "FORMAT",
        bc: "ob-gray",
        name: "Format Date — Formatear",
        desc: "Convierte una fecha a cualquier formato de string: 'DD/MM/YYYY', 'MMMM D, YYYY', 'HH:mm', timestamps Unix, ISO 8601, etc. Usa tokens de Luxon.",
      },
      {
        badge: "CALC",
        bc: "ob-blue",
        name: "Add/Subtract — Calcular",
        desc: "Suma o resta intervalos a una fecha: X días, horas, minutos, semanas o meses. Devuelve la nueva fecha. Ideal para calcular vencimientos o recordatorios.",
      },
      {
        badge: "DIFF",
        bc: "ob-green",
        name: "Get Time Between — Diferencia",
        desc: "Calcula la diferencia entre dos fechas en la unidad que elijas: días, horas, minutos o segundos. Útil para calcular duración de procesos o antigüedad.",
      },
      {
        badge: "TZ",
        bc: "ob-orange",
        name: "Convert Timezone — Zona horaria",
        desc: "Convierte una fecha de una timezone a otra (ej: UTC → America/Buenos_Aires). Crítico cuando los datos vienen en UTC y necesitás mostrarlos en hora local.",
      },
      {
        badge: "EXTRACT",
        bc: "ob-purple",
        name: "Extract Part — Componente",
        desc: "Extrae un componente específico: año, mes (1-12), día del mes, día de la semana, hora, minuto, semana del año, etc.",
      },
      {
        badge: "ROUND",
        bc: "ob-yellow",
        name: "Round to Start/End — Redondear",
        desc: "Redondea una fecha al inicio o fin de un período: inicio del día, fin de la semana, inicio del mes. Útil para agrupar datos por período.",
      },
    ],
    tips: [
      "💡 n8n usa Luxon internamente — buscá 'Luxon tokens' para ver todos los formatos disponibles.",
      "🌍 Para Argentina: timezone 'America/Argentina/Buenos_Aires' (UTC-3).",
    ],
  },
  {
    name: "Send Email (SMTP)",
    cat: "util",
    icon: "📮",
    iconBg: "rgba(112,112,160,.15)",
    desc: "Envía emails vía cualquier servidor SMTP. HTML, texto, adjuntos y múltiples destinatarios. Alternativa genérica a Gmail.",
    tags: ["SMTP", "Email", "HTML", "Adjuntos"],
    barColor: "var(--muted)",
    ops: [
      {
        badge: "SEND",
        bc: "ob-gray",
        name: "Send Email — Enviar email",
        desc: "Envía email configurando: servidor SMTP, puerto, TLS/SSL, usuario y contraseña. Compatible con cualquier proveedor (Outlook, Yahoo, SendGrid, Mailgun, etc.).",
      },
      {
        badge: "HTML",
        bc: "ob-blue",
        name: "Body HTML — Contenido enriquecido",
        desc: "El cuerpo del email puede ser HTML con estilos inline. Podés inyectar datos del workflow en el template HTML para personalizar cada email.",
      },
      {
        badge: "ATTACH",
        bc: "ob-orange",
        name: "Attachments — Adjuntos",
        desc: "Adjuntá archivos binarios del workflow al email: PDFs generados, reportes en Excel, imágenes procesadas, etc.",
      },
      {
        badge: "MULTI",
        bc: "ob-green",
        name: "To / CC / BCC múltiples",
        desc: "Enviá a múltiples destinatarios separados por coma en To, CC (con copia) y BCC (copia oculta). Todos reciben el mismo email.",
      },
      {
        badge: "HEADERS",
        bc: "ob-purple",
        name: "Custom Headers — Headers personalizados",
        desc: "Añadí headers HTTP personalizados: Reply-To, X-Mailer, List-Unsubscribe, etc. Útil para emails transaccionales o cumplimiento de CAN-SPAM.",
      },
    ],
    tips: [
      "📧 Para alta entregabilidad, usá servicios SMTP dedicados como SendGrid, Mailgun o Amazon SES.",
      "🎨 Guardá los templates HTML en Notion o Google Docs y cargalos dinámicamente para facilitar el mantenimiento.",
    ],
  },
  {
    name: "HTML Extract",
    cat: "util",
    icon: "🕸️",
    iconBg: "rgba(112,112,160,.15)",
    desc: "Extrae datos de HTML usando selectores CSS. Para web scraping básico sobre HTML ya descargado con HTTP Request.",
    tags: ["Scraping", "CSS", "Parse HTML"],
    barColor: "var(--muted)",
    ops: [
      {
        badge: "TEXT",
        bc: "ob-gray",
        name: "Extraer texto",
        desc: "Obtiene el texto interno de los elementos que coincidan con el selector CSS. Puede extraer uno (el primero) o todos los elementos coincidentes.",
      },
      {
        badge: "ATTR",
        bc: "ob-blue",
        name: "Extraer atributo",
        desc: "Extrae el valor de un atributo HTML: href (URLs de links), src (fuente de imágenes), data-*, class, id, etc.",
      },
      {
        badge: "HTML",
        bc: "ob-green",
        name: "Extraer HTML interno",
        desc: "Devuelve el HTML completo dentro de un elemento. Útil si necesitás preservar la estructura HTML anidada para procesarla después.",
      },
      {
        badge: "MULTI",
        bc: "ob-orange",
        name: "Extraer múltiples elementos",
        desc: "Configura varios extractores en un solo nodo: cada uno con su selector, atributo a extraer y nombre de campo de salida. Procesa múltiples datos en una sola pasada.",
      },
    ],
    tips: [
      "🔗 Patrón típico: HTTP Request (GET página) → HTML Extract (extraer datos) → procesar datos.",
      "⚠️ El scraping puede violar los ToS de algunos sitios — siempre verificá antes de hacerlo en producción.",
    ],
  },
  {
    name: "Compression",
    cat: "util",
    icon: "🗜️",
    iconBg: "rgba(112,112,160,.15)",
    desc: "Comprime en ZIP/GZIP o descomprime archivos ZIP. Para empaquetar múltiples archivos o procesar ZIPs recibidos.",
    tags: ["ZIP", "GZIP", "Comprimir"],
    barColor: "var(--muted)",
    ops: [
      {
        badge: "ZIP",
        bc: "ob-gray",
        name: "Compress to ZIP",
        desc: "Empaqueta uno o múltiples archivos binarios del workflow en un único archivo ZIP con nombre configurable por archivo.",
      },
      {
        badge: "GZIP",
        bc: "ob-blue",
        name: "Compress to GZIP",
        desc: "Comprime un único archivo con GZIP. Genera un .gz. Útil para comprimir logs, JSONs grandes u otros archivos antes de transferirlos.",
      },
      {
        badge: "UNZIP",
        bc: "ob-green",
        name: "Decompress ZIP",
        desc: "Extrae el contenido de un archivo ZIP. Cada archivo extraído se convierte en un item binario separado para procesarlo individualmente.",
      },
    ],
    tips: [
      "💡 Usá ZIP para enviar múltiples reportes como un único adjunto de email.",
      "📦 Patrón útil: generar N PDFs → comprimir en ZIP → enviar por email o subir a Drive.",
    ],
  },
  {
    name: "Markdown",
    cat: "util",
    icon: "📝",
    iconBg: "rgba(112,112,160,.15)",
    desc: "Convierte entre Markdown y HTML. Prepara contenido generado por LLMs para emails HTML o almacenamiento como texto.",
    tags: ["Markdown", "HTML", "Conversión"],
    barColor: "var(--muted)",
    ops: [
      {
        badge: "MD→HTML",
        bc: "ob-gray",
        name: "Markdown a HTML",
        desc: "Convierte texto en Markdown (el formato que usan la mayoría de LLMs) a HTML formateado listo para enviar por email o mostrar en web.",
      },
      {
        badge: "HTML→MD",
        bc: "ob-blue",
        name: "HTML a Markdown",
        desc: "Convierte HTML a Markdown limpio. Útil al extraer contenido de páginas web para procesarlo con un LLM que trabaja mejor con texto plano.",
      },
    ],
    tips: [
      "🤖 Casi todos los LLMs devuelven Markdown. Usá este nodo antes de enviar la respuesta por email HTML.",
      "✉️ El HTML generado puede necesitar estilos inline adicionales para verse bien en todos los clientes de email.",
    ],
  },
  {
    name: "Read/Write Files",
    cat: "util",
    icon: "💾",
    iconBg: "rgba(112,112,160,.15)",
    desc: "Lee y escribe archivos en el disco de la máquina donde corre n8n. Las rutas disponibles y sus límites dependen del entorno y de la configuración de tu instancia.",
    tags: ["Archivos", "Binario", "Disco"],
    barColor: "var(--muted)",
    ops: [
      {
        badge: "READ",
        bc: "ob-gray",
        name: "Read File — Leer archivo",
        desc: "Lee uno o varios archivos usando una ruta o un patrón permitido por tu instancia. Entrega su contenido en un campo binario para los siguientes nodos.",
      },
      {
        badge: "WRITE",
        bc: "ob-blue",
        name: "Write File — Escribir archivo",
        desc: "Escribe el contenido de un campo binario en la ruta y el nombre indicados. Para guardar texto, prepará primero el archivo binario con Convert to File.",
      },
    ],
    tips: [
      "⚠️ Las rutas y la persistencia varían entre Cloud, Docker y otras instalaciones. Consultá File locations en la documentación antes de usarlo.",
      "🔐 Asegurate de que el proceso de n8n tenga permisos de lectura/escritura en las carpetas que usés.",
    ],
  },
];

const $ = (id) => document.getElementById(id);
const escapeHTML = (value) =>
  String(value).replace(
    /[&<>"']/g,
    (c) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;",
      })[c],
  );
const normalize = (value) =>
  String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
const categories = {
  all: "Todos",
  trigger: "Triggers",
  flow: "Flujo y lógica",
  core: "Core",
  data: "Datos",
  ai: "IA",
  integration: "Integraciones",
  util: "Utilidades",
};
const catColors = {
  trigger: "var(--yellow)",
  flow: "var(--purple)",
  core: "var(--accent)",
  data: "var(--green)",
  ai: "var(--purple)",
  integration: "var(--blue)",
  util: "var(--muted)",
};

nodes.push(
  ...[
    {
      name: "Google BigQuery",
      cat: "data",
      icon: "▤",
      iconBg: "rgba(74,158,255,.15)",
      desc: "Consulta y agrega datos en BigQuery con GoogleSQL. Filtrá en la fuente y distinguí paginación de resultados de los límites de cada ejecución.",
      tags: ["BigQuery", "SQL", "Paginación", "Analytics"],
      ops: [
        {
          name: "Execute Query — Consultar",
          desc: "Ejecuta GoogleSQL con proyecto, ubicación y credenciales. Usá parámetros nombrados y seleccioná solo las columnas y el período requeridos.",
        },
        {
          name: "maxResults — Tamaño de página",
          desc: "En el nodo nativo controla cada página; no necesariamente el total devuelto. Para una página por subworkflow, controlá el cursor de la API o verificá tu versión.",
        },
        {
          name: "timeoutMs y costo",
          desc: "La espera de una llamada no es el timeout global del workflow. Usá dry run y maximumBytesBilled cuando corresponda; paginar resultados no reduce por sí solo los bytes consultados.",
        },
      ],
      tips: [
        "Consultá los ejemplos de reporte mensual y lotes con subworkflows.",
        "BigQuery puede devolver INT64 como texto. Validá conversiones y precisión antes de usar números de JavaScript.",
      ],
    },
    {
      name: "Execute Sub-workflow Trigger",
      cat: "trigger",
      icon: "↳",
      iconBg: "rgba(255,109,59,.15)",
      desc: "Recibe una llamada desde otro workflow. En el editor también aparece como When Executed by Another Workflow. Define el contrato de entrada del trabajador.",
      tags: ["Subworkflow", "Contrato", "Lotes"],
      ops: [
        {
          name: "Recibir el contrato",
          desc: "Declarar IDs, cursores y parámetros de una página, o aceptar todos los datos. Permití solo los workflows llamadores adecuados.",
        },
        {
          name: "Retornar un resumen",
          desc: "Los datos del último nodo del hijo se devuelven al padre que espera su finalización. Para volumen, devolvé solo un recibo y el siguiente cursor.",
        },
      ],
      tips: [
        "Evitá pasar todo el dataset al hijo o devolverlo al padre.",
        "Wait for Sub-Workflow Completion controla la espera del padre; una llamada asíncrona necesita coordinación persistente antes de confirmar éxito.",
      ],
    },
  ],
);
const nodeIcons = {
  "Manual Trigger": {
    svg: '<svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n<path d="M20.5204 14.248L21.0507 14.7783L21.9223 13.9067L20.7476 13.5332L20.5204 14.248ZM18.3466 16.4218L17.8162 15.8914L17.2859 16.4218L17.8162 16.9521L18.3466 16.4218ZM21.021 19.0962L21.5513 19.6265L22.0817 19.0962L21.5513 18.5659L21.021 19.0962ZM19.0965 21.0207L18.5662 21.551L19.0965 22.0814L19.6268 21.551L19.0965 21.0207ZM16.422 18.3463L16.9524 17.8159L16.422 17.2856L15.8917 17.8159L16.422 18.3463ZM14.2476 20.5208L13.5328 20.748L13.9063 21.9227L14.7779 21.0511L14.2476 20.5208ZM11.3231 11.3235L11.5504 10.6088L10.1692 10.1696L10.6084 11.5508L11.3231 11.3235ZM20.5204 14.248L19.99 13.7176L17.8162 15.8914L18.3466 16.4218L18.8769 16.9521L21.0507 14.7783L20.5204 14.248ZM18.3466 16.4218L17.8162 16.9521L20.4907 19.6265L21.021 19.0962L21.5513 18.5659L18.8769 15.8914L18.3466 16.4218ZM21.021 19.0962L20.4907 18.5659L18.5662 20.4904L19.0965 21.0207L19.6268 21.551L21.5513 19.6265L21.021 19.0962ZM19.0965 21.0207L19.6268 20.4904L16.9524 17.8159L16.422 18.3463L15.8917 18.8766L18.5662 21.551L19.0965 21.0207ZM16.422 18.3463L15.8917 17.8159L13.7172 19.9904L14.2476 20.5208L14.7779 21.0511L16.9524 18.8766L16.422 18.3463ZM14.2476 20.5208L14.9623 20.2935L12.0379 11.0963L11.3231 11.3235L10.6084 11.5508L13.5328 20.748L14.2476 20.5208ZM11.3231 11.3235L11.0959 12.0383L20.2931 14.9627L20.5204 14.248L20.7476 13.5332L11.5504 10.6088L11.3231 11.3235Z" fill="currentColor"/>\n<path d="M7.6249 19.5793C5.00958 18.0664 3.25 15.2387 3.25 12C3.25 7.16751 7.16751 3.25 12 3.25C15.2231 3.25 18.0391 4.99263 19.5574 7.5871" stroke="currentColor" stroke-width="1.5"/>\n<path d="M9.62446 16.1142C8.20498 15.2928 7.25 13.7579 7.25 12C7.25 9.37665 9.37665 7.25 12 7.25C13.7524 7.25 15.2832 8.19898 16.1064 9.61107" stroke="currentColor" stroke-width="1.5"/>\n</svg>',
    color: "#e0e2e7",
    source:
      "https://raw.githubusercontent.com/n8n-io/n8n/master/packages/frontend/@n8n/design-system/src/components/N8nIcon/nodes/manual-trigger.svg",
  },
  "Set / Edit Fields": {
    svg: '<svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n<path d="M12.2676 4.34277L11.1113 5.5H5.75C5.33579 5.5 5 5.83579 5 6.25V18.25C5 18.6642 5.33579 19 5.75 19H17.75C18.1642 19 18.5 18.6642 18.5 18.25V12.8887L19.6562 11.7324H20V18.25C20 19.4926 18.9926 20.5 17.75 20.5H5.75C4.50736 20.5 3.5 19.4926 3.5 18.25V6.25C3.5 5.00736 4.50736 4 5.75 4H12.2676V4.34277Z" fill="currentColor"/>\n<path d="M17.1893 3.31066C17.7751 2.72487 18.7249 2.72487 19.3107 3.31066L20.6893 4.68934C21.2751 5.27513 21.2751 6.22487 20.6893 6.81066L12.6893 14.8107C12.408 15.092 12.0265 15.25 11.6287 15.25H8.75V12.3713C8.75 11.9735 8.90804 11.592 9.18934 11.3107L17.1893 3.31066Z" stroke="currentColor" stroke-width="1.5"/>\n<path d="M15.75 4.75L19.25 8.25" stroke="currentColor" stroke-width="1.5"/>\n</svg>',
    color: "#90baf2",
    source:
      "https://raw.githubusercontent.com/n8n-io/n8n/master/packages/frontend/@n8n/design-system/src/components/N8nIcon/nodes/edit-fields.svg",
  },
  IF: {
    svg: '<svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n<path d="M21.5 5.75H2" stroke="currentColor" stroke-width="1.5"/>\n<path d="M21.5 18.25H14.4399C13.1353 18.25 11.9802 17.4069 11.5826 16.1643L8.91742 7.83568C8.5198 6.59314 7.36475 5.75 6.06014 5.75H2" stroke="currentColor" stroke-width="1.5"/>\n<path d="M18.5 2.75L21.5 5.75L18.5 8.75" stroke="currentColor" stroke-width="1.5"/>\n<path d="M18.5 15.25L21.5 18.25L18.5 21.25" stroke="currentColor" stroke-width="1.5"/>\n</svg>',
    color: "#8ad9b0",
    source:
      "https://raw.githubusercontent.com/n8n-io/n8n/master/packages/frontend/@n8n/design-system/src/components/N8nIcon/nodes/if.svg",
  },
  "Split Out": {
    svg: '<svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n<path d="M20 4.75H13.5211C12.4285 4.75 11.4222 5.34407 10.8944 6.30077L8.6056 10.4492C8.07776 11.4059 7.07151 12 5.97886 12H3" stroke="currentColor" stroke-width="1.5"/>\n<path d="M20 19.25H13.5211C12.4285 19.25 11.4222 18.6559 10.8944 17.6992L8.6056 13.5508C8.07776 12.5941 7.07151 12 5.97886 12H3" stroke="currentColor" stroke-width="1.5"/>\n<path d="M13 9.75H20" stroke="currentColor" stroke-width="1.5"/>\n<path d="M13 14.25H20" stroke="currentColor" stroke-width="1.5"/>\n</svg>',
    color: "#b9a4f4",
    source:
      "https://raw.githubusercontent.com/n8n-io/n8n/master/packages/frontend/@n8n/design-system/src/components/N8nIcon/nodes/split-out.svg",
  },
  "Schedule Trigger": {
    svg: '<svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n<circle cx="12" cy="12" r="8.75" stroke="currentColor" stroke-width="1.5"/>\n<path d="M12 6V12L8.5 14" stroke="currentColor" stroke-width="1.5"/>\n</svg>',
    color: "#e0e2e7",
    source:
      "https://raw.githubusercontent.com/n8n-io/n8n/master/packages/frontend/@n8n/design-system/src/components/N8nIcon/nodes/schedule-trigger.svg",
  },
  Webhook: {
    svg: '<svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n<circle cx="12" cy="7" r="1.5" fill="currentColor"/>\n<circle cx="6.5" cy="16.5" r="1.5" fill="currentColor"/>\n<circle cx="17.5" cy="16.5" r="1.5" fill="currentColor"/>\n<path d="M15.2476 8.875C15.5892 8.28336 15.7512 7.63732 15.7506 6.99998C15.7494 5.70521 15.077 4.44635 13.875 3.75241C12.0814 2.71687 9.78794 3.3314 8.75241 5.125C7.71687 6.9186 8.3314 9.21206 10.125 10.2476L6.5 16.5" stroke="currentColor" stroke-width="1.5"/>\n<path d="M6.5 12.75C4.42893 12.75 2.75 14.4289 2.75 16.5C2.75 18.5711 4.42893 20.25 6.5 20.25C8.57107 20.25 10.25 18.5711 10.25 16.5H17.5" stroke="currentColor" stroke-width="1.5"/>\n<path d="M14.2524 18.375C15.2879 20.1686 17.5814 20.7831 19.375 19.7476C21.1686 18.7121 21.7831 16.4186 20.7476 14.625C19.7121 12.8314 17.4186 12.2169 15.625 13.2524L12 7" stroke="currentColor" stroke-width="1.5"/>\n</svg>',
    color: "#e9a4d6",
    source:
      "https://raw.githubusercontent.com/n8n-io/n8n/master/packages/frontend/@n8n/design-system/src/components/N8nIcon/nodes/webhook.svg",
  },
  Filter: {
    svg: '<svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n<path d="M2 6.75H22" stroke="currentColor" stroke-width="1.5"/>\n<path d="M5 12.75H19" stroke="currentColor" stroke-width="1.5"/>\n<path d="M8 18.75H16" stroke="currentColor" stroke-width="1.5"/>\n</svg>',
    color: "#90baf2",
    source:
      "https://raw.githubusercontent.com/n8n-io/n8n/master/packages/frontend/@n8n/design-system/src/components/N8nIcon/nodes/filter.svg",
  },
  Summarize: {
    svg: '<svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n<path d="M3.75 8.25H20.25" stroke="currentColor" stroke-width="1.5"/>\n<path d="M8.25 3.75V20.25" stroke="currentColor" stroke-width="1.5"/>\n<rect x="3.75" y="3.75" width="16.5" height="16.5" rx="1.5" stroke="currentColor" stroke-width="1.5"/>\n</svg>',
    color: "#e9cd85",
    source:
      "https://raw.githubusercontent.com/n8n-io/n8n/master/packages/frontend/@n8n/design-system/src/components/N8nIcon/nodes/summarize.svg",
  },
  Switch: {
    svg: '<svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n<path d="M21.5 5.25H2" stroke="currentColor" stroke-width="1.5"/>\n<path d="M21.5 18.75H14.49C13.1614 18.75 11.9911 17.8761 11.6136 16.6023L8.88637 7.39773C8.50893 6.12387 7.33857 5.25 6.00997 5.25H2" stroke="currentColor" stroke-width="1.5"/>\n<path d="M21.5 12H12.49C11.1614 12 9.99107 11.1261 9.61363 9.85227L8.88637 7.39773C8.50893 6.12387 7.33857 5.25 6.00997 5.25H2" stroke="currentColor" stroke-width="1.5"/>\n<path d="M19 9.5L21.5 12L19 14.5" stroke="currentColor" stroke-width="1.5"/>\n<path d="M19 2.75L21.5 5.25L19 7.75" stroke="currentColor" stroke-width="1.5"/>\n<path d="M19 16.25L21.5 18.75L19 21.25" stroke="currentColor" stroke-width="1.5"/>\n</svg>',
    color: "#90baf2",
    source:
      "https://raw.githubusercontent.com/n8n-io/n8n/master/packages/frontend/@n8n/design-system/src/components/N8nIcon/nodes/switch.svg",
  },
  "Error Trigger": {
    svg: '<svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n<circle cx="12" cy="12" r="8.75" stroke="currentColor" stroke-width="1.5"/>\n<path d="M8.5 8.5L15.5 15.5" stroke="currentColor" stroke-width="1.5"/>\n<path d="M15.5 8.5L8.5 15.5" stroke="currentColor" stroke-width="1.5"/>\n</svg>',
    color: "#90baf2",
    source:
      "https://raw.githubusercontent.com/n8n-io/n8n/master/packages/frontend/@n8n/design-system/src/components/N8nIcon/nodes/error-trigger.svg",
  },
  "n8n Form Trigger": {
    svg: '<svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n<path d="M7.75 4.75H6.25C5.42157 4.75 4.75 5.42157 4.75 6.25V18.75C4.75 19.5784 5.42157 20.25 6.25 20.25H17.75C18.5784 20.25 19.25 19.5784 19.25 18.75V6.25C19.25 5.42157 18.5784 4.75 17.75 4.75H16.25" stroke="currentColor" stroke-width="1.5"/>\n<path d="M14.25 3.75H13.5V4.5H14.25V3.75ZM16.25 5.25H17H16.25ZM16.25 7.25V8H17V7.25H16.25ZM7.75 7.25H7V8H7.75V7.25ZM9.25 3.75V3V3V3.75ZM9.75 3.75V4.5H10.5V3.75H9.75ZM12.75 1.75V2.5C13.1642 2.5 13.5 2.83579 13.5 3.25H14.25H15C15 2.00736 13.9926 1 12.75 1V1.75ZM14.25 3.25H13.5V3.75H14.25H15V3.25H14.25ZM14.25 3.75V4.5H14.75V3.75V3H14.25V3.75ZM14.75 3.75V4.5C15.1642 4.5 15.5 4.83579 15.5 5.25H16.25H17C17 4.00736 15.9926 3 14.75 3V3.75ZM16.25 5.25H15.5V7.25H16.25H17V5.25H16.25ZM16.25 7.25V6.5H7.75V7.25V8H16.25V7.25ZM7.75 7.25H8.5V5.25H7.75H7V7.25H7.75ZM7.75 5.25H8.5C8.5 4.83579 8.83579 4.5 9.25 4.5V3.75V3C8.00736 3 7 4.00736 7 5.25H7.75ZM9.25 3.75V4.5H9.75V3.75V3H9.25V3.75ZM9.75 3.75H10.5V3.25H9.75H9V3.75H9.75ZM9.75 3.25H10.5C10.5 2.83579 10.8358 2.5 11.25 2.5V1.75V1C10.0074 1 9 2.00736 9 3.25H9.75ZM11.25 1.75V2.5H12.75V1.75V1H11.25V1.75Z" fill="currentColor"/>\n<path d="M8 11.75H16" stroke="currentColor" stroke-width="1.5"/>\n<path d="M8 14.75H16" stroke="currentColor" stroke-width="1.5"/>\n</svg>',
    color: "#8ad9d0",
    source:
      "https://raw.githubusercontent.com/n8n-io/n8n/master/packages/frontend/@n8n/design-system/src/components/N8nIcon/nodes/form-trigger.svg",
  },
  "Loop Over Items": {
    svg: '<svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n<path d="M10.5 10.25L14 6.75L10.5 3.25" stroke="currentColor" stroke-width="1.5"/>\n<path d="M14 6.75H8C5.10051 6.75 2.75 9.10051 2.75 12C2.75 14.8995 5.10051 17.25 8 17.25H16C18.8995 17.25 21.25 14.8995 21.25 12C21.25 9.44246 19.4212 7.31205 17 6.84512" stroke="currentColor" stroke-width="1.5"/>\n</svg>',
    color: "#8ad9b0",
    source:
      "https://raw.githubusercontent.com/n8n-io/n8n/master/packages/frontend/@n8n/design-system/src/components/N8nIcon/nodes/loop-over-items.svg",
  },
  "Execute Workflow": {
    svg: '<svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n<path d="M8 20.25L5.25 20.25C4.42157 20.25 3.75 19.5784 3.75 18.75L3.75 5.25C3.75 4.42157 4.42157 3.75 5.25 3.75L8 3.75" stroke="currentColor" stroke-width="1.5"/>\n<path d="M15 17.5L20.5 12L15 6.5" stroke="currentColor" stroke-width="1.5"/>\n<path d="M20.5 12L7 12" stroke="currentColor" stroke-width="1.5"/>\n</svg>',
    color: "#ff886d",
    source:
      "https://raw.githubusercontent.com/n8n-io/n8n/master/packages/frontend/@n8n/design-system/src/components/N8nIcon/nodes/execute-sub-workflow.svg",
  },
  "Execute Sub-workflow Trigger": {
    svg: '<svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n<path d="M16 20.25L18.75 20.25C19.5784 20.25 20.25 19.5784 20.25 18.75L20.25 5.25C20.25 4.42157 19.5784 3.75 18.75 3.75L16 3.75" stroke="currentColor" stroke-width="1.5"/>\n<path d="M11 17.5L16.5 12L11 6.5" stroke="currentColor" stroke-width="1.5"/>\n<path d="M16.5 12L3 12" stroke="currentColor" stroke-width="1.5"/>\n</svg>',
    color: "#e0e2e7",
    source:
      "https://raw.githubusercontent.com/n8n-io/n8n/master/packages/frontend/@n8n/design-system/src/components/N8nIcon/nodes/sub-workflow-trigger.svg",
  },
  Code: {
    svg: '<svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n<path d="M9 3.75H6.25C5.42157 3.75 4.75 4.42157 4.75 5.25V9.37868C4.75 9.7765 4.59197 10.158 4.31066 10.4393L2.75 12L4.31066 13.5607C4.59196 13.842 4.75 14.2235 4.75 14.6213V18.75C4.75 19.5784 5.42157 20.25 6.25 20.25H9" stroke="currentColor" stroke-width="1.5"/>\n<path d="M15 3.75H17.75C18.5784 3.75 19.25 4.42157 19.25 5.25V9.37868C19.25 9.7765 19.408 10.158 19.6893 10.4393L21.25 12L19.6893 13.5607C19.408 13.842 19.25 14.2235 19.25 14.6213V18.75C19.25 19.5784 18.5784 20.25 17.75 20.25H15" stroke="currentColor" stroke-width="1.5"/>\n</svg>',
    color: "#e9cd85",
    source:
      "https://raw.githubusercontent.com/n8n-io/n8n/master/packages/frontend/@n8n/design-system/src/components/N8nIcon/nodes/code.svg",
  },
  Merge: {
    svg: '<svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n<path d="M2 5.75H21.5" stroke="currentColor" stroke-width="1.5"/>\n<path d="M2 18.25H6.06014C7.36475 18.25 8.5198 17.4069 8.91742 16.1643L11.5826 7.83568C11.9802 6.59314 13.1352 5.75 14.4399 5.75H21.5" stroke="currentColor" stroke-width="1.5"/>\n<path d="M18.5 2.75L21.5 5.75L18.5 8.75" stroke="currentColor" stroke-width="1.5"/>\n</svg>',
    color: "#90baf2",
    source:
      "https://raw.githubusercontent.com/n8n-io/n8n/master/packages/frontend/@n8n/design-system/src/components/N8nIcon/nodes/merge.svg",
  },
  Wait: {
    svg: '<svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n<path d="M18.25 20.25H5.75V17.6213C5.75 17.2235 5.90803 16.842 6.18934 16.5607L9.89645 12.8536C10.1228 12.6272 10.25 12.3201 10.25 12C10.25 11.6799 10.1228 11.3728 9.89645 11.1464L6.18934 7.43934C5.90803 7.15803 5.75 6.7765 5.75 6.37868V3.75H18.25V6.37868C18.25 6.7765 18.092 7.15804 17.8107 7.43934L14.1036 11.1464C13.8772 11.3728 13.75 11.6799 13.75 12C13.75 12.3201 13.8772 12.6272 14.1036 12.8536L17.8107 16.5607C18.092 16.842 18.25 17.2235 18.25 17.6213V20.25Z" stroke="currentColor" stroke-width="1.5"/>\n</svg>',
    color: "#e9a4b0",
    source:
      "https://raw.githubusercontent.com/n8n-io/n8n/master/packages/frontend/@n8n/design-system/src/components/N8nIcon/nodes/wait.svg",
  },
  "Stop and Error": {
    svg: '<svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n<circle cx="12" cy="12" r="8.75" stroke="currentColor" stroke-width="1.5"/>\n<path d="M5.82001 5.82001L18.1799 18.1799" stroke="currentColor" stroke-width="1.5"/>\n</svg>',
    color: "#ff886d",
    source:
      "https://raw.githubusercontent.com/n8n-io/n8n/master/packages/frontend/@n8n/design-system/src/components/N8nIcon/nodes/stop-and-error.svg",
  },
  "HTTP Request": {
    svg: '<svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">\n<circle cx="12" cy="12" r="8.75" stroke="currentColor" stroke-width="1.5"/>\n<ellipse cx="12" cy="12" rx="3.75" ry="8.75" stroke="currentColor" stroke-width="1.5"/>\n<path d="M3 12H21" stroke="currentColor" stroke-width="1.5"/>\n</svg>',
    color: "#8ad9d0",
    source:
      "https://raw.githubusercontent.com/n8n-io/n8n/master/packages/frontend/@n8n/design-system/src/components/N8nIcon/nodes/http-request.svg",
  },
  "Google Drive": {
    svg: '<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" fill="#fff" fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 81 73"><use xlink:href="#node-__ICON_INSTANCE__-a" x=".5" y=".5"/><symbol id="node-__ICON_INSTANCE__-a" overflow="visible"><g fill-rule="nonzero" stroke="none"><path fill="#0066da" d="m6.048 61.26 3.528 6.094c.733 1.283 1.787 2.291 3.024 3.024l12.6-21.81H0a8.3 8.3 0 0 0 1.1 4.124z"/><path fill="#00ac47" d="M40 22.91 27.4 1.1c-1.237.733-2.291 1.741-3.024 3.024L1.1 44.445A8.3 8.3 0 0 0 0 48.568h25.2z"/><path fill="#ea4335" d="M67.4 70.378c1.237-.733 2.291-1.741 3.024-3.024l1.466-2.52 7.01-12.142a8.3 8.3 0 0 0 1.1-4.124H54.798l5.363 10.538z"/><path fill="#00832d" d="M40 22.91 52.6 1.1C51.363.367 49.943 0 48.477 0H31.524c-1.466 0-2.887.412-4.124 1.1z"/><path fill="#2684fc" d="M54.799 48.568H25.2l-12.6 21.81c1.237.733 2.657 1.1 4.124 1.1h46.552c1.466 0 2.887-.412 4.124-1.1z"/><path fill="#ffba00" d="M67.262 24.284 55.624 4.124C54.891 2.841 53.837 1.833 52.6 1.1L40 22.91l14.8 25.659h25.155a8.3 8.3 0 0 0-1.1-4.124z"/></g></symbol></svg>',
    color: "",
    source:
      "https://raw.githubusercontent.com/n8n-io/n8n/master/packages/nodes-base/nodes/Google/Drive/googleDrive.svg",
  },
  "Google Sheets": {
    svg: '<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" width="60" height="60" viewBox="0 0 60 60"><g fill="none" fill-rule="evenodd" stroke-linecap="round" stroke-linejoin="round"><path fill="#28B446" d="M35.69 1 52 17.225v39.087a3.67 3.67 0 0 1-1.084 2.61A3.7 3.7 0 0 1 48.293 60H12.707a3.7 3.7 0 0 1-2.623-1.078A3.67 3.67 0 0 1 9 56.312V4.688a3.67 3.67 0 0 1 1.084-2.61A3.7 3.7 0 0 1 12.707 1z"/><path fill="#6ACE7C" d="M35.69 1 52 17.225H39.397c-2.054 0-3.707-1.829-3.707-3.872z"/><path fill="#219B38" d="M39.211 17.225 52 22.48v-5.255z"/><path fill="#FFF" d="M20.12 31.975c0-.817.662-1.475 1.483-1.475h17.794c.821 0 1.482.658 1.482 1.475v15.487c0 .818-.661 1.475-1.482 1.475H21.603a1.476 1.476 0 0 1-1.482-1.474V31.974zm2.225 1.475h6.672v2.212h-6.672zm0 5.162h6.672v2.213h-6.672zm0 5.163h6.672v2.212h-6.672zm9.638-10.325h6.672v2.212h-6.672zm0 5.162h6.672v2.213h-6.672zm0 5.163h6.672v2.212h-6.672z"/><path fill="#28B446" d="M34.69 0 51 16.225v39.087a3.67 3.67 0 0 1-1.084 2.61A3.7 3.7 0 0 1 47.293 59H11.707a3.7 3.7 0 0 1-2.623-1.078A3.67 3.67 0 0 1 8 55.312V3.688a3.67 3.67 0 0 1 1.084-2.61A3.7 3.7 0 0 1 11.707 0z"/><path fill="#6ACE7C" d="M34.69 0 51 16.225H38.397c-2.054 0-3.707-1.829-3.707-3.872z"/><path fill="#219B38" d="M38.211 16.225 51 21.48v-5.255z"/><path fill="#FFF" d="M19.12 30.975c0-.817.662-1.475 1.483-1.475h17.794c.821 0 1.482.658 1.482 1.475v15.487c0 .818-.661 1.475-1.482 1.475H20.603a1.476 1.476 0 0 1-1.482-1.474V30.974zm2.225 1.475h6.672v2.212h-6.672zm0 5.162h6.672v2.213h-6.672zm0 5.163h6.672v2.212h-6.672zm9.638-10.325h6.672v2.212h-6.672zm0 5.162h6.672v2.213h-6.672zm0 5.163h6.672v2.212h-6.672z"/></g></svg>',
    color: "",
    source:
      "https://raw.githubusercontent.com/n8n-io/n8n/master/packages/nodes-base/nodes/Google/Sheet/googleSheets.svg",
  },
  Gmail: {
    svg: '<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" width="256" height="193" preserveAspectRatio="xMidYMid" viewBox="0 0 256 193"><path fill="#4285F4" d="M58.182 192.05V93.14L27.507 65.077 0 49.504v125.091c0 9.658 7.825 17.455 17.455 17.455z"/><path fill="#34A853" d="M197.818 192.05h40.727c9.659 0 17.455-7.826 17.455-17.455V49.505l-31.156 17.837-27.026 25.798z"/><path fill="#EA4335" d="m58.182 93.14-4.174-38.647 4.174-36.989L128 69.868l69.818-52.364 4.67 34.992-4.67 40.644L128 145.504z"/><path fill="#FBBC04" d="M197.818 17.504V93.14L256 49.504V26.231c0-21.585-24.64-33.89-41.89-20.945z"/><path fill="#C5221F" d="m0 49.504 26.759 20.07L58.182 93.14V17.504L41.89 5.286C24.61-7.66 0 4.646 0 26.23z"/></svg>',
    color: "",
    source:
      "https://raw.githubusercontent.com/n8n-io/n8n/master/packages/nodes-base/nodes/Google/Gmail/gmail.svg",
  },
  Slack: {
    svg: '<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" fill="#fff" fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 150.852 150.852"><use xlink:href="#node-__ICON_INSTANCE__-a" x=".926" y=".926"/><symbol id="node-__ICON_INSTANCE__-a" overflow="visible"><g stroke-width="1.852"><path fill="#e01e5a" stroke="#e01e5a" d="M40.741 93.55c0-8.735 6.607-15.772 14.815-15.772s14.815 7.037 14.815 15.772v38.824c0 8.737-6.607 15.774-14.815 15.774s-14.815-7.037-14.815-15.772z"/><path fill="#ecb22d" stroke="#ecb22d" d="M93.55 107.408c-8.735 0-15.772-6.607-15.772-14.815s7.037-14.815 15.772-14.815h38.826c8.735 0 15.772 6.607 15.772 14.815s-7.037 14.815-15.772 14.815z"/><path fill="#2fb67c" stroke="#2fb67c" d="M77.778 15.772C77.778 7.037 84.385 0 92.593 0s14.815 7.037 14.815 15.772v38.826c0 8.735-6.607 15.772-14.815 15.772s-14.815-7.037-14.815-15.772z"/><path fill="#36c5f1" stroke="#36c5f1" d="M15.772 70.371C7.037 70.371 0 63.763 0 55.556s7.037-14.815 15.772-14.815h38.826c8.735 0 15.772 6.607 15.772 14.815s-7.037 14.815-15.772 14.815z"/><g stroke-linejoin="miter"><path fill="#ecb22d" stroke="#ecb22d" d="M77.778 133.333c0 8.208 6.607 14.815 14.815 14.815s14.815-6.607 14.815-14.815-6.607-14.815-14.815-14.815H77.778z"/><path fill="#2fb67c" stroke="#2fb67c" d="M133.334 70.371h-14.815V55.556c0-8.207 6.607-14.815 14.815-14.815s14.815 6.607 14.815 14.815-6.607 14.815-14.815 14.815z"/><path fill="#e01e5a" stroke="#e01e5a" d="M14.815 77.778H29.63v14.815c0 8.207-6.607 14.815-14.815 14.815S0 100.8 0 92.593s6.607-14.815 14.815-14.815z"/><path fill="#36c5f1" stroke="#36c5f1" d="M70.371 14.815V29.63H55.556c-8.207 0-14.815-6.607-14.815-14.815S47.348 0 55.556 0s14.815 6.607 14.815 14.815z"/></g></g></symbol></svg>',
    color: "",
    source:
      "https://raw.githubusercontent.com/n8n-io/n8n/master/packages/nodes-base/nodes/Slack/slack.svg",
  },
  "Google BigQuery": {
    svg: '<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" fill="#fff" fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 66 58"><use xlink:href="#node-__ICON_INSTANCE__-a" x=".5" y=".5"/><symbol id="node-__ICON_INSTANCE__-a" overflow="visible"><g fill-rule="nonzero" stroke="none"><path fill="#4386fa" d="M14.48 54.473.558 30.359a4.16 4.16 0 0 1 0-4.164L14.48 2.082A4.16 4.16 0 0 1 18.08 0h27.857c1.48.007 2.845.8 3.585 2.082l13.92 24.113a4.16 4.16 0 0 1 0 4.164L49.52 54.473a4.16 4.16 0 0 1-3.6 2.082H18.07a4.17 4.17 0 0 1-3.593-2.082z"/><path fill="#000" d="M40.697 20.512s3.87 9.283-1.406 14.545-14.883 1.894-14.883 1.894L43.95 56.547h1.984a4.16 4.16 0 0 0 3.6-2.082l9.216-15.958z" opacity=".1"/><path d="M45.266 39.507 41 35.23a.7.7 0 0 0-.158-.12 11.63 11.63 0 0 0-1.499-15.859 11.63 11.63 0 0 0-16.396 16.436 11.63 11.63 0 0 0 15.863 1.46.7.7 0 0 0 .113.15l4.277 4.277a.67.67 0 0 0 .947 0l1.12-1.12a.67.67 0 0 0 0-.947zM31.64 36.741a8.75 8.75 0 0 1-6.188-14.937 8.75 8.75 0 0 1 14.937 6.188 8.75 8.75 0 0 1-8.749 8.749m-5.593-9.216v3.616a6.4 6.4 0 0 0 2.338 2.375v-6.013zm4.375-2.998v9.772a6.5 6.5 0 0 0 2.338 0v-9.772zm6.764 6.606v-2.142H34.85v4.5a6.43 6.43 0 0 0 2.338-2.368z"/></g></symbol></svg>',
    color: "",
    source:
      "https://raw.githubusercontent.com/n8n-io/n8n/master/packages/nodes-base/nodes/Google/BigQuery/googleBigQuery.svg",
  },
  "Postgres / MySQL": {
    svg: '<svg aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" fill="#fff" fill-rule="evenodd" stroke="#000" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 79 81"><use xlink:href="#node-__ICON_INSTANCE__-a" x=".5" y=".5"/><symbol id="node-__ICON_INSTANCE__-a" overflow="visible"><g fill-rule="nonzero" stroke="none"><path fill="#000" d="M77.391 47.922c-.466-1.412-1.688-2.396-3.268-2.632-.745-.111-1.598-.064-2.608.144-1.76.363-3.065.501-4.018.528 3.596-6.072 6.521-12.997 8.204-19.515 2.722-10.54 1.268-15.341-.432-17.513C70.77 3.185 64.206.097 56.287.002c-4.224-.052-7.933.782-9.867 1.382a37 37 0 0 0-5.77-.528c-3.809-.061-7.174.77-10.05 2.476a46 46 0 0 0-7.098-1.782C16.561.411 10.968 1.299 6.876 4.19 1.922 7.689-.375 13.77.05 22.262c.135 2.696 1.643 10.9 4.018 18.68 1.365 4.472 2.82 8.185 4.326 11.038 2.135 4.046 4.419 6.428 6.984 7.284 1.438.479 4.049.814 6.797-1.473a6 6 0 0 0 1.429 1.23c.783.494 1.74.897 2.696 1.136 3.446.862 6.674.646 9.427-.561l.041 1.362.06 1.899c.163 4.064.44 7.223 1.259 9.434.045.122.105.307.169.503.409 1.251 1.092 3.346 2.83 4.987 1.8 1.699 3.978 2.22 5.972 2.22 1 0 1.955-.131 2.792-.311 2.984-.639 6.373-1.614 8.824-5.104 2.318-3.3 3.444-8.27 3.648-16.101l.074-.634.048-.414.546.048.141.01c3.039.138 6.755-.506 9.037-1.566 1.803-.837 7.582-3.888 6.221-8.007"/><path fill="#336791" d="M72.195 48.723c-9.036 1.864-9.657-1.195-9.657-1.195 9.541-14.157 13.529-32.127 10.087-36.525C63.235-.994 46.981 4.68 46.71 4.827l-.087.016c-1.785-.371-3.783-.591-6.029-.628-4.089-.067-7.19 1.072-9.544 2.857 0 0-28.995-11.945-27.647 15.023.287 5.737 8.223 43.41 17.689 32.031 3.46-4.161 6.803-7.679 6.803-7.679 1.66 1.103 3.648 1.666 5.732 1.463l.162-.137a6.3 6.3 0 0 0 .065 1.62c-2.439 2.725-1.722 3.203-6.597 4.206-4.933 1.017-2.035 2.826-.143 3.299 2.294.574 7.6 1.386 11.185-3.633l-.143.573c.956.765 1.626 4.978 1.514 8.797s-.188 6.441.565 8.489 1.503 6.656 7.912 5.282c5.355-1.148 8.13-4.121 8.516-9.081.274-3.526.894-3.005.933-6.158l.497-1.493c.573-4.78.091-6.322 3.39-5.605l.802.07c2.428.11 5.606-.391 7.471-1.257 4.016-1.864 6.398-4.976 2.438-4.158"/><path d="M32.747 24.66c-.814-.113-1.552-.008-1.925.274a.7.7 0 0 0-.292.47c-.047.336.188.707.333.898.409.542 1.006.915 1.598.997a2 2 0 0 0 .256.018c.986 0 1.883-.768 1.962-1.335.099-.71-.932-1.183-1.931-1.322m26.975.022c-.078-.556-1.068-.715-2.007-.584s-1.848.554-1.772 1.112c.061.434.844 1.174 1.771 1.174q.117 0 .237-.016c.619-.086 1.073-.479 1.288-.705.329-.345.518-.73.484-.98m15.477 23.828c-.345-1.042-1.453-1.377-3.296-.997-5.471 1.129-7.43.347-8.073-.127 4.252-6.478 7.75-14.308 9.637-21.614.894-3.461 1.388-6.675 1.428-9.294.045-2.876-.445-4.988-1.455-6.279-4.072-5.203-10.048-7.994-17.283-8.07-4.973-.056-9.175 1.217-9.99 1.575a25 25 0 0 0-5.622-.722c-3.734-.06-6.961.834-9.633 2.655a43 43 0 0 0-7.828-2.052c-6.342-1.021-11.381-.248-14.978 2.3-4.291 3.04-6.272 8.475-5.888 16.152.129 2.583 1.601 10.529 3.923 18.139 3.057 10.016 6.38 15.686 9.877 16.852a4.4 4.4 0 0 0 1.402.232c1.276 0 2.839-.575 4.466-2.531a161 161 0 0 1 6.156-6.966 9.9 9.9 0 0 0 4.429 1.191l.01.121c-.31.368-.564.69-.781.965-1.07 1.358-1.293 1.641-4.738 2.351-.98.202-3.582.738-3.62 2.563-.041 1.993 3.076 2.83 3.431 2.919 1.238.31 2.43.463 3.568.463 2.766 0 5.2-.909 7.145-2.668-.06 7.106.236 14.107 1.089 16.241.699 1.746 2.406 6.014 7.798 6.014.791 0 1.662-.092 2.62-.297 5.627-1.207 8.071-3.694 9.016-9.177.506-2.93 1.374-9.928 1.782-13.682.862.269 1.971.392 3.17.392 2.501 0 5.387-.531 7.197-1.372 2.033-.944 5.702-3.261 5.037-5.274zM61.8 23.147c-.019 1.108-.171 2.114-.333 3.164-.174 1.129-.354 2.297-.399 3.715-.045 1.379.128 2.814.294 4.2.337 2.801.682 5.685-.655 8.531a11 11 0 0 1-.592-1.218c-.166-.403-.527-1.05-1.027-1.946-1.944-3.487-6.497-11.652-4.167-14.984.694-.992 2.456-2.011 6.879-1.463zM56.439 4.374c6.482.143 11.609 2.568 15.24 7.207 2.784 3.558-.282 19.749-9.158 33.716l-.269-.339-.112-.14c2.294-3.788 1.845-7.536 1.446-10.859-.164-1.364-.319-2.652-.28-3.861.041-1.283.21-2.382.374-3.446.202-1.311.407-2.667.35-4.265a1.8 1.8 0 0 0 .037-.601c-.144-1.533-1.894-6.12-5.462-10.273-1.951-2.271-4.797-4.813-8.682-6.527a29.3 29.3 0 0 1 6.515-.612zM20.167 53.298c-1.793 2.155-3.031 1.742-3.438 1.607-2.653-.885-5.73-6.491-8.444-15.382-2.348-7.693-3.72-15.428-3.829-17.597-.343-6.86 1.32-11.641 4.943-14.21 5.896-4.181 15.589-1.679 19.484-.409l-.17.163c-6.391 6.455-6.24 17.483-6.224 18.157a22 22 0 0 0 .051 1.135c.11 1.855.315 5.307-.232 9.217-.508 3.633.612 7.189 3.072 9.756q.383.398.795.75a164 164 0 0 0-6.008 6.814zm6.83-9.113c-1.983-2.069-2.884-4.947-2.471-7.896.577-4.13.364-7.727.25-9.659l-.039-.694c.934-.828 5.261-3.146 8.346-2.439 1.408.323 2.266 1.281 2.623 2.931 1.846 8.539.244 12.098-1.043 14.957-.265.589-.516 1.146-.73 1.722l-.166.445c-.42 1.126-.811 2.173-1.053 3.167-2.108-.006-4.159-.907-5.718-2.534zm.324 11.516a5 5 0 0 1-1.494-.642c.271-.128.754-.301 1.591-.474 4.052-.834 4.678-1.423 6.045-3.158.313-.398.669-.849 1.16-1.398.733-.821 1.068-.682 1.676-.43.493.204.972.821 1.167 1.501.092.321.195.93-.143 1.404-2.855 3.997-7.015 3.946-10.003 3.198zm21.207 19.735c-4.957 1.062-6.713-1.467-7.869-4.359-.747-1.867-1.113-10.285-.853-19.582a1.1 1.1 0 0 0-.048-.356 5 5 0 0 0-.139-.657c-.387-1.353-1.331-2.484-2.462-2.953-.45-.186-1.275-.528-2.267-.274.212-.871.578-1.855.976-2.921l.167-.448c.188-.505.423-1.029.673-1.583 1.347-2.992 3.192-7.091 1.19-16.35-.75-3.468-3.254-5.161-7.05-4.768-2.276.235-4.358 1.154-5.396 1.68q-.334.169-.618.329c.29-3.494 1.385-10.024 5.481-14.156 2.579-2.601 6.014-3.886 10.199-3.817 8.246.135 13.534 4.367 16.518 7.893 2.571 3.039 3.964 6.1 4.52 7.751-4.179-.425-7.022.4-8.463 2.46-3.135 4.481 1.715 13.178 4.046 17.358.427.766.796 1.428.912 1.709.759 1.839 1.742 3.067 2.459 3.964.22.275.433.541.596.774-1.266.365-3.539 1.208-3.332 5.422-.167 2.115-1.356 12.016-1.959 15.514-.797 4.621-2.497 6.343-7.279 7.368zm20.693-23.68c-1.294.601-3.46 1.052-5.518 1.148-2.273.107-3.43-.255-3.702-.477-.128-2.626.85-2.901 1.884-3.191.163-.046.321-.09.474-.144a4 4 0 0 0 .313.23c1.827 1.206 5.085 1.336 9.685.386l.05-.01c-.62.58-1.682 1.359-3.187 2.058z"/></g></symbol></svg>',
    color: "",
    source:
      "https://raw.githubusercontent.com/n8n-io/n8n/master/packages/nodes-base/nodes/Postgres/postgres.svg",
  },
};
function nodeLabel(name) {
  return name === "Execute Workflow" ? "Execute Sub-workflow" : name;
}
let nodeIconInstance = 0;
function nodeIcon(name) {
  const entry = nodeIcons[name];
  if (entry)
    return (
      '<span class="actual-node-icon" style="color:' +
      (entry.color || "inherit") +
      '" aria-hidden="true">' +
      entry.svg.replaceAll(
        "__ICON_INSTANCE__",
        String(++nodeIconInstance),
      ) +
      "</span>"
    );
  const node = nodes.find((n) => n.name === name);
  return (
    '<span aria-hidden="true">' +
    escapeHTML(node?.icon || "◇") +
    "</span>"
  );
}
