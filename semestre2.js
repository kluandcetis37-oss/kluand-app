// semestre2.js - Inglés II (DGETI - CETIs 37)
// These Are a Few of My Favorite Things — Propósitos Formativos 1 a 8

(function () {
  function completar20(items) {
    const out = [];
    for (let i = 0; i < 20; i++) {
      const src = items[i % items.length];
      out.push({
        pregunta: src.pregunta,
        opciones: [...src.opciones],
        correcta: src.correcta,
        porqueError: src.porqueError
      });
    }
    return out;
  }

  function crearContenido({
    id,
    titulo,
    resumenCorto,
    subcontenidos,
    explicacion,
    tablas,
    ejemplos,
    ejerciciosBase,
    resumenUnidad,
    puntosClave
  }) {
    return {
      id,
      titulo,
      resumenCorto,
      subcontenidos,
      explicacion,
      tablas,
      ejemplos,
      ejercicios: completar20(ejerciciosBase),
      resumenUnidad,
      puntosClave
    };
  }

  window.KluandSemestre2 = {
    titulo: "Semestre 2 · Inglés II — These Are a Few of My Favorite Things",

    propositos: [
      {
        id: "s2_p1",
        num: 1,
        icono: "🌅",
        titulo: "Propósito 1: Describe rutinas diarias y actividades cotidianas en casa, la escuela o la comunidad",
        descripcion: "Presente simple afirmativo, adverbios de frecuencia, verbos en tercera persona (he/she), rutinas diarias, actividades escolares y del hogar, y expresiones de tiempo y horarios.",
        contenidos: [
          crearContenido({
            id: "s2_p1_c1",
            titulo: "Contenido 1: Presente Simple (Forma Afirmativa)",
            resumenCorto: "Estructura afirmativa del presente simple para hábitos, rutinas y hechos cotidianos.",
            subcontenidos: [
              "Sujeto + verbo en forma base con I, you, we, they",
              "Sujeto + verbo con -s / -es / -ies con he, she, it",
              "Uso en rutinas reales de casa, escuela y comunidad"
            ],
            explicacion:
              "El 'Present Simple' en forma afirmativa se utiliza para hablar de acciones habituales, rutinas diarias, costumbres y verdades generales de tu vida cotidiana.\n\n" +
              "• Con 'I, you, we, they' el verbo principal permanece en forma base ('I read every night', 'We walk to school').\n" +
              "• Con 'he, she, it' el verbo cambia en afirmativa añadiendo '-s', '-es' o '-ies' ('She studies at CETIs 37', 'He washes the car').\n" +
              "• Es el tiempo clave para presentar lo que haces o hacen otras personas de forma regular.",
            tablas: [
              {
                titulo: "Estructura Afirmativa del Presente Simple",
                encabezados: ["Pronombre / Sujeto", "Verbo", "Ejemplo Afirmativo"],
                filas: [
                  ["I / You / We / They", "Forma base", "I study English every afternoon."],
                  ["He / She / It", "Base + -s / -es / -ies", "She walks to school at 6:45 a.m."]
                ]
              }
            ],
            ejemplos: [
              { en: "I wake up at 6:00 a.m. on school days.", es: "Me despierto a las 6:00 a.m. en días de escuela." },
              { en: "She walks to CETIs 37 with her friends.", es: "Ella camina al CETIs 37 con sus amigos." },
              { en: "He washes the dishes after dinner at home.", es: "Él lava los platos después de cenar en casa." },
              { en: "We study English and math every afternoon.", es: "Estudiamos inglés y matemáticas cada tarde." },
              { en: "My mom goes to the market on Saturday mornings.", es: "Mi mamá va al mercado los sábados por la mañana." },
              { en: "He watches videos before going to sleep.", es: "Él ve videos antes de ir a dormir." },
              { en: "They help in the community garden on Sundays.", es: "Ellos ayudan en el huerto comunitario los domingos." },
              { en: "She tidies her bedroom every morning.", es: "Ella ordena su recámara cada mañana." }
            ],
            ejerciciosBase: [
              { pregunta: "She ___ to school at 6:30 a.m.", opciones: ["walks", "walk", "walking"], correcta: 0, porqueError: "Con 'She' en presente simple afirmativo agregamos '-s': 'walks'." },
              { pregunta: "We ___ in the school library on Tuesdays.", opciones: ["read", "reads", "reading"], correcta: 0, porqueError: "Con 'We' el verbo permanece en forma base: 'read'." },
              { pregunta: "I ___ my bed before breakfast.", opciones: ["make", "makes", "making"], correcta: 0, porqueError: "Con 'I' en afirmativo se usa el verbo en forma base: 'make'." },
              { pregunta: "They ___ in the neighborhood clean-up.", opciones: ["help", "helps", "helping"], correcta: 0, porqueError: "Con 'They' el verbo no lleva '-s': 'help'." },
              { pregunta: "My friend ___ breakfast at 7:00 a.m.", opciones: ["has", "have", "having"], correcta: 0, porqueError: "La tercera persona de 'have' es 'has'." }
            ],
            resumenUnidad: "Construiste oraciones afirmativas en presente simple para expresar rutinas y actividades cotidianas.",
            puntosClave: [
              "I / You / We / They llevan verbo base; He / She / It cambian el verbo.",
              "Útil para hábitos diarios en casa, la escuela y la comunidad."
            ]
          }),
          crearContenido({
            id: "s2_p1_c2",
            titulo: "Contenido 2: Adverbios de Frecuencia (always, usually, sometimes, never)",
            resumenCorto: "Indicar qué tan seguido ocurre una rutina usando always, usually, sometimes y never.",
            subcontenidos: [
              "always (100%), usually (alta frecuencia), sometimes (a veces), never (0%)",
              "Colocación antes del verbo principal",
              "Colocación después del verbo to be (am, is, are)"
            ],
            explicacion:
              "Los adverbios de frecuencia indican con qué regularidad realizas una acción o hábito.\n\n" +
              "• 'always' significa siempre y 'never' significa nunca (0% de frecuencia).\n" +
              "• 'usually' y 'sometimes' expresan frecuencias intermedias ('usualmente' y 'a veces').\n" +
              "• Regla de posición: van ANTES del verbo principal ('I always do my homework'), pero DESPUÉS de 'am, is, are' ('She is never late').",
            tablas: [
              {
                titulo: "Frecuencia y Posición del Adverbio",
                encabezados: ["Adverbio", "Frecuencia Aproximada", "Ejemplo"],
                filas: [
                  ["always", "Siempre", "I always check my backpack."],
                  ["usually", "Usualmente", "He usually arrives early."],
                  ["sometimes", "A veces", "We sometimes walk to the park."],
                  ["never", "Nunca", "She is never late for class."]
                ]
              }
            ],
            ejemplos: [
              { en: "I always make my bed before leaving home.", es: "Siempre tiendo mi cama antes de salir de casa." },
              { en: "She usually arrives at school at 6:50 a.m.", es: "Ella usualmente llega a la escuela a las 6:50 a.m." },
              { en: "He sometimes helps his dad in the workshop.", es: "Él a veces ayuda a su papá en el taller." },
              { en: "We never skip breakfast on school days.", es: "Nunca nos saltamos el desayuno en días de escuela." },
              { en: "She is always early for her morning classes.", es: "Ella siempre llega temprano a sus clases de la mañana." },
              { en: "They are sometimes tired after sports practice.", es: "Ellos a veces están cansados después de practicar deportes." },
              { en: "I usually review my notes in the evening.", es: "Usualmente repaso mis apuntes por la tarde-noche." },
              { en: "He is never rude to his classmates.", es: "Él nunca es grosero con sus compañeros." }
            ],
            ejerciciosBase: [
              { pregunta: "I ___ eat breakfast before school.", opciones: ["always", "never is", "at 7:00 always"], correcta: 0, porqueError: "'always' va antes del verbo principal 'eat'." },
              { pregunta: "She ___ late for class.", opciones: ["is never", "never is", "are never"], correcta: 0, porqueError: "Con el verbo 'to be' ('is'), el adverbio va después: 'is never'." },
              { pregunta: "He ___ helps at home on Saturdays.", opciones: ["sometimes", "always is", "never are"], correcta: 0, porqueError: "'sometimes' se coloca antes del verbo 'helps'." },
              { pregunta: "They ___ are quiet in the library.", opciones: ["usually", "usually are", "are usually"], correcta: 2, porqueError: "Con 'are', el adverbio va después: 'are usually'." },
              { pregunta: "I ___ drink coffee at night so I can sleep.", opciones: ["never", "always is", "sometimes am"], correcta: 0, porqueError: "'never' va antes del verbo 'drink' para indicar 0% de frecuencia." }
            ],
            resumenUnidad: "Aplicaste always, usually, sometimes y never respetando su posición según el verbo.",
            puntosClave: [
              "Van antes de verbos de acción ('always eat') y después de 'to be' ('is never').",
              "Ayudan a precisar la frecuencia de tus rutinas."
            ]
          }),
          crearContenido({
            id: "s2_p1_c3",
            titulo: "Contenido 3: Verbos Comunes en Tercera Persona (he/she)",
            resumenCorto: "Reglas ortográficas de -s, -es e -ies para verbos comunes con he, she e it.",
            subcontenidos: [
              "Regla general: + -s (wakes, walks, cooks, lives)",
              "Terminaciones -o, -ch, -sh, -x, -z: + -es (goes, watches, washes)",
              "Consonante + y: elimina -y y agrega -ies (studies, tries, tidies)"
            ],
            explicacion:
              "Cuando hablas de lo que hace otra persona ('he' o 'she') en presente simple afirmativo, debes aplicar las reglas de tercera persona singular.\n\n" +
              "• A la mayoría de los verbos solo les agregas '-s' ('gets up', 'walks', 'cooks').\n" +
              "• Si el verbo termina en '-o, -ch, -sh, -x, -z', agregas '-es' ('goes, watches, washes').\n" +
              "• Si termina en consonante + 'y', cambias la 'y' por '-ies' ('studies', 'tries'). Si es vocal + 'y' (como 'plays'), solo agregas '-s'.",
            tablas: [
              {
                titulo: "Reglas de Tercera Persona Singular (He / She / It)",
                encabezados: ["Regla", "Verbo Base", "Tercera Persona"],
                filas: [
                  ["General (+ -s)", "wake / cook / walk / play", "wakes / cooks / walks / plays"],
                  ["Terminación -o, -ch, -sh (+ -es)", "go / watch / wash", "goes / watches / washes"],
                  ["Consonante + y (-> -ies)", "study / try / tidy", "studies / tries / tidies"]
                ]
              }
            ],
            ejemplos: [
              { en: "He watches TV after finishing his homework.", es: "Él ve televisión después de terminar su tarea." },
              { en: "My brother studies English every evening.", es: "Mi hermano estudia inglés cada tarde-noche." },
              { en: "She washes her uniform on Saturday morning.", es: "Ella lava su uniforme el sábado por la mañana." },
              { en: "He goes to the gym after school.", es: "Él va al gimnasio después de la escuela." },
              { en: "She tries new recipes with her grandmother.", es: "Ella prueba nuevas recetas con su abuela." },
              { en: "He fixes his bicycle on Sundays.", es: "Él arregla su bicicleta los domingos." },
              { en: "She plays volleyball in the afternoon.", es: "Ella juega voleibol por la tarde." },
              { en: "He brushes his teeth after every meal.", es: "Él se cepilla los dientes después de cada comida." }
            ],
            ejerciciosBase: [
              { pregunta: "He ___ TV after finishing his homework.", opciones: ["watches", "watchs", "watch"], correcta: 0, porqueError: "'watch' termina en '-ch' y forma su tercera persona con '-es': 'watches'." },
              { pregunta: "My brother ___ English every evening.", opciones: ["studies", "studys", "study"], correcta: 0, porqueError: "Consonante + 'y' en 'study' cambia a '-ies': 'studies'." },
              { pregunta: "She ___ to the market on Sundays.", opciones: ["goes", "gos", "go"], correcta: 0, porqueError: "'go' termina en '-o' y agrega '-es': 'goes'." },
              { pregunta: "He ___ soccer with his team.", opciones: ["plays", "plaies", "play"], correcta: 0, porqueError: "'play' tiene vocal ('a') antes de 'y', así que solo agrega '-s': 'plays'." },
              { pregunta: "She ___ her room before going out.", opciones: ["tidies", "tidys", "tidy"], correcta: 0, porqueError: "'tidy' cambia consonante + 'y' por '-ies': 'tidies'." }
            ],
            resumenUnidad: "Dominaste las formas verbales de he y she con -s, -es e -ies en verbos de uso frecuente.",
            puntosClave: [
              "-o, -ch, -sh llevan '-es' ('goes, watches, washes').",
              "Consonante + 'y' cambia a '-ies' ('studies'), pero vocal + 'y' solo suma '-s' ('plays')."
            ]
          }),
          crearContenido({
            id: "s2_p1_c4",
            titulo: "Contenido 4: Rutinas Diarias",
            resumenCorto: "Vocabulario y frases esenciales para describir tu secuencia diaria de actividades.",
            subcontenidos: [
              "Despertar y levantarse: wake up, get up",
              "Aseo y arreglo: take a shower, brush teeth, get dressed",
              "Comidas y descanso: have breakfast, have lunch, have dinner, go to bed"
            ],
            explicacion:
              "Describir una rutina diaria completa consiste en enlazar las acciones básicas que haces desde que despiertas hasta que duermes.\n\n" +
              "• Al iniciar el día: 'wake up, get up, take a shower, get dressed, have breakfast'.\n" +
              "• Durante el día y la noche: 'have lunch, come back home, have dinner, go to bed'.",
            tablas: [
              {
                titulo: "Acciones Clave de la Rutina Diaria",
                encabezados: ["Inglés", "Español", "Ejemplo"],
                filas: [
                  ["wake up / get up", "despertar / levantarse", "I wake up at 6:00 a.m."],
                  ["take a shower / get dressed", "ducharse / vestirse", "She gets dressed quickly."],
                  ["have breakfast / lunch / dinner", "desayunar / comer / cenar", "We have dinner at 8:00 p.m."],
                  ["go to bed", "irse a dormir", "He goes to bed at 10:30 p.m."]
                ]
              }
            ],
            ejemplos: [
              { en: "I wake up at 6:00 a.m. and get up ten minutes later.", es: "Me despierto a las 6:00 a.m. y me levanto diez minutos después." },
              { en: "She takes a shower and gets dressed for class.", es: "Ella se ducha y se viste para clase." },
              { en: "We have breakfast together before starting the day.", es: "Desayunamos juntos antes de empezar el día." },
              { en: "He brushes his teeth after breakfast and dinner.", es: "Él se cepilla los dientes después del desayuno y la cena." },
              { en: "They have lunch at 2:00 p.m. on weekdays.", es: "Ellos comen a las 2:00 p.m. entre semana." },
              { en: "I go to bed around 10:30 p.m. on school nights.", es: "Me voy a dormir alrededor de las 10:30 p.m. en noches de escuela." },
              { en: "She prepares her bag the night before.", es: "Ella prepara su mochila la noche anterior." },
              { en: "He drinks a glass of water when he wakes up.", es: "Él toma un vaso de agua cuando despierta." }
            ],
            ejerciciosBase: [
              { pregunta: "Action of stopping sleep in the morning:", opciones: ["wake up", "go to bed", "have dinner"], correcta: 0, porqueError: "'wake up' significa despertar." },
              { pregunta: "Phrase for the evening meal:", opciones: ["have dinner", "have breakfast", "get dressed"], correcta: 0, porqueError: "'have dinner' es cenar." },
              { pregunta: "Phrase for putting on your clothes:", opciones: ["get dressed", "wake up", "go to bed"], correcta: 0, porqueError: "'get dressed' significa vestirse." },
              { pregunta: "Phrase for going to sleep at night:", opciones: ["go to bed", "get up", "take a shower"], correcta: 0, porqueError: "'go to bed' significa acostarse / irse a dormir." },
              { pregunta: "We ___ breakfast at 7:15 a.m.", opciones: ["have", "do", "make"], correcta: 0, porqueError: "Para las comidas se usa 'have' ('have breakfast')." }
            ],
            resumenUnidad: "Identificaste y empleaste las acciones principales de una rutina diaria en inglés.",
            puntosClave: [
              "Usa 'have' con comidas ('have breakfast, lunch, dinner').",
              "Distingue 'wake up' (despertar) de 'get up' (levantarse)."
            ]
          }),
          crearContenido({
            id: "s2_p1_c5",
            titulo: "Contenido 5: Actividades Escolares y del Hogar",
            resumenCorto: "Expresiones cotidianas para tareas en CETIs 37, casa y apoyo comunitario.",
            subcontenidos: [
              "Actividades escolares: attend classes, do homework, take notes, study for exams",
              "Actividades del hogar: make the bed, clean the room, sweep the floor, wash the dishes",
              "Participación comunitaria: help neighbors, keep streets clean"
            ],
            explicacion:
              "Tu rutina diaria no solo ocurre en un lugar: combina tus responsabilidades en la escuela, en casa y en tu entorno comunitario.\n\n" +
              "• En la escuela: 'attend classes, do homework, take notes, participate in class'.\n" +
              "• En casa y la comunidad: 'make the bed, wash the dishes, sweep the patio, help in the community'.",
            tablas: [
              {
                titulo: "Espacios y Actividades Cotidianas",
                encabezados: ["Ámbito", "Expresión", "Traducción"],
                filas: [
                  ["Escuela", "do homework / take notes", "hacer tarea / tomar apuntes"],
                  ["Hogar", "make the bed / wash the dishes", "tender la cama / lavar los platos"],
                  ["Comunidad", "clean the neighborhood", "limpiar el vecindario"]
                ]
              }
            ],
            ejemplos: [
              { en: "I do my homework right after lunch.", es: "Hago mi tarea justo después de comer." },
              { en: "She takes notes during every English class.", es: "Ella toma apuntes durante cada clase de inglés." },
              { en: "He sweeps the patio every Saturday morning.", es: "Él barre el patio cada sábado por la mañana." },
              { en: "We wash the dishes after dinner at home.", es: "Lavamos los platos después de cenar en casa." },
              { en: "They help clean the community park on Sundays.", es: "Ellos ayudan a limpiar el parque comunitario los domingos." },
              { en: "My sister makes her bed before going to school.", es: "Mi hermana tiende su cama antes de ir a la escuela." },
              { en: "We study together for our quizzes.", es: "Estudiamos juntos para nuestros exámenes cortos." },
              { en: "He puts his books back on the shelf.", es: "Él vuelve a poner sus libros en el estante." }
            ],
            ejerciciosBase: [
              { pregunta: "Task of writing key ideas during a lesson:", opciones: ["take notes", "wash the dishes", "go to bed"], correcta: 0, porqueError: "'take notes' significa tomar apuntes en clase." },
              { pregunta: "Household chore after eating:", opciones: ["wash the dishes", "take a quiz", "attend a lecture"], correcta: 0, porqueError: "'wash the dishes' es lavar los platos." },
              { pregunta: "After-school study task:", opciones: ["do homework", "make breakfast", "sweep the floor"], correcta: 0, porqueError: "'do homework' es hacer la tarea." },
              { pregunta: "Morning bed routine:", opciones: ["make the bed", "do the laundry", "take a test"], correcta: 0, porqueError: "'make the bed' es tender la cama." },
              { pregunta: "Community activity on weekends:", opciones: ["help clean the park", "skip class", "sleep all day"], correcta: 0, porqueError: "'help clean the park' es una actividad comunitaria." }
            ],
            resumenUnidad: "Expresaste actividades escolares, tareas del hogar y acciones comunitarias con claridad.",
            puntosClave: [
              "'do homework' para tarea; 'make the bed' para tender la cama; 'wash the dishes' para los platos."
            ]
          }),
          crearContenido({
            id: "s2_p1_c6",
            titulo: "Contenido 6: Expresiones de Tiempo y Horarios",
            resumenCorto: "Decir horas y expresiones de tiempo con at, in, on y every.",
            subcontenidos: [
              "Horas exactas con 'at': at 7:00 a.m., at noon, at 6:30 p.m.",
              "Expresiones con 'every': every day, every morning, every week",
              "Días o fines de semana con 'on': on weekdays, on Saturdays"
            ],
            explicacion:
              "Para situar tus rutinas en el reloj y en el calendario usamos preposiciones y expresiones de tiempo fijas.\n\n" +
              "• Usa 'at' para horas puntuales ('at 7:00 a.m.', 'at 1:30 p.m.').\n" +
              "• Usa 'every' para repeticiones constantes ('every day', 'every week').\n" +
              "• Usa 'on' para días o grupos de días ('on weekdays', 'on Mondays').",
            tablas: [
              {
                titulo: "Horas y Expresiones de Tiempo",
                encabezados: ["Patrón", "Ejemplo", "Significado"],
                filas: [
                  ["at + hora", "Classes start at 7:00 a.m.", "A las 7:00 a.m."],
                  ["every + periodo", "We study every day.", "Todos los días / cada..."],
                  ["on + días", "He rests on Sundays.", "Los domingos / entre semana"]
                ]
              }
            ],
            ejemplos: [
              { en: "My classes start at 7:00 a.m. every day.", es: "Mis clases empiezan a las 7:00 a.m. todos los días." },
              { en: "I do my homework at 4:30 p.m.", es: "Hago mi tarea a las 4:30 p.m." },
              { en: "We have English on Tuesdays and Thursdays.", es: "Tenemos inglés los martes y jueves." },
              { en: "She practices volleyball every afternoon.", es: "Ella practica voleibol cada tarde." },
              { en: "He wakes up at 6:15 a.m. on weekdays.", es: "Él se despierta a las 6:15 a.m. entre semana." },
              { en: "They visit their grandparents every Sunday.", es: "Ellos visitan a sus abuelos cada domingo." },
              { en: "The break begins at 10:20 a.m.", es: "El receso empieza a las 10:20 a.m." },
              { en: "I finish my chores at 6:00 p.m.", es: "Termino mis quehaceres a las 6:00 p.m." }
            ],
            ejerciciosBase: [
              { pregunta: "Our first class starts ___ 7:00 a.m.", opciones: ["at", "in", "on"], correcta: 0, porqueError: "Para horas exactas ('7:00 a.m.') se usa 'at'." },
              { pregunta: "We sweep the patio ___ day.", opciones: ["every", "at", "on"], correcta: 0, porqueError: "'every day' significa todos los días." },
              { pregunta: "We have PE ___ Mondays and Wednesdays.", opciones: ["on", "at", "in"], correcta: 0, porqueError: "Con días de la semana se usa 'on'." },
              { pregunta: "School finishes ___ 1:40 p.m.", opciones: ["at", "on", "every"], correcta: 0, porqueError: "Las horas exactas llevan la preposición 'at'." },
              { pregunta: "She practices guitar ___ week.", opciones: ["every", "at", "on"], correcta: 0, porqueError: "'every week' significa cada semana." }
            ],
            resumenUnidad: "Integraste horas exactas y expresiones de tiempo para ubicar tus actividades diarias.",
            puntosClave: [
              "'at' para horas ('at 7:00 a.m.'); 'on' para días ('on Mondays'); 'every' para repetición ('every day')."
            ]
          })
        ]
      },
      {
        id: "s2_p2",
        num: 2,
        icono: "🎧",
        titulo: "Propósito 2: Habla sobre lo que hacen otras personas en su tiempo libre y cuándo lo hacen",
        descripcion: "Presente simple negativo, preguntas con do/does, respuestas cortas, pasatiempos y actividades de ocio, días de la semana y momentos del día.",
        contenidos: [
          crearContenido({
            id: "s2_p2_c1",
            titulo: "Contenido 1: Presente Simple (Forma Negativa)",
            resumenCorto: "Negar acciones cotidianas y de tiempo libre con don't y doesn't + verbo base.",
            subcontenidos: [
              "I / You / We / They + don't (do not) + verbo en forma base",
              "He / She / It + doesn't (does not) + verbo en forma base",
              "El verbo principal nunca lleva -s cuando usas doesn't"
            ],
            explicacion:
              "Para decir lo que alguien NO hace en presente simple usamos los auxiliares negativos 'don't' o 'doesn't' seguidos del verbo principal en forma base.\n\n" +
              "• Usa 'don't' con 'I, you, we, they' ('They don't play video games on weekdays').\n" +
              "• Usa 'doesn't' con 'he, she, it' ('She doesn't watch TV in the morning').\n" +
              "• Error común a evitar: después de 'doesn't', el verbo NO lleva '-s' ('doesn't play', no 'doesn't plays').",
            tablas: [
              {
                titulo: "Forma Negativa en Presente Simple",
                encabezados: ["Sujeto", "Auxiliar Negativo", "Ejemplo Correcto"],
                filas: [
                  ["I / You / We / They", "don't + verbo base", "We don't go out on rainy nights."],
                  ["He / She / It", "doesn't + verbo base", "He doesn't play soccer on Mondays."]
                ]
              }
            ],
            ejemplos: [
              { en: "He doesn't play video games on weekdays.", es: "Él no juega videojuegos entre semana." },
              { en: "She doesn't listen to music during class.", es: "Ella no escucha música durante la clase." },
              { en: "We don't go to the cinema every week.", es: "No vamos al cine cada semana." },
              { en: "My cousin doesn't like watching horror movies.", es: "A mi primo/a no le gusta ver películas de terror." },
              { en: "They don't ride their bikes on busy streets.", es: "Ellos no andan en bicicleta en calles concurridas." },
              { en: "He doesn't practice guitar on Mondays.", es: "Él no practica guitarra los lunes." },
              { en: "I don't check my phone while eating.", es: "No reviso mi teléfono mientras como." },
              { en: "She doesn't paint in the morning.", es: "Ella no pinta por la mañana." }
            ],
            ejerciciosBase: [
              { pregunta: "She ___ play basketball on Mondays.", opciones: ["doesn't", "don't", "isn't"], correcta: 0, porqueError: "Con 'She' en presente simple negativo se usa 'doesn't' + verbo base." },
              { pregunta: "They ___ go out on rainy nights.", opciones: ["don't", "doesn't", "aren't"], correcta: 0, porqueError: "Con 'They' en negativo usamos 'don't go'." },
              { pregunta: "He doesn't ___ comics in the afternoon.", opciones: ["read", "reads", "reading"], correcta: 0, porqueError: "Tras 'doesn't', el verbo siempre va en forma base: 'read'." },
              { pregunta: "I ___ watch TV before noon.", opciones: ["don't", "doesn't", "not"], correcta: 0, porqueError: "Con 'I' en negativo usamos 'don't'." },
              { pregunta: "My sister ___ play the drums.", opciones: ["doesn't", "don't", "aren't"], correcta: 0, porqueError: "Con 'My sister' (she) se usa 'doesn't'." }
            ],
            resumenUnidad: "Expresaste acciones negativas en presente simple con don't y doesn't sin alterar el verbo base.",
            puntosClave: [
              "'don't' con I/you/we/they; 'doesn't' con he/she/it.",
              "Después de 'doesn't' el verbo queda en forma base."
            ]
          }),
          crearContenido({
            id: "s2_p2_c2",
            titulo: "Contenido 2: Preguntas con Do / Does",
            resumenCorto: "Formular preguntas de sí/no en presente simple sobre rutinas y tiempo libre.",
            subcontenidos: [
              "Do + I / you / we / they + verbo en forma base + ?",
              "Does + he / she / it + verbo en forma base + ?",
              "Orden de palabras: Auxiliar + Sujeto + Verbo base"
            ],
            explicacion:
              "Para preguntar si alguien hace una actividad en su tiempo libre o en su rutina, colocamos 'Do' o 'Does' al inicio de la pregunta.\n\n" +
              "• Inicia con 'Do' para 'I, you, we, they' ('Do they visit the park on Sundays?').\n" +
              "• Inicia con 'Does' para 'he, she, it' ('Does she draw in her free time?').\n" +
              "• Al usar 'Does', el verbo principal se mantiene en forma base ('Does he ride...?', no 'Does he rides...?').",
            tablas: [
              {
                titulo: "Preguntas con Do y Does",
                encabezados: ["Auxiliar", "Sujetos", "Ejemplo"],
                filas: [
                  ["Do", "I, you, we, they", "Do your friends play soccer on Fridays?"],
                  ["Does", "he, she, it", "Does she listen to music in her free time?"]
                ]
              }
            ],
            ejemplos: [
              { en: "Does she draw in her free time?", es: "¿Ella dibuja en su tiempo libre?" },
              { en: "Do they visit the park on Sundays?", es: "¿Ellos visitan el parque los domingos?" },
              { en: "Does your brother listen to rock music?", es: "¿Tu hermano escucha música rock?" },
              { en: "Do your friends ride bicycles together?", es: "¿Tus amigos andan en bicicleta juntos?" },
              { en: "Does he take photos on weekend trips?", es: "¿Él toma fotos en paseos de fin de semana?" },
              { en: "Do you play board games with your family?", es: "¿Juegas juegos de mesa con tu familia?" },
              { en: "Does she go to dance classes on Wednesdays?", es: "¿Ella va a clases de baile los miércoles?" },
              { en: "Do they watch movies on Friday nights?", es: "¿Ellos ven películas los viernes por la noche?" }
            ],
            ejerciciosBase: [
              { pregunta: "___ he listen to podcasts in his free time?", opciones: ["Does", "Do", "Is"], correcta: 0, porqueError: "Con 'he' la pregunta en presente simple inicia con 'Does'." },
              { pregunta: "___ they play video games on Saturdays?", opciones: ["Do", "Does", "Are"], correcta: 0, porqueError: "Con 'they' la pregunta inicia con 'Do'." },
              { pregunta: "Does she ___ manga or comics?", opciones: ["read", "reads", "reading"], correcta: 0, porqueError: "En preguntas con 'Does', el verbo principal va en forma base: 'read'." },
              { pregunta: "___ your sister sing in a choir?", opciones: ["Does", "Do", "Am"], correcta: 0, porqueError: "'your sister' equivale a 'she', por eso lleva 'Does'." },
              { pregunta: "___ you go to the park on Sundays?", opciones: ["Do", "Does", "Is"], correcta: 0, porqueError: "Con 'you' usamos 'Do' al inicio de la pregunta." }
            ],
            resumenUnidad: "Formulaste preguntas en presente simple usando Do y Does con el verbo en forma base.",
            puntosClave: [
              "'Do' para I/you/we/they; 'Does' para he/she/it.",
              "El verbo principal siempre va en forma base después del sujeto."
            ]
          }),
          crearContenido({
            id: "s2_p2_c3",
            titulo: "Contenido 3: Respuestas Cortas",
            resumenCorto: "Responder de forma breve y natural a preguntas con Do y Does.",
            subcontenidos: [
              "Afirmativas: Yes, I/you/we/they do. / Yes, he/she/it does.",
              "Negativas: No, I/you/we/they don't. / No, he/she/it doesn't.",
              "No se repite el verbo principal en la respuesta corta"
            ],
            explicacion:
              "Cuando te hacen una pregunta con 'Do' o 'Does', las respuestas cortas repiten el sujeto y el auxiliar correspondiente sin volver a decir el verbo principal.\n\n" +
              "• Para 'Do they...?': 'Yes, they do.' o 'No, they don't.'.\n" +
              "• Para 'Does she...?': 'Yes, she does.' o 'No, she doesn't.'.",
            tablas: [
              {
                titulo: "Respuestas Cortas en Presente Simple",
                encabezados: ["Pregunta", "Respuesta Afirmativa", "Respuesta Negativa"],
                filas: [
                  ["Do you / they...?", "Yes, I / they do.", "No, I / they don't."],
                  ["Does he / she...?", "Yes, he / she does.", "No, he / she doesn't."]
                ]
              }
            ],
            ejemplos: [
              { en: "Does she draw in her free time? — Yes, she does.", es: "¿Ella dibuja en su tiempo libre? — Sí." },
              { en: "Do they visit the park on Sundays? — No, they don't.", es: "¿Ellos visitan el parque los domingos? — No." },
              { en: "Does he play guitar on Fridays? — Yes, he does.", es: "¿Él toca guitarra los viernes? — Sí." },
              { en: "Do you listen to music at night? — Yes, I do.", es: "¿Escuchas música por la noche? — Sí." },
              { en: "Does she like action movies? — No, she doesn't.", es: "¿A ella le gustan las películas de acción? — No." },
              { en: "Do your friends skate together? — Yes, they do.", es: "¿Tus amigos patinan juntos? — Sí." },
              { en: "Does he go out on rainy days? — No, he doesn't.", es: "¿Él sale en días lluviosos? — No." },
              { en: "Do we have practice on Saturday? — No, we don't.", es: "¿Tenemos práctica el sábado? — No." }
            ],
            ejerciciosBase: [
              { pregunta: "Do they paint on weekends? — Yes, ___.", opciones: ["they do", "they does", "they are"], correcta: 0, porqueError: "La respuesta corta afirmativa para 'Do they...?' es 'Yes, they do.'." },
              { pregunta: "Does she skate? — No, ___.", opciones: ["she doesn't", "she don't", "she isn't"], correcta: 0, porqueError: "La respuesta corta negativa para 'Does she...?' es 'No, she doesn't.'." },
              { pregunta: "Does he ride a bike? — Yes, ___.", opciones: ["he does", "he do", "he is"], correcta: 0, porqueError: "Con 'he' y 'Does' la respuesta afirmativa es 'Yes, he does.'." },
              { pregunta: "Do you read comics? — No, ___.", opciones: ["I don't", "I doesn't", "I am not"], correcta: 0, porqueError: "Con 'you' la respuesta negativa es 'No, I don't.'." },
              { pregunta: "Do they swim on Sundays? — No, ___.", opciones: ["they don't", "they doesn't", "they aren't"], correcta: 0, porqueError: "Con 'they' en negativo usamos 'No, they don't.'." }
            ],
            resumenUnidad: "Respondiste preguntas de presente simple con respuestas cortas correctas en afirmativo y negativo.",
            puntosClave: [
              "Usa 'do/don't' con I/you/we/they y 'does/doesn't' con he/she/it.",
              "No repitas el verbo principal al final de la respuesta corta."
            ]
          }),
          crearContenido({
            id: "s2_p2_c4",
            titulo: "Contenido 4: Pasatiempos y Actividades de Ocio",
            resumenCorto: "Vocabulario de actividades recreativas y de tiempo libre de otras personas.",
            subcontenidos: [
              "Música y arte: listen to music, draw, paint, play an instrument",
              "Movimiento y aire libre: ride a bike, go for a walk, play sports, skate",
              "Lectura y pantallas: read comics/books, watch movies, play video games"
            ],
            explicacion:
              "Para contar qué hacen otras personas cuando tienen tiempo libre usamos verbos y frases de ocio muy frecuentes.\n\n" +
              "• Para música y arte: 'listen to music, draw portraits, paint'.\n" +
              "• Para movimiento o descanso: 'ride a bike, play basketball, read comics, watch series'.",
            tablas: [
              {
                titulo: "Pasatiempos Comunes",
                encabezados: ["Expresión en Inglés", "Significado"],
                filas: [
                  ["listen to music", "escuchar música"],
                  ["draw / paint", "dibujar / pintar"],
                  ["ride a bike", "andar en bicicleta"],
                  ["read comics / watch movies", "leer cómics / ver películas"]
                ]
              }
            ],
            ejemplos: [
              { en: "She listens to music while relaxing in her room.", es: "Ella escucha música mientras descansa en su cuarto." },
              { en: "He rides his bike around the neighborhood.", es: "Él anda en bicicleta por el vecindario." },
              { en: "They read comics and talk about anime.", es: "Ellos leen cómics y platican sobre anime." },
              { en: "My sister draws portraits in her notebook.", es: "Mi hermana dibuja retratos en su cuaderno." },
              { en: "We play board games with friends on weekends.", es: "Jugamos juegos de mesa con amigos los fines de semana." },
              { en: "He watches movies with his family.", es: "Él ve películas con su familia." },
              { en: "She takes photos of plants and sunsets.", es: "Ella toma fotos de plantas y atardeceres." },
              { en: "They play volleyball at the local court.", es: "Ellos juegan voleibol en la cancha local." }
            ],
            ejerciciosBase: [
              { pregunta: "Hobby of creating pictures with a pencil:", opciones: ["drawing", "driving", "sleeping"], correcta: 0, porqueError: "'drawing' es dibujar." },
              { pregunta: "Activity of moving on two wheels with pedals:", opciones: ["riding a bike", "cooking soup", "reading a book"], correcta: 0, porqueError: "'riding a bike' significa andar en bicicleta." },
              { pregunta: "Activity of enjoying songs or playlists:", opciones: ["listening to music", "sweeping the floor", "washing dishes"], correcta: 0, porqueError: "'listening to music' es escuchar música." },
              { pregunta: "Free-time activity with illustrated stories:", opciones: ["reading comics", "taking an exam", "mopping the floor"], correcta: 0, porqueError: "'reading comics' es leer cómics." },
              { pregunta: "Activity of watching a film:", opciones: ["watching a movie", "riding a bus", "writing a letter"], correcta: 0, porqueError: "'watching a movie' es ver una película." }
            ],
            resumenUnidad: "Incorporaste vocabulario de pasatiempos y ocio para describir el tiempo libre de otras personas.",
            puntosClave: [
              "Recuerda decir 'listen to music' (con 'to') y 'ride a bike'."
            ]
          }),
          crearContenido({
            id: "s2_p2_c5",
            titulo: "Contenido 5: Revisión de Días de la Semana",
            resumenCorto: "Días de la semana en inglés y uso de 'on' para indicar cuándo ocurre una actividad.",
            subcontenidos: [
              "Monday, Tuesday, Wednesday, Thursday, Friday",
              "Saturday y Sunday (weekends / fines de semana)",
              "Uso de 'on + día' (on Fridays, on Saturdays)"
            ],
            explicacion:
              "Los días de la semana en inglés siempre se escriben con mayúscula inicial y se combinan con la preposición 'on' para señalar cuándo se realiza una actividad.\n\n" +
              "• Días: 'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday'.\n" +
              "• Con 'on': 'He plays soccer on Fridays', 'They visit the park on Sundays'.",
            tablas: [
              {
                titulo: "Días de la Semana",
                encabezados: ["Inglés", "Español", "Ejemplo"],
                filas: [
                  ["Monday / Tuesday / Wednesday", "Lunes / Martes / Miércoles", "She draws on Wednesdays."],
                  ["Thursday / Friday", "Jueves / Viernes", "He rests on Fridays."],
                  ["Saturday / Sunday", "Sábado / Domingo", "We go out on Saturdays."]
                ]
              }
            ],
            ejemplos: [
              { en: "He rides his bike on Saturday mornings.", es: "Él anda en bicicleta los sábados por la mañana." },
              { en: "My sister draws on Fridays after school.", es: "Mi hermana dibuja los viernes después de la escuela." },
              { en: "They hang out at the park on Wednesdays.", es: "Ellos conviven en el parque los miércoles." },
              { en: "She takes photos on Sundays.", es: "Ella toma fotos los domingos." },
              { en: "We have music club on Thursdays.", es: "Tenemos club de música los jueves." },
              { en: "He doesn't work on Tuesdays.", es: "Él no trabaja los martes." },
              { en: "They play soccer on Mondays.", es: "Ellos juegan fútbol los lunes." },
              { en: "I visit my cousins on Saturdays.", es: "Visito a mis primos los sábados." }
            ],
            ejerciciosBase: [
              { pregunta: "He rides his bike ___ Saturday mornings.", opciones: ["on", "in", "at"], correcta: 0, porqueError: "Para días ('Saturday mornings') se usa 'on'." },
              { pregunta: "Do they play soccer ___ Fridays?", opciones: ["on", "in", "at"], correcta: 0, porqueError: "Con días de la semana ('Fridays') usamos 'on'." },
              { pregunta: "Day between Tuesday and Thursday:", opciones: ["Wednesday", "Monday", "Saturday"], correcta: 0, porqueError: "Entre martes ('Tuesday') y jueves ('Thursday') está 'Wednesday'." },
              { pregunta: "Days that form the weekend:", opciones: ["Saturday and Sunday", "Monday and Tuesday", "Wednesday and Thursday"], correcta: 0, porqueError: "El fin de semana ('weekend') corresponde a 'Saturday and Sunday'." },
              { pregunta: "She goes to art class ___ Tuesdays.", opciones: ["on", "in", "at"], correcta: 0, porqueError: "Se usa 'on' antes de los días de la semana." }
            ],
            resumenUnidad: "Repasaste los días de la semana y los combinaste con 'on' para indicar días de ocio o rutina.",
            puntosClave: [
              "Escribe los días de la semana con mayúscula inicial.",
              "Usa 'on' antes del día ('on Fridays', 'on Sundays')."
            ]
          }),
          crearContenido({
            id: "s2_p2_c6",
            titulo: "Contenido 6: Momentos del Día (in the morning, at night)",
            resumenCorto: "Expresar cuándo ocurre una actividad según el momento del día.",
            subcontenidos: [
              "in the morning (por la mañana)",
              "in the afternoon (por la tarde) / in the evening (al atardecer / noche temprana)",
              "at night (por la noche)"
            ],
            explicacion:
              "Para decir en qué momento del día alguien hace algo, el inglés utiliza combinaciones fijas con 'in' y 'at'.\n\n" +
              "• Usamos 'in' con 'the morning', 'the afternoon' y 'the evening'.\n" +
              "• Usamos 'at' con 'night' ('at night', sin 'the').",
            tablas: [
              {
                titulo: "Momentos del Día",
                encabezados: ["Expresión", "Traducción", "Ejemplo"],
                filas: [
                  ["in the morning", "por la mañana", "Does he swim in the morning?"],
                  ["in the afternoon", "por la tarde", "She listens to music in the afternoon."],
                  ["in the evening", "por la tarde-noche", "We play games in the evening."],
                  ["at night", "por la noche", "They read comics at night."]
                ]
              }
            ],
            ejemplos: [
              { en: "She listens to music in the afternoon.", es: "Ella escucha música por la tarde." },
              { en: "They read comics at night.", es: "Ellos leen cómics por la noche." },
              { en: "Does he swim in the morning?", es: "¿Él nada por la mañana?" },
              { en: "We play board games in the evening.", es: "Jugamos juegos de mesa al anochecer." },
              { en: "He watches series at night.", es: "Él ve series por la noche." },
              { en: "She walks her dog in the morning.", es: "Ella pasea a su perro por la mañana." },
              { en: "They practice basketball in the afternoon.", es: "Ellos practican baloncesto por la tarde." },
              { en: "I don't study late at night.", es: "No estudio tarde por la noche." }
            ],
            ejerciciosBase: [
              { pregunta: "She reads before going to sleep ___ night.", opciones: ["at", "in", "on"], correcta: 0, porqueError: "La expresión correcta para la noche es 'at night'." },
              { pregunta: "They listen to music ___ the afternoon.", opciones: ["in", "at", "on"], correcta: 0, porqueError: "Se dice 'in the afternoon'." },
              { pregunta: "He runs in the park ___ the morning.", opciones: ["in", "at", "on"], correcta: 0, porqueError: "Para la mañana se usa 'in the morning'." },
              { pregunta: "We relax together ___ the evening.", opciones: ["in", "at", "on"], correcta: 0, porqueError: "Se dice 'in the evening'." },
              { pregunta: "They play online games ___ night.", opciones: ["at", "in", "on"], correcta: 0, porqueError: "Con 'night' se usa 'at night'." }
            ],
            resumenUnidad: "Diferenciaste el uso de 'in' y 'at' en los momentos del día al hablar de actividades.",
            puntosClave: [
              "'in the morning / afternoon / evening', pero 'at night'."
            ]
          })
        ]
      },
      {
        id: "s2_p3",
        num: 3,
        icono: "🎸",
        titulo: "Propósito 3: Expresa habilidades y pide o da permiso en situaciones cotidianas",
        descripcion: "Can / Can't (habilidad y permiso), preguntas y respuestas con can, habilidades comunes, normas del aula y del hogar, y actividades escolares y reglas.",
        contenidos: [
          crearContenido({
            id: "s2_p3_c1",
            titulo: "Contenido 1: Can / Can't (Habilidad y Permiso)",
            resumenCorto: "Usar can y can't para expresar capacidades y permisos o prohibiciones cotidianas.",
            subcontenidos: [
              "Habilidad: I can swim / She can't cook",
              "Permiso y prohibición: Can I open the window? / You can't use phones here",
              "Can no cambia de forma con he/she/it ni lleva 'to' antes del verbo"
            ],
            explicacion:
              "El modal 'can' (y su forma negativa 'can't') se usa para expresar lo que sabes o puedes hacer (habilidad) y lo que está permitido o prohibido (permiso/regla).\n\n" +
              "• Nunca agrega '-s' en tercera persona ('She can swim', no 'cans').\n" +
              "• El verbo siguiente va en forma base sin 'to' ('He can play', no 'can to play').\n" +
              "• Sirve tanto para capacidades personales como para pedir o dar permiso.",
            tablas: [
              {
                titulo: "Usos de Can y Can't",
                encabezados: ["Función", "Afirmativa (can)", "Negativa (can't)"],
                filas: [
                  ["Habilidad", "I can play the guitar.", "He can't cook yet."],
                  ["Permiso / Regla", "You can sit here.", "You can't eat in the lab."]
                ]
              }
            ],
            ejemplos: [
              { en: "I can play the guitar and sing.", es: "Sé/Puedo tocar la guitarra y cantar." },
              { en: "She can swim very well.", es: "Ella sabe/puede nadar muy bien." },
              { en: "He can't cook pasta yet.", es: "Él no sabe/puede cocinar pasta todavía." },
              { en: "You can sit here during break time.", es: "Puedes sentarte aquí durante el receso." },
              { en: "We can't use our phones during the exam.", es: "No podemos usar nuestros teléfonos durante el examen." },
              { en: "She can speak two languages.", es: "Ella sabe hablar dos idiomas." },
              { en: "They can't stay up late on school nights.", es: "Ellos no pueden acostarse tarde en noches de escuela." },
              { en: "I can ride a bicycle to the park.", es: "Puedo ir en bicicleta al parque." }
            ],
            ejerciciosBase: [
              { pregunta: "She ___ play the guitar very well.", opciones: ["can", "cans", "can to"], correcta: 0, porqueError: "'can' no lleva '-s' ni 'to' antes del verbo base: 'can play'." },
              { pregunta: "He ___ cook yet, so he is learning.", opciones: ["can't", "isn't can", "doesn't can"], correcta: 0, porqueError: "La forma negativa de 'can' es 'can't'." },
              { pregunta: "You ___ run inside the classroom.", opciones: ["can't", "can't to", "aren't can"], correcta: 0, porqueError: "Para prohibir o indicar regla negativa se usa 'can't run'." },
              { pregunta: "My brother ___ swim in the pool.", opciones: ["can", "cans", "can to"], correcta: 0, porqueError: "'can' es invariable y no lleva '-s' con 'he'." },
              { pregunta: "We ___ borrow books from the library.", opciones: ["can", "cans", "are can"], correcta: 0, porqueError: "'can' expresa permiso o posibilidad: 'we can borrow'." }
            ],
            resumenUnidad: "Aplicaste can y can't para hablar de habilidades y permisos en la vida diaria.",
            puntosClave: [
              "'can' es igual para todos los pronombres y va seguido de verbo base sin 'to'.",
              "'can't' expresa falta de habilidad o prohibición."
            ]
          }),
          crearContenido({
            id: "s2_p3_c2",
            titulo: "Contenido 2: Preguntas y Respuestas con Can",
            resumenCorto: "Preguntar por habilidades o pedir permiso con Can + sujeto + verbo y responder brevemente.",
            subcontenidos: [
              "Pregunta: Can + sujeto + verbo en forma base + ?",
              "Respuesta corta afirmativa: Yes, [sujeto] can.",
              "Respuesta corta negativa: No, [sujeto] can't."
            ],
            explicacion:
              "Para hacer preguntas con 'can' simplemente invertimos el orden y ponemos 'Can' antes del sujeto.\n\n" +
              "• Ejemplo de permiso: 'Can I open the window, please?'.\n" +
              "• Ejemplo de habilidad: 'Can you cook?'.\n" +
              "• Respuestas cortas: 'Yes, I can.' o 'No, she can't.' (sin agregar '-s' ni 'do').",
            tablas: [
              {
                titulo: "Preguntas y Respuestas Cortas con Can",
                encabezados: ["Pregunta", "Respuesta Corta +", "Respuesta Corta -"],
                filas: [
                  ["Can you swim?", "Yes, I can.", "No, I can't."],
                  ["Can she draw?", "Yes, she can.", "No, she can't."],
                  ["Can I go out?", "Yes, you can.", "No, you can't."]
                ]
              }
            ],
            ejemplos: [
              { en: "Can I ask a question, please?", es: "¿Puedo hacer una pregunta, por favor?" },
              { en: "Can you speak English? — Yes, I can.", es: "¿Sabes/Puedes hablar inglés? — Sí." },
              { en: "Can she draw comics? — No, she can't.", es: "¿Ella puede dibujar cómics? — No." },
              { en: "Can we listen to music while we clean?", es: "¿Podemos escuchar música mientras limpiamos?" },
              { en: "Can he play the piano? — Yes, he can.", es: "¿Él sabe tocar el piano? — Sí." },
              { en: "Can I borrow your eraser for a moment?", es: "¿Me puedes prestar tu goma por un momento?" },
              { en: "Can they come to the meeting? — No, they can't.", es: "¿Ellos pueden venir a la reunión? — No." },
              { en: "Can you help me with this exercise?", es: "¿Puedes ayudarme con este ejercicio?" }
            ],
            ejerciciosBase: [
              { pregunta: "___ I go to the restroom, please?", opciones: ["Can", "Do can", "Am can"], correcta: 0, porqueError: "Para pedir permiso en presente se inicia con 'Can + sujeto + verbo base?'." },
              { pregunta: "Can you swim? — No, I ___.", opciones: ["can't", "not can", "don't can"], correcta: 0, porqueError: "La respuesta corta negativa con 'can' es 'No, I can't.'." },
              { pregunta: "Can they ride a bike? — Yes, they ___.", opciones: ["can", "cans", "do"], correcta: 0, porqueError: "La respuesta corta afirmativa con 'can' es 'Yes, they can.'." },
              { pregunta: "Can she cook? — Yes, ___.", opciones: ["she can", "she cans", "she does"], correcta: 0, porqueError: "La respuesta corta correcta con 'she' es 'Yes, she can.'." },
              { pregunta: "___ you play chess?", opciones: ["Can", "Does", "Are"], correcta: 0, porqueError: "La pregunta de habilidad con 'can' empieza con 'Can'." }
            ],
            resumenUnidad: "Formulaste preguntas con Can para pedir permiso o consultar habilidades y diste respuestas cortas.",
            puntosClave: [
              "Pon 'Can' antes del sujeto para preguntar.",
              "Responde con 'Yes, ... can.' o 'No, ... can't.'."
            ]
          }),
          crearContenido({
            id: "s2_p3_c3",
            titulo: "Contenido 3: Habilidades Comunes (play the guitar, swim, cook)",
            resumenCorto: "Vocabulario de destrezas y habilidades cotidianas en inglés.",
            subcontenidos: [
              "Música y arte: play the guitar, sing, draw, dance",
              "Deportes y movimiento: swim, ride a bike, skate, run",
              "Vida diaria: cook, speak English, type fast"
            ],
            explicacion:
              "Hablar de habilidades cotidianas te permite compartir lo que sabes hacer y conocer los talentos de tus compañeros.\n\n" +
              "• Observa que con instrumentos musicales suele usarse 'play the + instrumento' ('play the guitar').\n" +
              "• Otras habilidades frecuentes son 'swim', 'cook', 'dance', 'draw' y 'speak English'.",
            tablas: [
              {
                titulo: "Habilidades Comunes",
                encabezados: ["Expresión", "Traducción", "Ejemplo"],
                filas: [
                  ["play the guitar", "tocar la guitarra", "He can play the guitar."],
                  ["swim", "nadar", "She can swim fast."],
                  ["cook", "cocinar", "I can cook rice and beans."]
                ]
              }
            ],
            ejemplos: [
              { en: "My brother can cook simple meals at home.", es: "Mi hermano sabe cocinar comidas sencillas en casa." },
              { en: "She can swim very well in the pool.", es: "Ella sabe nadar muy bien en la alberca." },
              { en: "He can play the guitar at school events.", es: "Él puede tocar la guitarra en eventos escolares." },
              { en: "I can ride my bike to the park.", es: "Puedo ir en bicicleta al parque." },
              { en: "She can dance traditional Mexican folk dances.", es: "Ella sabe bailar bailes folclóricos mexicanos." },
              { en: "He can draw realistic portraits.", es: "Él sabe dibujar retratos realistas." },
              { en: "We can speak basic English in class.", es: "Podemos hablar inglés básico en clase." },
              { en: "They can't cook dinner yet, but they try.", es: "Ellos aún no saben cocinar la cena, pero lo intentan." }
            ],
            ejerciciosBase: [
              { pregunta: "Skill of making food in the kitchen:", opciones: ["cook", "swim", "sleep"], correcta: 0, porqueError: "'cook' significa cocinar." },
              { pregunta: "Skill of moving through water:", opciones: ["swim", "cook", "draw"], correcta: 0, porqueError: "'swim' significa nadar." },
              { pregunta: "Skill of playing a stringed instrument:", opciones: ["play the guitar", "cook soup", "sweep the floor"], correcta: 0, porqueError: "'play the guitar' es tocar la guitarra." },
              { pregunta: "Skill of moving to music with your body:", opciones: ["dance", "cook", "borrow"], correcta: 0, porqueError: "'dance' significa bailar." },
              { pregunta: "Skill of talking in another language:", opciones: ["speak English", "swim fast", "make the bed"], correcta: 0, porqueError: "'speak English' es hablar inglés." }
            ],
            resumenUnidad: "Utilizaste habilidades comunes como play the guitar, swim y cook en oraciones cotidianas.",
            puntosClave: [
              "Usa 'play the guitar' para tocar el instrumento.",
              "Combina 'can / can't' con verbos de habilidad en forma base."
            ]
          }),
          crearContenido({
            id: "s2_p3_c4",
            titulo: "Contenido 4: Normas del Aula y del Hogar",
            resumenCorto: "Expresar permisos, acuerdos y prohibiciones dentro del salón y en casa.",
            subcontenidos: [
              "En el aula: raise your hand, ask permission, keep the classroom clean",
              "En el hogar: do chores, respect schedules, ask before taking things",
              "Prohibiciones con can't: You can't shout, You can't stay up late"
            ],
            explicacion:
              "Tanto en el aula como en casa existen normas que facilitan la convivencia y el respeto.\n\n" +
              "• Usa 'Can I...?' para pedir permiso ('Can I borrow a pen?').\n" +
              "• Usa 'You can't...' para indicar lo que no está permitido ('You can't shout inside').",
            tablas: [
              {
                titulo: "Normas en el Aula y en Casa",
                encabezados: ["Espacio", "Permiso / Acción", "Restricción (can't)"],
                filas: [
                  ["Aula", "Can I open the window?", "You can't use phones during exams."],
                  ["Hogar", "We can help wash dishes.", "You can't stay up late on school nights."]
                ]
              }
            ],
            ejemplos: [
              { en: "You can't shout inside the classroom.", es: "No puedes gritar dentro del salón." },
              { en: "Can I borrow your ruler for a minute?", es: "¿Puedo pedir prestada tu regla por un minuto?" },
              { en: "At home, we can clean our room on Saturdays.", es: "En casa, podemos limpiar nuestro cuarto los sábados." },
              { en: "You can't stay up late on school nights.", es: "No puedes acostarte tarde en noches de escuela." },
              { en: "Can I leave my backpack near the door?", es: "¿Puedo dejar mi mochila cerca de la puerta?" },
              { en: "We can't talk loudly while the teacher explains.", es: "No podemos hablar en voz alta mientras el maestro explica." },
              { en: "Can I use your charger for ten minutes?", es: "¿Puedo usar tu cargador diez minutos?" },
              { en: "You can't bring pets into the classroom.", es: "No puedes meter mascotas al salón." }
            ],
            ejerciciosBase: [
              { pregunta: "Polite classroom permission: '___ I use your dictionary?'", opciones: ["Can", "Am", "Is"], correcta: 0, porqueError: "'Can I use...?' pide permiso de forma sencilla." },
              { pregunta: "At home, we ___ clean our room on Saturdays.", opciones: ["can", "can't to", "are can"], correcta: 0, porqueError: "'can' expresa permiso o posibilidad ('we can clean')." },
              { pregunta: "Classroom rule against shouting: 'You ___ shout here.'", opciones: ["can't", "can", "are"], correcta: 0, porqueError: "'can't' marca la prohibición." },
              { pregunta: "Asking to borrow a pen politely:", opciones: ["Can I borrow a pen?", "I can't borrow a pen?", "Can borrow I a pen?"], correcta: 0, porqueError: "El orden correcto para pedir permiso es 'Can I + verbo base + ...?'." },
              { pregunta: "Home rule on school nights: 'You ___ stay up too late.'", opciones: ["can't", "can't to", "don't can"], correcta: 0, porqueError: "Se usa 'can't + verbo base' sin 'to'." }
            ],
            resumenUnidad: "Expresaste permisos, acuerdos y normas del aula y del hogar con can y can't.",
            puntosClave: [
              "'Can I...?' pide permiso de forma cortés.",
              "'You can't...' indica una regla o restricción."
            ]
          }),
          crearContenido({
            id: "s2_p3_c5",
            titulo: "Contenido 5: Actividades Escolares y Reglas",
            resumenCorto: "Reglas de seguridad, laboratorios y actividades escolares en CETIs 37.",
            subcontenidos: [
              "Laboratorios y talleres: wear safety glasses, no food or drinks",
              "Actividades escolares: work in teams, ask questions, submit tasks on time",
              "Permisos y reglas: Can we work in pairs? / You can't eat in the lab"
            ],
            explicacion:
              "En la escuela y en espacios como laboratorios, bibliotecas o talleres existen reglas específicas que protegen a todos.\n\n" +
              "• Regla de laboratorio: 'You can't eat or drink in the computer lab'.\n" +
              "• Actividad escolar: 'Can we work in pairs for this activity?'.",
            tablas: [
              {
                titulo: "Actividades Escolares y Reglas",
                encabezados: ["Situación Escolar", "Expresión en Inglés", "Español"],
                filas: [
                  ["Laboratorio", "You can't eat or drink here.", "No puedes comer ni beber aquí."],
                  ["Trabajo en clase", "Can we work in pairs?", "¿Podemos trabajar en parejas?"],
                  ["Biblioteca", "You can read quietly here.", "Puedes leer en silencio aquí."]
                ]
              }
            ],
            ejemplos: [
              { en: "We can't bring food into the computer lab.", es: "No podemos meter comida al laboratorio de cómputo." },
              { en: "Can we work in pairs on this project?", es: "¿Podemos trabajar en parejas en este proyecto?" },
              { en: "You can't run near the school stairs.", es: "No puedes correr cerca de las escaleras de la escuela." },
              { en: "Students can use the library computers after class.", es: "Los estudiantes pueden usar las computadoras de la biblioteca después de clase." },
              { en: "Can I turn in my worksheet tomorrow morning?", es: "¿Puedo entregar mi hoja de trabajo mañana por la mañana?" },
              { en: "You can't leave trash on the desks.", es: "No puedes dejar basura en los pupitres." },
              { en: "Can we practice the dialogue together?", es: "¿Podemos practicar el diálogo juntos?" },
              { en: "You can't use cell phones during the quiz.", es: "No puedes usar teléfonos celulares durante el examen corto." }
            ],
            ejerciciosBase: [
              { pregunta: "Rule in the computer lab: 'You ___ eat or drink here.'", opciones: ["can't", "can", "are"], correcta: 0, porqueError: "Para indicar una prohibición o regla negativa se usa 'can't'." },
              { pregunta: "Asking to collaborate with a partner:", opciones: ["Can we work in pairs?", "We can't work in pairs?", "Can work we in pairs?"], correcta: 0, porqueError: "'Can we work in pairs?' es la pregunta correcta para pedir permiso." },
              { pregunta: "Library rule for quiet study:", opciones: ["You can read quietly here.", "You can't read quietly here.", "Can read you here?"], correcta: 0, porqueError: "Leer en silencio en la biblioteca está permitido ('can read')." },
              { pregunta: "Exam rule about phones:", opciones: ["You can't use your phone.", "You can use your phone.", "Can you't use your phone?"], correcta: 0, porqueError: "Durante un examen no se permite usar el teléfono ('can't use')." },
              { pregunta: "Asking permission to submit work:", opciones: ["Can I hand in my task now?", "I can hand in my task now?", "Can hand I my task?"], correcta: 0, porqueError: "La pregunta de permiso inicia con 'Can I + verbo base'." }
            ],
            resumenUnidad: "Aplicaste can y can't en actividades escolares y normas de espacios educativos.",
            puntosClave: [
              "Usa 'can't' para reglas de seguridad o prohibiciones en el aula y laboratorios.",
              "Usa 'Can we...?' para proponer o pedir permiso en actividades escolares."
            ]
          })
        ]
      },
      {
        id: "s2_p4",
        num: 4,
        icono: "🌦️",
        titulo: "Propósito 4: Describe personas, vestimenta y clima respetando la diversidad y el contexto cultural",
        descripcion: "Verbo to be (revisión), have/has, posesivos (his, her, their), present continuous para descripciones, características físicas y vestimenta, clima y estaciones, y adjetivos de clima y ropa.",
        contenidos: [
          crearContenido({
            id: "s2_p4_c1",
            titulo: "Contenido 1: Verbo To Be (Revisión)",
            resumenCorto: "Repaso de am, is y are para describir identidad, estatura, actitud y estado con respeto.",
            subcontenidos: [
              "I am ('m) / He, She, It is ('s) / We, You, They are ('re)",
              "Describir personas con respeto e inclusión",
              "Negativas (isn't, aren't) y preguntas (Is she...?, Are they...?)"
            ],
            explicacion:
              "El verbo 'to be' ('am, is, are') es fundamental para describir quiénes son las personas, cómo se sienten o qué características tienen, siempre desde el respeto y la valoración de la diversidad.\n\n" +
              "• 'I am' para primera persona singular ('I am a CETIs 37 student').\n" +
              "• 'He / She / It is' para singular ('She is tall and kind').\n" +
              "• 'We / You / They are' para plural ('They are friendly and respectful').",
            tablas: [
              {
                titulo: "Revisión del Verbo To Be",
                encabezados: ["Sujeto", "To Be", "Ejemplo"],
                filas: [
                  ["I", "am ('m)", "I am proud of my community."],
                  ["He / She / It", "is ('s)", "She is tall and friendly."],
                  ["We / You / They", "are ('re)", "We are diverse and respectful."]
                ]
              }
            ],
            ejemplos: [
              { en: "She is tall and very friendly with everyone.", es: "Ella es alta y muy amable con todos." },
              { en: "We are diverse students and we respect one another.", es: "Somos estudiantes diversos y nos respetamos unos a otros." },
              { en: "He is a helpful classmate in our group.", es: "Él es un compañero servicial en nuestro grupo." },
              { en: "They are excited about the cultural festival.", es: "Ellos están emocionados por el festival cultural." },
              { en: "I am ready for today's English class.", es: "Estoy listo/a para la clase de inglés de hoy." },
              { en: "She isn't shy when speaking in public.", es: "Ella no es tímida al hablar en público." },
              { en: "Are they new at CETIs 37?", es: "¿Ellos son nuevos en el CETIs 37?" },
              { en: "Our school community is welcoming and inclusive.", es: "Nuestra comunidad escolar es acogedora e inclusiva." }
            ],
            ejerciciosBase: [
              { pregunta: "She ___ tall and friendly.", opciones: ["is", "are", "am"], correcta: 0, porqueError: "Con 'She' en presente de 'to be' se usa 'is'." },
              { pregunta: "They ___ respectful of different traditions.", opciones: ["are", "is", "am"], correcta: 0, porqueError: "Con 'They' (plural) se usa 'are'." },
              { pregunta: "I ___ a second-semester student.", opciones: ["am", "is", "are"], correcta: 0, porqueError: "Con 'I' corresponde 'am'." },
              { pregunta: "___ your classmates ready?", opciones: ["Are", "Is", "Am"], correcta: 0, porqueError: "'your classmates' es plural y lleva 'Are'." },
              { pregunta: "He ___ angry; he is just focused.", opciones: ["isn't", "aren't", "am not"], correcta: 0, porqueError: "Con 'He' en negativo usamos 'isn't'." }
            ],
            resumenUnidad: "Repasaste am, is y are para describir personas y grupos con respeto e inclusión.",
            puntosClave: [
              "'am' con I; 'is' con he/she/it; 'are' con we/you/they.",
              "Describe siempre con respeto hacia las personas y su diversidad."
            ]
          }),
          crearContenido({
            id: "s2_p4_c2",
            titulo: "Contenido 2: Have / Has",
            resumenCorto: "Usar have y has para rasgos físicos, accesorios y pertenencias.",
            subcontenidos: [
              "I / You / We / They + have",
              "He / She / It + has",
              "Rasgos y objetos: short hair, curly hair, glasses, a backpack"
            ],
            explicacion:
              "Para decir qué características físicas o qué objetos/prendas tiene una persona usamos 'have' o 'has'.\n\n" +
              "• Usa 'has' con 'he, she, it' ('He has short black hair', 'She has a blue backpack').\n" +
              "• Usa 'have' con 'I, you, we, they' ('They have colorful umbrellas').",
            tablas: [
              {
                titulo: "Uso de Have y Has",
                encabezados: ["Sujeto", "Forma", "Ejemplo"],
                filas: [
                  ["I / You / We / They", "have", "We have our notebooks ready."],
                  ["He / She / It", "has", "He has curly brown hair."]
                ]
              }
            ],
            ejemplos: [
              { en: "He has short black hair and glasses.", es: "Él tiene el cabello negro corto y lentes." },
              { en: "She has a warm sweater in her backpack.", es: "Ella tiene un suéter abrigador en su mochila." },
              { en: "They have traditional embroidered bags.", es: "Ellos tienen bolsas bordadas tradicionales." },
              { en: "I have long dark hair.", es: "Tengo el cabello largo y oscuro." },
              { en: "She has a bright smile.", es: "Ella tiene una sonrisa amable." },
              { en: "He has a new jacket for cold mornings.", es: "Él tiene una chamarra nueva para las mañanas frías." },
              { en: "We have different styles and tastes.", es: "Tenemos distintos estilos y gustos." },
              { en: "Does she have her umbrella today?", es: "¿Ella trae/tiene su paraguas hoy?" }
            ],
            ejerciciosBase: [
              { pregunta: "He ___ short curly hair.", opciones: ["has", "is", "are"], correcta: 0, porqueError: "Para tener rasgos físicos con 'He' usamos 'has'." },
              { pregunta: "She ___ glasses and a red backpack.", opciones: ["has", "have", "are"], correcta: 0, porqueError: "Con 'She' se usa 'has'." },
              { pregunta: "They ___ colorful hats.", opciones: ["have", "has", "is"], correcta: 0, porqueError: "Con 'They' (plural) se usa 'have'." },
              { pregunta: "I ___ a warm scarf for winter.", opciones: ["have", "has", "is"], correcta: 0, porqueError: "Con 'I' se usa 'have'." },
              { pregunta: "Does he ___ a raincoat?", opciones: ["have", "has", "having"], correcta: 0, porqueError: "En preguntas con 'Does', el verbo vuelve a su forma base: 'have'." }
            ],
            resumenUnidad: "Aplicaste have y has para describir rasgos físicos y pertenencias de distintas personas.",
            puntosClave: [
              "'has' con he/she/it; 'have' con I/you/we/they."
            ]
          }),
          crearContenido({
            id: "s2_p4_c3",
            titulo: "Contenido 3: Adjetivos Posesivos (his, her, their)",
            resumenCorto: "Indicar de quién es la ropa o pertenencia usando his, her y their.",
            subcontenidos: [
              "his = su (de él / he)",
              "her = su (de ella / she)",
              "their = su (de ellos o ellas / they)"
            ],
            explicacion:
              "Los adjetivos posesivos van antes del sustantivo (ropa, objeto o rasgo) y concuerdan con el poseedor.\n\n" +
              "• 'his' se refiere a un hombre o niño ('His jacket is green').\n" +
              "• 'her' se refiere a una mujer o niña ('Her blouse is embroidered').\n" +
              "• 'their' se refiere a varias personas ('Their hats are colorful').",
            tablas: [
              {
                titulo: "Adjetivos Posesivos Clave",
                encabezados: ["Poseedor", "Posesivo", "Ejemplo"],
                filas: [
                  ["He (él)", "his", "His sweater is warm."],
                  ["She (ella)", "her", "Her coat is blue."],
                  ["They (ellos/ellas)", "their", "Their clothes are comfortable."]
                ]
              }
            ],
            ejemplos: [
              { en: "This is Mateo's cap. His cap is red.", es: "Esta es la gorra de Mateo. Su gorra es roja." },
              { en: "Her boots are brown and her scarf is warm.", es: "Sus botas son cafés y su bufanda es abrigadora." },
              { en: "Sofia and Ana are here. Their clothes are colorful.", es: "Sofía y Ana están aquí. Su ropa es colorida." },
              { en: "He has short black hair and his jacket is gray.", es: "Él tiene el cabello negro corto y su chamarra es gris." },
              { en: "Her traditional outfit reflects her local culture.", es: "Su atuendo tradicional refleja su cultura local." },
              { en: "Their umbrellas are open because it is raining.", es: "Sus paraguas están abiertos porque está lloviendo." },
              { en: "His hoodie is comfortable on windy days.", es: "Su sudadera con capucha es cómoda en días con viento." },
              { en: "I respect their customs and traditions.", es: "Respeto sus costumbres y tradiciones." }
            ],
            ejerciciosBase: [
              { pregunta: "This is Mateo's cap. ___ cap is red.", opciones: ["His", "Her", "Their"], correcta: 0, porqueError: "El adjetivo posesivo de 'Mateo' (he) es 'His'." },
              { pregunta: "Sofia and Ana are here. ___ clothes are colorful.", opciones: ["Their", "His", "Its"], correcta: 0, porqueError: "Para un grupo plural ('Sofia and Ana') el posesivo es 'Their'." },
              { pregunta: "Valeria is wearing ___ favorite sweater.", opciones: ["her", "his", "their"], correcta: 0, porqueError: "Para 'Valeria' (she) el posesivo es 'her'." },
              { pregunta: "The students put ___ bags on the chairs.", opciones: ["their", "his", "her"], correcta: 0, porqueError: "Para 'The students' (they) el posesivo es 'their'." },
              { pregunta: "Carlos likes ___ new sneakers.", opciones: ["his", "her", "their"], correcta: 0, porqueError: "Para 'Carlos' (he) el posesivo es 'his'." }
            ],
            resumenUnidad: "Utilizaste his, her y their para hablar con precisión y respeto sobre ropa y pertenencias.",
            puntosClave: [
              "'his' = de él; 'her' = de ella; 'their' = de ellos/ellas.",
              "No llevan apostrofe y siempre van antes del sustantivo."
            ]
          }),
          crearContenido({
            id: "s2_p4_c4",
            titulo: "Contenido 4: Present Continuous para Descripciones",
            resumenCorto: "Describir qué ropa lleva puesta alguien o qué está pasando ahora con be + verbo-ing.",
            subcontenidos: [
              "Estructura: am / is / are + verbo en -ing",
              "Uso frecuente con 'wearing' y 'carrying' en descripciones",
              "Acompañado de expresiones como 'today' o 'right now'"
            ],
            explicacion:
              "El 'Present Continuous' ('am/is/are + verbo-ing') se usa para describir lo que una persona lleva puesto o está haciendo en este momento o en estos días.\n\n" +
              "• Ejemplo con vestimenta: 'She is wearing a traditional embroidered blouse today'.\n" +
              "• Ejemplo con acción actual: 'They are walking to school because it is sunny'.",
            tablas: [
              {
                titulo: "Present Continuous en Descripciones",
                encabezados: ["Sujeto", "Be + -ing", "Ejemplo"],
                filas: [
                  ["I", "am wearing", "I am wearing a light jacket today."],
                  ["He / She", "is wearing", "She is wearing a warm sweater."],
                  ["We / They", "are wearing", "They are wearing boots and coats."]
                ]
              }
            ],
            ejemplos: [
              { en: "She is wearing a traditional embroidered blouse today.", es: "Ella lleva puesta una blusa bordada tradicional hoy." },
              { en: "They are wearing comfortable hoodies for the cool morning.", es: "Ellos llevan sudaderas cómodas para la mañana fresca." },
              { en: "He is wearing glasses and a blue shirt.", es: "Él lleva lentes y una camisa azul." },
              { en: "She is carrying a colorful umbrella in the rain.", es: "Ella lleva un paraguas colorido bajo la lluvia." },
              { en: "We are walking together in the sunny park.", es: "Estamos caminando juntos en el parque soleado." },
              { en: "She is wearing a cozy sweater in winter.", es: "Ella lleva un suéter cómodo en invierno." },
              { en: "They are wearing light T-shirts because it is hot.", es: "Ellos llevan camisetas ligeras porque hace calor." },
              { en: "He is wearing his school uniform today.", es: "Él lleva puesto su uniforme escolar hoy." }
            ],
            ejerciciosBase: [
              { pregunta: "She ___ wearing a warm sweater today.", opciones: ["is", "has", "are"], correcta: 0, porqueError: "Para 'wearing' en presente continuo con 'She' se usa 'is'." },
              { pregunta: "They are ___ jackets because it is windy.", opciones: ["wearing", "wear", "wears"], correcta: 0, porqueError: "Tras 'are' en presente continuo se usa la forma '-ing': 'wearing'." },
              { pregunta: "I am ___ a light T-shirt this afternoon.", opciones: ["wearing", "wear", "wears"], correcta: 0, porqueError: "Con 'I am' se usa 'wearing'." },
              { pregunta: "He ___ carrying a backpack right now.", opciones: ["is", "are", "am"], correcta: 0, porqueError: "Con 'He' y 'carrying' corresponde 'is'." },
              { pregunta: "We ___ walking in the cool breeze.", opciones: ["are", "is", "am"], correcta: 0, porqueError: "Con 'We' se usa 'are walking'." }
            ],
            resumenUnidad: "Describiste vestimenta y acciones del momento usando am/is/are + verbo-ing.",
            puntosClave: [
              "Siempre lleva 'am / is / are' + verbo terminado en '-ing'.",
              "'wearing' es el verbo clave para describir qué ropa trae puesta alguien."
            ]
          }),
          crearContenido({
            id: "s2_p4_c5",
            titulo: "Contenido 5: Características Físicas y Vestimenta",
            resumenCorto: "Vocabulario para describir rasgos físicos y prendas cotidianas o culturales con respeto.",
            subcontenidos: [
              "Rasgos: tall, short, curly/straight hair, glasses",
              "Prendas: T-shirt, blouse, shirt, sweater, hoodie, jacket, coat, pants, skirt, boots, shoes",
              "Respeto a la diversidad cultural y estilos de vestir"
            ],
            explicacion:
              "Al describir la apariencia física y la vestimenta de otras personas en el aula o en la comunidad, empleamos vocabulario descriptivo claro y respetuoso.\n\n" +
              "• Rasgos: 'tall, short, straight/curly hair, glasses'.\n" +
              "• Ropa: 'T-shirt, blouse, sweater, hoodie, jacket, coat, raincoat, boots, traditional clothes'.",
            tablas: [
              {
                titulo: "Características Físicas y Vestimenta",
                encabezados: ["Categoría", "Palabras en Inglés", "Significado"],
                filas: [
                  ["Rasgos", "tall, short, curly hair, glasses", "alto/a, bajo/a, cabello rizado, lentes"],
                  ["Prendas superiores", "T-shirt, blouse, sweater, hoodie", "camiseta, blusa, suéter, sudadera"],
                  ["Abrigo y calzado", "jacket, coat, raincoat, boots", "chamarra, abrigo, impermeable, botas"]
                ]
              }
            ],
            ejemplos: [
              { en: "She is wearing a traditional embroidered blouse today.", es: "Ella lleva puesta una blusa bordada tradicional hoy." },
              { en: "He has short black hair and his jacket is gray.", es: "Él tiene el cabello negro corto y su chamarra es gris." },
              { en: "Her boots are brown and her scarf is warm.", es: "Sus botas son cafés y su bufanda es abrigadora." },
              { en: "He is wearing glasses and a blue shirt.", es: "Él lleva lentes y una camisa azul." },
              { en: "Their traditional clothes are colorful and meaningful.", es: "Su vestimenta tradicional es colorida y significativa." },
              { en: "She has a backpack and is walking to class.", es: "Ella tiene una mochila y está caminando a clase." },
              { en: "He wears comfortable sneakers every day.", es: "Él usa tenis cómodos todos los días." },
              { en: "She has straight dark hair and a warm coat.", es: "Ella tiene el cabello lacio y oscuro y un abrigo calientito." }
            ],
            ejerciciosBase: [
              { pregunta: "Garment worn on top in hot weather:", opciones: ["T-shirt", "heavy coat", "winter boots"], correcta: 0, porqueError: "'T-shirt' es una camiseta ligera." },
              { pregunta: "Item worn to protect from rain:", opciones: ["raincoat", "sunglasses only", "sandals only"], correcta: 0, porqueError: "Para la lluvia se usa un impermeable ('raincoat')." },
              { pregunta: "Word for lenses worn to see better:", opciones: ["glasses", "gloves", "boots"], correcta: 0, porqueError: "'glasses' son los lentes." },
              { pregunta: "Footwear often worn in cold or muddy weather:", opciones: ["boots", "caps", "scarves"], correcta: 0, porqueError: "'boots' son las botas." },
              { pregunta: "Sweater with a hood:", opciones: ["hoodie", "skirt", "belt"], correcta: 0, porqueError: "'hoodie' es una sudadera con capucha." }
            ],
            resumenUnidad: "Empleaste vocabulario de características físicas y vestimenta respetando la diversidad.",
            puntosClave: [
              "Combina 'is/are' para estatura y actitud, 'has/have' para rasgos, y 'wearing' para la ropa."
            ]
          }),
          crearContenido({
            id: "s2_p4_c6",
            titulo: "Contenido 6: Clima y Estaciones",
            resumenCorto: "Condiciones del tiempo atmosférico y estaciones del año en inglés.",
            subcontenidos: [
              "Clima: sunny, cloudy, rainy, windy, hot, cold, warm, cool",
              "Estaciones: spring, summer, autumn / fall, winter",
              "Uso común con 'It is...': It is sunny / It is raining"
            ],
            explicacion:
              "En inglés hablamos del clima y las estaciones del año usando 'It is...' seguido de adjetivos meteorológicos o nombres de estación.\n\n" +
              "• Clima: 'sunny' (soleado), 'cloudy' (nublado), 'rainy' (lluvioso), 'windy' (con viento), 'hot' (caluroso), 'cold' (frío), 'warm' (cálido/templado), 'cool' (fresco).\n" +
              "• Estaciones: 'spring' (primavera), 'summer' (verano), 'autumn / fall' (otoño), 'winter' (invierno).",
            tablas: [
              {
                titulo: "Clima y Estaciones del Año",
                encabezados: ["Estación / Tipo", "Inglés", "Español"],
                filas: [
                  ["Estaciones", "spring, summer, autumn/fall, winter", "primavera, verano, otoño, invierno"],
                  ["Temperatura", "hot, warm, cool, cold", "caluroso, cálido/templado, fresco, frío"],
                  ["Condición", "sunny, cloudy, rainy, windy", "soleado, nublado, lluvioso, ventoso"]
                ]
              }
            ],
            ejemplos: [
              { en: "It is sunny and warm in spring.", es: "Está soleado y templado en primavera." },
              { en: "It is very hot in summer.", es: "Hace mucho calor en verano." },
              { en: "It is cold and windy today.", es: "Hace frío y viento hoy." },
              { en: "It is rainy this afternoon.", es: "Está lluvioso esta tarde." },
              { en: "Autumn leaves are falling in the park.", es: "Las hojas de otoño están cayendo en el parque." },
              { en: "Winter mornings are cold in our town.", es: "Las mañanas de invierno son frías en nuestro pueblo." },
              { en: "The weather is cloudy and cool right now.", es: "El clima está nublado y fresco ahora mismo." },
              { en: "Spring brings warmer days and flowers.", es: "La primavera trae días más cálidos y flores." }
            ],
            ejerciciosBase: [
              { pregunta: "Season after summer and before winter:", opciones: ["autumn", "spring", "noon"], correcta: 0, porqueError: "Después del verano ('summer') y antes del invierno ('winter') viene 'autumn' (o 'fall')." },
              { pregunta: "Weather with strong air movement:", opciones: ["windy", "sunny", "cloudy"], correcta: 0, porqueError: "'windy' significa ventoso / con viento." },
              { pregunta: "Season when flowers grow and weather gets warmer:", opciones: ["spring", "winter", "midnight"], correcta: 0, porqueError: "'spring' es la primavera." },
              { pregunta: "Weather with lots of water falling from the sky:", opciones: ["rainy", "sunny", "windy"], correcta: 0, porqueError: "'rainy' significa lluvioso." },
              { pregunta: "Coldest season of the year:", opciones: ["winter", "summer", "spring"], correcta: 0, porqueError: "'winter' es el invierno." }
            ],
            resumenUnidad: "Identificaste las estaciones del año y las condiciones del clima más comunes en inglés.",
            puntosClave: [
              "Estaciones: 'spring, summer, autumn/fall, winter'.",
              "Usa 'It is...' para describir cómo está el clima."
            ]
          }),
          crearContenido({
            id: "s2_p4_c7",
            titulo: "Contenido 7: Adjetivos Relacionados con el Clima y la Ropa",
            resumenCorto: "Elegir y describir prendas usando adjetivos como warm, light, comfortable, heavy o cool.",
            subcontenidos: [
              "Adjetivos de ropa y abrigo: warm (abrigador), light (ligero), heavy (grueso), comfortable (cómodo)",
              "Relación clima-ropa: calor -> light / cool; frío -> warm / heavy",
              "Describir la vestimenta según el contexto diario"
            ],
            explicacion:
              "Conectar el clima con adjetivos de ropa te permite explicar qué conviene ponerse según el día.\n\n" +
              "• En días calurosos ('hot') preferimos prendas ligeras ('light') y frescas ('cool').\n" +
              "• En días fríos o con viento ('cold / windy') elegimos ropa abrigadora ('warm') o gruesa ('heavy') y cómoda ('comfortable').",
            tablas: [
              {
                titulo: "Adjetivos de Clima y Vestimenta",
                encabezados: ["Adjetivo", "Significado", "Uso en Contexto"],
                filas: [
                  ["warm", "abrigador / cálido", "Wear a warm sweater in winter."],
                  ["light", "ligero", "I wear a light T-shirt in summer."],
                  ["comfortable", "cómodo", "Comfortable shoes are great for walking."]
                ]
              }
            ],
            ejemplos: [
              { en: "It is very hot in summer, so I wear a light T-shirt.", es: "Hace mucho calor en verano, así que uso una camiseta ligera." },
              { en: "It is cold and windy today; wear a warm jacket.", es: "Hace frío y viento hoy; ponte una chamarra abrigadora." },
              { en: "It is rainy this afternoon, so take a waterproof raincoat.", es: "Está lluvioso esta tarde, así que lleva un impermeable." },
              { en: "She is wearing a cozy, warm sweater in winter.", es: "Ella lleva un suéter cómodo y abrigador en invierno." },
              { en: "Comfortable sneakers help when walking long distances.", es: "Los tenis cómodos ayudan al caminar largas distancias." },
              { en: "A light shirt is better than a heavy coat in warm weather.", es: "Una camisa ligera es mejor que un abrigo pesado en clima cálido." },
              { en: "His jacket is warm enough for cool mornings.", es: "Su chamarra es lo bastante abrigadora para mañanas frescas." },
              { en: "They choose comfortable clothes for school activities.", es: "Ellos eligen ropa cómoda para las actividades escolares." }
            ],
            ejerciciosBase: [
              { pregunta: "In cold winter weather, people wear ___ clothes.", opciones: ["warm", "hot", "empty"], correcta: 0, porqueError: "'warm' significa abrigador o cálido." },
              { pregunta: "In hot summer weather, a ___ T-shirt is a good choice.", opciones: ["light", "heavy", "frozen"], correcta: 0, porqueError: "'light' significa ligero en contraste con 'heavy' (pesado/grueso)." },
              { pregunta: "Shoes that do not hurt your feet are ___.", opciones: ["comfortable", "rainy", "cloudy"], correcta: 0, porqueError: "'comfortable' significa cómodo." },
              { pregunta: "A thick winter coat feels ___.", opciones: ["heavy", "light", "sunny"], correcta: 0, porqueError: "'heavy' describe prendas gruesas o pesadas." },
              { pregunta: "A ___ breeze feels nice on a warm day.", opciones: ["cool", "heavy", "rainy"], correcta: 0, porqueError: "'cool' significa fresco." }
            ],
            resumenUnidad: "Relacionaste adjetivos del clima y de la ropa para describir atuendos adecuados a cada situación.",
            puntosClave: [
              "'warm' y 'heavy' combinan con frío; 'light' y 'cool' combinan con calor."
            ]
          })
        ]
      },
      {
        id: "s2_p5",
        num: 5,
        icono: "🔍",
        titulo: "Propósito 5: Compara personas, lugares y objetos en contextos cercanos",
        descripcion: "Comparativos (bigger than, more interesting than), adjetivos de una y dos sílabas, personas, lugares y objetos, y preferencias y elecciones.",
        contenidos: [
          crearContenido({
            id: "s2_p5_c1",
            titulo: "Contenido 1: Comparativos (bigger than, more interesting than)",
            resumenCorto: "Formar oraciones comparativas con -er / -ier y 'more + adjetivo + than'.",
            subcontenidos: [
              "Adjetivos cortos / -y: adjetivo + -er / -ier + than (bigger than, easier than)",
              "Adjetivos largos: more + adjetivo + than (more interesting than)",
              "Irregulares frecuentes: good -> better than, bad -> worse than"
            ],
            explicacion:
              "Usamos los comparativos para contrastar dos personas, lugares, objetos o situaciones y siempre acompañamos el adjetivo comparativo con 'than' ('que').\n\n" +
              "• Con adjetivos cortos o terminados en '-y': agregamos '-er' o cambiamos '-y' por '-ier' ('bigger than', 'easier than').\n" +
              "• Con adjetivos largos (de dos o más sílabas sin '-y'): usamos 'more + adjetivo + than' ('more interesting than', 'more comfortable than').",
            tablas: [
              {
                titulo: "Patrones de Comparativos",
                encabezados: ["Tipo de Adjetivo", "Estructura", "Ejemplo"],
                filas: [
                  ["Corto (1 sílaba)", "adjetivo + -er than", "bigger than / taller than"],
                  ["Terminado en -y", "base (-y) + -ier than", "easier than / busier than"],
                  ["Largo (2+ sílabas)", "more + adjetivo + than", "more interesting than"]
                ]
              }
            ],
            ejemplos: [
              { en: "My school is bigger than the elementary school near here.", es: "Mi preparatoria es más grande que la primaria que está cerca de aquí." },
              { en: "This book is more interesting than that comic.", es: "Este libro es más interesante que aquel cómic." },
              { en: "The city park is quieter than the main avenue.", es: "El parque de la ciudad es más tranquilo que la avenida principal." },
              { en: "My new sneakers are lighter than my old ones.", es: "Mis tenis nuevos son más ligeros que los viejos." },
              { en: "Saturday is busier than Tuesday at the market.", es: "El sábado está más concurrido que el martes en el mercado." },
              { en: "This chair is more comfortable than the wooden bench.", es: "Esta silla es más cómoda que la banca de madera." },
              { en: "A train is faster than a bus in heavy traffic.", es: "Un tren es más rápido que un autobús con mucho tráfico." },
              { en: "Her explanation is clearer than the first one.", es: "Su explicación es más clara que la primera." }
            ],
            ejerciciosBase: [
              { pregunta: "A city is usually ___ than a small town.", opciones: ["bigger", "biger", "more big"], correcta: 0, porqueError: "'big' es CVC corto y duplica la 'g': 'bigger than'." },
              { pregunta: "This documentary is ___ than the movie.", opciones: ["more interesting", "interestinger", "more interestinger"], correcta: 0, porqueError: "'interesting' usa 'more interesting than'." },
              { pregunta: "English is ___ than it was last month.", opciones: ["easier", "easyer", "more easy"], correcta: 0, porqueError: "'easy' cambia '-y' por '-ier': 'easier than'." },
              { pregunta: "Choose the correct comparison:", opciones: ["This sofa is more comfortable than that chair.", "This sofa is comfortabler than that chair.", "This sofa is more comfortabler than that chair."], correcta: 0, porqueError: "Con 'comfortable' usamos 'more comfortable than'." },
              { pregunta: "The train is ___ than the bus.", opciones: ["faster", "more fast", "fastier"], correcta: 0, porqueError: "'fast' es de una sílaba y forma 'faster than'." }
            ],
            resumenUnidad: "Formaste comparativos correctos con -er, -ier y 'more ... than' junto con 'than'.",
            puntosClave: [
              "No combines 'more' con '-er' al mismo tiempo.",
              "Usa 'than' para conectar los dos elementos que comparas."
            ]
          }),
          crearContenido({
            id: "s2_p5_c2",
            titulo: "Contenido 2: Adjetivos de una y dos sílabas",
            resumenCorto: "Reglas de una sílaba, consonante-vocal-consonante y dos sílabas terminadas en -y.",
            subcontenidos: [
              "1 sílaba normal: tall -> taller, fast -> faster, cheap -> cheaper",
              "1 sílaba CVC corto: big -> bigger, hot -> hotter, thin -> thinner",
              "2 sílabas con -y: easy -> easier, noisy -> noisier, busy -> busier"
            ],
            explicacion:
              "En los adjetivos de una y dos sílabas en inglés aplicamos reglas ortográficas precisas al formar el comparativo.\n\n" +
              "• Si es corto y termina en consonante-vocal-consonante acentuada ('big, hot'), duplicamos la última consonante ('bigger, hotter').\n" +
              "• Si termina en '-y' ('easy, busy, noisy'), cambiamos la '-y' por '-ier'.",
            tablas: [
              {
                titulo: "Adjetivos de 1 y 2 Sílabas",
                encabezados: ["Regla", "Base", "Comparativo"],
                filas: [
                  ["+ -er", "tall / cheap / fast", "taller / cheaper / faster"],
                  ["Doble consonante", "big / hot", "bigger / hotter"],
                  ["-y -> -ier", "easy / busy / noisy", "easier / busier / noisier"]
                ]
              }
            ],
            ejemplos: [
              { en: "The market on Sunday is busier than on Monday.", es: "El mercado del domingo está más concurrido que el del lunes." },
              { en: "This notebook is cheaper than the blue one.", es: "Este cuaderno es más barato que el azul." },
              { en: "July is hotter than January in many places.", es: "Julio es más caluroso que enero en muchos lugares." },
              { en: "The library is quieter than the noisy cafeteria.", es: "La biblioteca es más tranquila que la cafetería ruidosa." },
              { en: "My cousin is younger than me.", es: "Mi primo/a es más joven / menor que yo." },
              { en: "The bakery is closer to my house than the bank.", es: "La panadería está más cerca de mi casa que el banco." },
              { en: "That street is narrower than the main avenue.", es: "Esa calle es más angosta que la avenida principal." },
              { en: "This task is easier than the previous one.", es: "Esta tarea es más fácil que la anterior." }
            ],
            ejerciciosBase: [
              { pregunta: "The market on Sunday is ___ than on Monday.", opciones: ["busier", "busyier", "more busy"], correcta: 0, porqueError: "'busy' cambia '-y' por '-ier': 'busier than'." },
              { pregunta: "The library is ___ than the noisy cafeteria.", opciones: ["quieter", "more quietest", "quiet"], correcta: 0, porqueError: "'quiet' forma su comparativo con '-er': 'quieter than'." },
              { pregunta: "This pen is ___ than that expensive one.", opciones: ["cheaper", "more cheap", "cheapier"], correcta: 0, porqueError: "'cheap' es de una sílaba y hace 'cheaper than'." },
              { pregunta: "Summer is usually ___ than spring.", opciones: ["hotter", "hoter", "more hot"], correcta: 0, porqueError: "'hot' duplica la 't' en comparativo: 'hotter than'." },
              { pregunta: "My brother is ___ than me; he is twelve.", opciones: ["younger", "more young", "youngest"], correcta: 0, porqueError: "'young' en comparativo es 'younger than'." }
            ],
            resumenUnidad: "Aplicaste las reglas de comparativos en adjetivos de una y dos sílabas.",
            puntosClave: [
              "'big -> bigger', 'hot -> hotter', 'easy -> easier', 'busy -> busier'."
            ]
          }),
          crearContenido({
            id: "s2_p5_c3",
            titulo: "Contenido 3: Personas, Lugares y Objetos",
            resumenCorto: "Comparar compañeros, espacios escolares/comunitarios y objetos cotidianos.",
            subcontenidos: [
              "Personas: taller/shorter, older/younger",
              "Lugares: bigger/smaller, quieter/noisier, closer/farther",
              "Objetos: cheaper/more expensive, lighter/heavier, newer/older"
            ],
            explicacion:
              "En tu entorno diario puedes comparar personas, lugares y objetos para describir diferencias concretas y objetivas.\n\n" +
              "• Lugares: 'The library is quieter than the yard'.\n" +
              "• Objetos: 'My phone is newer than my brother's phone'.\n" +
              "• Personas: 'My sister is older than me'.",
            tablas: [
              {
                titulo: "Comparación por Categoría",
                encabezados: ["Categoría", "Adjetivos Comunes", "Ejemplo"],
                filas: [
                  ["Personas", "older/younger, taller/shorter", "She is taller than her brother."],
                  ["Lugares", "bigger/smaller, quieter/noisier", "The park is quieter than the avenue."],
                  ["Objetos", "cheaper/more expensive, lighter", "This bag is lighter than that one."]
                ]
              }
            ],
            ejemplos: [
              { en: "The school library is quieter than the yard.", es: "La biblioteca de la escuela es más tranquila que el patio." },
              { en: "My phone is newer than my brother's phone.", es: "Mi teléfono es más nuevo que el de mi hermano." },
              { en: "My sister is younger than me.", es: "Mi hermana es menor que yo." },
              { en: "That café is closer to school than the bakery.", es: "Esa cafetería está más cerca de la escuela que la panadería." },
              { en: "This backpack is lighter than my old one.", es: "Esta mochila es más ligera que la mía anterior." },
              { en: "The community plaza is bigger than the small square.", es: "La plaza comunitaria es más grande que la plazoleta." },
              { en: "This tablet is more expensive than that notebook.", es: "Esta tableta es más cara que ese cuaderno." },
              { en: "Our classroom is cooler than the room upstairs.", es: "Nuestro salón está más fresco que el salón de arriba." }
            ],
            ejerciciosBase: [
              { pregunta: "The bakery is ___ to my house than the bank.", opciones: ["closer", "more closer", "closest"], correcta: 0, porqueError: "'close' forma 'closer than' para comparar distancias." },
              { pregunta: "This bag is ___ than that heavy box.", opciones: ["lighter", "more light", "lightier"], correcta: 0, porqueError: "'light' forma el comparativo con '-er': 'lighter than'." },
              { pregunta: "The park is ___ than the busy street.", opciones: ["quieter", "more quiet", "quietest"], correcta: 0, porqueError: "'quiet' forma 'quieter than'." },
              { pregunta: "My cousin is ___ than me by two years.", opciones: ["older", "more old", "oldest"], correcta: 0, porqueError: "'old' en comparativo es 'older than'." },
              { pregunta: "This laptop is ___ than the old desktop.", opciones: ["newer", "more new", "newest"], correcta: 0, porqueError: "'new' forma 'newer than'." }
            ],
            resumenUnidad: "Comparaste personas, lugares y objetos de tu entorno cotidiano usando estructuras comparativas.",
            puntosClave: [
              "Elige el adjetivo según el rasgo que quieras contrastar: tamaño, distancia, precio o ruido."
            ]
          }),
          crearContenido({
            id: "s2_p5_c4",
            titulo: "Contenido 4: Preferencias y Elecciones",
            resumenCorto: "Justificar preferencias y elecciones cotidianas apoyándote en comparativos.",
            subcontenidos: [
              "Expresar elecciones: I prefer..., I choose..., For me...",
              "Comparativos irregulares: good -> better than, bad -> worse than",
              "Conectar gustos personales con razones comparativas"
            ],
            explicacion:
              "Cuando eliges entre dos opciones o expresas una preferencia, los comparativos te permiten explicar por qué prefieres una sobre otra.\n\n" +
              "• Ejemplo: 'I prefer the park because it is cleaner than the street'.\n" +
              "• Recuerda los irregulares: 'good' se vuelve 'better than' ('better', no 'gooder') y 'bad' se vuelve 'worse than'.",
            tablas: [
              {
                titulo: "Comparativos Irregulares y Preferencias",
                encabezados: ["Base", "Comparativo", "Ejemplo de Elección"],
                filas: [
                  ["good", "better than", "Homemade food is better than fast food for me."],
                  ["bad", "worse than", "Traffic at 8:00 a.m. is worse than at noon."]
                ]
              }
            ],
            ejemplos: [
              { en: "I prefer the park because it is cleaner than the street.", es: "Prefiero el parque porque está más limpio que la calle." },
              { en: "For me, fruit is better than candy.", es: "Para mí, la fruta es mejor que los dulces." },
              { en: "Walking to the store is faster than driving today.", es: "Caminar a la tienda es más rápido que manejar hoy." },
              { en: "I choose the quieter table to study better.", es: "Elijo la mesa más tranquila para estudiar mejor." },
              { en: "Reading a book is more relaxing than scrolling for hours.", es: "Leer un libro es más relajante que desplazarse en pantallas por horas." },
              { en: "This option is better than the other one for our team.", es: "Esta opción es mejor que la otra para nuestro equipo." },
              { en: "I prefer studying in the morning because my mind is fresher.", es: "Prefiero estudiar por la mañana porque mi mente está más fresca." },
              { en: "A sunny day is better than a stormy day for an outing.", es: "Un día soleado es mejor que un día de tormenta para salir." }
            ],
            ejerciciosBase: [
              { pregunta: "For me, fruit is ___ than candy.", opciones: ["better", "gooder", "more good"], correcta: 0, porqueError: "El comparativo irregular de 'good' es 'better than'." },
              { pregunta: "I prefer the library because it is ___ than the hall.", opciones: ["quieter", "more quietest", "quietest"], correcta: 0, porqueError: "'quieter than' justifica por qué se prefiere la biblioteca." },
              { pregunta: "Rainy traffic is often ___ than sunny traffic.", opciones: ["worse", "badder", "more bad"], correcta: 0, porqueError: "El comparativo irregular de 'bad' es 'worse than'." },
              { pregunta: "I choose this notebook because it is ___ than that one.", opciones: ["cheaper", "more cheap", "cheapest"], correcta: 0, porqueError: "Para comparar dos opciones usamos 'cheaper than'." },
              { pregunta: "She prefers reading because it is ___ than watching TV.", opciones: ["more relaxing", "relaxinger", "more relaxinger"], correcta: 0, porqueError: "'relaxing' usa 'more relaxing than'." }
            ],
            resumenUnidad: "Expresaste preferencias y elecciones personales respaldadas por adjetivos comparativos.",
            puntosClave: [
              "'good -> better than' y 'bad -> worse than'.",
              "Usa 'because + comparativo than' para explicar tus elecciones."
            ]
          })
        ]
      },
      {
        id: "s2_p6",
        num: 6,
        icono: "🗺️",
        titulo: "Propósito 6: Pregunta cómo llegar a un lugar y orienta a otras personas en su comunidad",
        descripcion: "Imperativos (go straight, turn left), there is/are (revisión), preposiciones de movimiento (into, across, next to), lugares en la ciudad, medios de transporte e indicaciones de ubicación.",
        contenidos: [
          crearContenido({
            id: "s2_p6_c1",
            titulo: "Contenido 1: Imperativos (go straight, turn left)",
            resumenCorto: "Dar instrucciones claras de dirección con verbos imperativos en forma base.",
            subcontenidos: [
              "Go straight (sigue derecho), Turn left (gira a la izquierda), Turn right (gira a la derecha)",
              "Walk two blocks / Walk along Main Street",
              "Imperativos negativos con Don't: Don't cross without looking"
            ],
            explicacion:
              "Cuando orientas a alguien sobre cómo llegar a un lugar en tu comunidad, usamos el modo imperativo: el verbo en forma base sin sujeto explícito.\n\n" +
              "• Ejemplos afirmativos: 'Go straight for two blocks', 'Turn left at the corner', 'Turn right at the traffic light'.\n" +
              "• Forma negativa: anteponemos 'Don't' ('Don't turn right yet').",
            tablas: [
              {
                titulo: "Imperativos para Dar Direcciones",
                encabezados: ["Imperativo", "Traducción"],
                filas: [
                  ["Go straight", "Sigue derecho"],
                  ["Turn left / Turn right", "Gira a la izquierda / Gira a la derecha"],
                  ["Walk two blocks", "Camina dos cuadras"],
                  ["Don't cross here", "No cruces aquí"]
                ]
              }
            ],
            ejemplos: [
              { en: "Go straight for two blocks and turn left.", es: "Sigue derecho dos cuadras y gira a la izquierda." },
              { en: "Turn right at the traffic light, please.", es: "Gira a la derecha en el semáforo, por favor." },
              { en: "Walk two blocks and look for the school gate.", es: "Camina dos cuadras y busca la entrada de la escuela." },
              { en: "Don't cross the avenue without looking both ways.", es: "No cruces la avenida sin mirar a ambos lados." },
              { en: "Go straight ahead until you see the park.", es: "Sigue derecho hasta que veas el parque." },
              { en: "Turn left at the corner near the bakery.", es: "Gira a la izquierda en la esquina cerca de la panadería." },
              { en: "Stop at the crosswalk and wait for the green light.", es: "Detente en el paso peatonal y espera la luz verde." },
              { en: "Follow this street for one block.", es: "Sigue esta calle por una cuadra." }
            ],
            ejerciciosBase: [
              { pregunta: "To tell someone to move forward without turning:", opciones: ["Go straight", "Turn left", "Go into"], correcta: 0, porqueError: "'Go straight' significa sigue derecho." },
              { pregunta: "At the corner, ___ right.", opciones: ["turn", "turning", "to turn"], correcta: 0, porqueError: "El imperativo usa el verbo en forma base sin sujeto: 'turn right'." },
              { pregunta: "Negative instruction before crossing: '___ cross without looking.'", opciones: ["Don't", "Doesn't", "Not"], correcta: 0, porqueError: "El imperativo negativo empieza con 'Don't'." },
              { pregunta: "Direction to go to the left side:", opciones: ["Turn left", "Turn right", "Go straight"], correcta: 0, porqueError: "'Turn left' significa gira a la izquierda." },
              { pregunta: "Instruction to walk a short distance: '___ two blocks.'", opciones: ["Walk", "Walking", "Walks"], correcta: 0, porqueError: "El imperativo lleva verbo base: 'Walk'." }
            ],
            resumenUnidad: "Diste indicaciones precisas de ruta usando imperativos afirmativos y negativos.",
            puntosClave: [
              "Los imperativos empiezan con verbo base ('Go straight', 'Turn left').",
              "Usa 'Don't + verbo base' para advertencias o prohibiciones en el trayecto."
            ]
          }),
          crearContenido({
            id: "s2_p6_c2",
            titulo: "Contenido 2: There Is / There Are (Revisión)",
            resumenCorto: "Indicar la existencia de lugares y servicios en la comunidad en singular y plural.",
            subcontenidos: [
              "There is ('s) + sustantivo singular o incontable",
              "There are + sustantivo plural",
              "Negativas (there isn't / there aren't) y preguntas (Is there...? / Are there...?)"
            ],
            explicacion:
              "Repasamos 'there is' y 'there are' para explicar qué lugares, servicios o puntos de referencia existen cerca de tu casa o escuela.\n\n" +
              "• Usa 'There is' cuando hablas de un solo lugar ('There is a public library near here').\n" +
              "• Usa 'There are' cuando hablas de dos o más ('There are three parks in our neighborhood').",
            tablas: [
              {
                titulo: "Revisión de There Is / There Are",
                encabezados: ["Forma", "Uso", "Ejemplo"],
                filas: [
                  ["There is / isn't", "Singular / Incontable", "There is a clinic near the market."],
                  ["There are / aren't", "Plural", "There are many buses on this avenue."],
                  ["Is there / Are there...?", "Pregunta", "Is there a bank near here?"]
                ]
              }
            ],
            ejemplos: [
              { en: "There is a public library two blocks from here.", es: "Hay una biblioteca pública a dos cuadras de aquí." },
              { en: "There are several bus stops near the school.", es: "Hay varias paradas de autobús cerca de la escuela." },
              { en: "Is there a bank near the main square?", es: "¿Hay un banco cerca de la plaza principal?" },
              { en: "There aren't any trains in this small town.", es: "No hay trenes en este pueblo pequeño." },
              { en: "There is a health center next to the park.", es: "Hay un centro de salud junto al parque." },
              { en: "Are there pharmacies open on Sundays?", es: "¿Hay farmacias abiertas los domingos?" },
              { en: "There is a crosswalk in front of the entrance.", es: "Hay un paso peatonal frente a la entrada." },
              { en: "There are two markets in our community.", es: "Hay dos mercados en nuestra comunidad." }
            ],
            ejerciciosBase: [
              { pregunta: "___ a bus station near the market.", opciones: ["There is", "There are", "Are there"], correcta: 0, porqueError: "'a bus station' es singular, por lo que usamos 'There is'." },
              { pregunta: "___ three parks in our neighborhood.", opciones: ["There are", "There is", "Is there"], correcta: 0, porqueError: "'three parks' es plural: 'There are'." },
              { pregunta: "___ a hospital near here?", opciones: ["Is there", "Are there", "There are"], correcta: 0, porqueError: "La pregunta singular con 'a hospital' inicia con 'Is there'." },
              { pregunta: "___ many buses on this avenue.", opciones: ["There are", "There is", "Is there"], correcta: 0, porqueError: "'many buses' es plural y lleva 'There are'." },
              { pregunta: "There ___ a subway station right here.", opciones: ["isn't", "aren't", "don't"], correcta: 0, porqueError: "Con 'a subway station' (singular) en negativo usamos 'isn't'." }
            ],
            resumenUnidad: "Aplicaste there is y there are en afirmativo, negativo y pregunta para describir tu comunidad.",
            puntosClave: [
              "'There is' = singular; 'There are' = plural.",
              "Invierte el orden para preguntar: 'Is there...?' / 'Are there...? '."
            ]
          }),
          crearContenido({
            id: "s2_p6_c3",
            titulo: "Contenido 3: Preposiciones de Movimiento (into, across, next to)",
            resumenCorto: "Ubicar lugares y señalar desplazamientos en el trayecto con into, across y next to.",
            subcontenidos: [
              "into: movimiento hacia el interior de un espacio o edificio",
              "across: a través de / cruzando de un lado a otro",
              "next to: junto a / al lado de (ubicación cercana)"
            ],
            explicacion:
              "Las preposiciones de movimiento y ubicación ayudan a precisar cómo desplazarse y dónde se encuentra un lugar.\n\n" +
              "• 'into' indica entrar hacia adentro de un lugar ('Go into the building').\n" +
              "• 'across' indica cruzar o atravesar ('Walk across the street').\n" +
              "• 'next to' indica estar junto o al lado de algo ('The pharmacy is next to the supermarket').",
            tablas: [
              {
                titulo: "Preposiciones Clave de Trayecto y Ubicación",
                encabezados: ["Preposición", "Idea Principal", "Ejemplo"],
                filas: [
                  ["into", "hacia adentro de", "Go into the library."],
                  ["across", "a través de / cruzando", "Walk across the street."],
                  ["next to", "junto a / al lado de", "The clinic is next to the park."]
                ]
              }
            ],
            ejemplos: [
              { en: "Walk across the street to reach the bus stop.", es: "Camina a través de la calle para llegar a la parada de autobús." },
              { en: "The pharmacy is next to the supermarket.", es: "La farmacia está junto al supermercado." },
              { en: "Go into the building and take the stairs.", es: "Entra al edificio y sube por las escaleras." },
              { en: "The clinic is next to the school.", es: "La clínica está junto a la escuela." },
              { en: "Step into the room and close the door.", es: "Entra al cuarto y cierra la puerta." },
              { en: "Walk across the bridge to the other side.", es: "Camina a través del puente hacia el otro lado." },
              { en: "The bank is next to the post office.", es: "El banco está junto a la oficina de correos." },
              { en: "She walks into the classroom at 6:55 a.m.", es: "Ella entra al salón a las 6:55 a.m." }
            ],
            ejerciciosBase: [
              { pregunta: "Walk ___ the street carefully.", opciones: ["across", "into", "next to"], correcta: 0, porqueError: "'across' indica atravesar o cruzar de un lado a otro." },
              { pregunta: "The clinic is ___ the school.", opciones: ["next to", "into", "straight"], correcta: 0, porqueError: "'next to' significa junto a / al lado de." },
              { pregunta: "Step ___ the room and close the door.", opciones: ["into", "across", "turn left"], correcta: 0, porqueError: "'into' expresa movimiento hacia el interior de un espacio." },
              { pregunta: "Walk ___ the park path to get to the gate.", opciones: ["across", "next to", "into"], correcta: 0, porqueError: "'across' indica cruzar por un espacio o calle." },
              { pregunta: "The bus stop is ___ the bakery.", opciones: ["next to", "into", "across"], correcta: 0, porqueError: "'next to' señala que está justo al lado de la panadería." }
            ],
            resumenUnidad: "Usaste into, across y next to para guiar desplazamientos y ubicar lugares en la comunidad.",
            puntosClave: [
              "'into' = hacia adentro; 'across' = cruzando/a través de; 'next to' = junto a."
            ]
          }),
          crearContenido({
            id: "s2_p6_c4",
            titulo: "Contenido 4: Lugares en la Ciudad",
            resumenCorto: "Vocabulario esencial de espacios públicos, comercios y servicios urbanos.",
            subcontenidos: [
              "Servicios y salud: hospital, clinic, pharmacy, bank, post office",
              "Educación y ocio: school, library, park, museum, cinema",
              "Comercio y transporte: market, supermarket, bus station, subway station"
            ],
            explicacion:
              "Conocer el nombre de los lugares de la ciudad o comunidad te permite preguntar cómo llegar y dar referencias claras a otras personas.\n\n" +
              "• Lugares frecuentes: 'library' (biblioteca), 'hospital' (hospital), 'market' (mercado), 'park' (parque), 'bank' (banco), 'bus station' (estación/parada de autobús).",
            tablas: [
              {
                titulo: "Lugares Frecuentes en la Comunidad",
                encabezados: ["Inglés", "Español"],
                filas: [
                  ["library / school", "biblioteca / escuela"],
                  ["hospital / pharmacy", "hospital / farmacia"],
                  ["market / bank", "mercado / banco"],
                  ["park / bus station", "parque / estación o parada de autobús"]
                ]
              }
            ],
            ejemplos: [
              { en: "The public library is two blocks from CETIs 37.", es: "La biblioteca pública está a dos cuadras del CETIs 37." },
              { en: "We buy fresh fruit at the neighborhood market.", es: "Compramos fruta fresca en el mercado del vecindario." },
              { en: "The hospital is on the main avenue.", es: "El hospital está en la avenida principal." },
              { en: "There is a quiet park near my house.", es: "Hay un parque tranquilo cerca de mi casa." },
              { en: "She goes to the pharmacy to pick up medicine.", es: "Ella va a la farmacia a recoger medicina." },
              { en: "The bank is next to the supermarket.", es: "El banco está junto al supermercado." },
              { en: "We wait for the bus at the bus station.", es: "Esperamos el autobús en la estación de autobuses." },
              { en: "The post office is across from the town square.", es: "La oficina de correos está frente a la plaza del pueblo." }
            ],
            ejerciciosBase: [
              { pregunta: "Place where people borrow or read books:", opciones: ["library", "pharmacy", "bus station"], correcta: 0, porqueError: "'library' es la biblioteca." },
              { pregunta: "Place where doctors treat patients:", opciones: ["hospital", "market", "park"], correcta: 0, porqueError: "'hospital' es el hospital." },
              { pregunta: "Place with green areas to walk or relax:", opciones: ["park", "bank", "pharmacy"], correcta: 0, porqueError: "'park' es el parque." },
              { pregunta: "Place where people buy groceries and fresh produce:", opciones: ["market", "hospital", "library"], correcta: 0, porqueError: "'market' es el mercado." },
              { pregunta: "Place where people handle money or bank accounts:", opciones: ["bank", "park", "library"], correcta: 0, porqueError: "'bank' es el banco." }
            ],
            resumenUnidad: "Identificaste lugares cotidianos de la ciudad y la comunidad para orientar y ubicarte.",
            puntosClave: [
              "'library' significa biblioteca (no 'librería', que se dice 'bookstore')."
            ]
          }),
          crearContenido({
            id: "s2_p6_c5",
            titulo: "Contenido 5: Medios de Transporte",
            resumenCorto: "Expresar cómo trasladarse por la ciudad con 'by + transporte' y 'on foot'.",
            subcontenidos: [
              "Transporte público y privado: bus, subway / metro, train, taxi, car",
              "Movilidad activa: bicycle / bike, on foot (a pie)",
              "Regla de uso: by bus / by car / by bike, pero on foot"
            ],
            explicacion:
              "Para explicar cómo llega alguien a un lugar en su comunidad usamos los nombres de los medios de transporte junto con 'by' o 'on foot'.\n\n" +
              "• Usa 'by' con los medios de transporte: 'by bus', 'by subway', 'by train', 'by car', 'by bike'.\n" +
              "• Para ir caminando se dice 'on foot' (a pie).",
            tablas: [
              {
                titulo: "Medios de Transporte",
                encabezados: ["Expresión", "Traducción", "Ejemplo"],
                filas: [
                  ["by bus / by subway", "en autobús / en metro", "I go to school by bus."],
                  ["by bike / by car", "en bicicleta / en auto", "He travels by bike."],
                  ["on foot", "a pie", "She goes to the market on foot."]
                ]
              }
            ],
            ejemplos: [
              { en: "I go to school by bus every morning.", es: "Voy a la escuela en autobús cada mañana." },
              { en: "She goes to the market on foot because it is close.", es: "Ella va al mercado a pie porque está cerca." },
              { en: "We can take a taxi or ride a bicycle.", es: "Podemos tomar un taxi o andar en bicicleta." },
              { en: "Many people commute to work by subway.", es: "Muchas personas viajan al trabajo en metro." },
              { en: "He goes to the park by bike on Sundays.", es: "Él va al parque en bicicleta los domingos." },
              { en: "They travel by train for long trips.", es: "Ellos viajan en tren en viajes largos." },
              { en: "My dad drives to work by car.", es: "Mi papá va a trabajar en auto." },
              { en: "We walk on foot when the distance is short.", es: "Caminamos a pie cuando la distancia es corta." }
            ],
            ejerciciosBase: [
              { pregunta: "Going from one place to another walking:", opciones: ["on foot", "by train", "by subway"], correcta: 0, porqueError: "'on foot' significa a pie." },
              { pregunta: "Many people commute to work ___ bus.", opciones: ["by", "on", "into"], correcta: 0, porqueError: "Para medios de transporte ('bus, car, train') decimos 'by bus'." },
              { pregunta: "Underground city train system:", opciones: ["subway", "bicycle", "on foot"], correcta: 0, porqueError: "'subway' (o metro) es el tren subterráneo de la ciudad." },
              { pregunta: "She goes to the nearby store ___ foot.", opciones: ["on", "by", "into"], correcta: 0, porqueError: "La expresión fija para ir a pie es 'on foot'." },
              { pregunta: "He rides his ___ to the park.", opciones: ["bike", "foot", "subway station"], correcta: 0, porqueError: "'bike' (bicicleta) es el vehículo que se monta." }
            ],
            resumenUnidad: "Expresaste cómo trasladarte en la comunidad usando 'by + transporte' y 'on foot'.",
            puntosClave: [
              "'by + transporte' ('by bus, by bike'), pero 'on foot' para ir a pie."
            ]
          }),
          crearContenido({
            id: "s2_p6_c6",
            titulo: "Contenido 6: Indicaciones de Ubicación",
            resumenCorto: "Preguntar cómo llegar y dar referencias claras de ubicación en el entorno.",
            subcontenidos: [
              "Preguntar ubicación: How do I get to...? / Where is the...?",
              "Referencias de lugar: across from (enfrente de / al otro lado de), between (entre), in front of (frente a)",
              "Combinar ruta y punto de referencia"
            ],
            explicacion:
              "Para preguntar por la ubicación de un lugar o dar indicaciones claras, combinamos preguntas como 'How do I get to...?' o 'Where is...?' con referencias de posición.\n\n" +
              "• 'How do I get to the clinic?' pregunta por el camino o trayecto.\n" +
              "• 'The post office is across from the park' o 'between the bank and the shop' ubican el lugar con exactitud.",
            tablas: [
              {
                titulo: "Preguntas y Referencias de Ubicación",
                encabezados: ["Expresión", "Uso", "Ejemplo"],
                filas: [
                  ["How do I get to...?", "Pedir ruta", "How do I get to the library?"],
                  ["Where is...?", "Preguntar ubicación", "Where is the bus stop?"],
                  ["across from / between", "Referencia de lugar", "It is across from the park."]
                ]
              }
            ],
            ejemplos: [
              { en: "How do I get to the community health center?", es: "¿Cómo llego al centro de salud comunitario?" },
              { en: "The post office is across from the park.", es: "La oficina de correos está enfrente / al otro lado del parque." },
              { en: "The hospital is across from the park.", es: "El hospital está cruzando el parque." },
              { en: "Where is the nearest bus stop, please?", es: "¿Dónde está la parada de autobús más cercana, por favor?" },
              { en: "The bakery is between the bank and the café.", es: "La panadería está entre el banco y la cafetería." },
              { en: "Go straight and the school is in front of you.", es: "Sigue derecho y la escuela está frente a ti." },
              { en: "How do I get to the market from here?", es: "¿Cómo llego al mercado desde aquí?" },
              { en: "The clinic is on the corner next to the park.", es: "La clínica está en la esquina junto al parque." }
            ],
            ejerciciosBase: [
              { pregunta: "Phrase to ask for directions to a destination:", opciones: ["How do I get to...?", "How much is...?", "What time is...?"], correcta: 0, porqueError: "'How do I get to...?' pregunta cómo llegar a un lugar." },
              { pregunta: "The bank is ___ the bakery and the pharmacy.", opciones: ["between", "into", "on foot"], correcta: 0, porqueError: "'between' significa entre dos lugares." },
              { pregunta: "The park is ___ from the school across the street.", opciones: ["across", "into", "by"], correcta: 0, porqueError: "'across from' indica al otro lado / enfrente cruzando la calle." },
              { pregunta: "Question asking where a place is located:", opciones: ["Where is the library?", "How many libraries?", "Can I library?"], correcta: 0, porqueError: "'Where is...?' pregunta por la ubicación de un lugar." },
              { pregunta: "The bus stop is right in ___ of the market.", opciones: ["front", "into", "by"], correcta: 0, porqueError: "'in front of' significa frente a." }
            ],
            resumenUnidad: "Preguntaste cómo llegar y diste referencias de ubicación claras en contextos comunitarios.",
            puntosClave: [
              "'How do I get to...?' para pedir el camino; 'Where is...?' para preguntar dónde queda."
            ]
          })
        ]
      },
      {
        id: "s2_p7",
        num: 7,
        icono: "☕",
        titulo: "Propósito 7: Participa en intercambios cotidianos sobre necesidades personales o comunitarias",
        descripcion: "Would like + sustantivo/infinitivo, how much / how many, sustantivos contables e incontables, alimentos y bebidas, y precios y cantidades.",
        contenidos: [
          crearContenido({
            id: "s2_p7_c1",
            titulo: "Contenido 1: Would Like + Sustantivo / Infinitivo",
            resumenCorto: "Pedir u ofrecer de forma cortés con 'would like ('d like) + sustantivo' o 'to + verbo'.",
            subcontenidos: [
              "Would like + sustantivo: I'd like a coffee / She'd like some water",
              "Would like + to + verbo base: I'd like to go to the park",
              "Pregunta cortés: Would you like...? / What would you like...?"
            ],
            explicacion:
              "'Would like' (en contracción ''d like') es la forma educada y cortés de expresar deseos, pedidos o necesidades.\n\n" +
              "• Con un sustantivo: 'I'd like a coffee, please' o 'She'd like some water'.\n" +
              "• Con un verbo de acción: usa 'to + verbo base' ('I'd like to go to the park', 'We'd like to order').\n" +
              "• No cambia con 'he/she/it' ('He'd like some tea').",
            tablas: [
              {
                titulo: "Patrones con Would Like",
                encabezados: ["Estructura", "Ejemplo"],
                filas: [
                  ["would like + sustantivo", "I'd like a coffee, please."],
                  ["would like + to + verbo", "I'd like to go to the park."],
                  ["Pregunta / Ofrecimiento", "Would you like some water?"]
                ]
              }
            ],
            ejemplos: [
              { en: "I'd like a coffee and a sweet bread, please.", es: "Quisiera un café y un pan dulce, por favor." },
              { en: "I'd like to go to the park this afternoon.", es: "Me gustaría ir al parque esta tarde." },
              { en: "She'd like some orange juice with her breakfast.", es: "A ella le gustaría un poco de jugo de naranja con su desayuno." },
              { en: "Would you like some water? — Yes, please.", es: "¿Te gustaría un poco de agua? — Sí, por favor." },
              { en: "We'd like to order two salads and a soup.", es: "Nos gustaría pedir dos ensaladas y una sopa." },
              { en: "He'd like to help at the community food drive.", es: "A él le gustaría ayudar en la colecta de alimentos comunitaria." },
              { en: "What would you like to eat for lunch?", es: "¿Qué te gustaría comer de almuerzo?" },
              { en: "They'd like a bottle of water after running.", es: "A ellos les gustaría una botella de agua después de correr." }
            ],
            ejerciciosBase: [
              { pregunta: "I'd like ___ to the park this afternoon.", opciones: ["to go", "go", "going"], correcta: 0, porqueError: "Cuando 'would like' va seguido de un verbo de acción lleva 'to': 'to go'." },
              { pregunta: "She'd like ___ coffee, please.", opciones: ["a", "to", "going"], correcta: 0, porqueError: "Ante un sustantivo singular ('coffee') se usa artículo o cuantificador: 'a coffee'." },
              { pregunta: "___ you like some juice?", opciones: ["Would", "Are", "Were"], correcta: 0, porqueError: "La pregunta cortés para ofrecer o preguntar deseos es 'Would you like...?'." },
              { pregunta: "We'd like ___ some fruit for the event.", opciones: ["to buy", "buy", "buying"], correcta: 0, porqueError: "'would like + to + verbo base' -> 'to buy'." },
              { pregunta: "He'd like ___ sandwich, please.", opciones: ["a", "to", "going"], correcta: 0, porqueError: "'a sandwich' es un sustantivo singular contable." }
            ],
            resumenUnidad: "Expresaste peticiones y deseos educados con 'would like' seguido de sustantivo o 'to + verbo'.",
            puntosClave: [
              "'would like + sustantivo' ('a coffee') o 'would like + to + verbo' ('to go')."
            ]
          }),
          crearContenido({
            id: "s2_p7_c2",
            titulo: "Contenido 2: How Much / How Many",
            resumenCorto: "Preguntar por cantidades con 'How many' (contables plurales) y 'How much' (incontables).",
            subcontenidos: [
              "How many + sustantivo contable plural (How many apples / bottles)",
              "How much + sustantivo incontable (How much water / rice / milk)",
              "También se usa 'How much is/are...?' para consultar precios"
            ],
            explicacion:
              "Para preguntar por cantidades distinguimos si el sustantivo se puede contar en unidades separadas o si se mide como masa/líquido.\n\n" +
              "• Usa 'How many' con sustantivos contables en plural ('How many bottles of water do you want?').\n" +
              "• Usa 'How much' con sustantivos incontables ('How much rice do we need?').",
            tablas: [
              {
                titulo: "How Many vs. How Much",
                encabezados: ["Expresión", "Tipo de Sustantivo", "Ejemplo"],
                filas: [
                  ["How many + plural", "Contable plural", "How many oranges do you want?"],
                  ["How much + incontable", "Incontable", "How much water do we need?"]
                ]
              }
            ],
            ejemplos: [
              { en: "How many bottles of water do we need?", es: "¿Cuántas botellas de agua necesitamos?" },
              { en: "How much rice is there in the bag?", es: "¿Cuánto arroz hay en la bolsa?" },
              { en: "How many apples would you like to buy?", es: "¿Cuántas manzanas te gustaría comprar?" },
              { en: "How much bread do we need for the community breakfast?", es: "¿Cuánto pan necesitamos para el desayuno comunitario?" },
              { en: "How many sandwiches are on the table?", es: "¿Cuántos sándwiches hay en la mesa?" },
              { en: "How much juice do you drink in the morning?", es: "¿Cuánto jugo tomas por la mañana?" },
              { en: "How many cups of tea does she want?", es: "¿Cuántas tazas de té quiere ella?" },
              { en: "How much sugar do we have left?", es: "¿Cuánta azúcar nos queda?" }
            ],
            ejerciciosBase: [
              { pregunta: "___ oranges do you want?", opciones: ["How many", "How much", "How often"], correcta: 0, porqueError: "'oranges' es contable plural: 'How many'." },
              { pregunta: "___ water do we need for the walk?", opciones: ["How much", "How many", "How few"], correcta: 0, porqueError: "'water' es incontable: 'How much'." },
              { pregunta: "How many ___ are on the table?", opciones: ["apples", "water", "rice"], correcta: 0, porqueError: "'How many' va seguido de sustantivo contable en plural ('apples')." },
              { pregunta: "How much ___ do you drink in the morning?", opciones: ["juice", "apples", "tacos"], correcta: 0, porqueError: "'juice' es incontable y se pregunta con 'How much'." },
              { pregunta: "___ bottles of milk do we need?", opciones: ["How many", "How much", "How tall"], correcta: 0, porqueError: "'bottles' es contable plural y lleva 'How many'." }
            ],
            resumenUnidad: "Preguntaste cantidades eligiendo correctamente entre How many y How much.",
            puntosClave: [
              "'How many' + plural contable; 'How much' + incontable."
            ]
          }),
          crearContenido({
            id: "s2_p7_c3",
            titulo: "Contenido 3: Sustantivos Contables e Incontables",
            resumenCorto: "Diferenciar sustantivos contables (con singular y plural) e incontables (sin plural directo).",
            subcontenidos: [
              "Contables: apple/apples, bottle/bottles, sandwich/sandwiches, orange/oranges",
              "Incontables: water, milk, rice, bread, juice, sugar, tea, coffee",
              "Contener o medir incontables: a bottle of water, a cup of coffee, two kilos of rice"
            ],
            explicacion:
              "En inglés muchos alimentos y líquidos funcionan como sustantivos incontables, mientras que otros tienen forma singular y plural.\n\n" +
              "• Contables: puedes contarlos directamente ('one apple, three apples').\n" +
              "• Incontables: no suelen llevar 'a/an' ni '-s' directamente ('water, rice, bread, juice'), pero sí pueden ir en envases o medidas ('two bottles of water').",
            tablas: [
              {
                titulo: "Contables vs. Incontables",
                encabezados: ["Contables", "Incontables", "Con Medida / Envase"],
                filas: [
                  ["apples, oranges", "water, juice", "a glass of water / some juice"],
                  ["sandwiches, bottles", "rice, bread, milk", "two loaves of bread / a cup of tea"]
                ]
              }
            ],
            ejemplos: [
              { en: "There is some juice, but there isn't any milk.", es: "Hay algo de jugo, pero no hay nada de leche." },
              { en: "We need two kilos of fruit and a little sugar.", es: "Necesitamos dos kilos de fruta y un poco de azúcar." },
              { en: "She buys three apples and a loaf of bread.", es: "Ella compra tres manzanas y un pan." },
              { en: "Rice and beans are common in our meals.", es: "El arroz y los frijoles son comunes en nuestras comidas." },
              { en: "He drinks a glass of water after exercise.", es: "Él toma un vaso de agua después de hacer ejercicio." },
              { en: "They have four bottles of water for the group.", es: "Ellos tienen cuatro botellas de agua para el grupo." },
              { en: "We don't have much coffee left.", es: "No nos queda mucho café." },
              { en: "Please pass the salt and some bread.", es: "Por favor pasa la sal y algo de pan." }
            ],
            ejerciciosBase: [
              { pregunta: "Which noun is uncountable in English?", opciones: ["water", "apple", "sandwich"], correcta: 0, porqueError: "'water' es incontable; 'apple' y 'sandwich' son contables." },
              { pregunta: "Which noun is countable plural?", opciones: ["oranges", "milk", "rice"], correcta: 0, porqueError: "'oranges' es contable en plural." },
              { pregunta: "To count 'water', we can say:", opciones: ["two bottles of water", "two waters", "a water"], correcta: 0, porqueError: "Para contar 'water' usamos unidades o envases como 'two bottles of water'." },
              { pregunta: "Which food is typically uncountable?", opciones: ["rice", "banana", "taco"], correcta: 0, porqueError: "'rice' (arroz) se trata como incontable." },
              { pregunta: "There is ___ milk in the fridge.", opciones: ["some", "a", "two"], correcta: 0, porqueError: "Con 'milk' (incontable) en afirmativo usamos 'some'." }
            ],
            resumenUnidad: "Distinguidos sustantivos contables e incontables y cómo cuantificarlos en situaciones cotidianas.",
            puntosClave: [
              "Contables: 'apples, bottles, sandwiches'.",
              "Incontables: 'water, milk, rice, bread, juice'."
            ]
          }),
          crearContenido({
            id: "s2_p7_c4",
            titulo: "Contenido 4: Alimentos y Bebidas",
            resumenCorto: "Vocabulario cotidiano de comidas, frutas, panadería y bebidas para pedir o compartir.",
            subcontenidos: [
              "Bebidas: coffee, tea, water, orange juice, milk",
              "Alimentos: bread, rice, fruit, apples, oranges, mangos, sandwiches, soup, salad",
              "Expresiones en cafetería o colecta comunitaria"
            ],
            explicacion:
              "Conocer palabras básicas de alimentos y bebidas facilita pedir en una cafetería, hacer una lista de compras o colaborar en una actividad comunitaria.\n\n" +
              "• Bebidas: 'coffee, tea, water, juice, milk'.\n" +
              "• Alimentos: 'bread, rice, fruit, sandwiches, soup, salad'.",
            tablas: [
              {
                titulo: "Alimentos y Bebidas Frecuentes",
                encabezados: ["Grupo", "Inglés", "Español"],
                filas: [
                  ["Bebidas", "coffee, tea, water, juice", "café, té, agua, jugo"],
                  ["Frutas y básicos", "fruit, apples, bread, rice", "fruta, manzanas, pan, arroz"],
                  ["Platillos ligeros", "sandwiches, soup, salad", "sándwiches, sopa, ensalada"]
                ]
              }
            ],
            ejemplos: [
              { en: "I'd like a cup of coffee and a sandwich, please.", es: "Quisiera una taza de café y un sándwich, por favor." },
              { en: "She'd like some orange juice with her breakfast.", es: "A ella le gustaría un poco de jugo de naranja con su desayuno." },
              { en: "We'd like to order two salads and a soup.", es: "Nos gustaría pedir dos ensaladas y una sopa." },
              { en: "Fresh fruit and water are great for a walk.", es: "La fruta fresca y el agua son ideales para una caminata." },
              { en: "He wants tea instead of coffee tonight.", es: "Él quiere té en lugar de café esta noche." },
              { en: "They prepare sandwiches for the community event.", es: "Ellos preparan sándwiches para el evento comunitario." },
              { en: "Do you have warm bread and milk?", es: "¿Tienen pan calientito y leche?" },
              { en: "She likes mango and apple slices.", es: "A ella le gustan las rebanadas de mango y manzana." }
            ],
            ejerciciosBase: [
              { pregunta: "Hot drink made from roasted beans:", opciones: ["coffee", "salad", "sandwich"], correcta: 0, porqueError: "'coffee' es café." },
              { pregunta: "Food made with two slices of bread and filling:", opciones: ["sandwich", "juice", "tea"], correcta: 0, porqueError: "'sandwich' es sándwich." },
              { pregunta: "Liquid drink made from fruits:", opciones: ["juice", "bread", "rice"], correcta: 0, porqueError: "'juice' es jugo." },
              { pregunta: "Baked food used for toast or sandwiches:", opciones: ["bread", "water", "soup"], correcta: 0, porqueError: "'bread' es pan." },
              { pregunta: "Healthy dish with lettuce, tomatoes, or vegetables:", opciones: ["salad", "coffee", "soda"], correcta: 0, porqueError: "'salad' es ensalada." }
            ],
            resumenUnidad: "Utilizaste vocabulario de alimentos y bebidas para pedir, ofrecer y organizar necesidades diarias.",
            puntosClave: [
              "Combina nombres de alimentos y bebidas con 'would like' y 'How much / How many'."
            ]
          }),
          crearContenido({
            id: "s2_p7_c5",
            titulo: "Contenido 5: Precios y Cantidades",
            resumenCorto: "Preguntar precios con 'How much is/are...?' y expresar cantidades en compras o eventos.",
            subcontenidos: [
              "Precio singular: How much is this coffee / that sandwich?",
              "Precio plural: How much are these oranges / those mangos?",
              "Cantidades y porciones: two kilos, a little, some, a bottle of..."
            ],
            explicacion:
              "Para consultar el precio de algo o indicar cantidades al comprar o repartir alimentos usamos 'How much' junto con expresiones de cantidad.\n\n" +
              "• Singular: 'How much is this bread?' / Plural: 'How much are these oranges?'.\n" +
              "• Cantidades: 'two kilos of fruit', 'a little sugar', 'some water'.",
            tablas: [
              {
                titulo: "Precios y Expresiones de Cantidad",
                encabezados: ["Situación", "Pregunta / Expresión", "Ejemplo"],
                filas: [
                  ["Precio singular", "How much is...?", "How much is this coffee?"],
                  ["Precio plural", "How much are...?", "How much are those mangos?"],
                  ["Cantidad", "two kilos / some / a little", "We need two kilos of fruit."]
                ]
              }
            ],
            ejemplos: [
              { en: "How much is this cup of coffee, please?", es: "¿Cuánto cuesta esta taza de café, por favor?" },
              { en: "How much are those fresh mangos?", es: "¿Cuánto cuestan esos mangos frescos?" },
              { en: "We need two kilos of fruit and a little sugar.", es: "Necesitamos dos kilos de fruta y un poco de azúcar." },
              { en: "How much is that sandwich, please?", es: "¿Cuánto cuesta ese sándwich, por favor?" },
              { en: "They bought three bottles of water for the walk.", es: "Ellos compraron tres botellas de agua para la caminata." },
              { en: "How much are these apples?", es: "¿Cuánto cuestan estas manzanas?" },
              { en: "We only need a little rice for today.", es: "Solo necesitamos un poco de arroz para hoy." },
              { en: "How much do we need for the community breakfast?", es: "¿Cuánto necesitamos para el desayuno comunitario?" }
            ],
            ejerciciosBase: [
              { pregunta: "___ is that sandwich, please?", opciones: ["How much", "How many", "How tall"], correcta: 0, porqueError: "Para preguntar el precio de un artículo se usa 'How much is...?'." },
              { pregunta: "___ are these oranges?", opciones: ["How much", "How many", "How old"], correcta: 0, porqueError: "Para preguntar el precio en plural se usa 'How much are...?'." },
              { pregunta: "We need two ___ of fruit for the event.", opciones: ["kilos", "waters", "milks"], correcta: 0, porqueError: "'two kilos of fruit' expresa una cantidad o peso." },
              { pregunta: "Add just ___ sugar to the tea.", opciones: ["a little", "many", "two"], correcta: 0, porqueError: "'a little' se usa con incontables como 'sugar' para poca cantidad." },
              { pregunta: "How much ___ this cup of tea?", opciones: ["is", "are", "were"], correcta: 0, porqueError: "'this cup of tea' es singular y lleva 'is'." }
            ],
            resumenUnidad: "Consultaste precios con How much is/are y expresaste cantidades de forma clara.",
            puntosClave: [
              "'How much is...?' para singular; 'How much are...?' para plural."
            ]
          })
        ]
      },
      {
        id: "s2_p8",
        num: 8,
        icono: "🎓",
        titulo: "Propósito 8: Consolida aprendizajes clave en contextos escolares y comunitarios",
        descripcion: "Presente simple (revisión general: singular vs. plural, primera y tercera persona), vocabulario complementario, números cardinales, números ordinales y deletreo de nombres y palabras comunes.",
        contenidos: [
          crearContenido({
            id: "s2_p8_c1",
            titulo: "Contenido 1: Presente Simple (Revisión General: Singular vs. Plural, 1a y 3a Persona)",
            resumenCorto: "Integración de afirmativa, negativa y pregunta según número y persona en contextos escolares y comunitarios.",
            subcontenidos: [
              "1a persona singular/plural (I, we) y plural (you, they): verbo base / don't / Do...?",
              "3a persona singular (he, she, it): -s/-es/-ies / doesn't / Does...?",
              "Revisión integral en proyectos escolares y comunitarios"
            ],
            explicacion:
              "En esta revisión general del 'Present Simple' verificamos la concordancia entre el sujeto (singular o plural; primera o tercera persona) y la forma del verbo o auxiliar.\n\n" +
              "• Con 'I' (1a singular) y 'we, you, they' (plural): afirmativo en forma base ('We recycle'), negativo con 'don't' ('We don't waste'), pregunta con 'Do' ('Do they help?').\n" +
              "• Con 'he, she, it' (3a singular): afirmativo con '-s/-es/-ies' ('She organizes'), negativo con 'doesn't + base' ('He doesn't miss'), pregunta con 'Does + base' ('Does she read?').",
            tablas: [
              {
                titulo: "Cuadro General del Presente Simple",
                encabezados: ["Sujeto", "Afirmativa", "Negativa / Pregunta"],
                filas: [
                  ["I / We / You / They", "We recycle plastic.", "We don't waste water. / Do you help?"],
                  ["He / She / It", "She organizes events.", "He doesn't miss class. / Does she lead?"]
                ]
              }
            ],
            ejemplos: [
              { en: "We recycle plastic bottles at CETIs 37 every week.", es: "Reciclamos botellas de plástico en el CETIs 37 cada semana." },
              { en: "She organizes the school book exchange in November.", es: "Ella organiza el intercambio de libros escolares en noviembre." },
              { en: "He doesn't litter in the neighborhood park.", es: "Él no tira basura en el parque del vecindario." },
              { en: "Do you participate in community clean-up days?", es: "¿Participas en las jornadas de limpieza comunitaria?" },
              { en: "Does your group present projects in English?", es: "¿Tu grupo presenta proyectos en inglés?" },
              { en: "I bring my student ID and notebook every day.", es: "Traigo mi credencial de estudiante y mi cuaderno todos los días." },
              { en: "They don't forget their lab coats on practice days.", es: "Ellos no olvidan sus batas de laboratorio en días de práctica." },
              { en: "Our teacher explains the instructions clearly.", es: "Nuestro maestro explica las instrucciones con claridad." }
            ],
            ejerciciosBase: [
              { pregunta: "She ___ the recycling campaign at school.", opciones: ["organizes", "organize", "organizing"], correcta: 0, porqueError: "Con 'She' (3a persona singular) en afirmativo agregamos '-s': 'organizes'." },
              { pregunta: "We ___ waste water at home or at school.", opciones: ["don't", "doesn't", "aren't"], correcta: 0, porqueError: "Con 'We' (1a persona plural) en negativo se usa 'don't'." },
              { pregunta: "___ they attend the community meeting?", opciones: ["Do", "Does", "Are"], correcta: 0, porqueError: "Con 'they' (plural) la pregunta en presente simple inicia con 'Do'." },
              { pregunta: "He doesn't ___ his homework late.", opciones: ["finish", "finishes", "finishing"], correcta: 0, porqueError: "Después de 'doesn't' el verbo vuelve a su forma base: 'finish'." },
              { pregunta: "I ___ my project checklist every Friday.", opciones: ["check", "checks", "checking"], correcta: 0, porqueError: "Con 'I' (1a persona singular) el verbo va en forma base: 'check'." }
            ],
            resumenUnidad: "Consolidaste el presente simple en singular, plural, primera y tercera persona para contextos escolares y comunitarios.",
            puntosClave: [
              "Identifica siempre persona y número antes de elegir el verbo o auxiliar.",
              "En negativas y preguntas con 'does/doesn't', el verbo principal va en forma base."
            ]
          }),
          crearContenido({
            id: "s2_p8_c2",
            titulo: "Contenido 2: Vocabulario Complementario",
            resumenCorto: "Ampliar el léxico escolar, comunitario y cotidiano para comunicarte con mayor fluidez.",
            subcontenidos: [
              "Vida escolar: classmate, teacher, schedule, project, classroom, library",
              "Comunidad y entorno: neighbor, community, recycle, environment, event",
              "Acciones cotidianas: share, participate, respect, organize, bring"
            ],
            explicacion:
              "El vocabulario complementario reúne términos de la vida escolar, la participación comunitaria y las acciones diarias que conectan todos los propósitos del semestre.\n\n" +
              "• Escolares: 'classmate, schedule, project, classroom, notebook'.\n" +
              "• Comunitarias: 'neighbor, community, recycle, participate, respect'.",
            tablas: [
              {
                titulo: "Vocabulario Complementario Escolar y Comunitario",
                encabezados: ["Palabra en Inglés", "Significado", "Ejemplo"],
                filas: [
                  ["classmate / teacher", "compañero/a / maestro/a", "My classmates help each other."],
                  ["recycle / environment", "reciclar / medio ambiente", "We recycle paper to help the environment."],
                  ["schedule / project", "horario / proyecto", "Our project is ready on time."]
                ]
              }
            ],
            ejemplos: [
              { en: "We recycle paper and plastic in our classroom.", es: "Reciclamos papel y plástico en nuestro salón." },
              { en: "My classmates and I work together on group projects.", es: "Mis compañeros y yo trabajamos juntos en proyectos en equipo." },
              { en: "Neighbors cooperate to keep the street clean.", es: "Los vecinos cooperan para mantener limpia la calle." },
              { en: "I check my weekly schedule every Sunday.", es: "Reviso mi horario semanal cada domingo." },
              { en: "We share our ideas respectfully during discussions.", es: "Compartimos nuestras ideas con respeto durante las discusiones." },
              { en: "She participates in the school science and English fair.", es: "Ella participa en la feria escolar de ciencias e inglés." },
              { en: "Good habits protect the environment.", es: "Los buenos hábitos protegen el medio ambiente." },
              { en: "They bring materials for the community workshop.", es: "Ellos traen materiales para el taller comunitario." }
            ],
            ejerciciosBase: [
              { pregunta: "A person in your same class at school:", opciones: ["classmate", "neighbor's pet", "bus ticket"], correcta: 0, porqueError: "'classmate' es compañero o compañera de clase." },
              { pregunta: "Action of processing used materials like paper or plastic:", opciones: ["recycle", "forget", "hide"], correcta: 0, porqueError: "'recycle' significa reciclar." },
              { pregunta: "Plan of classes and times for the week:", opciones: ["schedule", "umbrella", "sandwich"], correcta: 0, porqueError: "'schedule' significa horario." },
              { pregunta: "People who live near your house:", opciones: ["neighbors", "notebooks", "erasers"], correcta: 0, porqueError: "'neighbors' son los vecinos." },
              { pregunta: "Natural world around us that we protect:", opciones: ["environment", "backpack", "pencil"], correcta: 0, porqueError: "'environment' es el medio ambiente." }
            ],
            resumenUnidad: "Enriqueciste tu vocabulario escolar y comunitario para expresarte con mayor claridad en inglés.",
            puntosClave: [
              "Integra palabras como 'classmate, schedule, recycle, neighbor' en tus oraciones."
            ]
          }),
          crearContenido({
            id: "s2_p8_c3",
            titulo: "Contenido 3: Números Cardinales (hasta centenas o millares)",
            resumenCorto: "Leer y escribir números cardinales en centenas y millares en inglés.",
            subcontenidos: [
              "Centenas: one hundred (100), two hundred (200), five hundred (500)",
              "Millares: one thousand / a thousand (1,000), two thousand (2,000)",
              "Cantidades compuestas y años: one hundred fifty (150), two thousand twenty-six (2,026)"
            ],
            explicacion:
              "Los números cardinales indican cantidad (cuántos estudiantes, libros o unidades hay) y se forman sumando centenas, decenas y unidades.\n\n" +
              "• 'hundred' no lleva '-s' cuando va después de un número ('five hundred', no 'five hundreds').\n" +
              "• 'thousand' tampoco lleva '-s' tras un número ('two thousand', no 'two thousands').",
            tablas: [
              {
                titulo: "Números Cardinales (Centenas y Millares)",
                encabezados: ["Número", "Lectura en Inglés", "Español"],
                filas: [
                  ["100", "one hundred / a hundred", "cien"],
                  ["500", "five hundred", "quinientos"],
                  ["1,000", "one thousand / a thousand", "mil"],
                  ["2,026", "two thousand twenty-six", "dos mil veintiséis"]
                ]
              }
            ],
            ejemplos: [
              { en: "There are five hundred students in the morning shift.", es: "Hay quinientos estudiantes en el turno de la mañana." },
              { en: "The school library has two thousand books.", es: "La biblioteca escolar tiene dos mil libros." },
              { en: "About one hundred fifty people attended the meeting.", es: "Aproximadamente ciento cincuenta personas asistieron a la reunión." },
              { en: "The year is two thousand twenty-six.", es: "El año es dos mil veintiséis." },
              { en: "We collected three hundred cans for recycling.", es: "Recolectamos trescientas latas para reciclar." },
              { en: "There are one thousand steps on that trail.", es: "Hay mil escalones en ese sendero." },
              { en: "Eight hundred sheets of paper were reused.", es: "Se reutilizaron ochocientas hojas de papel." },
              { en: "The auditorium seats four hundred visitors.", es: "El auditorio tiene capacidad para cuatrocientos visitantes." }
            ],
            ejerciciosBase: [
              { pregunta: "Cardinal number for 1,000:", opciones: ["one thousand", "one hundred", "first thousand"], correcta: 0, porqueError: "1,000 es 'one thousand' (o 'a thousand')." },
              { pregunta: "How do you read 500 in English?", opciones: ["five hundred", "five hundreds", "fifth hundred"], correcta: 0, porqueError: "'hundred' no toma plural '-s' tras un número: 'five hundred'." },
              { pregunta: "How do you read 100 in English?", opciones: ["one hundred", "one thousand", "first"], correcta: 0, porqueError: "100 se lee 'one hundred' o 'a hundred'." },
              { pregunta: "How do you read 2,000 in English?", opciones: ["two thousand", "two thousands", "second thousand"], correcta: 0, porqueError: "'thousand' no lleva '-s' tras 'two': 'two thousand'." },
              { pregunta: "Cardinal number for 200:", opciones: ["two hundred", "two hundredth", "twenty"], correcta: 0, porqueError: "200 es 'two hundred'." }
            ],
            resumenUnidad: "Leíste y escribiste números cardinales en centenas y millares sin errores comunes.",
            puntosClave: [
              "'hundred' y 'thousand' permanecen sin '-s' después de un número."
            ]
          }),
          crearContenido({
            id: "s2_p8_c4",
            titulo: "Contenido 4: Números Ordinales (1st, 2nd, 3rd...)",
            resumenCorto: "Expresar orden, pisos, lugares en competencias y fechas con números ordinales.",
            subcontenidos: [
              "Irregulares iniciales: 1st (first), 2nd (second), 3rd (third)",
              "Regulares con -th: 4th (fourth), 5th (fifth), 6th (sixth), 10th (tenth)",
              "Uso en pisos, puestos y fechas"
            ],
            explicacion:
              "Los números ordinales indican orden o posición en una secuencia (primer lugar, segundo piso, tercera fecha).\n\n" +
              "• Los tres primeros son irregulares: '1st = first', '2nd = second', '3rd = third'.\n" +
              "• A partir de ahí la mayoría terminan en '-th' ('4th = fourth', '5th = fifth', '10th = tenth').",
            tablas: [
              {
                titulo: "Números Ordinales Frecuentes",
                encabezados: ["Símbolo", "Palabra en Inglés", "Español"],
                filas: [
                  ["1st", "first", "primero/a"],
                  ["2nd", "second", "segundo/a"],
                  ["3rd", "third", "tercero/a"],
                  ["4th / 5th", "fourth / fifth", "cuarto/a / quinto/a"]
                ]
              }
            ],
            ejemplos: [
              { en: "Our team finished in first place at the science fair.", es: "Nuestro equipo quedó en primer lugar en la feria de ciencias." },
              { en: "My classroom is on the second floor.", es: "Mi salón está en el segundo piso." },
              { en: "She won third prize in the English contest.", es: "Ella ganó el tercer premio en el concurso de inglés." },
              { en: "Today is the thirtieth of November.", es: "Hoy es treinta de noviembre." },
              { en: "He is in fourth place in the reading race.", es: "Él está en cuarto lugar en la carrera de lectura." },
              { en: "The lab is on the fifth floor.", es: "El laboratorio está en el quinto piso." },
              { en: "December is the twelfth month of the year.", es: "Diciembre es el duodécimo / doceavo mes del año." },
              { en: "This is my first time presenting in English.", es: "Esta es mi primera vez presentando en inglés." }
            ],
            ejerciciosBase: [
              { pregunta: "Ordinal number for 1st:", opciones: ["first", "one", "once"], correcta: 0, porqueError: "1st se lee 'first'." },
              { pregunta: "Ordinal number for 3rd:", opciones: ["third", "three", "thirty"], correcta: 0, porqueError: "3rd se lee 'third'." },
              { pregunta: "Ordinal number for 2nd:", opciones: ["second", "two", "twice"], correcta: 0, porqueError: "2nd se lee 'second'." },
              { pregunta: "Ordinal word for 4th:", opciones: ["fourth", "four", "forty"], correcta: 0, porqueError: "4th se escribe y lee 'fourth'." },
              { pregunta: "Ordinal word for 5th:", opciones: ["fifth", "fiveth", "five"], correcta: 0, porqueError: "5th se lee 'fifth'." }
            ],
            resumenUnidad: "Aplicaste números ordinales para indicar posiciones, pisos y orden en inglés.",
            puntosClave: [
              "1st = first, 2nd = second, 3rd = third; luego predominan las terminaciones en '-th'."
            ]
          }),
          crearContenido({
            id: "s2_p8_c5",
            titulo: "Contenido 5: Deletreo de Nombres y Palabras Comunes",
            resumenCorto: "Preguntar cómo se deletrea algo y deletrear nombres o palabras letra por letra en inglés.",
            subcontenidos: [
              "Pregunta clave: How do you spell your name / that word?",
              "Deletreo letra por letra en mayúsculas o pausado",
              "Útil para nombres, apellidos, correos y vocabulario nuevo"
            ],
            explicacion:
              "Deletrear ('to spell') es decir en voz alta cada letra de un nombre, apellido o palabra para evitar confusiones.\n\n" +
              "• Usa 'How do you spell...?' para pedir que deletreen algo ('How do you spell your last name?').\n" +
              "• Al deletrear, pronuncia cada letra con claridad ('S-O-F-I-A').",
            tablas: [
              {
                titulo: "Deletreo en Inglés",
                encabezados: ["Situación", "Frase Modelo"],
                filas: [
                  ["Pedir deletreo", "How do you spell your name, please?"],
                  ["Responder deletreando", "My name is Sofia: S-O-F-I-A."],
                  ["Aclarar una palabra", "Can you spell that word slowly?"]
                ]
              }
            ],
            ejemplos: [
              { en: "How do you spell your last name, please?", es: "¿Cómo deletreas tu apellido, por favor?" },
              { en: "My name is Sofia: S-O-F-I-A.", es: "Mi nombre es Sofía: S-O-F-I-A." },
              { en: "How do you spell 'school'?", es: "¿Cómo se deletrea 'school'?" },
              { en: "School is spelled S-C-H-O-O-L.", es: "School se deletrea S-C-H-O-O-L." },
              { en: "Could you spell your first name again, please?", es: "¿Podrías deletrear tu nombre de pila otra vez, por favor?" },
              { en: "He spells his name slowly for the registration list.", es: "Él deletrea su nombre despacio para la lista de registro." },
              { en: "How do you spell 'Thursday'?", es: "¿Cómo se deletrea 'Thursday'?" },
              { en: "She spells 'community': C-O-M-M-U-N-I-T-Y.", es: "Ella deletrea 'community': C-O-M-M-U-N-I-T-Y." }
            ],
            ejerciciosBase: [
              { pregunta: "When someone asks 'How do you spell your name?', they want you to:", opciones: ["say the letters one by one", "give your age", "tell your address"], correcta: 0, porqueError: "'spell' significa deletrear letra por letra." },
              { pregunta: "Question to ask for the spelling of a word:", opciones: ["How do you spell that?", "How much is that?", "Where do you live?"], correcta: 0, porqueError: "'How do you spell that?' pregunta cómo se deletrea." },
              { pregunta: "Letters to spell 'cat':", opciones: ["C-A-T", "K-A-T", "S-E-T"], correcta: 0, porqueError: "'cat' se deletrea C-A-T." },
              { pregunta: "Polite request to hear spelling again:", opciones: ["Can you spell it again, please?", "Can you cook it again?", "Can you ride it again?"], correcta: 0, porqueError: "'Can you spell it again?' pide repetir el deletreo." },
              { pregunta: "Letters to spell 'pen':", opciones: ["P-E-N", "P-A-N", "B-E-N"], correcta: 0, porqueError: "'pen' se deletrea P-E-N." }
            ],
            resumenUnidad: "Practicaste cómo pedir y dar el deletreo de nombres y palabras comunes en inglés.",
            puntosClave: [
              "Usa 'How do you spell...?' para preguntar el deletreo.",
              "Enuncia cada letra con claridad y pausa."
            ]
          })
        ]
      }
    ],

    renderHtml() {
      return window.KluandMotor.renderModulo("s2", {
        gradiente: "linear-gradient(135deg,#ff9600 0%,#f97316 100%)",
        sombra: "#c2410c",
        acento: "#ea580c",
        borde: "#fed7aa",
        badgeBg: "#ffedd5",
        badgeText: "#9a3412"
      });
    }
  };
})();

