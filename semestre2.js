// semestre2.js - Inglés II (DGETI - CETIs 37)
// Estructura idéntica a semestre1.js para compatibilidad total con motor-semestre.js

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
        icono: "💜",
        titulo: "Propósito 1: Expresa gustos, preferencias y actividades favoritas",
        descripcion: "Comunica lo que te gusta, disfrutas o prefieres usando like, love, enjoy, hate + -ing, prefer y would rather.",
        contenidos: [
          crearContenido({
            id: "s2_p1_c1",
            titulo: "Contenido 1: Verbos de Preferencia + Sustantivo o Gerundio (-ing)",
            resumenCorto: "Uso de love, like, enjoy, don't mind, dislike y hate seguidos de sustantivo o verbo con -ing.",
            subcontenidos: [
              "Verbos de preferencia: love, like, enjoy, don't mind, dislike, hate",
              "Regla: verbo de preferencia + verbo con terminación -ing",
              "Tercera persona singular (likes, loves, enjoys, hates) y auxiliares do / does"
            ],
            explicacion:
              "Para hablar de gustos y preferencias en inglés usamos verbos como 'love' (encantar), 'like' (gustar), 'enjoy' (disfrutar), 'don't mind' (no importar), 'dislike' (disgustar) y 'hate' (odiar).\n\n" +
              "• Regla clave: Cuando después de estos verbos colocamos una acción, esa acción generalmente lleva terminación '-ing' ('I love listening to music', 'She enjoys reading').\n" +
              "• También pueden ir seguidos directamente de un sustantivo ('I like tacos').\n" +
              "• En tercera persona singular ('he, she, it') agrega '-s' en afirmativo ('likes, loves, enjoys, hates') y usa 'doesn't / Does' + verbo base en negativa y pregunta.",
            tablas: [
              {
                titulo: "Verbos de Preferencia — Estructura",
                encabezados: ["Forma", "Estructura", "Ejemplo"],
                filas: [
                  ["Afirmativa (I/You/We/They)", "Sujeto + like/love/enjoy + verbo-ing", "We enjoy playing soccer."],
                  ["Afirmativa (He/She/It)", "Sujeto + likes/loves/enjoys + verbo-ing", "She likes reading novels."],
                  ["Negativa", "Sujeto + don't/doesn't + like + verbo-ing", "They don't like eating spicy food."],
                  ["Pregunta", "Do/Does + sujeto + like + verbo-ing?", "Does your friend like watching anime?"]
                ]
              }
            ],
            ejemplos: [
              { en: "I love listening to music in the afternoon.", es: "Me encanta escuchar música por la tarde." },
              { en: "She likes reading mystery novels before sleeping.", es: "A ella le gusta leer novelas de misterio antes de dormir." },
              { en: "We enjoy playing soccer with our classmates.", es: "Disfrutamos jugar fútbol con nuestros compañeros de clase." },
              { en: "My brother hates waking up early on Mondays.", es: "Mi hermano odia despertarse temprano los lunes." },
              { en: "They don't like eating spicy food at night.", es: "A ellos no les gusta comer comida picante por la noche." },
              { en: "Does your best friend like watching anime?", es: "¿A tu mejor amigo(a) le gusta ver anime?" },
              { en: "He doesn't mind helping his sister with homework.", es: "A él no le molesta ayudar a su hermana con la tarea." },
              { en: "I really like Mexican street tacos and fresh fruit.", es: "Me gustan mucho los tacos callejeros mexicanos y la fruta fresca." }
            ],
            ejerciciosBase: [
              { pregunta: "Andrea enjoys ___ English songs.", opciones: ["sing", "singing", "sings"], correcta: 1, porqueError: "Después de 'enjoy', el siguiente verbo lleva terminación '-ing' ('singing')." },
              { pregunta: "Carlos ___ playing video games.", opciones: ["love", "loves", "loving"], correcta: 1, porqueError: "Con 'Carlos' (he) en presente simple afirmativo agregamos '-s': 'loves'." },
              { pregunta: "They ___ like waking up early on Sundays.", opciones: ["doesn't", "don't", "aren't"], correcta: 1, porqueError: "Con 'They' en presente simple negativo se usa 'don't'." },
              { pregunta: "___ your sister enjoy drawing?", opciones: ["Do", "Does", "Is"], correcta: 1, porqueError: "Para 'your sister' (she) la pregunta inicia con 'Does'." },
              { pregunta: "We love ___ new foods with our family.", opciones: ["try", "trying", "tries"], correcta: 1, porqueError: "Después de 'love' usamos gerundio '-ing': 'trying'." }
            ],
            resumenUnidad: "Expresaste gustos, afinidades y rechazos usando verbos de preferencia + sustantivo o gerundio (-ing).",
            puntosClave: [
              "Usa verbo + '-ing' después de like, love, enjoy, don't mind, dislike o hate.",
              "Agrega '-s' con he, she o it en afirmativo ('likes, loves, enjoys').",
              "Usa 'don't / doesn't' y 'Do / Does' en negativas y preguntas."
            ]
          }),

          crearContenido({
            id: "s2_p1_c2",
            titulo: "Contenido 2: Prefer y Would Rather",
            resumenCorto: "Comparación de dos opciones con 'prefer ... to ...' y 'would rather ... than ...'.",
            subcontenidos: [
              "Prefer + sustantivo/verbo-ing + to + sustantivo/verbo-ing",
              "Would rather ('d rather) + verbo base + than + verbo base",
              "Diferencia entre preferencia general y elección puntual"
            ],
            explicacion:
              "Cuando comparamos dos opciones para decir cuál elegimos sobre otra, usamos 'prefer' (preferencia general) o 'would rather' (elección en una situación específica).\n\n" +
              "• 'Prefer + sustantivo/verbo-ing + to + sustantivo/verbo-ing': Se usa para gustos habituales ('I prefer tea to coffee', 'I prefer studying at home to studying in a café').\n" +
              "• 'Would rather + verbo base + than + verbo base': El verbo va en su forma simple, sin 'to' y sin '-ing'. Su contracción es ''d rather' ('I'd rather walk than take the bus').",
            tablas: [
              {
                titulo: "Prefer vs. Would Rather",
                encabezados: ["Expresión", "Estructura", "Ejemplo"],
                filas: [
                  ["prefer", "prefer + sustantivo/verbo-ing + to + ...", "She prefers cold weather to hot weather."],
                  ["would rather ('d rather)", "would rather + verbo base + than + verbo base", "We'd rather walk than take the bus."]
                ]
              }
            ],
            ejemplos: [
              { en: "I prefer studying at home to studying in a noisy café.", es: "Prefiero estudiar en casa que estudiar en una cafetería ruidosa." },
              { en: "She prefers cold weather to hot weather.", es: "Ella prefiere el clima frío al clima caluroso." },
              { en: "We'd rather walk to school than take the bus.", es: "Preferiríamos caminar a la escuela que tomar el autobús." },
              { en: "They prefer watching movies at home.", es: "Ellos prefieren ver películas en casa." },
              { en: "He would rather stay home tonight than go to the party.", es: "Él preferiría quedarse en casa esta noche que ir a la fiesta." },
              { en: "Do you prefer sweet or salty snacks?", es: "¿Prefieres botanas dulces o saladas?" },
              { en: "My mom prefers drinking green tea in the morning.", es: "Mi mamá prefiere tomar té verde por la mañana." },
              { en: "I'd rather practice speaking English with a partner.", es: "Preferiría practicar hablar inglés con un compañero." }
            ],
            ejerciciosBase: [
              { pregunta: "I would rather ___ water than soda.", opciones: ["drink", "to drink", "drinking"], correcta: 0, porqueError: "Después de 'would rather' el verbo siempre va en forma base sin 'to': 'drink'." },
              { pregunta: "She prefers tea ___ coffee.", opciones: ["to", "than", "that"], correcta: 0, porqueError: "'Prefer' conecta dos opciones con 'to'." },
              { pregunta: "We'd rather stay here ___ go out in the rain.", opciones: ["than", "to", "as"], correcta: 0, porqueError: "'Would rather' compara dos acciones usando 'than'." },
              { pregunta: "He ___ drinking juice in the morning.", opciones: ["prefers", "prefer", "rather"], correcta: 0, porqueError: "Con 'He' en presente simple afirmativo usamos 'prefers'." },
              { pregunta: "They would rather ___ English with songs.", opciones: ["practice", "practicing", "to practice"], correcta: 0, porqueError: "'Would rather' lleva verbo simple ('practice')." }
            ],
            resumenUnidad: "Expresaste elecciones entre dos opciones utilizando 'prefer' y 'would rather'.",
            puntosClave: [
              "'prefer' une opciones habituales con 'to'.",
              "'would rather' ('d rather) usa verbo en forma base sin 'to' y compara con 'than'."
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
        icono: "⏰",
        titulo: "Propósito 2: Describe rutinas diarias y frecuencia",
        descripcion: "Comunica hábitos cotidianos, horarios escolares y frecuencia con Present Simple y adverbios de frecuencia.",
        contenidos: [
          crearContenido({
            id: "s2_p2_c1",
            titulo: "Contenido 1: Presente Simple para Hábitos y Rutinas Diarias",
            resumenCorto: "Conjugación en afirmativa, negativa e interrogativa para rutinas y horarios.",
            subcontenidos: [
              "I / You / We / They + verbo base (auxiliar do / don't)",
              "He / She / It + verbo con -s, -es o -ies (auxiliar does / doesn't)",
              "Rutinas escolares y horarios habituales"
            ],
            explicacion:
              "El 'Present Simple' se utiliza para hablar de acciones habituales, rutinas diarias, horarios y hechos permanentes.\n\n" +
              "• 'I / You / We / They': El verbo queda en su forma base ('wake up, study, go'). Auxiliar negativo/interrogativo: 'do / don't'.\n" +
              "• 'He / She / It': Al verbo afirmativo se le agrega '-s, -es o -ies' ('wakes up, goes, studies'). Auxiliar negativo/interrogativo: 'does / doesn't' y el verbo principal vuelve a su forma base.",
            tablas: [
              {
                titulo: "Present Simple — Reglas de Tercera Persona",
                encabezados: ["Terminación del Verbo", "Regla", "Ejemplo (He/She)"],
                filas: [
                  ["General", "+ -s", "wake -> wakes / play -> plays"],
                  ["-o, -ch, -sh, -x, -z", "+ -es", "go -> goes / watch -> watches"],
                  ["Consonante + y", "-y -> -ies", "study -> studies / try -> tries"]
                ]
              }
            ],
            ejemplos: [
              { en: "I wake up at 6:00 a.m. every school day.", es: "Me despierto a las 6:00 a.m. todos los días de escuela." },
              { en: "Claudia takes the bus to CETIs 37 at 6:40 a.m.", es: "Claudia toma el autobús al CETIs 37 a las 6:40 a.m." },
              { en: "Classes start at 7:00 a.m. and finish at 2:00 p.m.", es: "Las clases empiezan a las 7:00 a.m. y terminan a las 2:00 p.m." },
              { en: "He studies English for thirty minutes every evening.", es: "Él estudia inglés durante treinta minutos cada tarde." },
              { en: "We don't have classes on Saturdays or Sundays.", es: "No tenemos clases los sábados ni los domingos." },
              { en: "She doesn't drink coffee before going to school.", es: "Ella no toma café antes de ir a la escuela." },
              { en: "What time do you usually have lunch?", es: "¿A qué hora almuerzas normalmente?" },
              { en: "Does your brother play any sport after school?", es: "¿Tu hermano practica algún deporte después de la escuela?" }
            ],
            ejerciciosBase: [
              { pregunta: "My sister ___ her homework in the afternoon.", opciones: ["does", "do", "doing"], correcta: 0, porqueError: "Con 'My sister' (she) en presente simple afirmativo, 'do' cambia a 'does'." },
              { pregunta: "He ___ English every evening.", opciones: ["studies", "study", "studys"], correcta: 0, porqueError: "Consonante + 'y' cambia a '-ies' con 'he': 'studies'." },
              { pregunta: "We ___ have classes on Sundays.", opciones: ["don't", "doesn't", "aren't"], correcta: 0, porqueError: "Con 'We' en negativa usamos 'don't'." },
              { pregunta: "She doesn't ___ coffee in the morning.", opciones: ["drink", "drinks", "drinking"], correcta: 0, porqueError: "Después de 'doesn't' el verbo vuelve a su forma base: 'drink'." },
              { pregunta: "___ your brother play soccer after school?", opciones: ["Does", "Do", "Is"], correcta: 0, porqueError: "Con 'your brother' (he) se pregunta con 'Does'." }
            ],
            resumenUnidad: "Describiste rutinas diarias y horarios utilizando el Present Simple.",
            puntosClave: [
              "Agrega '-s, -es o -ies' con he, she, it solo en afirmativo.",
              "Tras 'does / doesn't' usa siempre el verbo en forma base."
            ]
          }),

          crearContenido({
            id: "s2_p2_c2",
            titulo: "Contenido 2: Adverbios de Frecuencia y Expresiones de Tiempo",
            resumenCorto: "Posición correcta de always, usually, often, sometimes, rarely y never en la oración.",
            subcontenidos: [
              "Escala: always (100%), usually (85%), often (70%), sometimes (50%), rarely (15%), never (0%)",
              "Antes del verbo principal: I always arrive on time",
              "Después del verbo to be: She is never late"
            ],
            explicacion:
              "Los adverbios de frecuencia indican qué tan seguido ocurre una acción: 'always' (100% siempre), 'usually' (85% usualmente), 'often' (70% a menudo), 'sometimes' (50% a veces), 'rarely' (15% rara vez) y 'never' (0% nunca).\n\n" +
              "• Van ANTES del verbo principal: 'I always arrive on time.'\n" +
              "• Van DESPUÉS del verbo 'to be' ('am/is/are'): 'She is never late.'\n" +
              "• Las expresiones como 'every day, once a week, twice a month' suelen ir al final de la oración.",
            tablas: [
              {
                titulo: "Posición de los Adverbios de Frecuencia",
                encabezados: ["Tipo de Verbo", "Orden", "Ejemplo"],
                filas: [
                  ["Verbo principal", "Sujeto + adverbio + verbo", "We often practice in pairs."],
                  ["Verbo To Be", "Sujeto + am/is/are + adverbio", "They are always ready."]
                ]
              }
            ],
            ejemplos: [
              { en: "I always brush my teeth after every meal.", es: "Siempre me cepillo los dientes después de cada comida." },
              { en: "She usually checks her messages during recess.", es: "Ella usualmente revisa sus mensajes durante el receso." },
              { en: "We often practice English vocabulary in pairs.", es: "A menudo practicamos vocabulario en inglés en parejas." },
              { en: "He sometimes forgets his notebook at home.", es: "Él a veces olvida su cuaderno en casa." },
              { en: "They are always ready for the English quiz.", es: "Ellos siempre están listos para el cuestionario de inglés." },
              { en: "I rarely eat fast food during the week.", es: "Rara vez como comida rápida entre semana." },
              { en: "My teacher is never angry when we ask questions.", es: "Mi maestro(a) nunca se enoja cuando hacemos preguntas." },
              { en: "We visit our grandparents twice a month.", es: "Visitamos a nuestros abuelos dos veces al mes." }
            ],
            ejerciciosBase: [
              { pregunta: "Choose the correct word order:", opciones: ["She always arrives early.", "She arrives always early.", "Always she arrives early."], correcta: 0, porqueError: "El adverbio de frecuencia va antes del verbo principal ('always arrives')." },
              { pregunta: "Choose the correct word order with 'to be':", opciones: ["They are never late.", "They never are late.", "Never they are late."], correcta: 0, porqueError: "Con el verbo 'to be', el adverbio va después ('are never')." },
              { pregunta: "Adverb for 0% frequency:", opciones: ["never", "always", "usually"], correcta: 0, porqueError: "'never' significa nunca (0%)." },
              { pregunta: "Adverb for 100% frequency:", opciones: ["always", "rarely", "sometimes"], correcta: 0, porqueError: "'always' significa siempre (100%)." },
              { pregunta: "We visit our grandparents ___ a month.", opciones: ["twice", "always", "never"], correcta: 0, porqueError: "'twice a month' (dos veces al mes) es una expresión de frecuencia al final." }
            ],
            resumenUnidad: "Ubicaste correctamente los adverbios de frecuencia con verbos principales y con to be.",
            puntosClave: [
              "Antes del verbo principal ('I always study').",
              "Después de am/is/are ('She is never late')."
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
        icono: "🎬",
        titulo: "Propósito 3: Describe acciones en progreso y las contrasta con rutinas",
        descripcion: "Expresa lo que ocurre en este preciso momento con Present Continuous y diferéncialo del Present Simple.",
        contenidos: [
          crearContenido({
            id: "s2_p3_c1",
            titulo: "Contenido 1: Presente Continuo (Estructura y Reglas Ortográficas)",
            resumenCorto: "Uso de am / is / are + verbo-ing para acciones en desarrollo ahora.",
            subcontenidos: [
              "Fórmula: Sujeto + am / is / are + verbo-ing",
              "Ortografía de -ing: eliminar -e muda (writing) y duplicar consonante CVC (running)",
              "Marcadores temporales: now, right now, at the moment, today, Look!, Listen!"
            ],
            explicacion:
              "El 'Present Continuous' expresa acciones que están ocurriendo justo ahora, en el momento en que hablamos, o situaciones temporales.\n\n" +
              "• Fórmula: Sujeto + 'am / is / are' + verbo con '-ing'.\n" +
              "• Reglas ortográficas de '-ing': Si el verbo termina en '-e' muda, se elimina ('write -> writing'). Si es corto y termina en consonante-vocal-consonante, se duplica la última consonante ('run -> running, sit -> sitting').\n" +
              "• Marcadores comunes: 'now, right now, at the moment, today, look!, listen!'.",
            tablas: [
              {
                titulo: "Present Continuous — Formas",
                encabezados: ["Forma", "Estructura", "Ejemplo"],
                filas: [
                  ["Afirmativa", "Sujeto + am/is/are + verbo-ing", "She is taking notes."],
                  ["Negativa", "Sujeto + am not/isn't/aren't + verbo-ing", "We aren't playing today."],
                  ["Pregunta", "Am/Is/Are + sujeto + verbo-ing?", "Are you listening to the audio?"]
                ]
              }
            ],
            ejemplos: [
              { en: "I am studying English on the Kluand app right now.", es: "Estoy estudiando inglés en la aplicación Kluand ahora mismo." },
              { en: "The teacher is explaining the grammar rules on the board.", es: "El maestro está explicando las reglas gramaticales en el pizarrón." },
              { en: "Students are working in teams at the moment.", es: "Los estudiantes están trabajando en equipo en este momento." },
              { en: "Look! It is raining outside the classroom.", es: "¡Mira! Está lloviendo afuera del salón." },
              { en: "She isn't using her phone; she is taking notes.", es: "Ella no está usando su teléfono; está tomando apuntes." },
              { en: "We aren't playing today because we have an exam.", es: "No estamos jugando hoy porque tenemos un examen." },
              { en: "Are you listening to the pronunciation audio?", es: "¿Estás escuchando el audio de pronunciación?" },
              { en: "What is your classmate doing right now?", es: "¿Qué está haciendo tu compañero(a) ahora mismo?" }
            ],
            ejerciciosBase: [
              { pregunta: "Listen! The birds ___ in the trees.", opciones: ["are singing", "is singing", "sing"], correcta: 0, porqueError: "'The birds' es plural (they), por lo que usamos 'are singing'." },
              { pregunta: "Correct -ing spelling of 'write':", opciones: ["writing", "writeing", "writting"], correcta: 0, porqueError: "Se elimina la '-e' muda antes de '-ing': 'writing'." },
              { pregunta: "Correct -ing spelling of 'sit':", opciones: ["sitting", "siting", "siteing"], correcta: 0, porqueError: "Verbo corto CVC duplica la consonante final: 'sitting'." },
              { pregunta: "She ___ using her phone right now.", opciones: ["isn't", "doesn't", "aren't"], correcta: 0, porqueError: "Con 'She' en Present Continuous negativo se usa 'isn't'." },
              { pregunta: "___ you studying for the quiz at the moment?", opciones: ["Are", "Do", "Is"], correcta: 0, porqueError: "La pregunta en Present Continuous con 'you' inicia con 'Are'." }
            ],
            resumenUnidad: "Construiste oraciones afirmativas, negativas e interrogativas en Present Continuous.",
            puntosClave: [
              "Sujeto + am / is / are + verbo-ing.",
              "Úsalo con marcadores como 'right now, at the moment, today, Look!, Listen!'."
            ]
          }),

          crearContenido({
            id: "s2_p3_c2",
            titulo: "Contenido 2: Contraste Present Simple vs. Present Continuous",
            resumenCorto: "Diferenciar hábitos permanentes (usually, always) de acciones temporales o en progreso (today, right now).",
            subcontenidos: [
              "Present Simple: rutinas y verdades generales (usually, every day)",
              "Present Continuous: acciones en progreso o temporales (now, today, this week)",
              "Verbos de estado (like, want, know, understand) en forma simple"
            ],
            explicacion:
              "Es fundamental distinguir cuándo usar cada tiempo verbal:\n\n" +
              "• 'Present Simple' (Rutina / Verdad general): Lo que haces todos los días o normalmente ('I wear a uniform to school').\n" +
              "• 'Present Continuous' (Ahora / Temporal): Lo que ocurre en este instante o esta semana ('Today is Saturday, so I am wearing jeans').\n" +
              "• Nota: Algunos verbos de estado ('like, love, want, know, understand, need') casi nunca se usan en forma continua ('I understand the lesson now').",
            tablas: [
              {
                titulo: "Present Simple vs. Present Continuous",
                encabezados: ["Tiempo Verbal", "Cuándo se Usa", "Marcadores"],
                filas: [
                  ["Present Simple", "Rutinas, hábitos y hechos", "always, usually, every day"],
                  ["Present Continuous", "Acciones ahora o temporales", "now, right now, today, this week"]
                ]
              }
            ],
            ejemplos: [
              { en: "Usually I walk to school, but today my dad is driving me.", es: "Usualmente camino a la escuela, pero hoy mi papá me está llevando en auto." },
              { en: "She speaks Spanish at home, but right now she is speaking English.", es: "Ella habla español en casa, pero ahora mismo está hablando inglés." },
              { en: "We always have lunch at 2:00 p.m., and today we are eating tacos.", es: "Siempre almorzamos a las 2:00 p.m., y hoy estamos comiendo tacos." },
              { en: "He plays guitar every weekend, and right now he is practicing a new song.", es: "Él toca la guitarra cada fin de semana, y ahora mismo está practicando una canción nueva." },
              { en: "They normally study in the library, but today they are studying online.", es: "Normalmente estudian en la biblioteca, pero hoy están estudiando en línea." },
              { en: "I understand the lesson now.", es: "Entiendo la lección ahora." },
              { en: "My mom works in an office, but this week she is working from home.", es: "Mi mamá trabaja en una oficina, pero esta semana está trabajando desde casa." },
              { en: "Do you usually drink tea, or are you drinking coffee today?", es: "¿Normalmente tomas té, o estás tomando café hoy?" }
            ],
            ejerciciosBase: [
              { pregunta: "Normally he ___ blue jeans, but today he ___ shorts.", opciones: ["wears / is wearing", "is wearing / wears", "wear / wearing"], correcta: 0, porqueError: "'Normally' indica rutina ('wears') y 'today' acción temporal ('is wearing')." },
              { pregunta: "She ___ Spanish at home every day.", opciones: ["speaks", "is speaking", "speaking"], correcta: 0, porqueError: "'every day' indica hábito habitual: Present Simple ('speaks')." },
              { pregunta: "Right now we ___ English in class.", opciones: ["are practicing", "practice", "practices"], correcta: 0, porqueError: "'Right now' indica acción en progreso: 'are practicing'." },
              { pregunta: "Choose the correct sentence with state verb 'understand':", opciones: ["I understand the topic now.", "I am understanding the topic now.", "I understanding the topic."], correcta: 0, porqueError: "'understand' es verbo de estado y se usa en Present Simple." },
              { pregunta: "This week my dad ___ from home.", opciones: ["is working", "works", "work"], correcta: 0, porqueError: "'This week' indica una situación temporal: 'is working'." }
            ],
            resumenUnidad: "Contrastaste rutinas permanentes con acciones en progreso o temporales.",
            puntosClave: [
              "Hábito / rutina -> Present Simple.",
              "En este momento / temporal -> Present Continuous."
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
        icono: "🥗",
        titulo: "Propósito 4: Clasifica alimentos y objetos contables e incontables",
        descripcion: "Distingue sustantivos contables e incontables y aplícalos con a, an, some y any.",
        contenidos: [
          crearContenido({
            id: "s2_p4_c1",
            titulo: "Contenido 1: Sustantivos Contables e Incontables",
            resumenCorto: "Diferencia entre sustantivos con singular/plural (a/an) y sustantivos incontables.",
            subcontenidos: [
              "Countable nouns: singular con a/an y plural con -s (an apple, two apples)",
              "Uncountable nouns: líquidos, polvos, masas y conceptos (water, milk, rice, sugar, bread, money, homework)",
              "Los incontables no llevan plural directo ni a/an"
            ],
            explicacion:
              "En inglés dividimos los sustantivos en dos grupos:\n\n" +
              "• 'Countable Nouns' (Contables): Tienen singular y plural ('one apple, two apples; a book, three books'). En singular llevan 'a' (antes de sonido consonante) o 'an' (antes de sonido vocal).\n" +
              "• 'Uncountable Nouns' (Incontables): Líquidos, polvos, masas o conceptos que no se cuentan por unidad ('water, milk, rice, sugar, bread, money, homework'). NO tienen plural ni llevan 'a/an' directamente.",
            tablas: [
              {
                titulo: "Countable vs. Uncountable Nouns",
                encabezados: ["Tipo", "Características", "Ejemplos"],
                filas: [
                  ["Countable", "Singular (a/an) y plural", "an apple / two bananas / three eggs"],
                  ["Uncountable", "Solo singular; sin a/an directo", "water, milk, rice, sugar, bread, homework"]
                ]
              }
            ],
            ejemplos: [
              { en: "I have an apple and two bananas in my lunchbox.", es: "Tengo una manzana y dos plátanos en mi lonchera." },
              { en: "There is a sandwich on the plate.", es: "Hay un sándwich en el plato." },
              { en: "We need some water and fresh juice for the picnic.", es: "Necesitamos algo de agua y jugo fresco para el día de campo." },
              { en: "She eats three eggs for breakfast on Sundays.", es: "Ella come tres huevos en el desayuno los domingos." },
              { en: "Rice and beans are very common in Mexican meals.", es: "El arroz y los frijoles son muy comunes en las comidas mexicanas." },
              { en: "Can you pass me the salt and sugar, please?", es: "¿Me puedes pasar la sal y el azúcar, por favor?" },
              { en: "I have a lot of homework to finish tonight.", es: "Tengo mucha tarea que terminar esta noche." },
              { en: "There are four chairs and a table in the kitchen.", es: "Hay cuatro sillas y una mesa en la cocina." }
            ],
            ejerciciosBase: [
              { pregunta: "Which noun is UNCOUNTABLE in English?", opciones: ["milk", "orange", "carrot"], correcta: 0, porqueError: "'milk' es un líquido incontable; no lleva plural." },
              { pregunta: "I have ___ apple in my backpack.", opciones: ["an", "a", "many"], correcta: 0, porqueError: "'apple' es singular contable con sonido vocálico: 'an apple'." },
              { pregunta: "Which noun is COUNTABLE?", opciones: ["egg", "sugar", "rice"], correcta: 0, porqueError: "'egg' se puede contar ('one egg, three eggs')." },
              { pregunta: "Choose the correct phrase:", opciones: ["some bread", "a bread", "two breads"], correcta: 0, porqueError: "'bread' es incontable en inglés y no usa 'a' ni plural." },
              { pregunta: "We have a lot of ___ tonight.", opciones: ["homework", "homeworks", "a homework"], correcta: 0, porqueError: "'homework' es incontable en inglés." }
            ],
            resumenUnidad: "Diferenciaste sustantivos contables (con singular/plural) de incontables.",
            puntosClave: [
              "Contables: tienen plural y usan 'a / an' en singular.",
              "Incontables: water, milk, rice, sugar, bread, money, homework."
            ]
          }),

          crearContenido({
            id: "s2_p4_c2",
            titulo: "Contenido 2: Uso de Some y Any",
            resumenCorto: "Aplicación de 'some' en afirmaciones y ofrecimientos, y 'any' en negativas y preguntas.",
            subcontenidos: [
              "Some: oraciones afirmativas y ofrecimientos/peticiones amables",
              "Any: oraciones negativas y preguntas generales",
              "Uso tanto con contables plurales como con incontables"
            ],
            explicacion:
              "Tanto 'some' como 'any' significan 'algo de / algunos(as)' y se usan con sustantivos contables en plural e incontables:\n\n" +
              "• 'Some': Se usa en oraciones afirmativas ('I have some oranges') y en preguntas cuando ofrecemos o pedimos algo de forma amable ('Would you like some water?', 'Can I have some napkins?').\n" +
              "• 'Any': Se usa en oraciones negativas ('We don't have any milk') y en preguntas generales de existencia ('Are there any tomatoes?').",
            tablas: [
              {
                titulo: "Some vs. Any",
                encabezados: ["Palabra", "Contexto", "Ejemplo"],
                filas: [
                  ["some", "Afirmativas y ofertas/peticiones", "There are some strawberries. / Would you like some juice?"],
                  ["any", "Negativas y preguntas generales", "We don't have any bread. / Is there any cheese?"]
                ]
              }
            ],
            ejemplos: [
              { en: "There are some strawberries in the refrigerator.", es: "Hay algunas fresas en el refrigerador." },
              { en: "I need some help with this English exercise.", es: "Necesito algo de ayuda con este ejercicio de inglés." },
              { en: "We don't have any bread left for sandwiches.", es: "No nos queda nada de pan para sándwiches." },
              { en: "There aren't any sodas in the cooler.", es: "No hay ningún refresco en la hielera." },
              { en: "Do you have any questions about the topic?", es: "¿Tienen alguna pregunta sobre el tema?" },
              { en: "Is there any cheese in the kitchen?", es: "¿Hay algo de queso en la cocina?" },
              { en: "Would you like some orange juice?", es: "¿Te gustaría un poco de jugo de naranja?" },
              { en: "Can I have some extra napkins, please?", es: "¿Me puede dar unas servilletas extra, por favor?" }
            ],
            ejerciciosBase: [
              { pregunta: "There isn't ___ sugar in the bowl.", opciones: ["any", "some", "a"], correcta: 0, porqueError: "En oraciones negativas usamos 'any'." },
              { pregunta: "There are ___ oranges on the table.", opciones: ["some", "any", "an"], correcta: 0, porqueError: "En oraciones afirmativas plurales usamos 'some'." },
              { pregunta: "Would you like ___ water?", opciones: ["some", "any", "many"], correcta: 0, porqueError: "Al ofrecer algo amablemente ('Would you like...?') se usa 'some'." },
              { pregunta: "Do you have ___ brothers or sisters?", opciones: ["any", "some", "a"], correcta: 0, porqueError: "En preguntas generales se emplea 'any'." },
              { pregunta: "We don't need ___ extra pencils.", opciones: ["any", "some", "an"], correcta: 0, porqueError: "La oración es negativa ('don't need'), por lo que lleva 'any'." }
            ],
            resumenUnidad: "Usaste 'some' y 'any' en afirmaciones, negaciones, preguntas y ofrecimientos.",
            puntosClave: [
              "'some' -> afirmaciones y ofertas/peticiones corteses.",
              "'any' -> negaciones y preguntas generales."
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
        icono: "🔢",
        titulo: "Propósito 5: Pregunta y expresa cantidades cotidianas",
        descripcion: "Formula preguntas con How much / How many y expresa cantidades con a lot of, many, much, a few y a little.",
        contenidos: [
          crearContenido({
            id: "s2_p5_c1",
            titulo: "Contenido 1: How Much vs. How Many",
            resumenCorto: "Preguntas de cantidad con contables plurales (How many), incontables y precios (How much).",
            subcontenidos: [
              "How many + sustantivo contable plural",
              "How much + sustantivo incontable",
              "How much para preguntar precios (How much is it?)"
            ],
            explicacion:
              "Para preguntar '¿Cuánto(a)?' o '¿Cuántos(as)?' elegimos entre dos estructuras según el tipo de sustantivo:\n\n" +
              "• 'How many + sustantivo contable plural': Para cosas que se cuentan una por una ('How many students, How many tacos, How many books').\n" +
              "• 'How much + sustantivo incontable': Para líquidos, ingredientes, tiempo o dinero ('How much water, How much time, How much money'). También sirve para preguntar el precio: 'How much is it?'.",
            tablas: [
              {
                titulo: "How Many vs. How Much",
                encabezados: ["Pregunta", "Tipo de Sustantivo", "Ejemplo"],
                filas: [
                  ["How many", "Contable plural", "How many students are in your group?"],
                  ["How much", "Incontable / Precio", "How much water do you drink? / How much is this?"]
                ]
              }
            ],
            ejemplos: [
              { en: "How many students are there in your group?", es: "¿Cuántos estudiantes hay en tu grupo?" },
              { en: "How much water do you drink every day?", es: "¿Cuánta agua tomas todos los días?" },
              { en: "How many tacos can you eat for lunch?", es: "¿Cuántos tacos puedes comer en el almuerzo?" },
              { en: "How much money do we need for the bus fare?", es: "¿Cuánto dinero necesitamos para el pasaje del autobús?" },
              { en: "How many hours do you sleep on school nights?", es: "¿Cuántas horas duermes en noches de escuela?" },
              { en: "How much sugar do you put in your coffee?", es: "¿Cuánta azúcar le pones a tu café?" },
              { en: "How much is this English workbook?", es: "¿Cuánto cuesta este cuaderno de trabajo de inglés?" },
              { en: "How many brothers and sisters do you have?", es: "¿Cuántos hermanos y hermanas tienes?" }
            ],
            ejerciciosBase: [
              { pregunta: "___ apples do we need for the pie?", opciones: ["How many", "How much", "How often"], correcta: 0, porqueError: "'apples' es contable plural, por lo que se usa 'How many'." },
              { pregunta: "___ water do you drink daily?", opciones: ["How much", "How many", "How few"], correcta: 0, porqueError: "'water' es incontable, así que se pregunta con 'How much'." },
              { pregunta: "___ is that notebook?", opciones: ["How much", "How many", "How tall"], correcta: 0, porqueError: "Para preguntar el precio se usa 'How much'." },
              { pregunta: "___ chairs are in the room?", opciones: ["How many", "How much", "How little"], correcta: 0, porqueError: "'chairs' es contable plural: 'How many'." },
              { pregunta: "___ time do we have left?", opciones: ["How much", "How many", "How few"], correcta: 0, porqueError: "'time' (tiempo disponible) es incontable: 'How much'." }
            ],
            resumenUnidad: "Formulaste preguntas sobre cantidades y precios usando How many y How much.",
            puntosClave: [
              "How many = contable plural.",
              "How much = incontable y precios."
            ]
          }),

          crearContenido({
            id: "s2_p5_c2",
            titulo: "Contenido 2: Cuantificadores (a lot of, many, much, a few, a little)",
            resumenCorto: "Expresar cantidades grandes o pequeñas según sustantivos contables o incontables.",
            subcontenidos: [
              "A lot of / lots of: contables e incontables en afirmativo",
              "Many y a few: solo con contables plurales",
              "Much y a little: solo con incontables"
            ],
            explicacion:
              "Para responder sobre cantidades sin dar un número exacto usamos cuantificadores:\n\n" +
              "• 'A lot of / Lots of': Mucho(a/os/as). Funciona tanto con contables como con incontables en afirmativo.\n" +
              "• 'Many': Muchos(as) — solo con contables plurales (muy común en negativas y preguntas).\n" +
              "• 'Much': Mucho(a) — solo con incontables (muy común en negativas y preguntas).\n" +
              "• 'A few': Unos pocos / algunos (contables plurales).\n" +
              "• 'A little': Un poco de (incontables).",
            tablas: [
              {
                titulo: "Cuantificadores por Tipo de Sustantivo",
                encabezados: ["Cantidad", "Contables Plurales", "Incontables"],
                filas: [
                  ["Mucha cantidad", "a lot of / many", "a lot of / much"],
                  ["Poca cantidad", "a few (unos pocos)", "a little (un poco de)"]
                ]
              }
            ],
            ejemplos: [
              { en: "There are a lot of books in the school library.", es: "Hay muchos libros en la biblioteca de la escuela." },
              { en: "She drinks a lot of water after running.", es: "Ella toma mucha agua después de correr." },
              { en: "We don't have much time before the bell rings.", es: "No tenemos mucho tiempo antes de que suene el timbre." },
              { en: "There aren't many cars on the street early in the morning.", es: "No hay muchos autos en la calle temprano por la mañana." },
              { en: "I only have a few coins in my backpack.", es: "Solo tengo unas pocas monedas en mi mochila." },
              { en: "Please add a little salt to the soup.", es: "Por favor agrega un poco de sal a la sopa." },
              { en: "A few classmates stayed after class to practice.", es: "Unos pocos compañeros se quedaron después de clase para practicar." },
              { en: "We still have a little milk for cereal.", es: "Todavía tenemos un poco de leche para el cereal." }
            ],
            ejerciciosBase: [
              { pregunta: "I just need ___ olive oil for the salad.", opciones: ["a little", "a few", "many"], correcta: 0, porqueError: "'olive oil' es incontable, así que usamos 'a little'." },
              { pregunta: "She has ___ good friends at school.", opciones: ["a few", "a little", "much"], correcta: 0, porqueError: "'friends' es contable plural, por lo que corresponde 'a few'." },
              { pregunta: "We don't have ___ homework today.", opciones: ["much", "many", "a few"], correcta: 0, porqueError: "'homework' es incontable y la oración es negativa: 'much'." },
              { pregunta: "There aren't ___ students in the yard.", opciones: ["many", "much", "a little"], correcta: 0, porqueError: "'students' es contable plural: 'many'." },
              { pregunta: "He drinks ___ water after P.E. class.", opciones: ["a lot of", "many", "a few"], correcta: 0, porqueError: "'a lot of' funciona perfectamente con incontables en afirmativo." }
            ],
            resumenUnidad: "Expresaste cantidades grandes y pequeñas con a lot of, many, much, a few y a little.",
            puntosClave: [
              "'many' y 'a few' -> contables plurales.",
              "'much' y 'a little' -> incontables.",
              "'a lot of' -> ambos en oraciones afirmativas."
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
        icono: "⚖️",
        titulo: "Propósito 6: Compara personas, lugares y objetos",
        descripcion: "Establece comparaciones de superioridad (-er than / more ... than) y de igualdad (as ... as).",
        contenidos: [
          crearContenido({
            id: "s2_p6_c1",
            titulo: "Contenido 1: Reglas de Adjetivos Comparativos (-er than / more ... than)",
            resumenCorto: "Comparación entre dos elementos con adjetivos cortos, largos e irregulares.",
            subcontenidos: [
              "Adjetivos cortos (1 sílaba o -y): -er + than (taller than, easier than, bigger than)",
              "Adjetivos largos (2+ sílabas): more + adjetivo + than (more interesting than)",
              "Irregulares: good -> better than, bad -> worse than, far -> farther/further than"
            ],
            explicacion:
              "Para comparar dos personas, lugares, objetos o actividades usamos la estructura con 'than' (que):\n\n" +
              "• Adjetivos cortos (1 sílaba, o 2 terminados en -y): Se agrega '-er + than' ('tall -> taller than', 'fast -> faster than'). Si termina en '-y', cambia a '-ier' ('happy -> happier than', 'easy -> easier than'). Si es CVC corto, duplica consonante ('big -> bigger than').\n" +
              "• Adjetivos largos (2 o más sílabas): Se coloca 'more + adjetivo + than' ('more interesting than', 'more expensive than').\n" +
              "• Irregulares clave: 'good -> better than', 'bad -> worse than', 'far -> farther/further than'.",
            tablas: [
              {
                titulo: "Formación de Adjetivos Comparativos",
                encabezados: ["Tipo", "Adjetivo Base", "Comparativo"],
                filas: [
                  ["Corto (+ -er)", "tall / fast", "taller than / faster than"],
                  ["Terminado en -y (-ier)", "easy / heavy", "easier than / heavier than"],
                  ["CVC doble consonante", "big / hot", "bigger than / hotter than"],
                  ["Largo (more ...)", "interesting / expensive", "more interesting than / more expensive than"],
                  ["Irregulares", "good / bad", "better than / worse than"]
                ]
              }
            ],
            ejemplos: [
              { en: "English is easier than physics for many students.", es: "El inglés es más fácil que la física para muchos estudiantes." },
              { en: "Mexico City is bigger than Guadalajara.", es: "La Ciudad de México es más grande que Guadalajara." },
              { en: "My new backpack is heavier than my old one.", es: "Mi mochila nueva es más pesada que la anterior." },
              { en: "This movie is more interesting than the book.", es: "Esta película es más interesante que el libro." },
              { en: "Fresh fruit is healthier than fried snacks.", es: "La fruta fresca es más saludable que las botanas fritas." },
              { en: "A bicycle is cheaper than a motorcycle.", es: "Una bicicleta es más barata que una motocicleta." },
              { en: "Today's weather is better than yesterday's weather.", es: "El clima de hoy es mejor que el clima de ayer." },
              { en: "Traffic in the morning is worse than in the afternoon.", es: "El tráfico en la mañana es peor que en la tarde." }
            ],
            ejerciciosBase: [
              { pregunta: "Studying with flashcards is ___ than memorizing lists.", opciones: ["more effective", "effectiver", "most effective"], correcta: 0, porqueError: "'effective' es un adjetivo largo, así que su comparativo es 'more effective'." },
              { pregunta: "English is ___ than physics for me.", opciones: ["easier", "more easy", "easyer"], correcta: 0, porqueError: "'easy' termina en consonante + 'y' y cambia a 'easier'." },
              { pregunta: "Mexico City is ___ than Toluca.", opciones: ["bigger", "biger", "more big"], correcta: 0, porqueError: "'big' duplica la 'g': 'bigger'." },
              { pregunta: "Comparative form of 'good':", opciones: ["better", "gooder", "more good"], correcta: 0, porqueError: "El comparativo irregular de 'good' es 'better'." },
              { pregunta: "Comparative form of 'bad':", opciones: ["worse", "badder", "more bad"], correcta: 0, porqueError: "El comparativo irregular de 'bad' es 'worse'." }
            ],
            resumenUnidad: "Comparaste dos elementos aplicando las reglas de adjetivos cortos, largos e irregulares.",
            puntosClave: [
              "Cortos: '-er than'; terminados en '-y' -> '-ier than'.",
              "Largos: 'more + adjetivo + than'.",
              "Irregulares: 'better than', 'worse than'."
            ]
          }),

          crearContenido({
            id: "s2_p6_c2",
            titulo: "Contenido 2: Comparaciones de Igualdad (as ... as / not as ... as)",
            resumenCorto: "Expresar igualdad o desigualdad usando 'as + adjetivo base + as'.",
            subcontenidos: [
              "Igualdad: as + adjetivo normal + as (tan ... como)",
              "Desigualdad: not as + adjetivo normal + as (no tan ... como)",
              "El adjetivo entre 'as ... as' no lleva -er ni more"
            ],
            explicacion:
              "Cuando dos cosas tienen el mismo grado de una cualidad (o no lo tienen), usamos la estructura 'as + adjetivo normal + as' ('tan ... como'):\n\n" +
              "• Igualdad: 'Andrea is as tall as Claudia.' (El adjetivo NO lleva '-er' ni 'more').\n" +
              "• Desigualdad: 'Math is not as difficult as people think.' (No es tan difícil como la gente piensa).",
            tablas: [
              {
                titulo: "Comparaciones con As ... As",
                encabezados: ["Tipo", "Estructura", "Ejemplo"],
                filas: [
                  ["Igualdad", "as + adjetivo base + as", "Listening is as important as grammar."],
                  ["Desigualdad", "not as + adjetivo base + as", "This quiz is not as hard as the last one."]
                ]
              }
            ],
            ejemplos: [
              { en: "Listening practice is as important as grammar.", es: "La práctica de escucha es tan importante como la gramática." },
              { en: "My phone is as fast as my laptop for quick searches.", es: "Mi teléfono es tan rápido como mi laptop para búsquedas rápidas." },
              { en: "This exercise is not as hard as the previous one.", es: "Este ejercicio no es tan difícil como el anterior." },
              { en: "Tacos al pastor are as delicious as tacos de suadero.", es: "Los tacos al pastor son tan deliciosos como los tacos de suadero." },
              { en: "Winter in Mexico is not as cold as in Canada.", es: "El invierno en México no es tan frío como en Canadá." },
              { en: "She runs as fast as the captain of the team.", es: "Ella corre tan rápido como el capitán del equipo." },
              { en: "Online dictionaries are as useful as printed books.", es: "Los diccionarios en línea son tan útiles como los libros impresos." },
              { en: "Saturday mornings are not as busy as Monday mornings.", es: "Las mañanas de sábado no son tan ocupadas como las de lunes." }
            ],
            ejerciciosBase: [
              { pregunta: "Your backpack is ___ heavy ___ mine.", opciones: ["as / as", "more / than", "so / than"], correcta: 0, porqueError: "La comparación de igualdad usa 'as + adjetivo + as'." },
              { pregunta: "Choose the correct equality sentence:", opciones: ["She is as tall as her sister.", "She is as taller as her sister.", "She is as more tall as her sister."], correcta: 0, porqueError: "Entre 'as ... as' el adjetivo va en su forma base ('tall')." },
              { pregunta: "This exercise is not ___ difficult ___ the first one.", opciones: ["as / as", "more / as", "as / than"], correcta: 0, porqueError: "En desigualdad se mantiene 'not as + adjetivo + as'." },
              { pregunta: "Tacos are ___ delicious ___ burritos.", opciones: ["as / as", "more / as", "most / of"], correcta: 0, porqueError: "'as delicious as' expresa que ambos son igual de deliciosos." },
              { pregunta: "Monday is not as ___ as Saturday.", opciones: ["relaxing", "more relaxing", "relaxinger"], correcta: 0, porqueError: "Después de 'as' se usa el adjetivo en forma base ('relaxing')." }
            ],
            resumenUnidad: "Expresaste igualdad y desigualdad entre dos elementos con 'as ... as' y 'not as ... as'.",
            puntosClave: [
              "Usa siempre el adjetivo en su forma base entre 'as' y 'as'."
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
        icono: "🏆",
        titulo: "Propósito 7: Destaca el grado máximo dentro de un grupo (Superlativos)",
        descripcion: "Identifica lo más destacado de un conjunto usando superlativos (the -est / the most ...) y las preposiciones in y of.",
        contenidos: [
          crearContenido({
            id: "s2_p7_c1",
            titulo: "Contenido 1: Adjetivos Superlativos (the -est / the most ...)",
            resumenCorto: "Formación de superlativos regulares e irregulares con el artículo 'the'.",
            subcontenidos: [
              "Adjetivos cortos: the + adjetivo + -est (the tallest, the fastest, the happiest)",
              "Adjetivos largos: the most + adjetivo (the most popular, the most interesting)",
              "Irregulares: good -> the best, bad -> the worst, far -> the farthest/furthest"
            ],
            explicacion:
              "Mientras el comparativo compara dos elementos, el 'superlativo' destaca a uno dentro de un grupo de tres o más. Casi siempre lleva el artículo 'the' antes del adjetivo:\n\n" +
              "• Adjetivos cortos: 'the + adjetivo + -est' ('the tallest, the fastest, the biggest, the happiest').\n" +
              "• Adjetivos largos: 'the most + adjetivo' ('the most popular, the most comfortable').\n" +
              "• Irregulares: 'good -> the best', 'bad -> the worst', 'far -> the farthest/furthest'.",
            tablas: [
              {
                titulo: "Adjetivos Superlativos",
                encabezados: ["Tipo", "Adjetivo", "Superlativo"],
                filas: [
                  ["Corto (+ -est)", "high / fast", "the highest / the fastest"],
                  ["Terminado en -y (-iest)", "happy / easy", "the happiest / the easiest"],
                  ["Largo (the most ...)", "interesting / comfortable", "the most interesting / the most comfortable"],
                  ["Irregulares", "good / bad", "the best / the worst"]
                ]
              }
            ],
            ejemplos: [
              { en: "Mount Everest is the highest mountain in the world.", es: "El monte Everest es la montaña más alta del mundo." },
              { en: "She is the fastest runner in our high school.", es: "Ella es la corredora más rápida de nuestra preparatoria." },
              { en: "This is the most interesting subject this semester.", es: "Esta es la materia más interesante de este semestre." },
              { en: "Friday is the best day of the school week.", es: "El viernes es el mejor día de la semana escolar." },
              { en: "That was the worst storm of the entire year.", es: "Esa fue la peor tormenta de todo el año." },
              { en: "Mexico has some of the most delicious dishes in the world.", es: "México tiene algunos de los platillos más deliciosos del mundo." },
              { en: "Who is the tallest student in your classroom?", es: "¿Quién es el estudiante más alto de tu salón?" },
              { en: "This chair is the most comfortable seat in the room.", es: "Esta silla es el asiento más cómodo de la habitación." }
            ],
            ejerciciosBase: [
              { pregunta: "CETIs 37 has ___ English students in the region.", opciones: ["the best", "the better", "more good"], correcta: 0, porqueError: "El superlativo irregular de 'good' es 'the best'." },
              { pregunta: "Mount Everest is ___ mountain in the world.", opciones: ["the highest", "the higher", "most high"], correcta: 0, porqueError: "'high' es un adjetivo corto y su superlativo es 'the highest'." },
              { pregunta: "This is ___ movie of the year.", opciones: ["the most interesting", "the more interesting", "interestinger"], correcta: 0, porqueError: "'interesting' es un adjetivo largo: 'the most interesting'." },
              { pregunta: "Superlative form of 'bad':", opciones: ["the worst", "the worse", "the baddest"], correcta: 0, porqueError: "El superlativo irregular de 'bad' es 'the worst'." },
              { pregunta: "Superlative form of 'easy':", opciones: ["the easiest", "the easyest", "the most easy"], correcta: 0, porqueError: "'easy' cambia '-y' por '-iest': 'the easiest'." }
            ],
            resumenUnidad: "Destacaste el extremo superior o inferior dentro de un grupo usando adjetivos superlativos.",
            puntosClave: [
              "Incluye 'the' antes del superlativo.",
              "'good -> the best', 'bad -> the worst'."
            ]
          }),

          crearContenido({
            id: "s2_p7_c2",
            titulo: "Contenido 2: Superlativos con 'In' y 'Of'",
            resumenCorto: "Delimitación del grupo después del superlativo con 'in' (lugares/grupos) y 'of' (plurales/tiempo).",
            subcontenidos: [
              "in + lugar o grupo singular (in the world, in Mexico, in my class, in my family)",
              "of + plural o periodo de tiempo (of all, of the three, of the year, of my life)"
            ],
            explicacion:
              "Después de un superlativo usamos preposiciones específicas para delimitar el grupo:\n\n" +
              "• 'in + lugar o grupo singular': 'in the world, in Mexico, in my class, in my family'.\n" +
              "• 'of + plural o periodo de tiempo': 'of all, of the three, of the year, of my life'.",
            tablas: [
              {
                titulo: "Preposiciones tras Superlativos",
                encabezados: ["Preposición", "Cuándo se Usa", "Ejemplos"],
                filas: [
                  ["in", "Lugares y grupos en singular", "in the world / in my class / in my family"],
                  ["of", "Plurales y periodos de tiempo", "of all / of the year / of my life"]
                ]
              }
            ],
            ejemplos: [
              { en: "My grandmother is the kindest person in my family.", es: "Mi abuela es la persona más amable de mi familia." },
              { en: "December is the coldest month of the year here.", es: "Diciembre es el mes más frío del año aquí." },
              { en: "This is the cleanest classroom in the building.", es: "Este es el salón más limpio del edificio." },
              { en: "Of all my hobbies, playing music is the most relaxing.", es: "De todos mis pasatiempos, tocar música es el más relajante." },
              { en: "That was the happiest moment of my life.", es: "Ese fue el momento más feliz de mi vida." },
              { en: "Which is the biggest city in your state?", es: "¿Cuál es la ciudad más grande de tu estado?" },
              { en: "He is the youngest player on the school team.", es: "Él es el jugador más joven del equipo escolar." },
              { en: "This app is the easiest tool of all to review verbs.", es: "Esta aplicación es la herramienta más fácil de todas para repasar verbos." }
            ],
            ejerciciosBase: [
              { pregunta: "She is the smartest student ___ our class.", opciones: ["in", "of", "than"], correcta: 0, porqueError: "Con grupos o lugares en singular ('our class') usamos 'in'." },
              { pregunta: "December is the coldest month ___ the year.", opciones: ["of", "in", "than"], correcta: 0, porqueError: "Con periodos de tiempo ('the year') se usa 'of'." },
              { pregunta: "That was the best day ___ my life.", opciones: ["of", "in", "at"], correcta: 0, porqueError: "Se dice 'of my life'." },
              { pregunta: "It is the tallest building ___ the city.", opciones: ["in", "of", "than"], correcta: 0, porqueError: "Con lugares ('the city') se usa 'in'." },
              { pregunta: "This is the easiest lesson ___ all.", opciones: ["of", "in", "than"], correcta: 0, porqueError: "Con plurales o 'all' se usa 'of all'." }
            ],
            resumenUnidad: "Delimitaste el ámbito de los superlativos utilizando 'in' y 'of' correctamente.",
            puntosClave: [
              "'in' + lugar o grupo singular.",
              "'of' + plural o periodo de tiempo."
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
        icono: "💡",
        titulo: "Propósito 8: Expresa habilidades, permisos y consejos cotidianos",
        descripcion: "Usa los verbos modales can, could y should para hablar de capacidades, peticiones educadas y recomendaciones.",
        contenidos: [
          crearContenido({
            id: "s2_p8_c1",
            titulo: "Contenido 1: Modales 'Can' y 'Could' para Habilidades y Peticiones",
            resumenCorto: "Uso invariable de can / can't y could / couldn't seguidos de verbo en forma base.",
            subcontenidos: [
              "Can / Can't: habilidad presente o permiso cotidiano",
              "Could / Couldn't: habilidad pasada o petición muy educada",
              "Regla: sin -s en tercera persona y sin 'to' antes del verbo principal"
            ],
            explicacion:
              "Los verbos modales 'can' y 'could' tienen una gran ventaja: NO cambian en tercera persona (nunca llevan '-s') y el verbo siguiente va siempre en forma base sin 'to'.\n\n" +
              "• 'Can / Can't': Habilidad presente ('I can swim') o permiso informal ('Can I go out?').\n" +
              "• 'Could / Couldn't': Habilidad pasada ('When I was six, I could ride a bike') o petición muy educada ('Could you repeat that, please?').",
            tablas: [
              {
                titulo: "Can y Could",
                encabezados: ["Modal", "Uso Principal", "Ejemplo"],
                filas: [
                  ["can / can't", "Habilidad presente / permiso", "She can play the piano. / Can you help me?"],
                  ["could / couldn't", "Habilidad pasada / petición cortés", "Could you speak slower, please?"]
                ]
              }
            ],
            ejemplos: [
              { en: "I can speak Spanish and a little English.", es: "Puedo hablar español y un poco de inglés." },
              { en: "She can play the piano very well.", es: "Ella sabe/puede tocar el piano muy bien." },
              { en: "We can't use calculators during this math test.", es: "No podemos usar calculadoras durante este examen de matemáticas." },
              { en: "Can you help me pronounce this word?", es: "¿Puedes ayudarme a pronunciar esta palabra?" },
              { en: "Could you speak a bit slower, please?", es: "¿Podrías hablar un poco más despacio, por favor?" },
              { en: "Could I borrow your pen for a second?", es: "¿Podría pedirte prestada tu pluma por un segundo?" },
              { en: "My little brother couldn't swim last year, but now he can.", es: "Mi hermanito no sabía nadar el año pasado, pero ahora sí puede." },
              { en: "Students can check their progress on the home screen.", es: "Los estudiantes pueden revisar su progreso en la pantalla principal." }
            ],
            ejerciciosBase: [
              { pregunta: "Choose the grammatically correct sentence:", opciones: ["She can speak French.", "She cans speak French.", "She can to speak French."], correcta: 0, porqueError: "Los modales como 'can' nunca llevan '-s' ni 'to' antes del verbo principal." },
              { pregunta: "Polite request: '___ you repeat the question, please?'", opciones: ["Could", "Cans", "Are"], correcta: 0, porqueError: "'Could' hace que la petición suene muy educada." },
              { pregunta: "When I was five, I ___ ride a bicycle.", opciones: ["couldn't", "can't to", "don't can"], correcta: 0, porqueError: "Para expresar falta de habilidad en el pasado se usa 'couldn't'." },
              { pregunta: "We ___ use phones during the exam.", opciones: ["can't", "cannot to", "aren't can"], correcta: 0, porqueError: "La forma negativa de 'can' es 'can't' seguida del verbo base." },
              { pregunta: "___ your friend swim?", opciones: ["Can", "Does can", "Is can"], correcta: 0, porqueError: "Las preguntas con 'can' invierten 'Can + sujeto + verbo base?'." }
            ],
            resumenUnidad: "Expresaste habilidades presentes y pasadas y formulaste peticiones educadas con can y could.",
            puntosClave: [
              "Sujeto + can / could + verbo base (sin '-s' ni 'to').",
              "Usa 'Could' para peticiones especialmente amables."
            ]
          }),

          crearContenido({
            id: "s2_p8_c2",
            titulo: "Contenido 2: Modal 'Should' y 'Shouldn't' para Consejos",
            resumenCorto: "Dar recomendaciones positivas con 'should' y negativas con 'shouldn't'.",
            subcontenidos: [
              "Afirmativa: Sujeto + should + verbo base",
              "Negativa: Sujeto + shouldn't + verbo base",
              "Pregunta: Should + sujeto + verbo base?"
            ],
            explicacion:
              "Usamos 'should' (debería) y 'shouldn't' (no debería) para dar consejos, sugerencias o expresar lo que consideramos recomendable hacer.\n\n" +
              "• Fórmula: Sujeto + 'should / shouldn't' + verbo en forma base.\n" +
              "• Al igual que 'can', 'should' no cambia en tercera persona y no lleva 'to'.",
            tablas: [
              {
                titulo: "Should y Shouldn't",
                encabezados: ["Forma", "Estructura", "Ejemplo"],
                filas: [
                  ["Afirmativa", "Sujeto + should + verbo base", "You should practice every day."],
                  ["Negativa", "Sujeto + shouldn't + verbo base", "You shouldn't eat too much junk food."],
                  ["Pregunta", "Should + sujeto + verbo base?", "What should I do to improve?"]
                ]
              }
            ],
            ejemplos: [
              { en: "You should practice English for 15 minutes every day.", es: "Deberías practicar inglés durante 15 minutos todos los días." },
              { en: "Students should sleep at least eight hours before an exam.", es: "Los estudiantes deberían dormir al menos ocho horas antes de un examen." },
              { en: "You shouldn't eat too much junk food before training.", es: "No deberías comer demasiada comida chatarra antes de entrenar." },
              { en: "She should drink more water during hot days.", es: "Ella debería tomar más agua durante los días calurosos." },
              { en: "We shouldn't leave our homework until Sunday night.", es: "No deberíamos dejar nuestra tarea hasta el domingo por la noche." },
              { en: "What should I do to improve my English listening?", es: "¿Qué debería hacer para mejorar mi comprensión auditiva en inglés?" },
              { en: "He should bring an umbrella because it looks cloudy.", es: "Él debería traer un paraguas porque se ve nublado." },
              { en: "You should always read the instructions carefully.", es: "Siempre deberías leer las instrucciones con cuidado." }
            ],
            ejerciciosBase: [
              { pregunta: "If you have a headache, you ___ rest and drink water.", opciones: ["should", "shouldn't", "can't"], correcta: 0, porqueError: "Para dar una recomendación positiva usamos 'should'." },
              { pregunta: "You ___ stay up late the night before a big exam.", opciones: ["shouldn't", "should", "should to"], correcta: 0, porqueError: "Desvelarse antes de un examen no es recomendable: 'shouldn't'." },
              { pregunta: "She ___ study the vocabulary list before the quiz.", opciones: ["should", "shoulds", "should to"], correcta: 0, porqueError: "'should' es invariable y va seguido del verbo en forma base." },
              { pregunta: "What ___ I do to improve my pronunciation?", opciones: ["should", "do should", "am should"], correcta: 0, porqueError: "En preguntas se coloca 'should' antes del sujeto: 'What should I do?'." },
              { pregunta: "We ___ forget to bring our English workbook.", opciones: ["shouldn't", "should", "aren't"], correcta: 0, porqueError: "Para aconsejar no olvidar algo se usa 'shouldn't'." }
            ],
            resumenUnidad: "Formulaste recomendaciones y consejos saludables o académicos con should y shouldn't.",
            puntosClave: [
              "'should' = recomendación positiva; 'shouldn't' = algo no recomendable.",
              "Siempre va seguido del verbo en forma base sin 'to'."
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
