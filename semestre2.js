// semestre2.js - Inglés II (DGETI - CETIs 37)
// These Are a Few of My Favorite Things — Propósitos Formativos 1 a 8 completos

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
      // =========================================================================
      // PROPÓSITO FORMATIVO 1
      // =========================================================================
      {
        id: "s2_p1",
        num: 1,
        icono: "🌅",
        titulo: "Propósito 1: Describe rutinas diarias y actividades cotidianas en casa, la escuela o la comunidad",
        descripcion: "Presente simple afirmativo, adverbios de frecuencia, verbos en tercera persona (he/she), rutinas, actividades y horarios.",
        contenidos: [
          crearContenido({
            id: "s2_p1_c1",
            titulo: "Contenido 1: Presente Simple (Forma Afirmativa) y Verbos en Tercera Persona (he/she)",
            resumenCorto: "Estructura afirmativa del presente simple y reglas de -s, -es e -ies con he, she e it.",
            subcontenidos: [
              "I / You / We / They + verbo en forma base",
              "He / She / It + verbo con -s, -es o -ies",
              "Rutinas diarias, actividades escolares y del hogar"
            ],
            explicacion:
              "El 'Present Simple' en forma afirmativa describe rutinas diarias, hábitos y actividades en casa, la escuela o la comunidad.\n\n" +
              "• Con 'I, you, we, they' el verbo va en forma base ('I wake up early', 'We clean the room').\n" +
              "• Con 'he, she, it' agregamos '-s' por regla general ('gets up, walks'), '-es' si termina en '-o, -ch, -sh, -x, -z' ('goes, watches, washes'), y cambiamos consonante + '-y' por '-ies' ('studies, tries').",
            tablas: [
              {
                titulo: "Tercera Persona Singular (He / She / It)",
                encabezados: ["Regla", "Verbo Base", "Tercera Persona"],
                filas: [
                  ["General (+ -s)", "wake / cook / walk", "wakes / cooks / walks"],
                  ["Terminación -o, -ch, -sh (+ -es)", "go / watch / wash", "goes / watches / washes"],
                  ["Consonante + y (-> -ies)", "study / tidy", "studies / tidies"]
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
              { pregunta: "He ___ TV after finishing his homework.", opciones: ["watches", "watchs", "watch"], correcta: 0, porqueError: "'watch' termina en '-ch' y forma su tercera persona con '-es': 'watches'." },
              { pregunta: "My brother ___ English every evening.", opciones: ["studies", "studys", "study"], correcta: 0, porqueError: "Consonante + 'y' en 'study' cambia a '-ies': 'studies'." },
              { pregunta: "I ___ my bed before breakfast.", opciones: ["make", "makes", "making"], correcta: 0, porqueError: "Con 'I' en afirmativo se usa el verbo en forma base: 'make'." },
              { pregunta: "We ___ in the school library on Tuesdays.", opciones: ["read", "reads", "reading"], correcta: 0, porqueError: "Con 'We' el verbo permanece en forma base: 'read'." }
            ],
            resumenUnidad: "Formaste oraciones afirmativas en presente simple y aplicaste las reglas de tercera persona (he/she/it).",
            puntosClave: [
              "I / You / We / They -> verbo base; He / She / It -> -s, -es o -ies.",
              "Útil para describir rutinas en casa, la escuela y la comunidad."
            ]
          }),

          crearContenido({
            id: "s2_p1_c2",
            titulo: "Contenido 2: Adverbios de Frecuencia y Expresiones de Tiempo y Horarios",
            resumenCorto: "Uso de always, usually, sometimes y never junto con horas y expresiones temporales.",
            subcontenidos: [
              "always, usually, sometimes, never",
              "Posición antes del verbo principal y después de to be",
              "Expresiones de tiempo y horarios (at 7:00 a.m., every day, on weekends)"
            ],
            explicacion:
              "Los adverbios de frecuencia ('always, usually, sometimes, never') muestran qué tan seguido realizas una actividad cotidiana.\n\n" +
              "• Van antes del verbo de rutina ('I usually have breakfast at 7:00 a.m.').\n" +
              "• Si hay verbo 'to be', van después ('She is always on time').\n" +
              "• Combínalos con horarios y expresiones de tiempo ('at 6:30 a.m., every day, on Saturdays').",
            tablas: [
              {
                titulo: "Frecuencia, Horarios y Tiempo",
                encabezados: ["Elemento", "Ejemplo"],
                filas: [
                  ["always / usually", "I always brush my teeth at 6:15 a.m."],
                  ["sometimes / never", "He sometimes rides his bike; she is never late."],
                  ["Horario / Expresión", "Classes start at 7:00 a.m. every day."]
                ]
              }
            ],
            ejemplos: [
              { en: "I always make my bed at 6:15 a.m.", es: "Siempre tiendo mi cama a las 6:15 a.m." },
              { en: "She usually arrives at school at 6:50 a.m.", es: "Ella usualmente llega a la escuela a las 6:50 a.m." },
              { en: "He sometimes helps his dad in the shop.", es: "Él a veces ayuda a su papá en el taller." },
              { en: "We never skip breakfast on school days.", es: "Nunca nos saltamos el desayuno en días de escuela." },
              { en: "My classes start at seven o'clock in the morning.", es: "Mis clases empiezan a las siete en punto de la mañana." },
              { en: "They clean the classroom every Friday afternoon.", es: "Ellos limpian el salón cada viernes por la tarde." },
              { en: "She is always early for her morning shift.", es: "Ella siempre llega temprano a su turno de la mañana." },
              { en: "I do my homework at five in the afternoon.", es: "Hago mi tarea a las cinco de la tarde." }
            ],
            ejerciciosBase: [
              { pregunta: "I ___ eat breakfast before school.", opciones: ["always", "never is", "at 7:00 always"], correcta: 0, porqueError: "'always' va antes del verbo principal 'eat'." },
              { pregunta: "She ___ late for class.", opciones: ["is never", "never is", "are never"], correcta: 0, porqueError: "Con el verbo 'to be' ('is'), el adverbio va después: 'is never'." },
              { pregunta: "Our first class starts ___ 7:00 a.m.", opciones: ["at", "in", "on"], correcta: 0, porqueError: "Para horas exactas ('7:00 a.m.') se usa 'at'." },
              { pregunta: "He ___ helps at home on Saturdays.", opciones: ["sometimes", "always is", "never are"], correcta: 0, porqueError: "'sometimes' se coloca antes del verbo 'helps'." },
              { pregunta: "We sweep the patio ___ day.", opciones: ["every", "at", "on"], correcta: 0, porqueError: "'every day' significa todos los días." }
            ],
            resumenUnidad: "Integraste adverbios de frecuencia con horarios y expresiones de tiempo sobre tus rutinas.",
            puntosClave: [
              "always, usually, sometimes, never van antes del verbo principal.",
              "Acompaña tus rutinas con horas ('at 7:00 a.m.') y expresiones ('every day')."
            ]
          })
        ]
      },

      // =========================================================================
      // PROPÓSITO FORMATIVO 2
      // =========================================================================
      {
        id: "s2_p2",
        num: 2,
        icono: "🎧",
        titulo: "Propósito 2: Habla sobre lo que hacen otras personas en su tiempo libre y cuándo lo hacen",
        descripcion: "Presente simple negativo, preguntas con do/does, respuestas cortas, pasatiempos, días de la semana y momentos del día.",
        contenidos: [
          crearContenido({
            id: "s2_p2_c1",
            titulo: "Contenido 1: Presente Simple Negativo, Preguntas con Do/Does y Respuestas Cortas",
            resumenCorto: "Negación con don't/doesn't, preguntas con Do/Does + verbo base y respuestas cortas.",
            subcontenidos: [
              "Negativa: don't / doesn't + verbo en forma base",
              "Preguntas: Do / Does + sujeto + verbo en forma base?",
              "Respuestas cortas: Yes, I do. / No, he doesn't."
            ],
            explicacion:
              "Para negar o preguntar sobre las actividades de otras personas en presente simple usamos 'do / don't' o 'does / doesn't' más el verbo principal en forma base.\n\n" +
              "• Negativa: 'don't' con I/you/we/they y 'doesn't' con he/she/it ('She doesn't play tennis').\n" +
              "• Preguntas: 'Do' con I/you/we/they y 'Does' con he/she/it ('Does he ride a bike?').\n" +
              "• Respuestas cortas: 'Yes, they do.' / 'No, she doesn't.' (sin repetir el verbo principal).",
            tablas: [
              {
                titulo: "Negativas, Preguntas y Respuestas Cortas",
                encabezados: ["Sujeto", "Negativa", "Pregunta y Respuesta Corta"],
                filas: [
                  ["I / You / We / They", "don't + verbo base", "Do they...? Yes, they do. / No, they don't."],
                  ["He / She / It", "doesn't + verbo base", "Does he...? Yes, he does. / No, he doesn't."]
                ]
              }
            ],
            ejemplos: [
              { en: "He doesn't play video games on weekdays.", es: "Él no juega videojuegos entre semana." },
              { en: "Does she draw in her free time? Yes, she does.", es: "¿Ella dibuja en su tiempo libre? Sí." },
              { en: "Do they visit the park on Sundays? No, they don't.", es: "¿Ellos visitan el parque los domingos? No." },
              { en: "My cousin doesn't like watching horror movies.", es: "A mi primo/a no le gusta ver películas de terror." },
              { en: "Does your brother listen to rock music?", es: "¿Tu hermano escucha música rock?" },
              { en: "We don't go to the cinema every week.", es: "No vamos al cine cada semana." },
              { en: "Do your friends ride bicycles together?", es: "¿Tus amigos andan en bicicleta juntos?" },
              { en: "No, he doesn't practice guitar on Mondays.", es: "No, él no practica guitarra los lunes." }
            ],
            ejerciciosBase: [
              { pregunta: "She ___ play basketball on Mondays.", opciones: ["doesn't", "don't", "isn't"], correcta: 0, porqueError: "Con 'She' en presente simple negativo se usa 'doesn't' + verbo base." },
              { pregunta: "___ he listen to podcasts in his free time?", opciones: ["Does", "Do", "Is"], correcta: 0, porqueError: "Con 'he' la pregunta en presente simple inicia con 'Does'." },
              { pregunta: "Do they paint on weekends? — Yes, ___.", opciones: ["they do", "they does", "they are"], correcta: 0, porqueError: "La respuesta corta afirmativa para 'Do they...?' es 'Yes, they do.'." },
              { pregunta: "Does she skate? — No, ___.", opciones: ["she doesn't", "she don't", "she isn't"], correcta: 0, porqueError: "La respuesta corta negativa para 'Does she...?' es 'No, she doesn't.'." },
              { pregunta: "They ___ go out on rainy nights.", opciones: ["don't", "doesn't", "aren't"], correcta: 0, porqueError: "Con 'They' en negativo usamos 'don't go'." }
            ],
            resumenUnidad: "Negaste acciones, formulaste preguntas con Do/Does y diste respuestas cortas sobre otras personas.",
            puntosClave: [
              "Con 'doesn't' o 'Does', el verbo principal siempre va en forma base.",
              "Respuestas cortas: 'Yes, I/we/they do' / 'Yes, he/she does' (y sus formas negativas)."
            ]
          }),

          crearContenido({
            id: "s2_p2_c2",
            titulo: "Contenido 2: Pasatiempos, Días de la Semana y Momentos del Día",
            resumenCorto: "Actividades de ocio combinadas con 'on + día' y momentos del día ('in the morning', 'at night').",
            subcontenidos: [
              "Pasatiempos y ocio: listening to music, drawing, riding a bike, reading comics, playing sports",
              "Días de la semana con 'on' (on Fridays, on Saturdays)",
              "Momentos del día: in the morning, in the afternoon, in the evening, at night"
            ],
            explicacion:
              "Para decir qué hacen otras personas en su tiempo libre y cuándo lo hacen, combina actividades de ocio con días de la semana y momentos del día.\n\n" +
              "• Días: usa 'on' ('on Fridays', 'on weekends').\n" +
              "• Momentos del día: usa 'in the morning', 'in the afternoon', 'in the evening', pero 'at night' para la noche.",
            tablas: [
              {
                titulo: "Tiempo Libre y Momentos del Día",
                encabezados: ["Expresión", "Uso"],
                filas: [
                  ["on Friday / on weekends", "Días específicos o fines de semana"],
                  ["in the morning / afternoon / evening", "Partes del día"],
                  ["at night", "Por la noche"]
                ]
              }
            ],
            ejemplos: [
              { en: "She listens to music in the afternoon.", es: "Ella escucha música por la tarde." },
              { en: "He rides his bike on Saturday mornings.", es: "Él anda en bicicleta los sábados por la mañana." },
              { en: "They read comics at night.", es: "Ellos leen cómics por la noche." },
              { en: "My sister draws portraits on Fridays.", es: "Mi hermana dibuja retratos los viernes." },
              { en: "We play board games in the evening.", es: "Jugamos juegos de mesa al anochecer." },
              { en: "Does he swim in the morning?", es: "¿Él nada por la mañana?" },
              { en: "She takes photos on Sundays.", es: "Ella toma fotos los domingos." },
              { en: "They hang out at the park on Wednesdays.", es: "Ellos conviven en el parque los miércoles." }
            ],
            ejerciciosBase: [
              { pregunta: "He rides his bike ___ Saturday mornings.", opciones: ["on", "in", "at"], correcta: 0, porqueError: "Para días ('Saturday mornings') se usa 'on'." },
              { pregunta: "She reads before going to sleep ___ night.", opciones: ["at", "in", "on"], correcta: 0, porqueError: "La expresión correcta para la noche es 'at night'." },
              { pregunta: "They listen to music ___ the afternoon.", opciones: ["in", "at", "on"], correcta: 0, porqueError: "Se dice 'in the afternoon'." },
              { pregunta: "Hobby of creating pictures with a pencil:", opciones: ["drawing", "driving", "sleeping"], correcta: 0, porqueError: "'drawing' es dibujar." },
              { pregunta: "Do they play soccer ___ Fridays?", opciones: ["on", "in", "at"], correcta: 0, porqueError: "Con días de la semana ('Fridays') usamos 'on'." }
            ],
            resumenUnidad: "Relacionaste pasatiempos y actividades de ocio con días de la semana y momentos del día.",
            puntosClave: [
              "'on' + días ('on Fridays'); 'in the morning/afternoon/evening'; 'at night'."
            ]
          })
        ]
      },

      // =========================================================================
      // PROPÓSITO FORMATIVO 3
      // =========================================================================
      {
        id: "s2_p3",
        num: 3,
        icono: "🎸",
        titulo: "Propósito 3: Expresa habilidades y pide o da permiso en situaciones cotidianas",
        descripcion: "Can / Can't (habilidad y permiso), preguntas y respuestas con can, habilidades comunes y normas del aula y del hogar.",
        contenidos: [
          crearContenido({
            id: "s2_p3_c1",
            titulo: "Contenido 1: Can / Can't (Habilidad y Permiso) y Preguntas con Can",
            resumenCorto: "Expresar capacidades, pedir o dar permiso y responder preguntas con 'can' y 'can't'.",
            subcontenidos: [
              "Habilidad: I can swim / She can't cook",
              "Permiso y reglas: Can I open the window? / You can't use phones here",
              "Preguntas y respuestas cortas: Can you...? Yes, I can. / No, I can't."
            ],
            explicacion:
              "El verbo modal 'can' (y su negativa 'can't' / 'cannot') sirve para hablar de habilidades y de permisos o reglas.\n\n" +
              "• No cambia con 'he/she/it' (nunca lleva '-s') y el verbo siguiente va en forma base sin 'to' ('She can play the guitar').\n" +
              "• Para preguntar por habilidad o permiso coloca 'Can' antes del sujeto ('Can you cook?', 'Can I go out?').\n" +
              "• Responde brevemente con 'Yes, ... can.' o 'No, ... can't.'.",
            tablas: [
              {
                titulo: "Can y Can't en Habilidad y Permiso",
                encabezados: ["Función", "Ejemplo"],
                filas: [
                  ["Habilidad", "I can swim well. / He can't cook."],
                  ["Permiso / Regla", "Can I leave early? / You can't run inside."],
                  ["Pregunta corta", "Can you play the guitar? — Yes, I can. / No, I can't."]
                ]
              }
            ],
            ejemplos: [
              { en: "I can play the guitar and sing.", es: "Sé/Puedo tocar la guitarra y cantar." },
              { en: "She can swim very well.", es: "Ella sabe/puede nadar muy bien." },
              { en: "He can't cook pasta yet.", es: "Él no sabe/puede cocinar pasta todavía." },
              { en: "Can I ask a question, please?", es: "¿Puedo hacer una pregunta, por favor?" },
              { en: "Can you speak English? Yes, I can.", es: "¿Puedes/Sabes hablar inglés? Sí." },
              { en: "We can't use our phones during the exam.", es: "No podemos usar nuestros teléfonos durante el examen." },
              { en: "Can she draw comics? No, she can't.", es: "¿Ella puede dibujar cómics? No." },
              { en: "You can sit here during break time.", es: "Puedes sentarte aquí durante el receso." }
            ],
            ejerciciosBase: [
              { pregunta: "She ___ play the guitar very well.", opciones: ["can", "cans", "can to"], correcta: 0, porqueError: "'can' no lleva '-s' ni 'to' antes del verbo base: 'can play'." },
              { pregunta: "___ I go to the restroom, please?", opciones: ["Can", "Do can", "Am can"], correcta: 0, porqueError: "Para pedir permiso en presente se inicia con 'Can + sujeto + verbo base?'." },
              { pregunta: "Can you swim? — No, I ___.", opciones: ["can't", "not can", "don't can"], correcta: 0, porqueError: "La respuesta corta negativa con 'can' es 'No, I can't.'." },
              { pregunta: "He ___ cook yet, so he is learning.", opciones: ["can't", "isn't can", "doesn't can"], correcta: 0, porqueError: "La forma negativa de 'can' es 'can't'." },
              { pregunta: "Can they ride a bike? — Yes, they ___.", opciones: ["can", "cans", "do"], correcta: 0, porqueError: "La respuesta corta afirmativa con 'can' es 'Yes, they can.'." }
            ],
            resumenUnidad: "Expresaste habilidades, pediste o diste permisos y respondiste preguntas usando 'can' y 'can't'.",
            puntosClave: [
              "'can' y 'can't' son invariables y van seguidos de verbo base sin 'to'.",
              "Sirven tanto para capacidades ('play the guitar, swim, cook') como para permisos."
            ]
          }),

          crearContenido({
            id: "s2_p3_c2",
            titulo: "Contenido 2: Habilidades Comunes y Normas del Aula y del Hogar",
            resumenCorto: "Vocabulario de habilidades cotidianas y reglas de convivencia en clase y en casa.",
            subcontenidos: [
              "Habilidades comunes: play the guitar, swim, cook, dance, draw, ride a bike, speak English",
              "Normas del aula y del hogar: raise your hand, keep the room clean, don't shout, do chores"
            ],
            explicacion:
              "Combinar habilidades personales con normas del aula y del hogar ayuda a comunicarte con respeto en distintos espacios.\n\n" +
              "• Habilidades: 'play the guitar, swim, cook, ride a bike, draw'.\n" +
              "• Normas: 'Can I borrow an eraser?', 'You can't eat in the computer lab', 'We can help clean the table'.",
            tablas: [
              {
                titulo: "Habilidades y Normas",
                encabezados: ["Ámbito", "Expresión en Inglés", "Español"],
                filas: [
                  ["Habilidad", "play the guitar / swim / cook", "tocar la guitarra / nadar / cocinar"],
                  ["Norma escolar", "Can I borrow...? / You can't eat here.", "¿Puedo pedir prestado...? / No puedes comer aquí."],
                  ["Norma del hogar", "You can't stay up late on school nights.", "No puedes acostarte tarde en noches de escuela."]
                ]
              }
            ],
            ejemplos: [
              { en: "My brother can cook simple meals at home.", es: "Mi hermano sabe cocinar comidas sencillas en casa." },
              { en: "We can't bring food into the lab.", es: "No podemos meter comida al laboratorio." },
              { en: "Can I borrow your ruler for a minute?", es: "¿Puedo pedir prestada tu regla por un minuto?" },
              { en: "She can swim fast in the pool.", es: "Ella puede nadar rápido en la alberca." },
              { en: "You can't shout inside the classroom.", es: "No puedes gritar dentro del salón." },
              { en: "He can play the guitar at school events.", es: "Él puede tocar la guitarra en eventos escolares." },
              { en: "Can we listen to music while we clean?", es: "¿Podemos escuchar música mientras limpiamos?" },
              { en: "I can ride my bike to the park.", es: "Puedo ir en bicicleta al parque." }
            ],
            ejerciciosBase: [
              { pregunta: "Rule in the computer lab: 'You ___ eat or drink here.'", opciones: ["can't", "can", "are"], correcta: 0, porqueError: "Para indicar una prohibición o regla negativa se usa 'can't'." },
              { pregunta: "Skill of making food in the kitchen:", opciones: ["cook", "swim", "sleep"], correcta: 0, porqueError: "'cook' significa cocinar." },
              { pregunta: "Polite classroom permission: '___ I use your dictionary?'", opciones: ["Can", "Am", "Is"], correcta: 0, porqueError: "'Can I use...?' pide permiso de forma sencilla." },
              { pregunta: "Skill of moving through water:", opciones: ["swim", "cook", "draw"], correcta: 0, porqueError: "'swim' significa nadar." },
              { pregunta: "At home, we ___ clean our room on Saturdays.", opciones: ["can", "can't to", "are can"], correcta: 0, porqueError: "'can' expresa permiso o posibilidad ('we can clean')." }
            ],
            resumenUnidad: "Aplicaste habilidades comunes y normas del aula y del hogar en contextos cotidianos.",
            puntosClave: [
              "Usa 'can' para lo permitido o posible y 'can't' para restricciones o prohibiciones."
            ]
          })
        ]
      },

      // =========================================================================
      // PROPÓSITO FORMATIVO 4
      // =========================================================================
      {
        id: "s2_p4",
        num: 4,
        icono: "🌦️",
        titulo: "Propósito 4: Describe personas, vestimenta y clima respetando la diversidad y el contexto cultural",
        descripcion: "Verbo to be (revisión), have/has, posesivos (his, her, their), present continuous, rasgos, vestimenta, clima y estaciones.",
        contenidos: [
          crearContenido({
            id: "s2_p4_c1",
            titulo: "Contenido 1: Verbo To Be, Have/Has, Posesivos (his, her, their) y Present Continuous para Descripciones",
            resumenCorto: "Integración de to be, have/has, posesivos y presente continuo al describir personas y ropa.",
            subcontenidos: [
              "To be (am/is/are) y have/has para rasgos y prendas",
              "Posesivos his, her, their para vestimenta y pertenencias",
              "Present continuous (wearing, carrying) para lo que visten o hacen ahora"
            ],
            explicacion:
              "Al describir a otras personas con respeto e inclusión, combinamos distintas estructuras:\n\n" +
              "• 'To be' ('am/is/are') para identidad, estatura o estado ('She is tall', 'They are friendly').\n" +
              "• 'Have / has' para tener rasgos o prendas ('He has short hair', 'She has a warm sweater').\n" +
              "• Posesivos ('his, her, their') para indicar su ropa o accesorios ('Her jacket is green', 'Their hats are colorful').\n" +
              "• 'Present Continuous' ('is/are + wearing') para describir lo que llevan puesto en este momento ('He is wearing a hoodie').",
            tablas: [
              {
                titulo: "Recursos para Describir Personas y Vestimenta",
                encabezados: ["Recurso", "Ejemplo en Contexto"],
                filas: [
                  ["To be + adjetivo", "She is tall and friendly."],
                  ["Have / Has", "He has curly hair and a blue cap."],
                  ["His / Her / Their", "Her coat is warm. / Their scarves are bright."],
                  ["Present Continuous (wearing)", "They are wearing comfortable sweaters today."]
                ]
              }
            ],
            ejemplos: [
              { en: "She is wearing a traditional embroidered blouse today.", es: "Ella lleva puesta una blusa bordada tradicional hoy." },
              { en: "He has short black hair and his jacket is gray.", es: "Él tiene el cabello negro corto y su chamarra es gris." },
              { en: "They are wearing comfortable hoodies for the cool morning.", es: "Ellos llevan sudaderas cómodas para la mañana fresca." },
              { en: "Her boots are brown and her scarf is warm.", es: "Sus botas son cafés y su bufanda es abrigadora." },
              { en: "We are diverse students and we respect one another.", es: "Somos estudiantes diversos y nos respetamos unos a otros." },
              { en: "He is wearing glasses and a blue shirt.", es: "Él lleva lentes y una camisa azul." },
              { en: "Their traditional clothes are colorful and meaningful.", es: "Su vestimenta tradicional es colorida y significativa." },
              { en: "She has a backpack and is walking to class.", es: "Ella tiene una mochila y está caminando a clase." }
            ],
            ejerciciosBase: [
              { pregunta: "She ___ wearing a warm sweater today.", opciones: ["is", "has", "are"], correcta: 0, porqueError: "Para 'wearing' en presente continuo con 'She' se usa 'is'." },
              { pregunta: "He ___ short curly hair.", opciones: ["has", "is", "are"], correcta: 0, porqueError: "Para tener rasgos físicos con 'He' usamos 'has'." },
              { pregunta: "This is Mateo's cap. ___ cap is red.", opciones: ["His", "Her", "Their"], correcta: 0, porqueError: "El adjetivo posesivo de 'Mateo' (he) es 'His'." },
              { pregunta: "They are ___ jackets because it is windy.", opciones: ["wearing", "wear", "wears"], correcta: 0, porqueError: "Tras 'are' en presente continuo se usa la forma '-ing': 'wearing'." },
              { pregunta: "Sofia and Ana are here. ___ clothes are colorful.", opciones: ["Their", "His", "Its"], correcta: 0, porqueError: "Para un grupo plural ('Sofia and Ana') el posesivo es 'Their'." }
            ],
            resumenUnidad: "Describiste personas y vestimenta combinando to be, have/has, posesivos y presente continuo con respeto.",
            puntosClave: [
              "Usa 'is/are + wearing' para la ropa que llevan puesta ahora.",
              "Usa 'his', 'her' y 'their' con respeto y valoración de la diversidad cultural."
            ]
          }),

          crearContenido({
            id: "s2_p4_c2",
            titulo: "Contenido 2: Clima, Estaciones y Adjetivos de Clima y Ropa",
            resumenCorto: "Vocabulario del clima, estaciones del año y adjetivos para elegir vestimenta adecuada.",
            subcontenidos: [
              "Clima: sunny, cloudy, rainy, windy, hot, cold, warm, cool",
              "Estaciones: spring, summer, autumn/fall, winter",
              "Ropa y adjetivos: T-shirt, sweater, coat, jacket, raincoat, warm, light, comfortable"
            ],
            explicacion:
              "Hablar del clima ('weather') y las estaciones ('seasons: spring, summer, autumn/fall, winter') se conecta directamente con la ropa adecuada.\n\n" +
              "• Cuando hace calor ('hot / sunny') usamos ropa ligera ('T-shirt, shorts, cap').\n" +
              "• Cuando hace frío o viento ('cold / windy / rainy') usamos prendas abrigadoras o impermeables ('sweater, jacket, coat, raincoat').",
            tablas: [
              {
                titulo: "Clima, Estaciones y Ropa",
                encabezados: ["Clima / Estación", "Adjetivos", "Ropa Adecuada"],
                filas: [
                  ["sunny / hot / summer", "hot, sunny, warm", "T-shirt, cap, light clothes"],
                  ["rainy / windy / cold / winter", "cold, windy, rainy, warm", "sweater, jacket, coat, raincoat"]
                ]
              }
            ],
            ejemplos: [
              { en: "It is sunny and warm in spring.", es: "Está soleado y templado en primavera." },
              { en: "It is very hot in summer, so I wear a light T-shirt.", es: "Hace mucho calor en verano, así que uso una camiseta ligera." },
              { en: "It is cold and windy today; wear a warm jacket.", es: "Hace frío y viento hoy; ponte una chamarra abrigadora." },
              { en: "It is rainy this afternoon, so take a raincoat.", es: "Está lluvioso esta tarde, así que lleva un impermeable." },
              { en: "Autumn leaves are falling in the park.", es: "Las hojas de otoño están cayendo en el parque." },
              { en: "Winter mornings are cold in our town.", es: "Las mañanas de invierno son frías en nuestro pueblo." },
              { en: "The weather is cloudy and cool right now.", es: "El clima está nublado y fresco ahora mismo." },
              { en: "She is wearing a cozy sweater in winter.", es: "Ella lleva un suéter cómodo en invierno." }
            ],
            ejerciciosBase: [
              { pregunta: "Season after summer and before winter:", opciones: ["autumn", "spring", "noon"], correcta: 0, porqueError: "Después del verano ('summer') y antes del invierno ('winter') viene 'autumn' (o 'fall')." },
              { pregunta: "It is rainy outside, so he is wearing a ___.", opciones: ["raincoat", "sunglasses only", "sandals only"], correcta: 0, porqueError: "Para la lluvia se usa un impermeable ('raincoat')." },
              { pregunta: "Weather with strong air movement:", opciones: ["windy", "sunny", "cloudy"], correcta: 0, porqueError: "'windy' significa ventoso / con viento." },
              { pregunta: "In cold winter weather, people wear ___ clothes.", opciones: ["warm", "hot", "empty"], correcta: 0, porqueError: "'warm' significa abrigador o cálido." },
              { pregunta: "Season when flowers grow and weather gets warmer:", opciones: ["spring", "winter", "midnight"], correcta: 0, porqueError: "'spring' es la primavera." }
            ],
            resumenUnidad: "Relacionaste el clima y las estaciones del año con adjetivos y prendas adecuadas.",
            puntosClave: [
              "Estaciones: 'spring, summer, autumn/fall, winter'.",
              "Adapta la ropa al clima ('warm jacket' en frío, 'light T-shirt' en calor)."
            ]
          })
        ]
      },

      // =========================================================================
      // PROPÓSITO FORMATIVO 5
      // =========================================================================
      {
        id: "s2_p5",
        num: 5,
        icono: "🔍",
        titulo: "Propósito 5: Compara personas, lugares y objetos en contextos cercanos",
        descripcion: "Comparativos (bigger than, more interesting than), adjetivos de una y dos sílabas, personas, lugares, objetos y preferencias.",
        contenidos: [
          crearContenido({
            id: "s2_p5_c1",
            titulo: "Contenido 1: Adjetivos Comparativos (1 y 2 Sílabas y 'More ... Than')",
            resumenCorto: "Formación de comparativos con -er / -ier / doble consonante y 'more + adjetivo + than'.",
            subcontenidos: [
              "1 sílaba: + -er than (bigger than, taller than, faster than)",
              "2 sílabas con -y: -ier than (easier than, happier than, busy -> busier than)",
              "Adjetivos largos / 2+ sílabas: more + adjetivo + than (more interesting than)"
            ],
            explicacion:
              "Comparamos dos personas, lugares u objetos cercanos usando 'than' ('que'):\n\n" +
              "• Una sílaba: agrega '-er than' ('tall -> taller than'). Si es consonante-vocal-consonante corto, duplica la consonante final ('big -> bigger than', 'hot -> hotter than').\n" +
              "• Dos sílabas terminadas en '-y': cambia '-y' por '-ier than' ('easy -> easier than', 'noisy -> noisier than').\n" +
              "• Adjetivos de dos o más sílabas (no terminados en -y): usa 'more + adjetivo + than' ('more interesting than', 'more comfortable than').",
            tablas: [
              {
                titulo: "Reglas de Comparativos",
                encabezados: ["Caso", "Base", "Comparativo"],
                filas: [
                  ["1 sílaba (+ -er)", "tall / fast", "taller than / faster than"],
                  ["CVC corto (doble letra)", "big / hot", "bigger than / hotter than"],
                  ["Terminado en -y (-ier)", "easy / busy", "easier than / busier than"],
                  ["Más sílabas (more ...)", "interesting / modern", "more interesting than / more modern than"]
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
              { pregunta: "The market on Sunday is ___ than on Monday.", opciones: ["busier", "busyier", "more busy"], correcta: 0, porqueError: "'busy' cambia '-y' por '-ier': 'busier than'." },
              { pregunta: "Choose the correct comparison:", opciones: ["This sofa is more comfortable than that chair.", "This sofa is comfortabler than that chair.", "This sofa is more comfortabler than that chair."], correcta: 0, porqueError: "Con 'comfortable' usamos 'more comfortable than'." }
            ],
            resumenUnidad: "Aplicaste comparativos con adjetivos de una y dos sílabas y con 'more ... than' en contextos cercanos.",
            puntosClave: [
              "1 sílaba o -y -> '-er / -ier than' ('bigger than', 'easier than').",
              "Adjetivos largos / 2+ sílabas -> 'more + adjetivo + than' ('more interesting than')."
            ]
          }),

          crearContenido({
            id: "s2_p5_c2",
            titulo: "Contenido 2: Comparaciones en Personas, Lugares, Objetos y Preferencias",
            resumenCorto: "Expresar elecciones y preferencias cotidianas comparando opciones reales de tu entorno.",
            subcontenidos: [
              "Comparar personas, lugares y objetos cotidianos",
              "Conectar comparativos con gustos y elecciones personales",
              "Adjetivos frecuentes: older/younger, closer/farther, cheaper/more expensive, better/worse"
            ],
            explicacion:
              "Al comparar opciones de tu vida diaria, los comparativos ayudan a justificar por qué eliges un lugar, objeto o plan sobre otro.\n\n" +
              "• Lugares: 'The library is quieter than the cafeteria.'\n" +
              "• Objetos: 'This backpack is cheaper than that one.'\n" +
              "• Personas y elecciones: 'My cousin is younger than me, and I like playing board games more than watching TV.'",
            tablas: [
              {
                titulo: "Adjetivos Útiles para Comparar y Elegir",
                encabezados: ["Adjetivo Base", "Comparativo", "Contexto"],
                filas: [
                  ["young / old", "younger than / older than", "Personas / edades"],
                  ["close / far", "closer than / farther than", "Lugares / distancias"],
                  ["cheap / expensive", "cheaper than / more expensive than", "Objetos / compras"],
                  ["good / bad", "better than / worse than", "Experiencias / elecciones"]
                ]
              }
            ],
            ejemplos: [
              { en: "The school library is quieter than the yard.", es: "La biblioteca de la escuela es más tranquila que el patio." },
              { en: "This notebook is cheaper than the blue one.", es: "Este cuaderno es más barato que el azul." },
              { en: "My sister is younger than me, and she loves painting.", es: "Mi hermana es menor que yo y le encanta pintar." },
              { en: "Walking to the store is faster than driving today.", es: "Caminar a la tienda es más rápido que manejar hoy." },
              { en: "I prefer the park because it is cleaner than the street.", es: "Prefiero el parque porque está más limpio que la calle." },
              { en: "That café is closer to school than the bakery.", es: "Esa cafetería está más cerca de la escuela que la panadería." },
              { en: "Homemade food is better than fast food for me.", es: "La comida casera es mejor que la comida rápida para mí." },
              { en: "My phone is newer than my brother's phone.", es: "Mi teléfono es más nuevo que el de mi hermano." }
            ],
            ejerciciosBase: [
              { pregunta: "The library is ___ than the noisy cafeteria.", opciones: ["quieter", "more quietest", "quiet"], correcta: 0, porqueError: "'quiet' forma su comparativo con '-er': 'quieter than'." },
              { pregunta: "This pen is ___ than that expensive one.", opciones: ["cheaper", "more cheap", "cheapier"], correcta: 0, porqueError: "'cheap' es de una sílaba y hace 'cheaper than'." },
              { pregunta: "The bakery is ___ to my house than the bank.", opciones: ["closer", "more closer", "closest"], correcta: 0, porqueError: "'close' forma 'closer than' para comparar distancias." },
              { pregunta: "My brother is ___ than me; he is twelve.", opciones: ["younger", "more young", "youngest"], correcta: 0, porqueError: "'young' en comparativo es 'younger than'." },
              { pregunta: "For me, fruit is ___ than candy.", opciones: ["better", "gooder", "more good"], correcta: 0, porqueError: "El comparativo irregular de 'good' es 'better than'." }
            ],
            resumenUnidad: "Comparaste personas, lugares y objetos cotidianos para fundamentar tus elecciones y preferencias.",
            puntosClave: [
              "Usa 'than' para introducir el segundo elemento de la comparación.",
              "'good -> better than' y 'bad -> worse than' son irregulares."
            ]
          })
        ]
      },

      // =========================================================================
      // PROPÓSITO FORMATIVO 6
      // =========================================================================
      {
        id: "s2_p6",
        num: 6,
        icono: "🗺️",
        titulo: "Propósito 6: Pregunta cómo llegar a un lugar y orienta a otras personas en su comunidad",
        descripcion: "Imperativos (go straight, turn left), there is/are (revisión), preposiciones de movimiento, lugares, transporte y ubicación.",
        contenidos: [
          crearContenido({
            id: "s2_p6_c1",
            titulo: "Contenido 1: Imperativos para Dar Indicaciones y Preposiciones de Movimiento",
            resumenCorto: "Instrucciones directas con imperativos y trayectos con into, across, next to y preposiciones afines.",
            subcontenidos: [
              "Imperativos: Go straight, Turn left, Turn right, Walk two blocks, Cross the street",
              "Preposiciones de movimiento y ubicación: into, across, next to, between, in front of",
              "Preguntar cómo llegar: How do I get to...? / Where is the...?"
            ],
            explicacion:
              "Para orientar a alguien en tu comunidad usamos el 'imperativo' (verbo en forma base sin sujeto) junto con preposiciones de movimiento y ubicación.\n\n" +
              "• Imperativos: 'Go straight ahead', 'Turn left at the corner', 'Turn right', 'Walk along Main Street'.\n" +
              "• Preposiciones: 'into' (hacia adentro de), 'across' (a través de / al otro lado de), 'next to' (junto a).",
            tablas: [
              {
                titulo: "Imperativos y Preposiciones de Trayecto",
                encabezados: ["Expresión", "Significado"],
                filas: [
                  ["Go straight / Turn left / Turn right", "Sigue derecho / Gira a la izquierda / Gira a la derecha"],
                  ["into", "Hacia adentro de (un lugar o edificio)"],
                  ["across", "A través de / cruzando (la calle, el puente)"],
                  ["next to", "Junto a / al lado de"]
                ]
              }
            ],
            ejemplos: [
              { en: "Go straight for two blocks and turn left.", es: "Sigue derecho dos cuadras y gira a la izquierda." },
              { en: "Walk across the street to reach the bus stop.", es: "Camina a través de la calle para llegar a la parada de autobús." },
              { en: "The pharmacy is next to the supermarket.", es: "La farmacia está junto al supermercado." },
              { en: "Go into the building and take the stairs.", es: "Entra al edificio y sube por las escaleras." },
              { en: "Turn right at the traffic light, please.", es: "Gira a la derecha en el semáforo, por favor." },
              { en: "How do I get to the community health center?", es: "¿Cómo llego al centro de salud comunitario?" },
              { en: "Don't cross the avenue without looking both ways.", es: "No cruces la avenida sin mirar a ambos lados." },
              { en: "The post office is across from the park.", es: "La oficina de correos está enfrente / al otro lado del parque." }
            ],
            ejerciciosBase: [
              { pregunta: "To tell someone to move forward without turning:", opciones: ["Go straight", "Turn left", "Go into"], correcta: 0, porqueError: "'Go straight' significa sigue derecho." },
              { pregunta: "Walk ___ the street carefully.", opciones: ["across", "into", "next to"], correcta: 0, porqueError: "'across' indica atravesar o cruzar de un lado a otro." },
              { pregunta: "The clinic is ___ the school.", opciones: ["next to", "into", "straight"], correcta: 0, porqueError: "'next to' significa junto a / al lado de." },
              { pregunta: "Step ___ the room and close the door.", opciones: ["into", "across", "turn left"], correcta: 0, porqueError: "'into' expresa movimiento hacia el interior de un espacio." },
              { pregunta: "At the corner, ___ right.", opciones: ["turn", "turning", "to turn"], correcta: 0, porqueError: "El imperativo usa el verbo en forma base sin sujeto: 'turn right'." }
            ],
            resumenUnidad: "Diste indicaciones claras con imperativos y usaste preposiciones de movimiento y ubicación.",
            puntosClave: [
              "Los imperativos inician con el verbo en forma base ('Go straight', 'Turn left').",
              "Usa 'into', 'across' y 'next to' para describir trayectos y posiciones."
            ]
          }),

          crearContenido({
            id: "s2_p6_c2",
            titulo: "Contenido 2: There Is / There Are, Lugares en la Ciudad y Medios de Transporte",
            resumenCorto: "Describir lugares disponibles en la comunidad con there is/are y medios de transporte.",
            subcontenidos: [
              "There is (singular / incontable) y There are (plural)",
              "Lugares en la ciudad: library, hospital, market, park, bank, bus station, school",
              "Medios de transporte: bus, subway/metro, train, bicycle, car, taxi, on foot"
            ],
            explicacion:
              "Al orientar a alguien o explicar cómo moverse por la ciudad, combinas 'there is / there are' con lugares y medios de transporte.\n\n" +
              "• 'There is' para un lugar singular ('There is a park near my house'); 'There are' para varios lugares ('There are two bus stops here').\n" +
              "• Transporte: 'by bus, by subway, by bike, by car' o 'on foot' (a pie).",
            tablas: [
              {
                titulo: "There Is / There Are y Transporte",
                encabezados: ["Estructura / Vocabulario", "Ejemplo"],
                filas: [
                  ["There is + singular", "There is a clinic near the market."],
                  ["There are + plural", "There are many buses on this avenue."],
                  ["Medios de transporte", "I go to school by bus / on foot."]
                ]
              }
            ],
            ejemplos: [
              { en: "There is a public library two blocks from here.", es: "Hay una biblioteca pública a dos cuadras de aquí." },
              { en: "There are several bus stops near the school.", es: "Hay varias paradas de autobús cerca de la escuela." },
              { en: "I go to school by bus every morning.", es: "Voy a la escuela en autobús cada mañana." },
              { en: "She goes to the market on foot because it is close.", es: "Ella va al mercado a pie porque está cerca." },
              { en: "Is there a bank near the main square?", es: "¿Hay un banco cerca de la plaza principal?" },
              { en: "There aren't any trains in this small town.", es: "No hay trenes en este pueblo pequeño." },
              { en: "We can take a taxi or ride a bicycle.", es: "Podemos tomar un taxi o andar en bicicleta." },
              { en: "The hospital is across from the park.", es: "El hospital está cruzando el parque." }
            ],
            ejerciciosBase: [
              { pregunta: "___ a bus station near the market.", opciones: ["There is", "There are", "Are there"], correcta: 0, porqueError: "'a bus station' es singular, por lo que usamos 'There is'." },
              { pregunta: "___ three parks in our neighborhood.", opciones: ["There are", "There is", "Is there"], correcta: 0, porqueError: "'three parks' es plural: 'There are'." },
              { pregunta: "Going from one place to another walking:", opciones: ["on foot", "by train", "by subway"], correcta: 0, porqueError: "'on foot' significa a pie." },
              { pregunta: "___ a hospital near here?", opciones: ["Is there", "Are there", "There are"], correcta: 0, porqueError: "La pregunta singular con 'a hospital' inicia con 'Is there'." },
              { pregunta: "Many people commute to work ___ bus.", opciones: ["by", "on", "into"], correcta: 0, porqueError: "Para medios de transporte ('bus, car, train') decimos 'by bus'." }
            ],
            resumenUnidad: "Describiste lugares de la comunidad con there is/are e indicaste medios de transporte.",
            puntosClave: [
              "'There is' = singular; 'There are' = plural.",
              "Usa 'by + transporte' ('by bus') o 'on foot' para moverte."
            ]
          })
        ]
      },

      // =========================================================================
      // PROPÓSITO FORMATIVO 7
      // =========================================================================
      {
        id: "s2_p7",
        num: 7,
        icono: "☕",
        titulo: "Propósito 7: Participa en intercambios cotidianos sobre necesidades personales o comunitarias",
        descripcion: "Would like + sustantivo/infinitivo, how much / how many, sustantivos contables e incontables, alimentos, bebidas, precios y cantidades.",
        contenidos: [
          crearContenido({
            id: "s2_p7_c1",
            titulo: "Contenido 1: Would Like + Sustantivo o Infinitivo y Alimentos y Bebidas",
            resumenCorto: "Pedir u ofrecer de forma cortés con 'would like ('d like) + sustantivo' o 'would like + to + verbo'.",
            subcontenidos: [
              "Would like + sustantivo: I'd like a coffee / She'd like two apples",
              "Would like + to + verbo base: I'd like to go to the park / We'd like to order",
              "Alimentos y bebidas: coffee, tea, water, juice, bread, rice, fruit, sandwiches"
            ],
            explicacion:
              "'Would like' (o su contracción ''d like') expresa deseos o necesidades de manera educada y cortés.\n\n" +
              "• Con un sustantivo: 'I'd like a coffee and a sandwich, please.'\n" +
              "• Con una acción: usa 'to + verbo base' ('I'd like to go to the park', 'She'd like to buy some fruit').\n" +
              "• A diferencia de 'like' en presente simple, 'would like' no cambia con 'he/she/it' ('He'd like some water').",
            tablas: [
              {
                titulo: "Estructuras con Would Like",
                encabezados: ["Estructura", "Ejemplo"],
                filas: [
                  ["would like + sustantivo", "I'd like a cup of tea, please."],
                  ["would like + to + verbo", "I'd like to go to the park after class."],
                  ["Pregunta cortesía", "What would you like to drink?"]
                ]
              }
            ],
            ejemplos: [
              { en: "I'd like a coffee and a sweet bread, please.", es: "Quisiera un café y un pan dulce, por favor." },
              { en: "I'd like to go to the park this afternoon.", es: "Me gustaría ir al parque esta tarde." },
              { en: "She'd like some orange juice with her breakfast.", es: "A ella le gustaría un poco de jugo de naranja con su desayuno." },
              { en: "Would you like some water? Yes, please.", es: "¿Te gustaría un poco de agua? Sí, por favor." },
              { en: "We'd like to order two salads and a soup.", es: "Nos gustaría pedir dos ensaladas y una sopa." },
              { en: "He'd like to help at the community food drive.", es: "A él le gustaría ayudar en la colecta de alimentos comunitaria." },
              { en: "What would you like to eat for lunch?", es: "¿Qué te gustaría comer de almuerzo?" },
              { en: "They'd like a bottle of water after running.", es: "A ellos les gustaría una botella de agua después de correr." }
            ],
            ejerciciosBase: [
              { pregunta: "I'd like ___ to the park this afternoon.", opciones: ["to go", "go", "going"], correcta: 0, porqueError: "Cuando 'would like' va seguido de un verbo de acción lleva 'to': 'to go'." },
              { pregunta: "She'd like ___ coffee, please.", opciones: ["a", "to", "going"], correcta: 0, porqueError: "Ante un sustantivo singular ('coffee') se usa artículo o cuantificador: 'a coffee'." },
              { pregunta: "___ you like some juice?", opciones: ["Would", "Are", "Were"], correcta: 0, porqueError: "La pregunta cortés para ofrecer o preguntar deseos es 'Would you like...? '." },
              { pregunta: "We'd like ___ some fruit for the event.", opciones: ["to buy", "buy", "buying"], correcta: 0, porqueError: "'would like + to + verbo base' -> 'to buy'." },
              { pregunta: "He'd like ___ sandwich, please.", opciones: ["a", "to", "going"], correcta: 0, porqueError: "'a sandwich' es un sustantivo singular contable." }
            ],
            resumenUnidad: "Expresaste peticiones y deseos corteses con 'would like' + sustantivo o infinitivo en contextos de comida y comunidad.",
            puntosClave: [
              "'would like + sustantivo' ('a coffee') o 'would like + to + verbo' ('to go').",
              "Es una forma educada de pedir u ofrecer alimentos, bebidas y planes."
            ]
          }),

          crearContenido({
            id: "s2_p7_c2",
            titulo: "Contenido 2: How Much / How Many, Contables e Incontables, Precios y Cantidades",
            resumenCorto: "Preguntar cantidades y precios con How many / How much según sustantivos contables e incontables.",
            subcontenidos: [
              "How many + contable plural (How many apples / bottles)",
              "How much + incontable o precio (How much water / rice / How much is it?)",
              "Precios y cantidades cotidianas"
            ],
            explicacion:
              "En compras, alimentos y necesidades cotidianas distinguimos entre contables e incontables al preguntar cantidades o precios:\n\n" +
              "• 'How many + sustantivo contable plural': 'How many bottles of water do you want?'.\n" +
              "• 'How much + sustantivo incontable': 'How much rice do we need?'.\n" +
              "• Para precios: 'How much is this bread?' o 'How much are these oranges?'.",
            tablas: [
              {
                titulo: "Cantidades y Precios",
                encabezados: ["Pregunta", "Uso", "Ejemplo"],
                filas: [
                  ["How many + plural", "Contables", "How many sandwiches do you need?"],
                  ["How much + incontable", "Incontables", "How much milk is in the fridge?"],
                  ["How much is/are...?", "Precio", "How much is this coffee?"]
                ]
              }
            ],
            ejemplos: [
              { en: "How many bottles of water do we need?", es: "¿Cuántas botellas de agua necesitamos?" },
              { en: "How much rice is there in the bag?", es: "¿Cuánto arroz hay en la bolsa?" },
              { en: "How much is this cup of coffee, please?", es: "¿Cuánto cuesta esta taza de café, por favor?" },
              { en: "How many apples would you like to buy?", es: "¿Cuántas manzanas te gustaría comprar?" },
              { en: "We need two kilos of fruit and a little sugar.", es: "Necesitamos dos kilos de fruta y un poco de azúcar." },
              { en: "How much are those fresh mangos?", es: "¿Cuánto cuestan esos mangos frescos?" },
              { en: "There is some juice, but there isn't any milk.", es: "Hay algo de jugo, pero no hay nada de leche." },
              { en: "How much bread do we need for the community breakfast?", es: "¿Cuánto pan necesitamos para el desayuno comunitario?" }
            ],
            ejerciciosBase: [
              { pregunta: "___ oranges do you want?", opciones: ["How many", "How much", "How often"], correcta: 0, porqueError: "'oranges' es contable plural: 'How many'." },
              { pregunta: "___ water do we need for the walk?", opciones: ["How much", "How many", "How few"], correcta: 0, porqueError: "'water' es incontable: 'How much'." },
              { pregunta: "___ is that sandwich, please?", opciones: ["How much", "How many", "How tall"], correcta: 0, porqueError: "Para preguntar el precio de un artículo se usa 'How much is...?'." },
              { pregunta: "How many ___ are on the table?", opciones: ["apples", "water", "rice"], correcta: 0, porqueError: "'How many' va seguido de sustantivo contable en plural ('apples')." },
              { pregunta: "How much ___ do you drink in the morning?", opciones: ["juice", "apples", "tacos"], correcta: 0, porqueError: "'juice' es incontable y se pregunta con 'How much'." }
            ],
            resumenUnidad: "Consultaste cantidades y precios diferenciando sustantivos contables e incontables en alimentos y compras.",
            puntosClave: [
              "'How many' + contable plural; 'How much' + incontable o precio."
            ]
          })
        ]
      },

      // =========================================================================
      // PROPÓSITO FORMATIVO 8
      // =========================================================================
      {
        id: "s2_p8",
        num: 8,
        icono: "🎓",
        titulo: "Propósito 8: Consolida aprendizajes clave en contextos escolares y comunitarios",
        descripcion: "Presente simple general (singular/plural, 1a y 3a persona), vocabulario complementario, números cardinales y ordinales y deletreo.",
        contenidos: [
          crearContenido({
            id: "s2_p8_c1",
            titulo: "Contenido 1: Revisión General del Presente Simple y Vocabulario Complementario",
            resumenCorto: "Consolidación de singular vs. plural y 1a vs. 3a persona en contextos escolares y comunitarios.",
            subcontenidos: [
              "Singular vs. plural y 1a persona (I/we) vs. 3a persona (he/she/it)",
              "Afirmativa, negativa e interrogativa (do/does, don't/doesn't)",
              "Vocabulario complementario escolar y comunitario"
            ],
            explicacion:
              "En esta consolidación integramos el 'Present Simple' en todas sus formas para situaciones escolares y comunitarias:\n\n" +
              "• Primera persona singular/plural ('I, we') y segunda/tercera plural ('you, they'): verbo base ('I study, We help'). Negativa: 'don't'. Pregunta: 'Do'.\n" +
              "• Tercera persona singular ('he, she, it'): '-s/-es/-ies' en afirmativa ('She organizes, He cleans'). Negativa: 'doesn't' + verbo base. Pregunta: 'Does' + verbo base.",
            tablas: [
              {
                titulo: "Consolidación del Presente Simple",
                encabezados: ["Persona / Número", "Afirmativa", "Negativa / Pregunta"],
                filas: [
                  ["1a / Plural (I, we, you, they)", "We recycle paper.", "We don't waste water. / Do they help?"],
                  ["3a Singular (he, she, it)", "She leads the club.", "He doesn't miss class. / Does she read?"]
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
            resumenUnidad: "Consolidaste el presente simple entre singular y plural, y entre primera y tercera persona, con vocabulario escolar y comunitario.",
            puntosClave: [
              "Revisa siempre si el sujeto es singular ('he/she/it') o plural/1a persona ('I/we/you/they').",
              "Tras 'do/does/don't/doesn't' usa siempre el verbo base."
            ]
          }),

          crearContenido({
            id: "s2_p8_c2",
            titulo: "Contenido 2: Números Cardinales, Números Ordinales y Deletreo",
            resumenCorto: "Números cardinales (centenas y millares), ordinales (1st, 2nd, 3rd...) y deletreo claro en inglés.",
            subcontenidos: [
              "Cardinal numbers: hundred, thousand (e.g., 150, 2,026)",
              "Ordinal numbers: 1st (first), 2nd (second), 3rd (third), 4th (fourth), 5th (fifth), 20th (twentieth)",
              "Deletreo de nombres y palabras comunes con el alfabeto en inglés"
            ],
            explicacion:
              "Para datos escolares, fechas, posiciones y presentaciones personales dominamos números cardinales, ordinales y deletreo:\n\n" +
              "• Cardinales: 'one hundred (100)', 'five hundred (500)', 'one/a thousand (1,000)', 'two thousand twenty-six (2,026)'.\n" +
              "• Ordinales: indican orden o posición: '1st (first)', '2nd (second)', '3rd (third)', '4th (fourth)', '5th (fifth)'.\n" +
              "• Deletreo ('spelling'): deletrea nombres propios y palabras clave letra por letra con claridad.",
            tablas: [
              {
                titulo: "Números Cardinales y Ordinales",
                encabezados: ["Tipo", "Forma Escrita / Símbolo", "Lectura en Inglés"],
                filas: [
                  ["Cardinal (centenas / millares)", "100 / 1,000", "one hundred / one thousand"],
                  ["Ordinales básicos", "1st / 2nd / 3rd", "first / second / third"],
                  ["Ordinales regulares", "4th / 5th / 10th", "fourth / fifth / tenth"]
                ]
              }
            ],
            ejemplos: [
              { en: "There are five hundred students in the morning shift.", es: "Hay quinientos estudiantes en el turno de la mañana." },
              { en: "The school library has two thousand books.", es: "La biblioteca escolar tiene dos mil libros." },
              { en: "Today is the thirtieth of November.", es: "Hoy es treinta de noviembre." },
              { en: "Our team finished in first place at the science fair.", es: "Nuestro equipo quedó en primer lugar en la feria de ciencias." },
              { en: "My classroom is on the second floor.", es: "Mi salón está en el segundo piso." },
              { en: "She won third prize in the English contest.", es: "Ella ganó el tercer premio en el concurso de inglés." },
              { en: "How do you spell your last name, please?", es: "¿Cómo deletreas tu apellido, por favor?" },
              { en: "My name is Sofia: S-O-F-I-A.", es: "Mi nombre es Sofía: S-O-F-I-A." }
            ],
            ejerciciosBase: [
              { pregunta: "Ordinal number for 1st:", opciones: ["first", "one", "once"], correcta: 0, porqueError: "1st se lee 'first'." },
              { pregunta: "Ordinal number for 3rd:", opciones: ["third", "three", "thirty"], correcta: 0, porqueError: "3rd se lee 'third'." },
              { pregunta: "Cardinal number for 1,000:", opciones: ["one thousand", "one hundred", "first thousand"], correcta: 0, porqueError: "1,000 es 'one thousand' (o 'a thousand')." },
              { pregunta: "Ordinal number for 2nd:", opciones: ["second", "two", "twice"], correcta: 0, porqueError: "2nd se lee 'second'." },
              { pregunta: "When someone asks 'How do you spell your name?', they want you to:", opciones: ["say the letters one by one", "give your age", "tell your address"], correcta: 0, porqueError: "'spell' significa deletrear letra por letra." }
            ],
            resumenUnidad: "Consolidaste números cardinales y ordinales y practicaste el deletreo de nombres y palabras comunes.",
            puntosClave: [
              "Cardinal = cantidad ('one hundred, one thousand'); Ordinal = orden ('1st first, 2nd second, 3rd third').",
              "Usa 'How do you spell...?' para pedir o dar el deletreo de una palabra."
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
