export type BlogPost = {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  author: string;
  date: string;
  heroImage: string;
  tags: string[];
  /** Slugs de servicios relacionados (src/data/services.ts), para enlaces internos. */
  services?: string[];
  body: string[];
  sections?: { heading: string; paragraphs: string[] }[];
};

export const blogPosts: BlogPost[] = [
  {
    slug: "master-plan-portuario-decision",
    category: "Planificación",
    title: "Master plans portuarios: planificar para decidir, no para adivinar",
    excerpt:
      "Los puertos toman decisiones que pueden condicionar su operación durante décadas, pero lo hacen en un entorno en el que la información cambia constantemente. Por eso, una proyección única no debería definir por sí sola las obras, las concesiones ni el destino de un frente de agua.",
    author: "Diego Salom · Cofundador de NODUS",
    date: "2026-10-01",
    heroImage: "/images/blog/master-plan-portuario-decision.webp",
    tags: ["Planificación", "Infraestructura", "Estrategia"],
    services: ["master-plans-portuarios", "concesiones-ppp-y-licitaciones"],
    body: [],
    sections: [
      {
        heading: "Escenarios en lugar de apuestas",
        paragraphs: [
          "Un master plan robusto no debería partir de una única hipótesis sobre el futuro. Necesita trabajar con escenarios diferentes: crecimiento, estancamiento, cambios en la composición de las cargas y transformaciones en las cadenas logísticas. Un puerto puede mantener volúmenes similares y, sin embargo, cambiar radicalmente su actividad: más contenedores, mayor participación de graneles, nuevas cargas vinculadas con proyectos energéticos o cambios en los corredores que abastecen al hinterland.",
          "Cada escenario debería traducirse en preguntas concretas de gestión: qué infraestructura resulta necesaria en todos los casos, qué superficie conviene preservar como reserva estratégica, qué inversiones pueden ejecutarse por etapas, qué activos pueden adaptarse y qué decisiones deberían esperar hasta contar con evidencia suficiente.",
          "Trabajar con escenarios no significa postergar inversiones. Significa establecer una secuencia: primero, las que sostienen la conectividad, la seguridad, la resiliencia y la capacidad operativa; después, las expansiones cuya conveniencia pueda vincularse con una demanda que efectivamente se esté verificando.",
        ],
      },
      {
        heading: "Del documento al sistema de decisiones",
        paragraphs: [
          "Una debilidad frecuente de los master plans es que terminan como documentos de referencia, pero no como herramientas de gestión. La diferencia está en los umbrales. En lugar de fijar que una nueva posición de atraque se construya en determinado año, el plan puede definir qué condiciones activarían esa decisión: nivel de ocupación, aumento sostenido de la demanda, tiempos de espera, restricciones de capacidad o cambios en las cargas.",
          "El mismo criterio puede aplicarse a patios, accesos, equipamiento, áreas logísticas y conexiones intermodales. Los indicadores no necesitan ser numerosos: necesitan ayudar a decidir. Utilización de muelle, espera, permanencia de carga, disponibilidad de patio y confiabilidad de los accesos pueden señalar cuándo revisar una hipótesis o activar una inversión.",
          "Con esos gatillos definidos de antemano, la organización deja de reaccionar ante cada cambio y empieza a gestionar con reglas conocidas.",
        ],
      },
      {
        heading: "Revisar el plan sin empezar de cero",
        paragraphs: [
          "La incertidumbre no significa que un master plan deba modificarse permanentemente. Significa que debe existir una estructura de seguimiento para contrastar las hipótesis originales con lo que ocurre. Eso requiere una gobernanza definida: indicadores, responsables, frecuencia de revisión y criterios para modificar la cartera de inversiones.",
          "La visión de largo plazo debe mantenerse estable en aquello que difícilmente pueda improvisarse después: accesos, suelo estratégico, condiciones de navegación, áreas de expansión y adaptación frente a riesgos climáticos. Las decisiones más reversibles, en cambio, deberían conservar margen para modificar su secuencia, escala o tecnología.",
          "Un buen master plan no elimina la incertidumbre. La incorpora dentro del proceso de decisión.",
        ],
      },
      {
        heading: "El suelo portuario: una decisión difícil de revertir",
        paragraphs: [
          "En los puertos consolidados, el suelo disponible es uno de los recursos más escasos y difíciles de recuperar. Un depósito, un estacionamiento o una operación de bajo valor pueden ocupar durante años un espacio que después resulte necesario para ampliar, incorporar equipamiento o desarrollar una operación logística de mayor impacto económico.",
          "Por eso, el suelo portuario no debería analizarse solamente por su utilización actual. El master plan debe identificar qué áreas tienen valor estratégico, cuáles pueden relocalizarse, qué actividades son compatibles con una eventual expansión y qué superficies conviene preservar como reserva.",
          "Mantener un área disponible puede parecer ineficiente en el corto plazo. Ocuparla sin visión de largo plazo puede generar una restricción mucho más costosa cuando aparezca la necesidad de expansión. En planificación portuaria, algunas decisiones sobre el suelo son prácticamente irreversibles.",
        ],
      },
      {
        heading: "El límite del puerto muchas veces está afuera",
        paragraphs: [
          "Un muelle eficiente no puede compensar indefinidamente un acceso vial congestionado, una conexión ferroviaria incompleta o una interfaz urbana conflictiva. El puerto no funciona como una infraestructura aislada: es un nodo dentro de una red logística. Su desempeño depende de las conexiones con el hinterland, los corredores de transporte, las áreas logísticas, los procedimientos aduaneros y la coordinación entre múltiples actores.",
          "Por eso, un master plan portuario debería involucrar también a quienes no administran directamente el puerto: municipios, organismos viales, operadores ferroviarios, autoridades aduaneras, terminales, transportistas y desarrolladores logísticos. Donde el puerto no tiene capacidad de decisión directa, necesita capacidad de coordinación.",
          "El master plan puede convertir problemas de conectividad dispersos entre distintos organismos en una agenda común de proyectos, prioridades y responsabilidades. La planificación deja así de concentrarse dentro del perímetro portuario y considera el sistema logístico del que el puerto forma parte.",
        ],
      },
      {
        heading: "Resiliencia: pensar en la continuidad operativa",
        paragraphs: [
          "El cambio climático no debería quedar limitado a un capítulo ambiental. Puede afectar cotas de diseño, drenajes, accesos, continuidad operativa, mantenimiento, seguros y vida útil de los activos. La cuestión no es predecir cada evento futuro, sino identificar vulnerabilidades, establecer niveles de servicio aceptables durante contingencias y priorizar los componentes cuya interrupción pueda comprometer el sistema.",
          "La resiliencia no debería evaluarse solo como un costo adicional de construcción. También hay que analizarla en términos de continuidad operativa, pérdida de ingresos, costos de interrupción, mantenimiento y capacidad de sostener el servicio ante escenarios adversos. La pregunta deja de ser cuánto cuesta construir una infraestructura más resistente y pasa a ser cuánto puede costar no hacerlo.",
        ],
      },
      {
        heading: "De la visión a una cartera ejecutable",
        paragraphs: [
          "El master plan adquiere verdadero valor cuando se traduce en una cartera de proyectos. Cada iniciativa debería tener un propósito claro, un responsable, dependencias identificadas, una estimación de costos, posibles fuentes de financiamiento y una condición concreta que justifique su inicio.",
          "Esto permite distinguir proyectos habilitantes, proyectos asociados al crecimiento de la demanda y proyectos que pueden permanecer en reserva. También ordena la conversación con autoridades, directorios, operadores e inversores. No todos los proyectos deben ejecutarse al mismo tiempo ni todas las decisiones tienen el mismo grado de urgencia o irreversibilidad.",
          "Un master plan no debería ser una apuesta sobre cómo será el puerto dentro de veinte años. Debería ser un sistema que permita decidir qué hacer hoy, qué preservar para mañana y qué señales esperar antes de comprometer la siguiente inversión. El futuro del comercio no está bajo control del puerto; estar preparado para responder cuando se haga visible sí es su responsabilidad.",
        ],
      },
    ],
  },
  {
    slug: "competitividad-portuaria-sistema",
    category: "Operación",
    title: "¿Qué hace competitivo a un puerto? Mucho más que infraestructura",
    excerpt:
      "La competitividad portuaria no depende únicamente de cuánto puede crecer un puerto, sino de cómo funciona el sistema que lo conecta con sus usuarios, su territorio y las cadenas logísticas.",
    author: "Diego Salom · Cofundador de NODUS",
    date: "2026-10-08",
    heroImage: "/images/blog/puerto-invisible-mala-operacion.webp",
    tags: ["Operación", "Competitividad", "Logística"],
    services: ["optimizacion-operativa-de-terminales", "gobernanza-y-tarifas"],
    body: [],
    sections: [
      {
        heading: "La infraestructura es una condición, no el resultado",
        paragraphs: [
          "Cuando se habla de competitividad portuaria, la conversación suele empezar por la infraestructura: nuevos muelles, mayor profundidad, grúas modernas o ampliaciones de terminales. Son capacidades importantes, pero por sí solas no garantizan un puerto más competitivo.",
          "Un puerto puede tener instalaciones adecuadas y, aun así, enfrentar demoras, costos elevados, conexiones terrestres ineficientes, reglas poco claras o dificultades para coordinar a quienes participan en la operación. La competitividad se define en la interacción de todos esos elementos: es, ante todo, un desafío de sistema.",
          "La infraestructura permite operar, recibir buques y mover carga. La pregunta estratégica es si esa capacidad se traduce en un servicio confiable, eficiente y valioso para quienes utilizan el puerto.",
          "Para responder, hace falta mirar más allá de los activos físicos: productividad de las operaciones, permanencia de la carga, costos para los usuarios, coordinación entre terminales, autoridades, transportistas y organismos públicos, y previsibilidad de reglas, tarifas y tiempos. La respuesta aparece al observar las conexiones y los cuellos de botella entre las partes del sistema.",
        ],
      },
      {
        heading: "Productividad y costos: el desempeño cotidiano",
        paragraphs: [
          "La productividad portuaria depende de cómo se organizan los procesos, se utilizan los equipos y se coordinan las operaciones. Una mejora en la capacidad instalada puede perder impacto si persisten demoras en los accesos, baja utilización de recursos o procedimientos que generan esperas.",
          "Esas fricciones repercuten en los costos y en la experiencia de los usuarios. Antes de concluir que se necesita más infraestructura, conviene entender cómo se aprovecha la existente, dónde se pierde tiempo y qué cambios operativos podrían mejorar el desempeño.",
          "Esto no significa que las inversiones sean innecesarias. Significa que deben responder a un diagnóstico: qué restricción resuelven, qué beneficios se esperan y cómo se integran con las demás capacidades del puerto.",
        ],
      },
      {
        heading: "Conectividad y hinterland: el puerto no termina en el muelle",
        paragraphs: [
          "La competitividad también se construye tierra adentro. La conexión con los centros de producción y consumo, la disponibilidad de transporte, la coordinación de los accesos y la fluidez de los intercambios determinan qué tan bien se integra el puerto con las cadenas logísticas.",
          "Un puerto eficiente en el muelle puede perder ventajas si la carga encuentra demoras o costos adicionales al entrar o salir. La planificación necesita considerar las necesidades del hinterland y su evolución: actividades productivas, flujos de carga y alternativas de conexión que condicionan la demanda actual y futura.",
        ],
      },
      {
        heading: "Gobernanza y tarifas: reglas que también generan competitividad",
        paragraphs: [
          "La forma en que se toman las decisiones incide directamente en el desempeño. Una gobernanza clara ayuda a coordinar responsabilidades, ordenar prioridades y dar previsibilidad a inversiones y operaciones. Cuando las funciones se superponen o las decisiones no se articulan, los costos de coordinación pueden trasladarse a todo el sistema.",
          "Las tarifas y los marcos regulatorios también forman parte de esa ecuación. Deben ser comprensibles, consistentes con los servicios prestados y compatibles con objetivos de eficiencia y desarrollo. Su diseño requiere considerar los incentivos que generan para operadores y usuarios, además de sus efectos sobre la sostenibilidad económica del puerto.",
        ],
      },
      {
        heading: "La confiabilidad convierte capacidad en valor",
        paragraphs: [
          "Para las cadenas logísticas, no alcanza con que un puerto pueda operar: importa que lo haga de manera previsible. La confiabilidad se expresa en la estabilidad de los tiempos, la continuidad del servicio, la transparencia de la información y la capacidad de responder ante cambios o interrupciones.",
          "Esa confianza no surge de una sola medida. Es el resultado de procesos bien diseñados, coordinación institucional, información útil y decisiones que se sostienen en el tiempo.",
        ],
      },
      {
        heading: "Pensar el sistema para poder implementarlo",
        paragraphs: [
          "Mejorar la competitividad requiere conectar diagnóstico y ejecución. Primero, comprender cómo funciona el puerto en su contexto: operaciones, costos, conexiones, reglas y prioridades. Después, identificar las oportunidades de mayor impacto, ordenar las decisiones y definir una hoja de ruta con etapas, responsables, inversiones y riesgos.",
          "Ese enfoque permite comparar alternativas con mayor claridad: optimizar procesos, ajustar mecanismos de coordinación, revisar marcos tarifarios, fortalecer conexiones o desarrollar infraestructura. Cada puerto necesita respuestas acordes con su realidad institucional y operativa; no existe una solución única que pueda trasladarse sin adaptación.",
          "En NODUS entendemos el desarrollo portuario desde esa mirada integral. Acompañamos a autoridades y operadores para transformar el análisis en decisiones aplicables, articulando oficio portuario, criterio local y orientación a la implementación.",
          "La pregunta no es solo cuánto puede crecer un puerto. También es cómo puede funcionar mejor, conectarse mejor y ofrecer un servicio más confiable. Ahí comienza una estrategia de competitividad portuaria.",
        ],
      },
    ],
  },
  {
    slug: "concesiones-portuarias-riesgos",
    category: "Regulación",
    title: "Concesiones portuarias: cómo diseñar contratos que alineen inversión, eficiencia y servicio",
    excerpt:
      "Una concesión no se mide por lo que se firma, sino por lo que ocurre en el muelle diez o veinte años después. Un buen contrato es, ante todo, un sistema de incentivos.",
    author: "Diego Salom · Cofundador de NODUS",
    date: "2026-10-22",
    heroImage: "/images/blog/concesiones-portuarias-riesgos.webp",
    tags: ["Concesiones", "Regulación", "Gestión portuaria"],
    services: ["concesiones-ppp-y-licitaciones", "regulacion-y-politicas-publicas"],
    body: [],
    sections: [
      {
        heading: "El contrato como sistema de incentivos",
        paragraphs: [
          "Una concesión portuaria suele presentarse como un instrumento legal. Para quien la diseña, también es un mecanismo económico: define quién invierte, quién asume cada riesgo, cómo se recupera el capital y qué recibe el usuario a cambio.",
          "Cuando está bien construido, los intereses del Estado, del concesionario y de los usuarios empujan en una dirección compatible. Cuando está mal diseñado, cada parte optimiza lo propio: el concesionario busca maximizar su retorno con la menor inversión posible, el Estado prioriza el canon y el usuario termina absorbiendo demoras y costos logísticos.",
          "La pregunta de fondo no es solamente qué cláusulas incluir, sino qué comportamiento va a premiar el contrato durante las próximas décadas.",
        ],
      },
      {
        heading: "Qué debería exigir el Estado",
        paragraphs: [
          "Un error frecuente es exigir demasiado de aquello que se mide fácilmente y demasiado poco de lo que realmente importa. Un canon alto o una inversión comprometida en un cronograma rígido son fáciles de verificar, pero no garantizan un puerto eficiente.",
          "La inversión debe tener propósito: importa no solo cuánto se invierte, sino en qué y cuándo. Las obligaciones funcionan mejor cuando se activan ante condiciones reales de demanda y ocupación, en vez de depender exclusivamente de fechas fijadas antes de conocer cómo evoluciona el mercado.",
          "El desempeño operativo debe medirse con pocos indicadores, bien definidos y auditables: productividad por posición de atraque, espera de buques, permanencia de la carga y tiempos de camiones en el acceso.",
          "El acceso abierto y la neutralidad importan para que la terminal atienda a los usuarios en condiciones transparentes. También hace falta una reversibilidad ordenada: al final del plazo, los activos, la información, los sistemas y los procesos deben permitir una transición sin interrumpir la operación.",
          "El contrato define qué debe lograrse; el concesionario decide cómo gestionarlo. Si el Estado interviene en la gestión cotidiana, también asume responsabilidad por sus resultados.",
        ],
      },
      {
        heading: "Qué riesgos asume el privado y cuáles no le corresponden",
        paragraphs: [
          "El principio es sencillo, aunque no siempre fácil de aplicar: cada riesgo debería recaer en quien mejor puede gestionarlo.",
          "El concesionario suele estar en mejores condiciones de gestionar el riesgo operativo —productividad, costos, mantenimiento, tecnología y comercialización— y el riesgo de construcción cuando controla el diseño y la ejecución. También es razonable que asuma parte del riesgo de demanda, porque conoce el mercado y puede influir sobre él.",
          "En cambio, hay riesgos que el privado no controla. Si se le trasladan por completo, pueden elevar el costo de las ofertas o reducir la competencia: cambios regulatorios, demoras en permisos o dragados a cargo del Estado, decisiones públicas sobre accesos viales y ferroviarios, o eventos de fuerza mayor.",
          "Trasladar todo el riesgo puede parecer una negociación conveniente, pero suele producir ofertas más caras, menos competidas o proyectos que se renegocian a los pocos años. Un reparto equilibrado no es una concesión al inversor: es una condición para que el proyecto sea financiable y sostenible.",
        ],
      },
      {
        heading: "Vincular tarifas con niveles de servicio",
        paragraphs: [
          "Una tarifa que no se relaciona con el servicio prestado desalinea los incentivos: el concesionario cobra lo mismo, funcione bien o mal. El contrato puede complementar el esquema tarifario con un techo sujeto al desempeño, incentivos por superar estándares y compensaciones transparentes al usuario cuando el servicio falla por causas atribuibles a la terminal.",
          "Para que estos mecanismos funcionen, los indicadores deben apoyarse en información verificable, depender razonablemente de la gestión del concesionario y ser pocos. Un contrato con decenas de indicadores resulta difícil de controlar; uno con cinco o seis criterios bien definidos puede supervisarse de manera efectiva.",
          "También importa la calibración. Estándares demasiado laxos no cambian el desempeño; otros demasiado exigentes generan conflictos permanentes. Conviene definirlos con referencias de terminales comparables y una trayectoria de mejora que reconozca la curva de aprendizaje.",
        ],
      },
      {
        heading: "Contratos que resistan el paso del tiempo",
        paragraphs: [
          "Ninguna proyección de demanda, tecnología o regulación se sostiene sin cambios durante tres décadas. Por eso, un contrato robusto necesita mecanismos de adaptación, además de una distribución clara de riesgos y buenos incentivos.",
          "Eso implica prever revisiones periódicas, umbrales que activen nuevas inversiones, criterios para reequilibrar la ecuación económica ante cambios de fondo y una gobernanza de seguimiento con responsables, información compartida y reglas claras para resolver diferencias.",
          "La renegociación no es necesariamente un fracaso del contrato. El problema es renegociar sin reglas, de manera improvisada y bajo presión. Un buen diseño convierte la adaptación en un proceso previsible, no en un conflicto.",
        ],
      },
      {
        heading: "El contrato que conviene diseñar",
        paragraphs: [
          "Una concesión exitosa no es la que maximiza el canon ni la que minimiza el riesgo del Estado. Es la que permite que el concesionario obtenga mejores resultados cuando el puerto funciona mejor, que el Estado preserve el interés público sin gestionar la operación y que el usuario reciba un servicio previsible y competitivo.",
          "El servicio portuario sostiene una parte esencial del sistema económico y logístico de un país. Por eso, el contrato debe cuidar el interés público y la continuidad del sistema productivo.",
          "No se trata de escribir un contrato más largo, sino de diseñar uno que reduzca la necesidad de discutir cada decisión. Un puerto no se concesiona para cumplir un contrato: se concesiona para que ese contrato contribuya a que funcione mejor.",
        ],
      },
    ],
  },
  {
    slug: "puerto-digital-puerto-inteligente",
    category: "Transformación digital",
    title: "Del puerto digital al puerto inteligente: qué significa realmente digitalizar una comunidad portuaria",
    excerpt:
      "Digitalizar un puerto no es incorporar tecnología: es decidir cómo se coordinan las personas, las instituciones y la información que hacen posible la operación.",
    author: "Diego Salom · Cofundador de NODUS",
    date: "2026-11-05",
    heroImage: "/images/blog/puerto-digital-puerto-inteligente.webp",
    tags: ["Transformación digital", "PCS", "Gobernanza"],
    services: ["transformacion-digital-y-pcs", "gobernanza-y-tarifas"],
    body: [],
    sections: [
      {
        heading: "Una conversación que suele empezar por el lugar equivocado",
        paragraphs: [
          "Cuando se habla de modernizar un puerto, la conversación casi siempre arranca por la herramienta: qué sistema comprar, qué plataforma implementar, qué tecnología incorporar. Son preguntas comprensibles, pero llegan demasiado pronto.",
          "Un puerto no es una terminal ni un software. Es una comunidad de actores —autoridad portuaria, terminales, navieras, agentes, transportistas, despachantes, aduana y organismos de control— que dependen unos de otros para que una carga se mueva. Digitalizar esa comunidad significa, ante todo, cambiar la forma en que esos actores comparten información y toman decisiones. La tecnología es el medio. El resultado que importa es un sistema que funcione con menos fricción, más previsibilidad y reglas más claras.",
        ],
      },
      {
        heading: "Tres capas que se complementan, no se sustituyen",
        paragraphs: [
          "El ecosistema digital de un puerto suele describirse con siglas que a menudo se confunden. Conviene distinguirlas, porque cada una resuelve un problema distinto.",
          "El TOS (Terminal Operating System) es el sistema de gestión de la operación dentro de la terminal: planificación del buque y del patio, control de equipos, gestión de entregas y recepciones. Ordena lo que ocurre puertas adentro. Una terminal puede tener un TOS excelente y, aun así, depender de papeles, llamadas y planillas para coordinarse con quienes están afuera.",
          "El PCS (Port Community System) es la plataforma que conecta a la comunidad portuaria. Su función es el intercambio ordenado de información entre actores que de otro modo se comunican de forma bilateral y fragmentada: una misma información cargada una sola vez, disponible para quienes la necesitan, con estados y eventos visibles para todos. Es la infraestructura de coordinación del puerto.",
          "La ventanilla única conecta a la comunidad con el Estado. Permite que operadores y usuarios presenten la información requerida por los distintos organismos de control a través de un único punto de entrada, en lugar de repetir trámites ante cada uno. Su valor no es solo tecnológico: obliga a revisar, armonizar y simplificar procedimientos que durante años se superpusieron.",
          "Estas tres capas no compiten entre sí. Se complementan, y su valor aparece cuando están pensadas como parte de una misma arquitectura, con interfaces claras y datos que circulan sin reingresos manuales.",
        ],
      },
      {
        heading: "Trazabilidad: saber qué pasa, cuándo y con quién",
        paragraphs: [
          "La trazabilidad suele presentarse como una función de seguimiento de la carga. Es más que eso: es la capacidad de reconstruir, con información confiable, qué ocurrió en cada etapa de un proceso, quién intervino y cuánto tiempo tomó.",
          "Ese registro tiene un valor enorme. Permite identificar dónde se generan las demoras, comparar el desempeño de distintas etapas, dar previsibilidad a los usuarios y fundamentar decisiones con datos y no con percepciones. Un puerto que no puede medir sus procesos difícilmente pueda mejorarlos; uno que los mide con información compartida puede discutir sus problemas con evidencia.",
          "Pero la trazabilidad solo es útil si los datos son consistentes. Eso exige definiciones comunes, eventos estandarizados y acuerdos sobre quién registra qué y en qué momento.",
        ],
      },
      {
        heading: "La integración de actores es un desafío institucional",
        paragraphs: [
          "La parte más difícil de digitalizar una comunidad portuaria rara vez es técnica. Es lograr que actores con intereses, ritmos y capacidades diferentes acuerden cómo compartir información.",
          "Aparecen preguntas que ninguna plataforma responde por sí sola. ¿Quién lidera el proyecto y con qué legitimidad? ¿Quién es el propietario de los datos y quién puede acceder a ellos? ¿Cómo se protege la información comercial sensible? ¿Cómo se financia y sostiene el sistema en el tiempo? ¿Qué pasa con los actores con menor capacidad tecnológica? ¿Qué procesos se rediseñan, y cuáles simplemente se trasladan a una pantalla?",
          "Digitalizar un proceso ineficiente solo produce un proceso ineficiente más rápido. Por eso los proyectos más sólidos empiezan por entender y simplificar el flujo, y recién después lo traducen a un sistema.",
        ],
      },
      {
        heading: "Sin gobernanza, la tecnología no escala",
        paragraphs: [
          "Detrás de cada plataforma portuaria que funciona hay una decisión de gobernanza: un esquema claro de roles, un modelo de neutralidad, reglas de uso, criterios de acceso a la información y un mecanismo para resolver diferencias entre los participantes.",
          "Sin ese marco, los sistemas tienden a repetir la fragmentación que querían resolver: plataformas paralelas, datos duplicados, estándares incompatibles y adopción parcial. Con él, la tecnología se vuelve una infraestructura compartida y no un conjunto de soluciones aisladas.",
          "Por eso la transformación digital portuaria es, en el fondo, una agenda de gobernanza. Define quién coordina, bajo qué reglas y con qué incentivos; y recién entonces qué herramientas lo sostienen.",
        ],
      },
      {
        heading: "Medir para saber si funcionó",
        paragraphs: [
          "Una iniciativa digital se justifica por lo que cambia en la operación, no por lo que incorpora. Los indicadores deberían estar definidos desde el inicio: tiempos de permanencia de la carga, tiempos de trámite, tiempos de atención en accesos, previsibilidad de los procesos, costos para los usuarios, nivel de adopción por parte de los actores.",
          "Esa disciplina evita uno de los riesgos más frecuentes: proyectos que se evalúan por su grado de avance técnico y no por su efecto sobre la eficiencia del puerto.",
        ],
      },
      {
        heading: "De la digitalización a un puerto inteligente",
        paragraphs: [
          "Se suele decir que un puerto es «inteligente» por la cantidad de tecnología que utiliza. Nuestra mirada es otra. Un puerto inteligente es aquel que cuenta con información confiable, compartida y a tiempo, y que la usa para coordinar mejor, anticipar problemas y decidir con mayor criterio.",
          "La inteligencia no está en el dispositivo: está en la calidad de las decisiones que el sistema permite tomar. Y esas decisiones dependen de procesos bien diseñados, datos consistentes y actores que confían en compartirlos. La innovación tecnológica puede potenciar ese esquema, pero no lo reemplaza.",
        ],
      },
      {
        heading: "Cómo lo abordamos en NODUS",
        paragraphs: [
          "En NODUS entendemos la transformación digital portuaria como un proyecto de sistema, no de producto. Acompañamos a autoridades y operadores a partir de un diagnóstico de procesos y actores, para definir qué problemas se quiere resolver, qué arquitectura de TOS, PCS y ventanilla única tiene sentido para cada realidad, qué modelo de gobernanza la sostiene y cómo se implementa por etapas, con responsables, inversiones, plazos y riesgos.",
          "No hay una receta única. Cada puerto tiene su estructura institucional, su nivel de madurez y su comunidad. Lo que sí es común es el punto de partida: antes de elegir una tecnología, conviene preguntarse qué decisiones se necesita mejorar y quiénes deben participar para lograrlo.",
          "El puerto digital es una etapa necesaria. El puerto inteligente es lo que ocurre cuando esa información se transforma, de manera sostenida, en mejor coordinación, mayor eficiencia y servicios más confiables.",
        ],
      },
    ],
  },
  {
    slug: "capacitacion-retencion-talento-portuario",
    category: "Capacitación",
    title: "Las personas son la infraestructura que no figura en el balance: capacitar y retener talento en el sector portuario y logístico",
    excerpt:
      "Un puerto se mide en metros de muelle, grúas y calado. Pero lo que decide si esa infraestructura rinde o no son las personas que la planifican, la operan, la regulan y la coordinan todos los días.",
    author: "Diego Salom · Cofundador de NODUS",
    date: "2026-11-19",
    heroImage: "/images/blog/capacitacion-retencion-talento.webp",
    tags: ["Capacitación", "Recursos humanos", "Gobernanza"],
    services: ["capacitacion-y-talento-portuario"],
    body: [],
    sections: [
      {
        heading: "Una inversión que casi siempre llega tarde",
        paragraphs: [
          "Cuando un sistema portuario o logístico decide modernizarse, la conversación suele empezar por lo visible: la obra, el equipo, la plataforma. La capacitación aparece después, como un anexo del proyecto o como una respuesta a un problema que ya ocurrió.",
          "Es una secuencia comprensible, pero costosa. Una terminal puede incorporar el mejor sistema de gestión y seguir operando con fricción si quienes lo usan no entienden la lógica de los procesos que ese sistema representa. Una autoridad puede diseñar un excelente esquema de concesiones y no lograr que se cumpla si el equipo que lo administra no tiene las herramientas para medir, auditar y decidir. La tecnología y la normativa fijan el piso. Las capacidades de las personas determinan hasta dónde se llega.",
        ],
      },
      {
        heading: "Profesionalizar no es capacitar más: es capacitar mejor",
        paragraphs: [
          "Hablar de profesionalización es hablar de algo más exigente que sumar horas de cursos. Implica definir qué competencias necesita realmente cada función, evaluar dónde están las brechas y construir trayectorias que conecten la formación con el desempeño y con la carrera de cada persona.",
          "En el sector portuario y logístico esto tiene una particularidad: las decisiones cruzan disciplinas. Un planificador debe entender de operación; un operador, de regulación; un gerente comercial, de cadenas logísticas; un funcionario, de eficiencia y servicio al usuario. Los equipos que mejor funcionan no son los que acumulan especialistas aislados, sino los que desarrollan una mirada común sobre el sistema del que forman parte.",
          "Por eso la formación más valiosa rara vez es genérica. Es la que parte del diagnóstico de la organización, se apoya en casos reales de su entorno y apunta a cambiar la manera en que se toman decisiones, no solo a transmitir información.",
        ],
      },
      {
        heading: "El costo oculto de no retener",
        paragraphs: [
          "Capacitar sin retener es llenar un balde con un agujero. En un sector donde la experiencia se construye durante años, cada salida de una persona clave se lleva consigo conocimiento operativo, relaciones con los demás actores de la comunidad y criterio para resolver lo que ningún manual contempla.",
          "Ese costo casi nunca figura en una planilla, pero se siente: curvas de aprendizaje que se reinician, procesos que dependen de la memoria de una sola persona, decisiones que se demoran, equipos que pierden continuidad. Y suele agravarse en los momentos de cambio —una nueva concesión, un proceso de digitalización, una reestructuración—, justo cuando más se necesita estabilidad y conocimiento acumulado.",
        ],
      },
      {
        heading: "Por qué se va el talento",
        paragraphs: [
          "La retención suele asociarse únicamente con la remuneración. Es un factor importante, pero rara vez el único. Las personas con trayectoria y buen desempeño suelen irse cuando perciben que no hay un camino claro de crecimiento dentro de la organización; que su aprendizaje se estancó y la formación no acompaña los desafíos de su rol; que sus decisiones no tienen impacto o no son reconocidas; o que la organización no tiene un rumbo definido, o lo cambia sin explicarlo.",
          "Es decir: cuando no ven futuro profesional en el lugar donde están. La capacitación y la retención no son agendas separadas. Son dos caras de la misma pregunta: ¿qué le ofrece la organización a quien decide quedarse y crecer?",
        ],
      },
      {
        heading: "Capacitación y retención se refuerzan",
        paragraphs: [
          "Una organización que forma a su gente con criterio envía una señal: apuesta por su desarrollo. Y cuando esa formación está atada a trayectorias reales —más responsabilidad, nuevos roles, participación en decisiones—, el vínculo se fortalece. La formación deja de ser un beneficio y pasa a ser parte del proyecto compartido.",
          "El efecto también opera hacia adentro de los equipos. Cuando varias personas incorporan los mismos criterios y el mismo lenguaje técnico, mejora la coordinación, se reducen los malentendidos entre áreas y el conocimiento deja de depender de individuos para vivir en la organización.",
          "En comunidades portuarias, donde conviven autoridades, terminales, operadores y organismos de control, esa mirada compartida es un activo colectivo: facilita acuerdos, acelera la adopción de nuevos procesos y hace más previsible el servicio que recibe el usuario.",
        ],
      },
      {
        heading: "Qué conviene hacer: cuatro decisiones de fondo",
        paragraphs: [
          "Diagnosticar antes de formar. Identificar qué funciones son críticas, qué competencias hacen falta y dónde están las brechas. Sin ese punto de partida, la capacitación se vuelve un catálogo.",
          "Conectar formación con trayectoria. Cada programa debería responder a una pregunta concreta: ¿qué puede hacer esta persona después que no podía hacer antes, y qué camino se le abre en la organización?",
          "Cuidar el conocimiento crítico. Documentar procesos, armar espacios de transferencia entre generaciones y evitar que la operación dependa de una sola persona.",
          "Medir lo que cambia. Evaluar la capacitación por su efecto en el desempeño, la calidad del servicio y la permanencia de los equipos, y no por la cantidad de horas dictadas.",
        ],
      },
      {
        heading: "Una agenda de largo plazo",
        paragraphs: [
          "Los sistemas portuarios y logísticos operan en horizontes de décadas: concesiones, master plans, obras que condicionan el futuro de un frente de agua. Sería llamativo que el desarrollo de las personas que van a llevar adelante esas decisiones se pensara en horizontes de meses.",
          "Planificar la infraestructura sin planificar las capacidades para gestionarla es dejar la mitad del trabajo sin hacer. Un puerto competitivo no es solo el que invierte en obras y tecnología, sino el que invierte, con la misma seriedad, en quienes van a hacerlas funcionar.",
        ],
      },
      {
        heading: "Cómo lo abordamos en NODUS",
        paragraphs: [
          "En NODUS entendemos la capacitación como parte de la estrategia de un sistema portuario, no como una actividad accesoria. Acompañamos a autoridades y operadores a partir de un diagnóstico de capacidades y de la visión de la organización, para definir qué competencias son críticas, cómo se construyen programas de formación pertinentes al contexto de cada puerto y cómo se vincula ese desarrollo con la gobernanza, la planificación y la continuidad de los equipos.",
          "No hay un programa universal. Cada organización tiene su historia, su estructura y su comunidad. Lo que sí es común es el punto de partida: antes de elegir un curso, conviene preguntarse qué decisiones queremos que nuestra gente esté en condiciones de tomar dentro de cinco años.",
        ],
      },
    ],
  },
  {
    slug: "financiamiento-climatico-proyectos-financiables",
    category: "Sostenibilidad",
    title: "Financiamiento climático: por qué los buenos proyectos necesitan mucho más que buenas intenciones",
    excerpt:
      "Los fondos climáticos y de cooperación internacional representan una oportunidad para transformar infraestructuras y actividades productivas. Sin embargo, acceder a esos recursos requiere mucho más que una propuesta ambientalmente atractiva: exige solidez técnica, viabilidad financiera, impacto verificable y capacidad de ejecución.",
    author: "Diego Salom · Cofundador de NODUS",
    date: "2026-11-24",
    heroImage: "/images/blog/financiamiento-climatico.webp",
    tags: ["Sostenibilidad", "Financiamiento", "Cambio climático"],
    services: ["sostenibilidad-y-green-ports", "master-plans-portuarios"],
    body: [],
    sections: [
      {
        heading: "Más que buenas intenciones",
        paragraphs: [
          "La transición hacia modelos de desarrollo más sostenibles requiere inversiones significativas. Los organismos multilaterales, los fondos climáticos y las agencias de cooperación internacional disponen de instrumentos financieros destinados a impulsar proyectos de mitigación, adaptación al cambio climático, eficiencia energética y transformación productiva.",
          "Sin embargo, existe una diferencia importante entre identificar una oportunidad de financiamiento y conseguir que un proyecto reúna las condiciones necesarias para acceder a ella.",
          "Los fondos internacionales no financian únicamente buenas intenciones. Evalúan resultados esperados, adicionalidad, viabilidad, capacidad institucional y riesgos. En otras palabras, buscan proyectos capaces de demostrar que los recursos invertidos producirán un impacto concreto, medible y sostenible.",
          "Esta distinción es particularmente relevante para el sector portuario y logístico, donde las iniciativas de modernización, descarbonización y adaptación climática requieren inversiones de largo plazo, coordinación entre múltiples actores y una planificación rigurosa.",
        ],
      },
      {
        heading: "Del problema identificado al proyecto financiable",
        paragraphs: [
          "Uno de los errores más frecuentes al formular iniciativas de cooperación es comenzar por la solución antes de definir adecuadamente el problema.",
          "Un proyecto financiable debe partir de un diagnóstico respaldado por evidencia. No alcanza con señalar que una terminal necesita reducir sus emisiones o que una infraestructura portuaria está expuesta a riesgos climáticos. Es necesario cuantificar esas condiciones, identificar sus causas y establecer qué consecuencias tendría no intervenir.",
          "En el ámbito portuario, esto puede traducirse en inventarios de emisiones, mediciones de consumo energético, evaluaciones de vulnerabilidad climática, análisis de eficiencia operativa o estudios de infraestructura.",
          "La calidad del diagnóstico condiciona todo lo que viene después: la selección de las intervenciones, la estimación de los costos y la capacidad de justificar la inversión.",
        ],
      },
      {
        heading: "Siete condiciones para estructurar proyectos con posibilidades de financiamiento",
        paragraphs: [
          "Aunque cada instrumento financiero tiene sus propios criterios de elegibilidad y evaluación, existen siete dimensiones que suelen resultar determinantes para estructurar proyectos sólidos.",
        ],
      },
      {
        heading: "1. Un problema claramente definido y respaldado por evidencia",
        paragraphs: [
          "La formulación debe demostrar cuál es el problema, a quién afecta, cuál es su magnitud y por qué requiere una intervención.",
          "Los diagnósticos técnicos, las líneas de base y la información cuantitativa permiten transformar una necesidad identificada en un problema de inversión fundamentado.",
        ],
      },
      {
        heading: "2. Impacto y resultados medibles",
        paragraphs: [
          "Los objetivos deben traducirse en indicadores verificables. La reducción de emisiones de gases de efecto invernadero, la disminución del consumo energético, la mejora de la eficiencia operativa o el aumento de la resiliencia de una infraestructura son ejemplos de resultados que pueden medirse.",
          "El financiamiento necesita una referencia inicial, metas cuantificables y mecanismos de seguimiento que permitan evaluar los resultados alcanzados.",
        ],
      },
      {
        heading: "3. Una teoría de cambio consistente",
        paragraphs: [
          "Un proyecto debe explicar cómo las actividades previstas producirán los resultados esperados y cómo estos contribuirán al impacto final.",
          "Por ejemplo, electrificar equipos de manipulación de cargas puede reducir emisiones locales, pero el impacto climático dependerá también de la matriz energética, la infraestructura disponible y las condiciones de operación.",
          "La teoría de cambio permite identificar esas relaciones, explicitar los supuestos y evitar que las actividades se confundan con los resultados.",
        ],
      },
      {
        heading: "4. Capacidad institucional y alianzas estratégicas",
        paragraphs: [
          "La ejecución requiere organizaciones con competencias técnicas, administrativas y financieras adecuadas.",
          "En los proyectos portuarios, esto supone articular autoridades portuarias, operadores privados, organismos públicos, instituciones financieras, universidades y otros actores de la comunidad logística.",
          "La calidad de estas alianzas contribuye a reducir riesgos de implementación y fortalece la gobernanza del proyecto.",
        ],
      },
      {
        heading: "5. Sostenibilidad financiera y operativa",
        paragraphs: [
          "Una de las preguntas centrales de cualquier evaluación es qué sucederá cuando termine el aporte financiero inicial.",
          "Los proyectos deben demostrar cómo se sostendrán sus operaciones, cómo se cubrirán los costos de mantenimiento y qué mecanismos permitirán conservar los resultados alcanzados.",
          "Una infraestructura sostenible no es solamente aquella que se construye con criterios ambientales, sino también aquella que puede mantenerse operativa y financieramente viable a lo largo del tiempo.",
        ],
      },
      {
        heading: "6. Identificación y gestión de riesgos",
        paragraphs: [
          "Los proyectos de infraestructura y sostenibilidad están expuestos a riesgos climáticos, económicos, políticos, regulatorios, tecnológicos e institucionales.",
          "Identificarlos anticipadamente y establecer medidas de mitigación permite construir propuestas más realistas y confiables.",
          "La gestión de riesgos no debe ser un apartado formal del documento: debe formar parte de las decisiones de diseño, inversión y ejecución.",
        ],
      },
      {
        heading: "7. Potencial de escalamiento y replicabilidad",
        paragraphs: [
          "Los fondos de cooperación internacional suelen valorar iniciativas capaces de producir aprendizajes y generar beneficios que trasciendan el proyecto individual.",
          "Un programa piloto de electrificación de equipos portuarios, por ejemplo, puede convertirse en un modelo replicable para otras terminales si demuestra resultados, identifica sus condiciones de aplicación y desarrolla mecanismos para ampliar su alcance.",
        ],
      },
      {
        heading: "El desafío del financiamiento climático para el sector portuario",
        paragraphs: [
          "Los puertos ocupan una posición estratégica en las cadenas de comercio internacional y enfrentan simultáneamente dos grandes desafíos: reducir el impacto ambiental de sus operaciones y adaptarse a los efectos del cambio climático.",
          "Esto abre oportunidades para desarrollar proyectos vinculados con la electrificación de equipos, el suministro de energía desde tierra a los buques, la incorporación de energías renovables, la eficiencia energética, la gestión de residuos, la infraestructura resiliente y la digitalización de procesos.",
          "Sin embargo, cada una de estas iniciativas requiere una estructuración adecuada. No todas las inversiones tienen las mismas características ni pueden acceder a los mismos instrumentos financieros.",
          "Es necesario identificar qué tipo de financiamiento resulta apropiado, cuáles son sus requisitos, qué componentes pueden ser financiados y cómo se integran los recursos de cooperación con la inversión pública o privada.",
          "También es importante distinguir entre una inversión ambientalmente conveniente y una intervención que reúne los requisitos específicos de elegibilidad de un fondo climático. Son conceptos relacionados, pero no equivalentes.",
        ],
      },
      {
        heading: "De las oportunidades de financiamiento a los resultados concretos",
        paragraphs: [
          "La disponibilidad de recursos internacionales es una oportunidad, pero no constituye por sí misma una estrategia de desarrollo.",
          "La diferencia entre una iniciativa que permanece en una presentación y un proyecto que llega a ejecutarse suele estar en la calidad de su preparación: diagnóstico, diseño técnico, estructura financiera, gobernanza, gestión de riesgos y capacidad de implementación.",
          "En un contexto donde la transformación de los sistemas portuarios exige inversiones cada vez más complejas, estructurar proyectos financiables se convierte en una capacidad estratégica.",
          "El desafío no consiste solamente en conseguir financiamiento, sino en desarrollar proyectos capaces de transformar esos recursos en resultados concretos, sostenibles y verificables.",
        ],
      },
    ],
  },
  {
    slug: "como-leer-pliego-portuario",
    category: "Regulación",
    title: "Antes de ofertar: cómo leer un pliego portuario",
    excerpt:
      "En una licitación portuaria la oferta se gana con números, pero el negocio se define en el pliego. Qué revisar antes de comprometerse por veinte o treinta años.",
    author: "Cristian Rigueiro · Cofundador de NODUS",
    date: "2026-12-03",
    heroImage: "/images/blog/como-leer-pliego-portuario.webp",
    tags: ["Regulación", "Concesiones", "Licitaciones"],
    services: ["concesiones-ppp-y-licitaciones", "regulacion-y-politicas-publicas"],
    body: [],
    sections: [
      {
        heading: "Un error de enfoque",
        paragraphs: [
          "Cuando una empresa decide presentarse a una licitación portuaria, el pliego suele leerse como una lista de requisitos: qué hay que acreditar para quedar admitido y qué hay que presentar para competir. Los esfuerzos, que suelen consumir mucho tiempo, concentración y conocimientos, se concentran en la oferta técnica y en el precio.",
          "Es comprensible, pero es un error de enfoque. El pliego no es solo la puerta de entrada al proceso. Es el contrato que la empresa va a firmar si gana, y que va a regir su negocio durante veinte o treinta años.",
          "Lo que no se lee con atención antes de ofertar se paga después, y muchas veces pone en riesgo la calidad del servicio o de la obra que se licita. A veces en multas, a veces en inversiones no previstas, a veces en un conflicto que dura más que la propia obra. Leer bien un pliego no es una tarea solo del área legal: es una decisión de negocio.",
        ],
      },
      {
        heading: "El pliego es el contrato que vas a firmar",
        paragraphs: [
          "Un proceso licitatorio rara vez está en un solo documento. Suele haber un pliego de condiciones generales, uno de condiciones particulares, especificaciones técnicas, un modelo de contrato y anexos. Durante el proceso se suman las circulares, que aclaran o modifican lo anterior.",
          "Todo eso, junto con la oferta, termina formando el contrato. Por eso el primer paso es entender cómo se relacionan esos documentos y cuál prevalece cuando dicen cosas distintas. Ese orden de prelación suele estar escrito, y conviene tenerlo claro antes de leer el resto.",
          "También conviene leer el pliego completo con un equipo integrado. Cuando lo legal, lo técnico y lo financiero se analizan por separado, cada área ve su parte y nadie ve cómo se combinan los riesgos.",
        ],
      },
      {
        heading: "Siete puntos para revisar antes de ofertar",
        paragraphs: [],
      },
      {
        heading: "1. Qué riesgos te están transfiriendo",
        paragraphs: [
          "Demanda, construcción, condiciones del suelo, cambios normativos, tipo de cambio. El pliego decide quién absorbe cada uno, aunque no siempre lo diga de forma explícita. Un riesgo que no está en el precio de la oferta es un riesgo que paga la empresa.",
          "La gestión de una matriz de riesgos conjuntamente con planes de mitigación es vital para un análisis más acertado.",
        ],
      },
      {
        heading: "2. Las inversiones obligatorias y sus plazos",
        paragraphs: [
          "Qué hay que construir o equipar, en qué etapas y con qué hitos. La pregunta clave es qué pasa si un plazo se demora por causas ajenas al concesionario: un permiso ambiental, la entrega tardía de un área o una obra que dependía de otro.",
        ],
      },
      {
        heading: "3. Las tarifas y cómo se actualizan",
        paragraphs: [
          "Qué servicios tienen tarifa regulada y cuáles son libres. Cuál es la fórmula de ajuste, cada cuánto se aplica y quién la aprueba. En contratos largos, una cláusula de actualización débil puede desequilibrar el negocio entero.",
          "Es un punto de definición que puede ser determinante, sobre todo en países con índices de inflación que crecen mes a mes.",
        ],
      },
      {
        heading: "4. Garantías, multas y causales de caducidad",
        paragraphs: [
          "Cuánto hay que garantizar y en qué momentos. Cómo se gradúan las penalidades. Qué incumplimientos pueden terminar el contrato y si existe un plazo para subsanarlos antes de llegar a eso.",
        ],
      },
      {
        heading: "5. El mecanismo de reequilibrio",
        paragraphs: [
          "Qué eventos habilitan un pedido de revisión económica, cómo se tramita y en qué plazos. Muchos pliegos exigen reclamar dentro de un período determinado: si se pasa, el derecho puede perderse.",
        ],
      },
      {
        heading: "6. El fin del contrato",
        paragraphs: [
          "Qué bienes revierten al Estado, cómo se reconocen las inversiones no amortizadas, si hay posibilidad de prórroga y cómo se organiza la transición. Lo que pasa en el último año también se decide el primer día.",
        ],
      },
      {
        heading: "7. Cómo se resuelven los conflictos",
        paragraphs: [
          "Qué jurisdicción interviene, si hay instancias previas de negociación o mediación y si se admite el arbitraje. En contratos de esta duración, algún desacuerdo es casi seguro: conviene saber de antemano dónde se va a discutir.",
        ],
      },
      {
        heading: "La etapa de consultas: una oportunidad que se desaprovecha",
        paragraphs: [
          "Casi todos los procesos prevén un período para hacer consultas por escrito. Las respuestas se publican como circulares y pasan a formar parte del pliego para todos los oferentes.",
          "Es el momento de despejar ambigüedades. Una cláusula confusa hoy es un conflicto mañana, y una pregunta bien formulada puede cambiar la forma en que se interpreta durante todo el contrato. La clave es preguntar con precisión, sin revelar la estrategia de la propia oferta.",
          "También hay que leer las circulares que surgen de las consultas de otros. A veces modifican plazos, requisitos o criterios de evaluación, y pasarlas por alto puede dejar una oferta fuera de juego.",
        ],
      },
      {
        heading: "Los errores más frecuentes",
        paragraphs: [
          "Leer solo los requisitos de admisión. Se arma la carpeta para calificar y se deja para después el análisis del contrato.",
          "Analizar por áreas que no se hablan. Legal, técnica y finanzas revisan su parte, pero nadie integra el panorama. Este tipo de contratos exige un trabajo interdisciplinario complejo para evitar este error.",
          "Suponer que se renegocia después. Contar con que un problema se va a resolver más adelante es apostar el negocio a algo que el pliego no garantiza.",
          "No llevar las penalidades al plan de negocios. Multas, garantías y costos de cumplimiento también son costos, y deberían estar en el modelo financiero.",
          "Ignorar las circulares. Las aclaraciones de último momento pueden cambiar las reglas que se usaron para preparar la oferta.",
        ],
      },
      {
        heading: "Cuatro preguntas antes de presentar una oferta",
        paragraphs: [
          "Una licitación se gana con una buena oferta. Un negocio de veinte o treinta años se sostiene con un buen contrato. Y ese contrato ya está escrito, casi por completo, en el pliego que la empresa tiene delante antes de ofertar.",
          "Antes de presentar una oferta, vale la pena que el directorio pueda responder cuatro preguntas:",
          "¿Qué riesgos asumimos y cuáles están reflejados en el precio?",
          "¿Qué pasa si una inversión se demora por algo que no depende de nosotros?",
          "¿Cómo se actualizan nuestros ingresos durante todo el contrato?",
          "¿Qué podemos reclamar, en qué plazos y ante quién?",
          "Si alguna de esas respuestas no está clara, todavía hay tiempo: la etapa de consultas existe para eso.",
          "En NODUS acompañamos a operadores e inversores en el análisis de pliegos y en la preparación de ofertas para concesiones portuarias.",
        ],
      },
    ],
  },
  {
    slug: "por-que-fracasan-ofertas-tecnicamente-solidas",
    category: "Regulación",
    title: "Por qué fracasan ofertas que consideramos técnicamente sólidas",
    excerpt:
      "Una empresa puede tener el equipo, la experiencia y la oferta acordes para ganar una licitación y, aun así, quedar descartada en la primera etapa. Esto sucede muy seguido, y el motivo rara vez es la capacidad técnica. Estos son los motivos más comunes por los que una buena oferta no llega a competir.",
    author: "Diego Salom · Cofundador de NODUS",
    date: "2026-12-17",
    heroImage: "/images/blog/por-que-fracasan-ofertas-tecnicamente-solidas.webp",
    tags: ["Licitaciones", "Ofertas", "Regulación"],
    services: ["concesiones-ppp-y-licitaciones", "regulacion-y-politicas-publicas"],
    body: [],
    sections: [
      {
        heading: "La documentación que nadie volvió a mirar",
        paragraphs: [
          "La mayoría de los pliegos separa la admisibilidad formal de la evaluación técnica y económica. Primero se verifica que la oferta cumpla los requisitos necesarios para continuar con su análisis. Si no supera esa primera etapa, la propuesta técnica ya no se evalúa y la oferta queda descalificada.",
          "Algunos regímenes permiten subsanar errores formales dentro de un plazo; otros no lo permiten, o lo limitan a ciertos documentos. Contar con esa posibilidad es una apuesta. Lo prudente es armar la carpeta legal como si no hubiera segunda oportunidad y controlar cada vencimiento contra la fecha de apertura de sobres.",
        ],
      },
      {
        heading: "Responder lo que el pliego pregunta",
        paragraphs: [
          "La propuesta técnica suele escribirse desde la experiencia de la empresa: lo que hizo, cómo trabaja, qué la distingue de otras. El evaluador lee con una grilla. Cada criterio tiene un puntaje asignado, y lo que busca en la oferta es la respuesta a ese criterio puntual, sin vueltas, interpretaciones ni suposiciones.",
          "Cada pliego tiene su propio índice, y el oferente debe respetar ese orden para agilizar y facilitar la evaluación.",
          "Hay una práctica simple que evita buena parte de estas pérdidas: antes de escribir, armar una matriz con cada requisito y cada criterio de evaluación del pliego, e indicar en qué página de la oferta se responde. Si un casillero queda vacío, falta algo. Si la respuesta está repartida en tres lugares distintos, conviene ordenarla. Un método claro facilita la lectura de la propuesta.",
          "Lo mismo vale para los antecedentes. Un contrato similar suma cuando se acredita en los términos que pide el pliego (monto, plazo, tipo de servicio, certificación del comitente). Mencionarlo en la presentación institucional de la empresa nunca alcanza.",
        ],
      },
      {
        heading: "Garantías, firmas y plazos",
        paragraphs: [
          "Hay errores que no admiten corrección y son determinantes. La garantía de mantenimiento de oferta es el caso típico: un monto mal calculado, el beneficiario equivocado, una vigencia más corta que la exigida o una póliza de una aseguradora que no cumple los requisitos establecidos en el pliego. En muchos procesos, cualquiera de esas fallas descalifica automáticamente.",
          "Con las firmas pasa algo parecido. Aunque parezca un detalle menor y en la mayoría de los casos sea subsanable, cada hoja del pliego debe estar firmada por el apoderado declarado oportunamente, quien debe acompañar el poder debidamente certificado.",
        ],
      },
      {
        heading: "Las consultas que nadie hizo",
        paragraphs: [
          "Todo pliego tiene su interpretación: una especificación ambigua, dos cláusulas que se contradicen, un requisito que no está claro cómo acreditar. Para eso existe el período de consultas, y muchas empresas no hacen las que deberían, a veces por falta de tiempo y otras por exceso de confianza.",
          "El costo de no preguntar aparece después. Cada oferente resuelve la duda a su manera y la comisión termina con ofertas difíciles de comparar. Si la interpretación propia no coincide con la del organismo, la oferta pierde puntos o queda observada. Presentar todo con claridad, en tiempo y forma, es un punto a favor ante quien la analiza.",
          "Preguntar bien también tiene su técnica. La consulta tiene que ser precisa, citar el artículo en cuestión y, si se puede, proponer una interpretación concreta para que la respuesta sea certera. Y hay que leer todas las circulares, también las que responden preguntas de otros: aclaran o modifican el pliego para todos los oferentes por igual.",
        ],
      },
      {
        heading: "Un precio que se pueda explicar",
        paragraphs: [
          "La oferta económica también se cae por razones que no tienen que ver con un precio elevado. Una cotización muy por debajo del presupuesto oficial, o del resto de las ofertas, puede considerarse riesgosa, y en ese caso la comisión pide que se justifique. Si la empresa, en su apertura de costos, no logra demostrar cómo armó el monto, su propuesta puede considerarse poco seria o fuera de los valores de mercado. Ofertar muy por debajo del presupuesto oficial no asegura el éxito en la licitación.",
          "Pesan también las inconsistencias internas: errores de cálculo en la planilla de cotización, cantidades que no coinciden con el cómputo del pliego, una estructura de costos que no cierra con el plan de trabajo o con la dotación de personal descripta en la propuesta técnica. Cuando la parte técnica y la económica cuentan historias distintas, el evaluador lo nota y la ponderación cae.",
          "Es habitual que las partes técnica y económica las realicen las áreas correspondientes, sin una revisión cruzada final antes del cierre.",
        ],
      },
      {
        heading: "Leer la oferta como la va a leer la comisión",
        paragraphs: [
          "Casi todos estos problemas tienen algo en común: muchas veces, el equipo involucrado en la presentación de la oferta no detecta errores o faltantes que un equipo especializado en este tipo de análisis vería a simple vista. Por eso es necesaria una revisión independiente antes de la presentación, con el pliego como única referencia.",
          "En NODUS acompañamos a empresas de la comunidad portuaria y logística, y a proveedores de servicios de distintos rubros, que se presentan a licitaciones y concursos. Leemos el pliego con ellas, revisamos la documentación, analizamos la propuesta y sus riesgos, y hacemos recomendaciones antes de que la oferta sea presentada. El trabajo es confidencial: la empresa presenta su oferta y nosotros la ayudamos a que llegue completa.",
          "Si están preparando una oferta, conversemos.",
        ],
      },
    ],
  },
];

export const blogTopics = [
  "Todos",
  "Planificación",
  "Gobernanza",
  "Operación",
  "Transformación digital",
  "Sostenibilidad",
  "Regulación",
  "Capacitación",
];

export function getReadingMinutes(post: BlogPost) {
  const sectionText = post.sections?.flatMap((section) => [section.heading, ...section.paragraphs]).join(" ") ?? post.body.join(" ");
  const wordCount = `${post.title} ${post.excerpt} ${sectionText}`.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(wordCount / 150));
}

export function formatBlogDate(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  return `${String(day).padStart(2, "0")}/${String(month).padStart(2, "0")}/${year}`;
}

export function getTitleParts(title: string) {
  const separatorIndex = title.indexOf(":");
  return separatorIndex === -1 ? { lead: title, remainder: "" } : { lead: title.slice(0, separatorIndex + 1), remainder: title.slice(separatorIndex + 1).trim() };
}

export function getSortedPosts() {
  return [...blogPosts].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getBlogPost(slug: string) {
  return blogPosts.find((post) => post.slug === slug);
}

export function getBlogSlugs() {
  return blogPosts.map((post) => post.slug);
}

/** Notas relacionadas: primero las que comparten etiquetas o categoría, después las más recientes. */
export function getRelatedPosts(post: BlogPost, limit = 3) {
  return getSortedPosts()
    .filter((candidate) => candidate.slug !== post.slug)
    .map((candidate, index) => ({
      candidate,
      score: candidate.tags.filter((tag) => post.tags.includes(tag)).length * 2 + (candidate.category === post.category ? 3 : 0) - index * 0.01,
    }))
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ candidate }) => candidate);
}
