(() => {
  const STORAGE_KEY = 'next_utxj_2026_bitacora_v1';

  const DAYS = [
    { id: '2026-11-23', short: 'Lun 23', label: 'Lunes 23 de noviembre', tag: 'DÍA 1 · SESIONES VIRTUALES E IA' },
    { id: '2026-11-24', short: 'Mar 24', label: 'Martes 24 de noviembre', tag: 'DÍA 2 · TALLERES Y DESARROLLO' },
    { id: '2026-11-25', short: 'Mié 25', label: 'Miércoles 25 de noviembre', tag: 'DÍA 3 · CENTRO CULTURAL XICOTEPEC' },
    { id: '2026-11-26', short: 'Jue 26', label: 'Jueves 26 de noviembre', tag: 'DÍA 4 · TALLERES ESPECIALIZADOS' },
    { id: '2026-11-27', short: 'Vie 27', label: 'Viernes 27 de noviembre', tag: 'DÍA 5 · MAGISTRALES Y PROYECTOS' }
  ];

  const TYPE_LABELS = {
    magistral: 'Conferencia magistral',
    conferencia: 'Ponencia / Conferencia',
    taller: 'Taller práctico',
    demostracion: 'Demostración / Panel'
  };

  // Programa oficial completo (44 actividades de script.js adaptadas a app.js)
  const CATALOG = [
    // Lunes 23 de noviembre
    { catId: 'm01', day: '2026-11-23', type: 'conferencia', time: '09:00 – 10:00 hrs', place: 'Virtual', title: 'De las Palabras a la Inteligencia Artificial: PLN en Español', speaker: 'Dr. Víctor Giovanni Morales Trujillo' },
    { catId: 'm02', day: '2026-11-23', type: 'conferencia', time: '10:00 – 11:00 hrs', place: 'Virtual', title: 'Innovación digital con Inteligencia Artificial responsable e inclusiva: sesgos algorítmicos, transparencia y representación equitativa', speaker: 'Dra. Yenny Villuendas-Rey' },
    { catId: 'm03', day: '2026-11-23', type: 'conferencia', time: '11:00 – 12:00 hrs', place: 'Virtual', title: 'No se acabó el futuro: cómo trabajar con IA, LLMs y agentes sin quedarte atrás', speaker: 'Mtra. Erika Vilches González' },
    { catId: 'm04', day: '2026-11-23', type: 'conferencia', time: '13:00 – 14:00 hrs', place: 'Virtual', title: 'Hackeando Mentes: La ingeniería Social y su impacto en México', speaker: 'MGTI. Ricardo Luis Ignacio Sánchez' },
    { catId: 'm05', day: '2026-11-23', type: 'conferencia', time: '14:00 – 15:00 hrs', place: 'Virtual', title: 'Ask Me Anything: Pregunta lo que quieras a un Ex-Googler y emprendedor en IA Responsable', speaker: 'Dr. Héctor Pérez-Urbina' },
    { catId: 'm06', day: '2026-11-23', type: 'conferencia', time: '15:00 – 16:00 hrs', place: 'Virtual', title: 'IA en entornos de desarrollo reales', speaker: 'Ing. Irving Jahir Ramirez Flores' },
    { catId: 'm07', day: '2026-11-23', type: 'conferencia', time: '16:00 – 17:00 hrs', place: 'Virtual', title: 'Multimodal Architecture for Mobile Robot Navigation Combining Natural Language Commands and Learning from Demonstration', speaker: 'Mtro. Alexander Agudelo Cardenas' },
    { catId: 'm08', day: '2026-11-23', type: 'conferencia', time: '17:00 – 18:00 hrs', place: 'Virtual', title: 'Análisis de datos para la toma de decisiones estratégicas', speaker: 'Dra. Lesly Katherin Herrera Riveros' },

    // Martes 24 de noviembre
    { catId: 't01', day: '2026-11-24', type: 'magistral', time: '09:00 – 10:00 hrs', place: 'Cancha techada', title: 'Que nadie robe tu sonrisa', speaker: 'Paco de las empanadas' },
    { catId: 't02', day: '2026-11-24', type: 'taller', time: '09:00 – 13:00 hrs', place: 'Laboratorio 1', title: 'Construcciones de aplicaciones Web modernas con Django y MySQL', speaker: 'Dr. Franco Rojas López' },
    { catId: 't03', day: '2026-11-24', type: 'taller', time: '09:00 – 12:00 hrs', place: 'Laboratorio 2', title: 'Uso de GitHub para control de versiones y manejo de código', speaker: 'I.T.I.C. Luis Alberto Flores Velázquez' },
    { catId: 't04', day: '2026-11-24', type: 'taller', time: '09:00 – 12:00 hrs', place: 'Laboratorio 3', title: 'Máster class de robótica con IA', speaker: 'Dr. Omar Arturo Dominguez Ramírez' },
    { catId: 't05', day: '2026-11-24', type: 'taller', time: '09:00 – 12:00 hrs', place: 'Laboratorio 4', title: 'Fundamentos de DFMA para la innovación', speaker: 'Dr. Eduardo Alvarado Santos' },
    { catId: 't06', day: '2026-11-24', type: 'taller', time: '09:00 – 12:00 hrs', place: 'Laboratorio 6', title: 'Inkscape - diseño Gráfico Vectorial', speaker: 'M.T.I. Ricardo Luna Santos' },
    { catId: 't07', day: '2026-11-24', type: 'taller', time: '12:00 – 15:00 hrs', place: 'Laboratorio 6', title: 'Anatomía de una idea: Un recorrido por el proceso creativo de la ilustración', speaker: 'Lic. Fernanda Flores Negrete' },
    { catId: 't08', day: '2026-11-24', type: 'taller', time: '13:00 – 17:00 hrs', place: 'Laboratorio de idiomas', title: 'Programar es lo fácil, lo difícil es entender qué quiere el cliente', speaker: 'Ing. Daniel Abinadab Arista Romero' },
    { catId: 't09', day: '2026-11-24', type: 'taller', time: '13:00 – 17:00 hrs', place: 'Laboratorio 1', title: 'Evitando el desvelo: Armando tu infraestructura segura y disponible', speaker: 'Ing. Iván Ernesto López Flores' },
    { catId: 't10', day: '2026-11-24', type: 'taller', time: '13:00 – 17:00 hrs', place: 'Laboratorio 3', title: 'Error 500: tic, tac, $$', speaker: 'Ing. Noé Aguilar Farias' },
    { catId: 't11', day: '2026-11-24', type: 'taller', time: '13:00 – 17:00 hrs', place: 'Laboratorio 4', title: 'De Junior a Arquitecto de Software', speaker: 'Ing. Luis Alejandro Gómez Santillán' },

    // Miércoles 25 de noviembre
    { catId: 'w01', day: '2026-11-25', type: 'conferencia', time: '09:00 – 09:50 hrs', place: 'Centro Cultural Xicotepec', title: 'Análisis de la marcha humana basado en inteligencia artificial y ambientes virtuales', speaker: 'Dr. Juan Carlos González Islas' },
    { catId: 'w02', day: '2026-11-25', type: 'conferencia', time: '09:50 – 10:40 hrs', place: 'Centro Cultural Xicotepec', title: 'Estado Actual de la Inteligencia Artificial', speaker: 'Dr. Felix Agustín Castro Espinoza' },
    { catId: 'w03', day: '2026-11-25', type: 'conferencia', time: '10:40 – 11:30 hrs', place: 'Centro Cultural Xicotepec', title: 'Conectar, proteger y evolucionar: seguridad informática en la era de la inteligencia artificial', speaker: 'Ing. Sergio Cruz Molina' },
    { catId: 'w04', day: '2026-11-25', type: 'conferencia', time: '12:00 – 12:50 hrs', place: 'Centro Cultural Xicotepec', title: 'Machine Learning: aplicaciones en la salud', speaker: 'Dra. Abril Valeria Uriarte Arcia' },
    { catId: 'w05', day: '2026-11-25', type: 'conferencia', time: '12:50 – 13:40 hrs', place: 'Centro Cultural Xicotepec', title: 'La transición hacia el diagnóstico Médico Aumentado por IA', speaker: 'Dr. Antonio Alarcón Paredes' },
    { catId: 'w06', day: '2026-11-25', type: 'conferencia', time: '13:40 – 14:30 hrs', place: 'Centro Cultural Xicotepec', title: 'Descifrando el sueño: El impacto de la Inteligencia Artificial en la Apnea Obstructiva', speaker: 'Dr. Elías Jesús Ventura Molina' },

    // Jueves 26 de noviembre
    { catId: 'j01', day: '2026-11-26', type: 'taller', time: '07:00 – 11:00 hrs', place: 'Laboratorio 3', title: 'Conociendo BigQuery y SQL en la nube', speaker: 'Ing. Ángel Iván Pérez Morales' },
    { catId: 'j02', day: '2026-11-26', type: 'taller', time: '08:00 – 10:00 hrs', place: 'Laboratorio 1', title: 'Ingeniería de Prompts y LLMs: Integración de Modelos de Lenguaje Avanzados en Aplicaciones con Python I', speaker: 'M.C.I.C. Alan Carlos Curiel Consuelos; M.C.C. Antonello Garibaldi Rodríguez; D.C.C. Emmanuel Alejandro Ruiz Fonseca' },
    { catId: 'j03', day: '2026-11-26', type: 'magistral', time: '09:00 hrs', place: 'Cancha techada', title: 'Construyendo tu ventaja desde cero', speaker: 'Adolfo Lazzari' },
    { catId: 'j04', day: '2026-11-26', type: 'taller', time: '08:00 – 10:00 hrs', place: 'Laboratorio 2', title: 'De los Datos a la Predicción: Construcción de Modelos de Machine Learning con Scikit-Learn I', speaker: 'D.C.C. Gerardo Acevedo Sánchez; D.C.C. Rodolfo Salgado Rivera; Dr. Cornelio Yáñez Márquez' },
    { catId: 'j05', day: '2026-11-26', type: 'taller', time: '11:00 – 13:00 hrs', place: 'Laboratorio 1', title: 'Ingeniería de Prompts y LLMs: Integración de Modelos de Lenguaje Avanzados en Aplicaciones con Python II', speaker: 'M.C.I.C. Alan Carlos Curiel Consuelos; M.C.C. Antonello Garibaldi Rodríguez; D.C.C. Emmanuel Alejandro Ruiz Fonseca' },
    { catId: 'j06', day: '2026-11-26', type: 'taller', time: '11:00 – 13:00 hrs', place: 'Laboratorio 2', title: 'De los Datos a la Predicción: Construcción de Modelos de Machine Learning con Scikit-Learn II', speaker: 'D.C.C. Gerardo Acevedo Sánchez; D.C.C. Rodolfo Salgado Rivera; Dr. Cornelio Yáñez Márquez' },
    { catId: 'j07', day: '2026-11-26', type: 'taller', time: '13:00 – 17:00 hrs', place: 'Laboratorio 2', title: 'Pensamiento Computacional Práctico: Decisiones, Bucles y Modularidad', speaker: 'M.T.I. Cupertino Luna Trejo' },
    { catId: 'j08', day: '2026-11-26', type: 'taller', time: '13:00 – 16:00 hrs', place: 'Laboratorio 6', title: 'Del Concepto al Prototipo: Diseño UI/UX Ágil con Inteligencia Artificial', speaker: 'Ing. Arantxa Pérez Castillo' },
    { catId: 'j09', day: '2026-11-26', type: 'taller', time: '14:00 – 18:00 hrs', place: 'Laboratorio 1', title: 'Houston, tenemos un bug: pruebas automatizadas y observabilidad en una app real, caso de uso OrbitaKids', speaker: 'Ing. René Jesús Nochebuena Guerrero' },

    // Viernes 27 de noviembre
    { catId: 'v01', day: '2026-11-27', type: 'magistral', time: '09:00 – 10:30 hrs', place: 'Cancha techada', title: 'Si todo está saliendo bien, algo estás haciendo mal', speaker: 'Rafa Carbajal' },
    { catId: 'v02', day: '2026-11-27', type: 'demostracion', time: '09:00 hrs', place: 'Cancha techada', title: '6.ª Demostración de Proyectos Integradores 2026', speaker: 'Área de Tecnologías de la Información' },
    { catId: 'v03', day: '2026-11-27', type: 'magistral', time: '10:30 – 11:00 hrs', place: 'Cancha techada', title: 'Conferencia magistral: superación personal y trayectoria olímpica', speaker: 'Duilio Jared Carrillo González' },
    { catId: 'v04', day: '2026-11-27', type: 'magistral', time: '11:00 – 11:30 hrs', place: 'Cancha techada', title: '¿IA-tú sabes?', speaker: 'L.S.C.A. Raúl Eduardo Gonzalez Argote' },
    { catId: 'v05', day: '2026-11-27', type: 'magistral', time: '11:30 – 12:00 hrs', place: 'Cancha techada', title: 'Copilotos en el Aula: Código, Algoritmos y el Futuro de la Educación con IA', speaker: 'Ing. Fernando Alberto Aguilar Cano' },
    { catId: 'v06', day: '2026-11-27', type: 'magistral', time: '12:45 – 13:30 hrs', place: 'Cancha techada', title: '¿De qué escuela vienes?', speaker: 'I.T.I.C. Rodolfo J. Cuevas Cabrera' },
    { catId: 'v07', day: '2026-11-27', type: 'magistral', time: '13:30 – 14:15 hrs', place: 'Cancha techada', title: 'Del Código al Dato: Construyendo la Tecnología del Futuro', speaker: 'Ing. Uriel Arturo Leal Romero' },
    { catId: 'v08', day: '2026-11-27', type: 'magistral', time: '14:15 – 15:00 hrs', place: 'Cancha techada', title: 'Más Allá del Producto: Personas, Procesos e Innovación', speaker: 'I.T.I.C. Edith Calva Pacheco' },
    { catId: 'v09', day: '2026-11-27', type: 'magistral', time: '15:00 – 15:45 hrs', place: 'Cancha techada', title: 'Ecosistemas Digitales', speaker: 'M.B.A. Perla Salcedo Sánchez' }
  ];

  // Bitácora base enriquecida con el perfil de app.js y las 11 reflexiones reales de script.js
  const DEFAULT_DATA = {
    isDemo: true,
    profile: {
      name: 'Carlos Eduardo Antonio Alvarez',
      meta: 'T.S.U. en Desarrollo de Software Multiplataforma · Matrícula 250850',
      focus: 'Desarrollo de Software Multiplataforma e IA',
      goal: 'Desarrollar mis conocimientos y habilidades, utilizar la inteligencia artificial con responsabilidad y, junto con mis amigos, explorar una idea de emprendimiento que resuelva una necesidad real. Quiero confiar en mi potencial, sentirme orgulloso de mis orígenes y perseverar ante los obstáculos (Durante mi formación y los próximos proyectos).'
    },
    events: [
      {
        id: 'ev-m01',
        catId: 'm01',
        day: '2026-11-23',
        type: 'conferencia',
        time: '09:00 – 10:00 hrs',
        place: 'Virtual',
        title: 'De las Palabras a la Inteligencia Artificial: PLN en Español',
        speaker: 'Dr. Víctor Giovanni Morales Trujillo',
        learned: 'La conferencia me permitió conocer cómo el lenguaje puede interpretarse de distintas maneras según el contexto. Comprendí que para entender un mensaje no basta con conocer el significado literal de las palabras; también importa la intención de quien habla y la situación en la que se comunica.',
        liked: 'El análisis pragmático, la intención del hablante y el ejemplo de la pregunta «¿Puedes abrir la ventana?», cuyo sentido puede ser una petición y no solamente una pregunta sobre la capacidad de hacerlo.',
        action: 'Prestar más atención al contexto y a la intención de los mensajes cuando me comunique y seguir aprendiendo cómo el procesamiento del lenguaje natural permite que las computadoras trabajen con el español.'
      },
      {
        id: 'ev-m02',
        catId: 'm02',
        day: '2026-11-23',
        type: 'conferencia',
        time: '10:00 – 11:00 hrs',
        place: 'Virtual',
        title: 'Innovación digital con Inteligencia Artificial responsable e inclusiva: sesgos algorítmicos, transparencia y representación equitativa',
        speaker: 'Dra. Yenny Villuendas-Rey',
        learned: 'Fue la conferencia que más llamó mi atención del lunes porque me hizo reflexionar sobre la importancia de utilizar la inteligencia artificial con responsabilidad. Comprendí que debemos conocer nuestros derechos y responsabilidades y tomar en cuenta la equidad, la seguridad, la transparencia y la inclusión. También entendí que la IA no puede hacer todo por nosotros: debe apoyarnos, pero nosotros tenemos que pensar, aprender y aportar nuestro propio esfuerzo.',
        liked: 'Los sesgos algorítmicos, como Social Bias y Socio-Technical Bias, además de los derechos, la equidad, la transparencia, la seguridad, la responsabilidad y la inclusión.',
        action: 'Utilizar la IA de manera responsable, cuidar la información que comparto, verificar sus resultados y aprovecharla como apoyo sin depender completamente de ella.'
      },
      {
        id: 'ev-m03',
        catId: 'm03',
        day: '2026-11-23',
        type: 'conferencia',
        time: '11:00 – 12:00 hrs',
        place: 'Virtual',
        title: 'No se acabó el futuro: cómo trabajar con IA, LLMs y agentes sin quedarte atrás',
        speaker: 'Mtra. Erika Vilches González',
        learned: 'Me pareció interesante conocer la experiencia de la ponente en Microsoft y su explicación sobre cómo trabajar en armonía con modelos de lenguaje y agentes. Me llamó la atención la idea de Second Brain: conservar nuestros apuntes y conocimientos fuera del chat, en una carpeta propia que distintas herramientas de IA puedan consultar y ayudar a organizar. Esto me hizo pensar en la importancia de no perder lo que aprendemos en cada conversación.',
        liked: 'La idea de Second Brain y la posibilidad de guardar apuntes fuera del chat para que puedan mantenerse organizados y ser consultados por distintas herramientas de IA.',
        action: 'Organizar mis apuntes y aprendizajes en un espacio propio, de manera que pueda consultarlos y actualizarlos cuando trabaje con diferentes herramientas de inteligencia artificial.'
      },
      {
        id: 'ev-t03',
        catId: 't03',
        day: '2026-11-24',
        type: 'taller',
        time: '09:00 – 12:00 hrs',
        place: 'Laboratorio 2',
        title: 'Uso de GitHub para control de versiones y manejo de código',
        speaker: 'I.T.I.C. Luis Alberto Flores Velázquez',
        learned: 'Aunque ya había trabajado anteriormente con GitHub, este taller me ayudó a comprender mejor sus herramientas y comandos, así como la diferencia entre Git y GitHub. La práctica me permitió darme cuenta de que trabajar en equipo es positivo porque podemos colaborar y aportar a un mismo proyecto, pero también debemos ser cuidadosos al realizar modificaciones, ya que pueden surgir errores o conflictos cuando varias personas trabajan en un mismo repositorio.',
        liked: 'La diferencia entre Git y GitHub; clonar repositorios, crear repositorios y ramas, recuperar cambios y reconocer los errores que pueden aparecer durante el trabajo colaborativo. En la práctica cada participante creó una rama y realizó una modificación.',
        action: 'Seguir practicando Git y GitHub, utilizar ramas para organizar mis cambios y revisar cuidadosamente las modificaciones antes de integrarlas al trabajo del equipo.'
      },
      {
        id: 'ev-w01',
        catId: 'w01',
        day: '2026-11-25',
        type: 'conferencia',
        time: '09:00 – 09:50 hrs',
        place: 'Centro Cultural Xicotepec',
        title: 'Análisis de la marcha humana basado en inteligencia artificial y ambientes virtuales',
        speaker: 'Dr. Juan Carlos González Islas',
        learned: 'Esta conferencia me permitió conocer una aplicación de la inteligencia artificial en el análisis de la marcha humana. Aprendí que mediante el registro y el estudio de los movimientos se pueden identificar patrones de marcha normales o anormales y apoyar el análisis relacionado con algunas enfermedades. También conocí que estos movimientos pueden estudiarse con visión por computadora e imágenes en dos y tres dimensiones.',
        liked: 'Gait Analysis for Diseases Diagnosis, Abnormal Gaits, Antalgic Gait, visión por computadora y el análisis cinemático tridimensional de las extremidades inferiores mediante un modelo de siete grados de libertad: pelvis (2), cadera (3), rodilla (1) y tobillo (1).',
        action: 'Investigar más sobre las aplicaciones de la inteligencia artificial y la visión por computadora en otras áreas, especialmente en soluciones tecnológicas que puedan apoyar el análisis y la atención de problemas reales.'
      },
      {
        id: 'ev-w02',
        catId: 'w02',
        day: '2026-11-25',
        type: 'conferencia',
        time: '09:50 – 10:40 hrs',
        place: 'Centro Cultural Xicotepec',
        title: 'Estado Actual de la Inteligencia Artificial',
        speaker: 'Dr. Felix Agustín Castro Espinoza',
        learned: 'Fue la conferencia que más llamó mi atención del miércoles porque me ayudó a comprender mejor el estado actual de la inteligencia artificial. Me sorprendió la cantidad de inversión privada mundial que recibió la IA generativa durante 2024. También me pareció importante la idea de que la inteligencia artificial no es una varita mágica que resolverá todos los problemas: debemos conocer sus capacidades y limitaciones y aprender a utilizarla de manera crítica.',
        liked: 'Las definiciones de inteligencia artificial, la cifra de 33.9 mil millones de dólares de inversión privada mundial en IA generativa durante 2024 y la reflexión de que adoptar IA no significa automáticamente aumentar la productividad ni utilizarla de manera efectiva.',
        action: 'Mantenerme actualizado sobre los avances de la IA y evaluar cuándo realmente aporta valor a mis estudios y proyectos, sin asumir que resolverá cualquier problema por sí sola.'
      },
      {
        id: 'ev-w03',
        catId: 'w03',
        day: '2026-11-25',
        type: 'conferencia',
        time: '10:40 – 11:30 hrs',
        place: 'Centro Cultural Xicotepec',
        title: 'Conectar, proteger y evolucionar: seguridad informática en la era de la inteligencia artificial',
        speaker: 'Ing. Sergio Cruz Molina',
        learned: 'Esta conferencia me permitió reflexionar sobre la relación entre la evolución de la inteligencia artificial y la seguridad informática. Comprendí que, conforme evolucionan las herramientas tecnológicas y reciben información e instrucciones, también es importante prestar atención a la protección de los datos y a la seguridad con la que las utilizamos.',
        liked: 'La evolución de la inteligencia artificial, sus primeros antecedentes y la importancia de proteger la información al utilizar herramientas y servicios tecnológicos.',
        action: 'Tener más cuidado con la información que comparto en plataformas digitales y considerar la seguridad y la protección de datos desde el desarrollo de mis proyectos.'
      },
      {
        id: 'ev-j03',
        catId: 'j03',
        day: '2026-11-26',
        type: 'magistral',
        time: '09:00 hrs',
        place: 'Cancha techada',
        title: 'Construyendo tu ventaja desde cero',
        speaker: 'Adolfo Lazzari',
        learned: 'Esta ponencia me motivó a considerar la posibilidad de iniciar un emprendimiento con mis amigos. Aprendí que para comenzar no es necesario invertir demasiado desde el principio, sino observar nuestro entorno, identificar una necesidad, investigar cómo resolverla, validar la idea, crear una primera versión, conseguir clientes y mejorar a partir de sus comentarios. También conocí herramientas de IA que pueden ayudarnos a crear valor y la importancia de saber darles instrucciones claras.',
        liked: 'Los seis pasos para emprender: observar, investigar, validar, ejecutar, vender y mejorar. También me interesaron las herramientas ChatGPT, Nano Banana, Higgsfield, ElevenLabs y Manychat, así como la manera de pedir resultados a la IA.',
        action: 'Platicar con mis amigos para identificar una necesidad que podamos resolver, validar una idea de emprendimiento y desarrollar una primera versión sencilla antes de realizar una inversión grande.'
      },
      {
        id: 'ev-v03',
        catId: 'v03',
        day: '2026-11-27',
        type: 'magistral',
        time: '10:30 – 11:00 hrs',
        place: 'Cancha techada',
        title: 'Conferencia magistral: superación personal y trayectoria olímpica',
        speaker: 'Duilio Jared Carrillo González',
        learned: 'Me gustó escuchar la experiencia del atleta y conocer los obstáculos personales que tuvo que superar para salir adelante y llegar a representar a México en los Juegos Olímpicos. Su historia me dejó la enseñanza de que las dificultades no deben hacer que abandonemos nuestros objetivos. También me llamó la atención su deseo de ser una mejor figura paterna para su hija.',
        liked: 'Su trayectoria como atleta, la superación de situaciones personales difíciles, su participación en los Juegos Olímpicos representando a México y la reflexión que compartió sobre la paternidad.',
        action: 'Mantenerme firme ante las dificultades, recordar mis objetivos y trabajar con constancia para alcanzar mis metas personales y profesionales.'
      },
      {
        id: 'ev-v05',
        catId: 'v05',
        day: '2026-11-27',
        type: 'magistral',
        time: '11:30 – 12:00 hrs',
        place: 'Cancha techada',
        title: 'Copilotos en el Aula: Código, Algoritmos y el Futuro de la Educación con IA',
        speaker: 'Ing. Fernando Alberto Aguilar Cano',
        learned: 'Esta conferencia me gustó porque explicó que la inteligencia artificial puede ser una herramienta de apoyo en la educación y en el trabajo, pero debemos comprender lo que le pedimos y ser capaces de explicar lo que realizamos con su ayuda. Me hizo reflexionar sobre que entregar algo hecho con IA sin entenderlo puede perjudicarnos, porque después no podremos resolver problemas ni demostrar nuestros conocimientos.',
        liked: 'La experiencia del ponente con alumnos que utilizaron IA sin poder explicar su propio trabajo y la importancia de comprender el código, los algoritmos y los resultados que obtenemos con estas herramientas.',
        action: 'Usar la IA para apoyarme en mis tareas y proyectos, pero estudiar y comprobar cada resultado para poder explicar con mis propias palabras lo que hice y cómo funciona.'
      },
      {
        id: 'ev-v06',
        catId: 'v06',
        day: '2026-11-27',
        type: 'magistral',
        time: '12:45 – 13:30 hrs',
        place: 'Cancha techada',
        title: '¿De qué escuela vienes?',
        speaker: 'I.T.I.C. Rodolfo J. Cuevas Cabrera',
        learned: 'Fue la conferencia que más me impactó del viernes. La historia del ponente me hizo reflexionar sobre el potencial que cada persona tiene y sobre cómo debemos superar los obstáculos que aparecen en nuestro camino. Aprendí que nunca debemos avergonzarnos de nuestros orígenes ni de la escuela de la que venimos; al contrario, debemos sentirnos orgullosos y confiar en lo que podemos llegar a lograr. Su mensaje de que veía potencial en nosotros fue muy motivador.',
        liked: 'Su experiencia como estudiante de la Universidad Tecnológica de Xicotepec de Juárez, las dificultades que enfrentó, las personas que confiaron en su potencial y el mensaje de motivación que compartió con los estudiantes.',
        action: 'Confiar más en mis capacidades, sentirme orgulloso de mis orígenes, aprovechar las oportunidades de aprendizaje y no rendirme cuando encuentre dificultades.'
      }
    ]
  };

  let state = loadState();
  let selectedDay = 'all';
  let selectedType = 'all';
  let allCollapsed = false;
  let toastTimer = null;

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (e) {}
    return structuredClone(DEFAULT_DATA);
  }

  function saveState(markCustom = true) {
    if (markCustom) state.isDemo = false;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
    renderAll();
  }

  function showToast(msg) {
    const el = document.getElementById('toast');
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => { el.hidden = true; }, 3200);
  }

  function getInitials(name) {
    return name.trim().split(/\s+/).slice(0, 2).map(w => w[0]?.toUpperCase() || '').join('') || 'NX';
  }

  function escapeHtml(str = '') {
    return str.replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
  }

  function renderProfile() {
    const { name, meta, focus, goal } = state.profile;
    document.getElementById('avatarInitials').textContent = getInitials(name);
    document.getElementById('studentName').textContent = name;
    document.getElementById('studentMeta').textContent = meta;
    document.getElementById('focusArea').textContent = focus;
    document.getElementById('goalQuote').textContent = `“${goal.replace(/^[“"]|[”"]$/g, '')}”`;

    const badge = document.getElementById('modeBadge');
    if (state.isDemo) {
      badge.textContent = 'EJEMPLO SIMULADO';
      badge.style.background = 'rgba(6,182,212,.14)';
      badge.style.color = '#67e8f9';
      badge.style.borderColor = 'rgba(6,182,212,.4)';
    } else {
      badge.textContent = 'BITÁCORA PERSONAL';
      badge.style.background = 'rgba(79,70,229,.25)';
      badge.style.color = '#c7d2fe';
      badge.style.borderColor = 'rgba(129,140,248,.45)';
    }
  }

  function renderStats() {
    const total = state.events.length;
    const daysCount = new Set(state.events.map(e => e.day)).size;
    const completeCount = state.events.filter(e => e.learned.trim() && e.liked.trim() && e.action.trim()).length;

    document.getElementById('statTotal').textContent = total;
    document.getElementById('statDays').textContent = daysCount;
    document.getElementById('statDone').textContent = completeCount;
  }

  function renderDayFilters() {
    const container = document.getElementById('dayFilters');
    const counts = { all: state.events.length };
    DAYS.forEach(d => { counts[d.id] = 0; });
    state.events.forEach(e => { if (counts[e.day] !== undefined) counts[e.day]++; });

    const buttons = [
      { id: 'all', label: 'Toda la ruta', count: counts.all },
      ...DAYS.map(d => ({ id: d.id, label: d.short, count: counts[d.id] }))
    ];

    container.innerHTML = buttons.map(b => `
      <button type="button" class="daybtn ${selectedDay === b.id ? 'selected' : ''}" data-day="${b.id}">
        <span>${b.label}</span>
        <span class="count">${b.count}</span>
      </button>
    `).join('');

    container.querySelectorAll('.daybtn').forEach(btn => {
      btn.addEventListener('click', () => {
        selectedDay = btn.dataset.day;
        renderDayFilters();
        renderTimeline();
      });
    });
  }

  function renderTimeline() {
    const container = document.getElementById('timeline');
    const filtered = state.events.filter(ev => {
      const matchDay = selectedDay === 'all' || ev.day === selectedDay;
      const matchType = selectedType === 'all' || ev.type === selectedType;
      return matchDay && matchType;
    });

    if (!filtered.length) {
      container.innerHTML = `
        <div class="empty">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="3" y="4" width="18" height="18" rx="3"/><path d="M16 2v4M8 2v4M3 10h18"/></svg>
          <h3>Sin actividades en esta vista</h3>
          <p>No hay conferencias o talleres registrados con los filtros actuales. Agrega una sesión desde el programa oficial o crea una entrada libre.</p>
          <button type="button" class="btn soft" id="emptyAddBtn">+ Explorar programa oficial</button>
        </div>
      `;
      document.getElementById('emptyAddBtn')?.addEventListener('click', openCatalogModal);
      return;
    }

    const grouped = DAYS.map(day => ({
      ...day,
      items: filtered
        .filter(ev => ev.day === day.id)
        .sort((a, b) => (a.time || '').localeCompare(b.time || ''))
    })).filter(g => g.items.length > 0);

    container.innerHTML = grouped.map(group => `
      <div class="daygroup">
        <div class="daylabel">
          <strong>${group.label}</strong>
          <span class="separator"></span>
          <em>${group.tag}</em>
        </div>
        ${group.items.map(ev => {
          const isComplete = ev.learned.trim() && ev.liked.trim() && ev.action.trim();
          return `
            <article class="eventcard ${allCollapsed ? 'collapsed' : ''}" data-id="${ev.id}">
              <div class="eventhead">
                <div>
                  <div class="metadata">
                    <span class="typepill ${ev.type}">${TYPE_LABELS[ev.type] || 'Actividad'}</span>
                    ${ev.time ? `<span class="timepill">◷ ${escapeHtml(ev.time)}</span>` : ''}
                    ${ev.place ? `<span class="timepill">${escapeHtml(ev.place)}</span>` : ''}
                  </div>
                  <h3 class="eventtitle">${escapeHtml(ev.title)}</h3>
                  <div class="presenter">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
                    <span>Ponente: <b>${escapeHtml(ev.speaker || 'Por confirmar')}</b></span>
                  </div>
                </div>
                <div class="eventaction">
                  <button type="button" class="iconbtn" data-action="edit" data-id="${ev.id}" title="Editar reflexión" aria-label="Editar reflexión">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>
                  </button>
                  <button type="button" class="iconbtn" data-action="toggle" data-id="${ev.id}" title="Mostrar u ocultar reflexión" aria-label="Mostrar u ocultar reflexión">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
                  </button>
                </div>
              </div>
              <div class="refl">
                <div class="reflcell">
                  <div class="refltag">01 / Lo que aprendí</div>
                  <div class="refltext">${escapeHtml(ev.learned || 'Sin notas registradas aún.')}</div>
                </div>
                <div class="reflcell">
                  <div class="refltag">02 / Lo que más me interesó</div>
                  <div class="refltext">${escapeHtml(ev.liked || 'Sin notas registradas aún.')}</div>
                </div>
                <div class="reflcell">
                  <div class="refltag">03 / Lo que haré después</div>
                  <div class="refltext">${escapeHtml(ev.action || 'Sin compromiso definido aún.')}</div>
                </div>
              </div>
              <div class="cardfooter">
                <small>${isComplete ? '● Reflexión completa' : '○ Pendiente de completar reflexiones'}</small>
                <div class="cardlinks">
                  <button type="button" class="linkbtn" data-action="edit" data-id="${ev.id}">Editar notas</button>
                  <button type="button" class="linkbtn remove" data-action="delete" data-id="${ev.id}">Quitar</button>
                </div>
              </div>
            </article>
          `;
        }).join('')}
      </div>
    `).join('');

    container.querySelectorAll('[data-action]').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const action = btn.dataset.action;
        if (action === 'edit') openEventModal(id);
        if (action === 'toggle') {
          btn.closest('.eventcard')?.classList.toggle('collapsed');
        }
        if (action === 'delete') {
          state.events = state.events.filter(e => e.id !== id);
          saveState(true);
          showToast('Actividad eliminada de tu ruta.');
        }
      });
    });
  }

  function renderAll() {
    renderProfile();
    renderStats();
    renderDayFilters();
    renderTimeline();
  }

  // Modales
  function openModal(id) {
    document.getElementById(id).hidden = false;
  }

  function closeModal(id) {
    document.getElementById(id).hidden = true;
  }

  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => closeModal(btn.dataset.close));
  });

  document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', e => {
      if (e.target === modal) modal.hidden = true;
    });
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal:not([hidden])').forEach(m => { m.hidden = true; });
    }
  });

  // Modal: Evento libre o edición
  function openEventModal(eventId = null) {
    const form = document.getElementById('eventForm');
    form.reset();
    if (eventId) {
      const ev = state.events.find(e => e.id === eventId);
      if (!ev) return;
      document.getElementById('eventModalKicker').textContent = 'Edición de bitácora';
      document.getElementById('eventModalTitle').textContent = 'Editar actividad y reflexión';
      document.getElementById('evId').value = ev.id;
      document.getElementById('evTitle').value = ev.title;
      document.getElementById('evDay').value = ev.day;
      document.getElementById('evType').value = ev.type;
      document.getElementById('evTime').value = ev.time || '';
      document.getElementById('evSpeaker').value = ev.speaker || '';
      document.getElementById('evLearned').value = ev.learned || '';
      document.getElementById('evLiked').value = ev.liked || '';
      document.getElementById('evAction').value = ev.action || '';
    } else {
      document.getElementById('eventModalKicker').textContent = 'Nueva entrada';
      document.getElementById('eventModalTitle').textContent = 'Registrar actividad libre';
      document.getElementById('evId').value = '';
      if (selectedDay !== 'all') document.getElementById('evDay').value = selectedDay;
    }
    openModal('eventModal');
    document.getElementById('evTitle').focus();
  }

  document.getElementById('eventForm').addEventListener('submit', e => {
    e.preventDefault();
    const id = document.getElementById('evId').value;
    const payload = {
      title: document.getElementById('evTitle').value.trim(),
      day: document.getElementById('evDay').value,
      type: document.getElementById('evType').value,
      time: document.getElementById('evTime').value.trim(),
      speaker: document.getElementById('evSpeaker').value.trim(),
      learned: document.getElementById('evLearned').value.trim(),
      liked: document.getElementById('evLiked').value.trim(),
      action: document.getElementById('evAction').value.trim()
    };

    if (id) {
      const idx = state.events.findIndex(item => item.id === id);
      if (idx !== -1) state.events[idx] = { ...state.events[idx], ...payload };
      showToast('Reflexión actualizada.');
    } else {
      state.events.push({ id: 'ev-' + Date.now(), ...payload });
      showToast('Actividad agregada a tu línea de tiempo.');
    }
    closeModal('eventModal');
    saveState(true);
  });

  // Modal: Catálogo
  function renderCatalog() {
    const query = document.getElementById('catalogSearch').value.toLowerCase().trim();
    const dayFilter = document.getElementById('catalogDayFilter').value;
    const addedCatIds = new Set(state.events.map(e => e.catId).filter(Boolean));

    const items = CATALOG.filter(item => {
      const matchDay = dayFilter === 'all' || item.day === dayFilter;
      const matchQuery = !query ||
        item.title.toLowerCase().includes(query) ||
        item.speaker.toLowerCase().includes(query) ||
        (item.place && item.place.toLowerCase().includes(query));
      return matchDay && matchQuery;
    });

    const list = document.getElementById('catalogList');
    if (!items.length) {
      list.innerHTML = '<p style="text-align:center;color:#64748b;padding:24px 0;font-size:12px;">No se encontraron actividades con ese criterio.</p>';
      return;
    }

    list.innerHTML = items.map(item => {
      const isAdded = addedCatIds.has(item.catId);
      const dayObj = DAYS.find(d => d.id === item.day);
      return `
        <div class="catalogitem">
          <div>
            <div class="metadata">
              <span class="typepill ${item.type}">${TYPE_LABELS[item.type]}</span>
              <span class="timepill">${dayObj ? dayObj.short : ''} · ${item.time}</span>
              ${item.place ? `<span class="timepill">${escapeHtml(item.place)}</span>` : ''}
            </div>
            <h3>${escapeHtml(item.title)}</h3>
            <p>${escapeHtml(item.speaker)}</p>
          </div>
          <button type="button" class="btn sm ${isAdded ? 'light' : 'soft'}" data-cat="${item.catId}" ${isAdded ? 'disabled' : ''}>
            ${isAdded ? '✓ En tu ruta' : '+ Agregar'}
          </button>
        </div>
      `;
    }).join('');

    list.querySelectorAll('[data-cat]').forEach(btn => {
      btn.addEventListener('click', () => {
        const catItem = CATALOG.find(c => c.catId === btn.dataset.cat);
        if (!catItem) return;
        state.events.push({
          id: 'ev-' + Date.now() + Math.random().toString(16).slice(2, 6),
          catId: catItem.catId,
          day: catItem.day,
          type: catItem.type,
          time: catItem.time,
          place: catItem.place || '',
          title: catItem.title,
          speaker: catItem.speaker,
          learned: '',
          liked: '',
          action: ''
        });
        saveState(true);
        renderCatalog();
        showToast('Actividad añadida. Haz clic en "Editar notas" para escribir tu reflexión.');
      });
    });
  }

  function openCatalogModal() {
    document.getElementById('catalogSearch').value = '';
    document.getElementById('catalogDayFilter').value = selectedDay;
    renderCatalog();
    openModal('catalogModal');
  }

  document.getElementById('catalogSearch').addEventListener('input', renderCatalog);
  document.getElementById('catalogDayFilter').addEventListener('change', renderCatalog);

  // Modal: Perfil
  document.getElementById('editProfileBtn').addEventListener('click', () => {
    document.getElementById('profName').value = state.profile.name;
    document.getElementById('profMeta').value = state.profile.meta;
    document.getElementById('profFocus').value = state.profile.focus;
    document.getElementById('profGoal').value = state.profile.goal;
    openModal('profileModal');
  });

  document.getElementById('profileForm').addEventListener('submit', e => {
    e.preventDefault();
    state.profile = {
      name: document.getElementById('profName').value.trim(),
      meta: document.getElementById('profMeta').value.trim(),
      focus: document.getElementById('profFocus').value.trim(),
      goal: document.getElementById('profGoal').value.trim()
    };
    closeModal('profileModal');
    saveState(true);
    showToast('Perfil y compromiso actualizados.');
  });

  // Controles generales
  document.getElementById('typeFilter').addEventListener('change', e => {
    selectedType = e.target.value;
    renderTimeline();
  });

  document.getElementById('toggleAllBtn').addEventListener('click', e => {
    allCollapsed = !allCollapsed;
    e.target.textContent = allCollapsed ? 'Expandir reflexiones' : 'Colapsar reflexiones';
    renderTimeline();
  });

  document.getElementById('openCatalogBtn').addEventListener('click', openCatalogModal);
  document.getElementById('openCustomBtn').addEventListener('click', () => openEventModal(null));

  document.getElementById('resetTop').addEventListener('click', () => {
    if (confirm('¿Restaurar los datos de ejemplo originales? Se reemplazarán tus cambios actuales.')) {
      state = structuredClone(DEFAULT_DATA);
      selectedDay = 'all';
      selectedType = 'all';
      document.getElementById('typeFilter').value = 'all';
      localStorage.removeItem(STORAGE_KEY);
      renderAll();
      showToast('Ejemplo restaurado.');
    }
  });

  renderAll();
})();