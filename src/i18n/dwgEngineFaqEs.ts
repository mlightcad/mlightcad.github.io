import type { DwgEngineFaqCopy } from './dwgEngineFaq'
import { dwgEngineFaqDocsEn as DOCS } from './dwgEngineFaqDocs'

/** Spanish copy for the standalone DWG Engine FAQ page. */
export const dwgEngineFaqEs: DwgEngineFaqCopy = {
  metaTitle: 'Preguntas frecuentes de DWG Engine — Licencia, precios, prueba e integración | MLightCAD',
  metaDescription:
    'Preguntas frecuentes sobre DWG Engine: si la licencia se vincula a una entidad o a un producto, white-label y distribución de código cerrado, licencia perpetua y paquetes de actualización, política de pruebas, integración en servidor con Node.js, compatibilidad con Tianzheng y entidades 3D, y los límites del cumplimiento de GPL.',
  metaKeywords:
    'FAQ DWG Engine, licencia de parser DWG, licencia CAD white-label, licencia perpetua, alternativa a LibreDWG, DWG de Tianzheng, parser DWG en Node.js, cumplimiento GPL',
  eyebrow: 'FAQ',
  title: 'Preguntas frecuentes de DWG Engine',
  lead: 'Aquí reunimos las preguntas que más nos plantean los clientes sobre alcance de la licencia, precios y actualizaciones, política de pruebas, integración técnica y cumplimiento de GPL. Si su pregunta no aparece aquí, contáctenos por correo electrónico.',
  buyCta: 'Comprar licencia perpetua',
  buyHref: '/dwg-engine.html#pricing',
  contactCta: 'Consultar por correo',
  contactHref: 'mailto:support@mlightcad.com?subject=DWG%20Engine%20FAQ',
  tocLabel: 'Navegación rápida',
  backCta: 'Volver a la página de DWG Engine',
  backHref: '/dwg-engine.html',
  disclaimer:
    'Nota: el contenido siguiente se basa en nuestros términos de licencia y en el estado actual del producto, y no constituye asesoramiento legal; prevalece el archivo de License incluido con el paquete. Para decisiones relevantes que impliquen juicios de cumplimiento, consulte también a su equipo legal.',
  groups: [
    {
      id: 'basics',
      title: 'Producto y capacidades',
      items: [
        {
          q: '¿Qué es DWG Engine y en qué se diferencia de la solución open source LibreDWG?',
          a: 'DWG Engine es un motor comercial de análisis y conversión de DWG para Web, Node.js, escritorio y móvil, que se entrega como paquete npm precompilado <code>@mlightcad/dwg-converter</code> (compilado / empaquetado, sin código fuente). Es la alternativa comercial al stack LibreDWG: menor consumo de memoria, capacidad de procesar archivos DWG más grandes, análisis más preciso de planos de producción y la posibilidad de que el resto de los componentes de MLightCAD sigan siendo MIT puro tras eliminar la dependencia de GPL.',
        },
        {
          q: '¿Qué plataformas de ejecución admite?',
          a: 'Navegadores web, servidor Node.js (sin necesidad de navegador ni de Web Worker), aplicaciones de escritorio para Windows y móviles como iOS / Android (integradas en una app de código cerrado). La licencia no distingue entre plataformas.',
        },
        {
          q: '¿La salida del parser me obliga a modificar el código de renderizado o los plugins?',
          a: 'No. Se registra como <code>AcDbDatabaseConverter</code> a través de <code>AcDbDatabaseConverterManager</code>, exactamente por la misma ruta que LibreDWG; la salida cumple con <code>@mlightcad/data-model</code> bajo licencia MIT, y el renderizado, los plugins y las funciones de nivel superior no cambian.',
        },
        {
          q: '¿Qué versiones de DWG admite?',
          a: 'Admite el formato AC1032 de AutoCAD R13 (AC1012) hasta R2018–2025, cubriendo R13 / R14, R2000, R2004, R2007, R2010, R2013 y R2018. Los archivos anteriores a R13 (R1.40–R12: AC1.40, AC2.10, AC1002–AC1009) se analizan mediante una ruta de lectura pre-R13 independiente, capaz de decodificar entidades habituales como líneas, puntos, círculos, arcos, textos, polilíneas, referencias a bloques, SOLID/TRACE, cotas, líneas 3D / caras 3D y ventanas gráficas.',
        },
        {
          q: '¿Admite entidades 3D?',
          a: 'Sí: 3DSOLID, REGION, BODY, SURFACE (plana / extruida / de revolución / solevada / de barrido) y MESH (malla SubD). Las entidades se analizan a partir de los datos ACIS para extraer vértices, aristas y caras: primero se dibuja un wireframe por aristas; en los límites de caras planas y cónicas se aplica teselación para mostrarlas como malla sombreada. Si alguna cara todavía no es compatible (por ejemplo, esférica, toroidal o superficie spline), la entidad completa se muestra como wireframe de aristas; cuando solo hay texto SAT también se usa el wireframe; y si el análisis falla, se recurre a la caja delimitadora. Conviene aclarar que esto es capacidad de análisis y visualización, y no incluye modelado de sólidos, operaciones booleanas ni edición de sólidos.',
        },
        {
          q: '¿Admite planos DWG de Tianzheng?',
          a: `Sí, y no es necesario convertir antes el plano a T3. El convertidor decodifica directamente las entidades personalizadas TCH_* / TH_* / TDb* (AEC_* / IAEC_*) de Tianzheng, así como los flujos de datos de Tianzheng incluidos en ACAD_PROXY_ENTITY, cubriendo las distintas generaciones de formato T5/T6/T7/T8/T20/T30 (R2000 y posteriores), y admite flujos cifrados en texto plano, XOR (0x02–0x08), TgDataEncrypt (0xDF) y con clave GUID (0x0A). El resultado de la decodificación son entidades semánticas y no entidades proxy, incluyendo muros, huecos de puertas y ventanas, habitaciones / espacios, cajetines, contornos, escaleras, cubiertas inclinadas, losas, recorridos, cotas y cotas de radio, niveles, nombres de plano, coordenadas, así como tramos de tubería y equipos de fontanería / climatización / electricidad. Si alguna clase personalizada o registro dañado no puede decodificarse semánticamente, se recurre automáticamente a los gráficos proxy incluidos en el plano. El método de convertir el plano a T3 antes de abrirlo según la documentación también sigue disponible: <a href="${DOCS.tianzheng}" target="_blank" rel="noopener">Compatibilidad con planos DWG de Tianzheng</a>.`,
        },
      ],
    },
    {
      id: 'licensing',
      title: 'Alcance de la licencia y modelo de negocio',
      items: [
        {
          q: '¿La licencia se vincula a la empresa o al producto?',
          a: 'Se vincula a la entidad legal, no al producto. Con una licencia comercial por entidad legal, puede integrar DWG Engine en cualquier número de productos propios, cubriendo cualquier plataforma web, escritorio, móvil, SaaS o AI Agent, y distribuirla junto con sus productos a sus propios clientes.',
        },
        {
          q: '¿Cuántos usuarios, inquilinos, proyectos o archivos cubre una licencia?',
          a: 'Todos son ilimitados. Sin regalías, sin tarifas por asiento ni por archivo, y sin límites de uso.',
        },
        {
          q: '¿Se permite white-label / OEM? ¿Es obligatorio mostrar la marca MLightCAD?',
          a: 'Sí, y sin coste adicional. Puede usar su propio nombre de producto, marca, logotipo y diseño visual, rehacer la interfaz, añadir sus propios comandos CAD y funciones de negocio, y crear un instalador propio para venderlo, sin necesidad de mostrar ningún logotipo de MLightCAD.',
        },
        {
          q: '¿Se puede vender una aplicación CAD completa con marca propia?',
          a: 'Sí. Integrar el parser como componente interno de una aplicación CAD completa y vender esa aplicación como producto comercial independiente no presenta ningún problema. La única restricción es que no puede redistribuir ni revender el parser en sí como biblioteca o SDK de análisis DWG independiente.',
        },
        {
          q: '¿Es obligatorio publicar nuestra aplicación como código abierto?',
          a: 'No. La licencia permite integrarlo y distribuirlo dentro de aplicaciones de código cerrado (escritorio, móvil o web), así como usarlo en SaaS, despliegues on-premise y entornos white-label. Los componentes open source de MLightCAD que utilice siguen sujetos a sus respectivas licencias (MIT para el stack principal).',
        },
        {
          q: '¿Podemos distribuirlo con nuestro propio instalador o cliente? Publicamos varias versiones de forma continua, ¿la licencia sigue siendo válida?',
          a: 'Sí. Se admite cualquier forma de entrega, como instaladores de escritorio (Windows, macOS, Linux), apps móviles, paquetes para intranet / uso offline o imágenes Docker, sin necesidad de notificación previa ni coste adicional. La publicación continua de nuevas versiones tampoco afecta a la validez de la licencia: es válida de forma indefinida y no caduca con las versiones de la aplicación.',
        },
        {
          q: '¿Pueden compartir una licencia una filial, la matriz o empresas vinculadas?',
          a: 'Por defecto no. La matriz, las filiales y las empresas vinculadas son entidades legales independientes y cada una necesita su propia licencia, salvo que exista un acuerdo por escrito.',
        },
        {
          q: '¿La licencia cubre el preprocesamiento de DWG en servidor y la generación de ACEX?',
          a: `Sí. Puede consultar el <a href="${DOCS.nextjsDemo}" target="_blank" rel="noopener">proyecto de ejemplo de renderizado del lado del servidor</a>, que admite tanto el libredwg-converter gratuito como el dwg-converter comercial.`,
        },
        {
          q: 'Además de DWG Engine, ¿hay otros componentes que requieran licencia comercial?',
          a: 'No. DWG Engine es actualmente el único componente que requiere licencia comercial; el resto de los componentes de MLightCAD se publican como open source bajo MIT.',
        },
      ],
    },
    {
      id: 'pricing',
      title: 'Precios, actualizaciones y compra',
      items: [
        {
          q: '¿Cuál es el precio?',
          a: 'La licencia perpetua cuesta $3,000 (pago único); los paquetes de actualización están incluidos el primer año y, a partir del segundo, $1,500 / año (opcional). Sin regalías, sin tarifas por asiento y sin límites de uso.',
        },
        {
          q: 'Si no compramos los paquetes de actualización durante algunos años, ¿podemos actualizar más adelante?',
          a: 'Sí. Tras omitir los paquetes de actualización de varios años, en cualquier año basta con pagar $1,500 para actualizar directamente a la última versión disponible en ese momento, sin abonar las cuotas de los años anteriores.',
        },
        {
          q: '¿Qué ocurre si dejamos de pagar las actualizaciones?',
          a: 'Puede seguir usando de forma indefinida y offline la versión que ya tiene; simplemente no recibirá nuevos paquetes de actualización hasta que renueve.',
        },
        {
          q: '¿Cómo comprar? ¿Cómo recibo la licencia y el paquete tras el pago?',
          a: `Puede pagar en línea directamente en la <a href="${DOCS.pricing}">página de compra</a> (a través de la plataforma Paddle). Tras el pago, recibirá un correo con la License Key; a continuación, facilítenos su cuenta de GitHub y le daremos acceso de solo lectura al paquete privado <code>@mlightcad/dwg-converter</code>.`,
        },
        {
          q: '¿La License requiere validación en línea?',
          a: 'No. La License es totalmente offline, no contacta con los servidores de MLightCAD y no realiza comprobaciones periódicas en línea. Es una de las señas de identidad de MLightCAD: totalmente offline y datos seguros.',
        },
      ],
    },
    {
      id: 'trial',
      title: 'Prueba y evaluación',
      items: [
        {
          q: '¿Hay versión de prueba? ¿Cuánto dura?',
          a: 'Sí, la licencia de prueba es válida durante un mes. No obstante, en la actualidad hemos suspendido temporalmente las solicitudes de prueba en algunos países y regiones; las reabriremos cuando se ajuste la política.',
        },
        {
          q: 'Si de momento no podemos solicitar una prueba, ¿cómo evaluarlo?',
          a: `Puede validar las capacidades en las demostraciones en línea del sitio web: <a href="${DOCS.viewer}" target="_blank" rel="noopener">CAD Viewer</a>, <a href="${DOCS.editor}" target="_blank" rel="noopener">CAD Editor</a> y <a href="${DOCS.example}" target="_blank" rel="noopener">realdwg-web-example</a> ejecutan el DWG Engine comercial. Tenga en cuenta que estas demostraciones en línea muestran un aviso de prueba caducada tras un mes desde el primer uso, por lo que recomendamos completar la validación dentro de ese periodo; una vez validado, puede realizar el pedido directamente en la página de compra.`,
        },
        {
          q: '¿Las demostraciones en línea permiten validar planos de Tianzheng?',
          a: 'Sí. Las demostraciones en línea del sitio web admiten planos de Tianzheng; si un plano de Tianzheng no se muestra correctamente, envíenoslo y lo revisaremos.',
        },
        {
          q: '¿Pueden solicitar una prueba los desarrolladores individuales?',
          a: 'La prueba está dirigida a empresas y organizaciones; no se aceptan solicitudes de desarrolladores individuales. Puede evaluarlo primero con las demostraciones en línea anteriores o adquirir directamente la licencia perpetua.',
        },
        {
          q: '¿Hay diferencias funcionales entre la licencia de prueba y la licencia definitiva?',
          a: 'La prueba y la licencia definitiva usan el mismo paquete npm; la única diferencia es el periodo de validez. Al caducar la prueba se necesita una License Key definitiva para seguir usándolo.',
        },
      ],
    },
    {
      id: 'technical',
      title: 'Integración técnica',
      items: [
        {
          q: '¿Se puede ejecutar en un servidor Node.js (sin navegador / Web Worker)?',
          a: `Sí. El <a href="${DOCS.nextjsDemo}" target="_blank" rel="noopener">proyecto de ejemplo de renderizado del lado del servidor</a> muestra las capacidades de análisis y prerenderizado en servidor y puede descargarlo para probarlo; varios clientes ya lo han integrado con este enfoque.`,
        },
        {
          q: 'En móvil la memoria y la potencia de cálculo son limitadas, ¿qué arquitectura recomiendan?',
          a: 'Recomendamos el prerenderizado en servidor: el servidor convierte el plano una sola vez en un paquete ACEX con <code>@mlightcad/cad-html-exporter</code> y el móvil solo carga la geometría de visualización, lo que acelera el primer renderizado y reduce el consumo de memoria y CPU. El proyecto de ejemplo anterior compara los modos de «análisis en tiempo real» y «prerenderizado» para que elija según su caso. El README de esta demo también describe las limitaciones prácticas (cola de conversión secuencial en la demo, límite de archivo de unos 200 MB y necesidad de servir el ACEX como binario sin comprimir).',
        },
        {
          q: '¿Cómo se integra? ¿Hay documentación?',
          a: `Basta con registrar <code>AcDbDatabaseConverter</code>, por la misma ruta que LibreDWG. Los pasos de instalación y registro están en <a href="${DOCS.install}" target="_blank" rel="noopener">Instalación y uso del convertidor DWG propietario</a>.`,
        },
        {
          q: '¿Cómo se gestionan las fuentes?',
          a: `No ofrecemos licencias de fuentes: debe alojar las fuentes usted mismo; el método se explica en <a href="${DOCS.fonts}" target="_blank" rel="noopener">Fuentes y plantillas autoalojadas</a>.`,
        },
        {
          q: '¿Se puede distribuir en el App Store de iOS?',
          a: 'Sí. La licencia permite integrar el paquete en una app móvil de código cerrado y distribuirla a través de las tiendas de aplicaciones sin necesidad de publicar su app como código abierto; usuarios, inquilinos y archivos son ilimitados.',
        },
        {
          q: '¿La licencia comercial cubre libredwg-web y el GNU LibreDWG WebAssembly incluido?',
          a: 'No. La licencia comercial cubre únicamente el paquete <code>@mlightcad/dwg-converter</code>, cuya finalidad es precisamente ayudar a los productos de código cerrado que no pueden distribuir código GPL-3.0 a eliminar la dependencia de GPL. Si sigue usando libredwg-web o GNU LibreDWG WebAssembly, deberá cumplir sus respectivos términos de GPL-3.0.',
        },
      ],
    },
    {
      id: 'compliance',
      title: 'Open source, GPL y cumplimiento',
      items: [
        {
          q: '¿Por qué solo DWG Engine requiere licencia comercial?',
          a: 'Nuestra apuesta es ser infraestructura: salvo DWG Engine, publicamos el código fuente bajo licencia MIT para que pueda personalizarlo y modificarlo libremente. DWG Engine se licencia por separado precisamente para que los productos de código cerrado puedan eliminar por completo la dependencia de GPL-3.0.',
        },
        {
          q: '¿Cuál es la licencia de @mlightcad/libredwg-converter?',
          a: 'GPL-3.0. Exige usarse únicamente dentro de un Web Worker, lo que es un diseño deliberado de la licencia: aísla en tiempo de ejecución el parser LibreDWG con GPL de la aplicación principal bajo MIT (entre el Worker y el hilo principal hay una frontera de ejecución, no un enlace estático).',
        },
        {
          q: '¿Y si no compramos el parser comercial y seguimos con la ruta LibreDWG?',
          a: 'Es totalmente viable, pero debe cumplir los términos de GPL-3.0. Los límites concretos del efecto viral de GPL dependen de su arquitectura, por lo que le recomendamos consultar primero a su equipo legal; también podemos explicarle nuestra interpretación.',
        },
      ],
    },
    {
      id: 'support',
      title: 'Soporte y contacto',
      items: [
        {
          q: '¿La licencia perpetua incluye soporte técnico?',
          a: 'Sí. Por ahora el soporte es principalmente por correo electrónico, con respuesta normalmente en 24 horas en días laborables y la mayoría de los problemas resueltos en 3 días; si necesita desarrollo a medida, también puede enviárnoslo para evaluarlo.',
        },
        {
          q: '¿Con quién hablo sobre cuestiones comerciales, de licencia o de cumplimiento antes de comprar?',
          a: 'Escriba a support@mlightcad.com indicando el nombre de su empresa / organización, el caso de uso y el modelo de despliegue (SaaS, on-premise, escritorio, white-label, etc.) y le responderemos lo antes posible.',
        },
      ],
    },
  ],
  relatedTitle: 'Enlaces relacionados',
  related: [
    {
      name: 'Producto DWG Engine y compra',
      desc: 'Alcance, términos de licencia, precios y compra en línea.',
      href: '/dwg-engine.html',
      icon: '/assets/products/dwg-engine.svg',
    },
    {
      name: 'Instalación y uso',
      desc: 'Integrar el convertidor DWG propietario en el data-model de MLightCAD.',
      href: DOCS.install,
      icon: '/assets/resources/development-guide.svg',
    },
    {
      name: 'Ejemplo de renderizado en servidor',
      desc: 'Ejemplo en Next.js que compara el análisis en tiempo real con el prerenderizado.',
      href: DOCS.nextjsDemo,
      icon: '/assets/resources/server-side.svg',
    },
  ],
  imageAlt: 'Preguntas frecuentes y respuestas sobre DWG Engine',
}
