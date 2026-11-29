(function () {
  function generar20Ejercicios(baseEjercicios, temaEtiqueta) {
    const lista = [];
    const total = 20;

    for (let i = 0; i < total; i++) {
      const base = baseEjercicios[i % baseEjercicios.length];
      const vuelta = Math.floor(i / baseEjercicios.length);

      if (vuelta === 0) {
        lista.push({
          pregunta: base.pregunta,
          opciones: [...base.opciones],
          correcta: base.correcta,
          porqueError: base.porqueError
        });
      } else {
        lista.push({
          pregunta: `[Ejercicio ${i + 1} · ${temaEtiqueta}] ${base.pregunta}`,
          opciones: [...base.opciones],
          correcta: base.correcta,
          porqueError: `${base.porqueError} Respuesta correcta: ${base.opciones[base.correcta]}.`
        });
      }
    }

    return lista;
  }

  window.KluandSemestre3 = {
    titulo: "Semestre 3 · Inglés III — What We Were, We Share",

    propositos: [
      {
        id: "s3_p1",
        num: 1,
        icono: "🕰️",
        titulo: "Pasado del verbo To Be (Was / Were)",
        descripcion: "Describe estados, identidades, emociones y lugares en el pasado usando 'was', 'were' y sus formas negativas e interrogativas.",
        contenidos: [
          {
            id: "s3_p1_c1",
            titulo: "Was / Were en afirmativo, negativo, preguntas y respuestas cortas",
            resumenCorto: "Concordancia con singular y plural en pasado, contracciones wasn't / weren't e inversión interrogativa.",
            subcontenidos: [
              "Afirmativo: I / He / She / It + was | You / We / They + were",
              "Negativo: wasn't (was not) y weren't (were not)",
              "Preguntas y respuestas cortas: Was she...? / Were they...? — Yes, she was. / No, they weren't."
            ],
            explicacion:
              "El pasado del verbo 'to be' ('ser' o 'estar' en pasado) tiene dos formas principales:\n\n" +
              "• Usa 'was' con 'I', 'he', 'she' e 'it' (y sujetos singulares como 'my day' o 'the concert').\n" +
              "• Usa 'were' con 'you', 'we' y 'they' (y sujetos plurales como 'my friends' or 'the students').\n" +
              "• Para negar usa 'was not' ('wasn't') o 'were not' ('weren't'). Para preguntar, coloca 'Was' o 'Were' antes del sujeto.",
            ejemplos: [
              { en: "I was very excited on my first day at CETIs 37.", es: "Estaba muy emocionado en mi primer día en el CETIs 37." },
              { en: "We were at the science fair last Friday.", es: "Estuvimos en la feria de ciencias el viernes pasado." },
              { en: "The weather wasn't cold yesterday afternoon.", es: "El clima no estuvo frío ayer por la tarde." },
              { en: "Were you at home last night? — Yes, I was.", es: "¿Estuviste en casa anoche? — Sí, sí estuve." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Completa: 'Yesterday, my friends and I ___ at the park.'",
                opciones: ["was", "were", "is"],
                correcta: 1,
                porqueError: "'My friends and I' es plural (equivale a 'we') y está en pasado ('Yesterday'), por lo que lleva 'were'."
              },
              {
                pregunta: "Completa: 'She ___ tired after the long trip.'",
                opciones: ["were", "are", "was"],
                correcta: 2,
                porqueError: "'She' es singular en pasado, por lo tanto corresponde 'was'."
              },
              {
                pregunta: "Elige la forma negativa contraída correcta de 'were not':",
                opciones: ["wasn't", "weren't", "werent't"],
                correcta: 1,
                porqueError: "La contracción de 'were not' se escribe 'weren't'."
              },
              {
                pregunta: "Completa la pregunta: '___ they happy with the result?'",
                opciones: ["Was", "Were", "Do"],
                correcta: 1,
                porqueError: "Con 'they' en pasado del verbo To Be se pregunta con 'Were' al inicio."
              },
              {
                pregunta: "¿Cuál es una respuesta corta correcta para 'Was he at school?'?",
                opciones: ["Yes, he was.", "Yes, he were.", "No, he weren't."],
                correcta: 0,
                porqueError: "Para 'he' en pasado se usa 'was' ('Yes, he was.')."
              }
            ], "Pasado de To Be"),
            resumenUnidad:
              "Aprendiste a expresar estados, ubicaciones y características en el pasado con 'was' y 'were' en oraciones afirmativas, negativas e interrogativas.",
            puntosClave: [
              "I / He / She / It + was (wasn't); You / We / They + were (weren't).",
              "Para preguntar con To Be en pasado, coloca 'Was' o 'Were' antes del sujeto.",
              "No uses 'did' para negar o preguntar con 'was' o 'were'."
            ]
          }
        ]
      },
      {
        id: "s3_p2",
        num: 2,
        icono: "📅",
        titulo: "Expresiones de tiempo en pasado y narración breve",
        descripcion: "Ubica hechos y experiencias pasadas en el tiempo usando yesterday, last, ago y fechas pasadas.",
        contenidos: [
          {
            id: "s3_p2_c1",
            titulo: "Marcadores temporales del pasado (yesterday, last, ago)",
            resumenCorto: "Diferencia y colocación de expresiones temporales para situar acciones terminadas.",
            subcontenidos: [
              "Yesterday y sus combinaciones: yesterday morning, yesterday evening",
              "Last + periodo: last night, last week, last month, last year, last summer",
              "Cantidad de tiempo + ago: two days ago, three years ago"
            ],
            explicacion:
              "Los marcadores de tiempo en pasado indican cuándo ocurrió una acción concluida:\n\n" +
              "• 'Yesterday' significa 'ayer' ('yesterday morning').\n" +
              "• 'Last' significa 'pasado/a' ('last night', 'last weekend', 'last year'). No se dice 'the last week' para referirse a la semana pasada.\n" +
              "• 'Ago' significa 'hace' y SIEMPRE va después de la cantidad de tiempo ('five minutes ago', 'two weeks ago').",
            ejemplos: [
              { en: "We visited our grandparents last weekend.", es: "Visitamos a nuestros abuelos el fin de semana pasado." },
              { en: "I finished my math project two days ago.", es: "Terminé mi proyecto de matemáticas hace dos días." },
              { en: "It rained heavily yesterday evening.", es: "Llovió fuerte ayer por la tarde-noche." },
              { en: "They moved to this neighborhood three years ago.", es: "Ellos se mudaron a esta colonia hace tres años." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "¿Dónde se coloca correctamente la palabra 'ago'?",
                opciones: ["Ago two days I arrived.", "I arrived two days ago.", "I arrived ago two days."],
                correcta: 1,
                porqueError: "'Ago' siempre va después de la expresión de cantidad de tiempo ('two days ago')."
              },
              {
                pregunta: "Completa: 'We had a great celebration ___ night.'",
                opciones: ["yesterday", "last", "ago"],
                correcta: 1,
                porqueError: "Para 'noche' en pasado se dice 'last night' (no 'yesterday night')."
              },
              {
                pregunta: "¿Cuál expresión es correcta para referirse a la noche anterior?",
                opciones: ["yesterday night", "last night", "night ago"],
                correcta: 1,
                porqueError: "En inglés se dice 'last night', no 'yesterday night'."
              },
              {
                pregunta: "Completa: 'The bell rang ten minutes ___.'",
                opciones: ["last", "yesterday", "ago"],
                correcta: 2,
                porqueError: "'Ten minutes ago' significa 'hace diez minutos'."
              },
              {
                pregunta: "Completa: 'I studied for the quiz ___ afternoon.'",
                opciones: ["yesterday", "ago", "since"],
                correcta: 0,
                porqueError: "'Yesterday afternoon' significa 'ayer por la tarde'."
              }
            ], "Tiempo en pasado"),
            resumenUnidad:
              "Identificaste y aplicaste marcadores de tiempo pasados como 'yesterday', 'last' y 'ago' para situar experiencias en el tiempo.",
            puntosClave: [
              "Usa 'last night', no 'yesterday night'.",
              "'Ago' va al final de la medida de tiempo ('three days ago').",
              "Los marcadores pasados anclan la acción en un momento ya concluido."
            ]
          }
        ]
      },
      {
        id: "s3_p3",
        num: 3,
        icono: "✍️",
        titulo: "Pasado simple: verbos regulares (-ed)",
        descripcion: "Narra acciones terminadas en el pasado usando verbos regulares y sus reglas ortográficas de -ed.",
        contenidos: [
          {
            id: "s3_p3_c1",
            titulo: "Reglas de formación de verbos regulares en pasado",
            resumenCorto: "Agregar -ed, -d o -ied y evitar duplicaciones o cambios incorrectos.",
            subcontenidos: [
              "Regla general: verbo + -ed (play -> played, walk -> walked)",
              "Verbos terminados en -e: solo + -d (like -> liked, live -> lived)",
              "Consonante + y -> -ied (study -> studied, try -> tried) y CVC corto (stop -> stopped)"
            ],
            explicacion:
              "Los verbos regulares forman su pasado simple agregando terminaciones a la forma base:\n\n" +
              "• La mayoría agrega '-ed' ('clean -> cleaned', 'watch -> watched').\n" +
              "• Si ya terminan en '-e', solo agregas '-d' ('like -> liked', 'arrive -> arrived').\n" +
              "• Si terminan en consonante + 'y', cambias 'y' por '-ied' ('study -> studied'). Si hay vocal antes de 'y', solo agregas '-ed' ('played').\n" +
              "• En verbos cortos de una sílaba consonante-vocal-consonante (como 'stop' o 'plan'), se duplica la última consonante ('stopped', 'planned').",
            ejemplos: [
              { en: "I studied with my classmates for two hours yesterday.", es: "Estudié con mis compañeros durante dos horas ayer." },
              { en: "She liked the presentation about renewable energy.", es: "A ella le gustó la presentación sobre energía renovable." },
              { en: "We stopped by the store on our way home.", es: "Paramos en la tienda de camino a casa." },
              { en: "They played basketball in the school court.", es: "Ellos jugaron baloncesto en la cancha de la escuela." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "¿Cuál es el pasado regular correcto de 'study'?",
                opciones: ["studyed", "studied", "studyd"],
                correcta: 1,
                porqueError: "Al terminar en consonante ('d') + 'y', se cambia la 'y' por '-ied' ('studied')."
              },
              {
                pregunta: "¿Cuál es el pasado regular correcto de 'like'?",
                opciones: ["liked", "likeed", "likied"],
                correcta: 0,
                porqueError: "Como 'like' ya termina en 'e', solo se agrega '-d' ('liked')."
              },
              {
                pregunta: "¿Cuál es el pasado regular correcto de 'stop'?",
                opciones: ["stoped", "stopped", "stopied"],
                correcta: 1,
                porqueError: "'Stop' es un verbo corto consonante-vocal-consonante y duplica la 'p' antes de '-ed' ('stopped')."
              },
              {
                pregunta: "¿Por qué 'play' se escribe 'played' y no 'plaied'?",
                opciones: ["Porque lleva una vocal ('a') antes de 'y'.", "Porque es un verbo irregular.", "Porque termina en consonante."],
                correcta: 0,
                porqueError: "Cuando hay una vocal antes de 'y', se conserva la 'y' y solo se agrega '-ed' ('played')."
              },
              {
                pregunta: "Completa: 'Last week, we ___ a new topic in English.'",
                opciones: ["start", "started", "starting"],
                correcta: 1,
                porqueError: "'Last week' indica pasado, por lo que el verbo regular lleva '-ed' ('started')."
              }
            ], "Pasado simple regulares"),
            resumenUnidad:
              "Aplicaste las reglas ortográficas de los verbos regulares en pasado simple (-ed, -d, -ied y duplicación consonántica).",
            puntosClave: [
              "Consonante + 'y' -> '-ied' ('studied'); vocal + 'y' -> '-ed' ('played').",
              "Verbos terminados en 'e' solo añaden '-d' ('liked').",
              "En pasado simple la forma regular es igual para todos los pronombres (I, you, he, she, it, we, they)."
            ]
          }
        ]
      },
      {
        id: "s3_p4",
        num: 4,
        icono: "🧩",
        titulo: "Pasado simple: verbos irregulares comunes",
        descripcion: "Reconoce y usa verbos irregulares frecuentes que cambian su forma en pasado en lugar de usar -ed.",
        contenidos: [
          {
            id: "s3_p4_c1",
            titulo: "Verbos irregulares en oraciones afirmativas del pasado",
            resumenCorto: "Formas irregulares clave (go -> went, have -> had, see -> saw, make -> made, take -> took).",
            subcontenidos: [
              "go -> went, come -> came, see -> saw, eat -> ate, drink -> drank",
              "have -> had, do -> did, make -> made, take -> took, buy -> bought",
              "Evitar agregar '-ed' a verbos irregulares ('went', no 'goed')"
            ],
            explicacion:
              "A diferencia de los verbos regulares, los verbos irregulares NO forman su pasado con '-ed'; cambian su raíz o escritura:\n\n" +
              "• 'go' -> 'went' (fui/fue) | 'have' -> 'had' (tuve/tenía) | 'see' -> 'saw' (vi/vio).\n" +
              "• 'make' -> 'made' (hice/hizo) | 'take' -> 'took' (tomé/tomó) | 'buy' -> 'bought' (compré/compró).\n" +
              "• Es indispensable memorizarlos mediante práctica y consulta constante en tu tabla de verbos.",
            ejemplos: [
              { en: "We went to a museum in Mexico City last month.", es: "Fuimos a un museo en la Ciudad de México el mes pasado." },
              { en: "I had a great time with my family on Sunday.", es: "La pasé muy bien con mi familia el domingo." },
              { en: "She saw an interesting documentary about space.", es: "Ella vio un documental interesante sobre el espacio." },
              { en: "They bought new notebooks and markers for the term.", es: "Ellos compraron libretas y plumones nuevos para el periodo." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "¿Cuál es el pasado irregular correcto de 'go'?",
                opciones: ["goed", "went", "gone"],
                correcta: 1,
                porqueError: "'Go' es un verbo irregular y su pasado simple es 'went' (nunca 'goed')."
              },
              {
                pregunta: "Completa: 'Yesterday morning, I ___ breakfast at seven.'",
                opciones: ["haved", "had", "has"],
                correcta: 1,
                porqueError: "El pasado simple de 'have' es 'had'."
              },
              {
                pregunta: "¿Cuál es el pasado simple irregular de 'see'?",
                opciones: ["seed", "saw", "seen"],
                correcta: 1,
                porqueError: "El pasado simple de 'see' es 'saw'."
              },
              {
                pregunta: "Completa: 'She ___ a delicious cake for her mom's birthday.'",
                opciones: ["maked", "made", "making"],
                correcta: 1,
                porqueError: "'Make' es irregular y su pasado simple es 'made'."
              },
              {
                pregunta: "¿Cuál es el pasado simple de 'buy'?",
                opciones: ["buyed", "bought", "brought"],
                correcta: 1,
                porqueError: "El pasado de 'buy' es 'bought' ('brought' es el pasado de 'bring')."
              }
            ], "Verbos irregulares"),
            resumenUnidad:
              "Identificaste verbos irregulares comunes en pasado simple y evitaste aplicarles la terminación regular '-ed'.",
            puntosClave: [
              "Los verbos irregulares cambian su forma en pasado ('went', 'had', 'saw', 'made').",
              "No agregues '-ed' a verbos irregulares en oraciones afirmativas.",
              "Apóyate en la sección Verbs para repasar las formas base y de pasado."
            ]
          }
        ]
      },
      {
        id: "s3_p5",
        num: 5,
        icono: "🔍",
        titulo: "Pasado simple: negativo, preguntas y respuestas cortas (Did / Didn't)",
        descripcion: "Construye negaciones y preguntas en pasado simple usando 'did' y 'didn't' con el verbo en forma base.",
        contenidos: [
          {
            id: "s3_p5_c1",
            titulo: "Uso del auxiliar Did / Didn't y retorno al verbo base",
            resumenCorto: "Didn't + verbo base en negativo, Did + sujeto + verbo base en pregunta y respuestas cortas.",
            subcontenidos: [
              "Negativo: sujeto + didn't + verbo base (I didn't go, she didn't play)",
              "Pregunta: Did + sujeto + verbo base + ? (Did you finish?)",
              "Regla clave: 'did' y 'didn't' ya marcan el pasado; el verbo principal NO va en pasado"
            ],
            explicacion:
              "En Presente Simple usas 'do/does'; en Pasado Simple (con verbos de acción distintos a 'to be') usas 'did' y 'didn't' para TODAS las personas:\n\n" +
              "• Negativo: 'Sujeto + didn't + verbo en forma base' ('We didn't go', nunca 'didn't went').\n" +
              "• Pregunta: 'Did + sujeto + verbo en forma base + ?' ('Did you study?').\n" +
              "• Respuestas cortas: 'Yes, I did.' / 'No, I didn't.' (o con el pronombre correspondiente).",
            ejemplos: [
              { en: "I didn't watch TV last night; I read a book.", es: "No vi televisión anoche; leí un libro." },
              { en: "Did you finish your English assignment? — Yes, I did.", es: "¿Terminaste tu tarea de inglés? — Sí, sí la terminé." },
              { en: "He didn't go to the party because he was busy.", es: "Él no fue a la fiesta porque estaba ocupado." },
              { en: "Did they arrive on time? — No, they didn't.", es: "¿Ellos llegaron a tiempo? — No, no llegaron a tiempo." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "¿Cuál oración negativa en pasado simple es correcta?",
                opciones: ["She didn't went there.", "She didn't go there.", "She don't went there."],
                correcta: 1,
                porqueError: "Después de 'didn't', el verbo principal vuelve a su forma base ('go'), no se usa 'went'."
              },
              {
                pregunta: "Completa la pregunta: '___ you understand the explanation?'",
                opciones: ["Do", "Did", "Were"],
                correcta: 1,
                porqueError: "Para preguntar sobre una acción pasada con verbo principal se usa 'Did' al inicio."
              },
              {
                pregunta: "¿Cuál es la respuesta corta negativa correcta a 'Did they visit the museum?'?",
                opciones: ["No, they didn't.", "No, they don't.", "No, they weren't."],
                correcta: 0,
                porqueError: "Las preguntas con 'Did they...' se responden en negativo con 'No, they didn't.'."
              },
              {
                pregunta: "Completa: 'We ___ play soccer yesterday because it rained.'",
                opciones: ["didn't", "weren't", "don't"],
                correcta: 0,
                porqueError: "Para negar una acción pasada con el verbo 'play' se usa 'didn't'."
              },
              {
                pregunta: "¿Cuál oración tiene un error gramatical?",
                opciones: ["Did he buy a new phone?", "He didn't bought a new phone.", "He didn't buy a new phone."],
                correcta: 1,
                porqueError: "Con 'didn't' se usa la forma base 'buy', no el pasado 'bought'."
              }
            ], "Did y Didn't"),
            resumenUnidad:
              "Aprendiste a formular oraciones negativas y preguntas en pasado simple con 'did' y 'didn't' manteniendo el verbo en forma base.",
            puntosClave: [
              "'Did' y 'didn't' aplican para todos los sujetos (I, you, he, she, it, we, they).",
              "El verbo principal siempre va en forma base después de 'did' o 'didn't'.",
              "Responde brevemente con 'Yes, [sujeto] did.' o 'No, [sujeto] didn't.'."
            ]
          }
        ]
      },
      {
        id: "s3_p6",
        num: 6,
        icono: "🎬",
        titulo: "Pasado continuo: acciones en desarrollo en el pasado",
        descripcion: "Describe acciones que estaban ocurriendo en un momento específico del pasado usando was/were + verbo-ing.",
        contenidos: [
          {
            id: "s3_p6_c1",
            titulo: "Estructura de Pasado Continuo y formación del gerundio (-ing)",
            resumenCorto: "Was/were + verbo-ing para acciones en progreso en un punto o lapso del pasado.",
            subcontenidos: [
              "Afirmativo: I/he/she/it + was + verb-ing | you/we/they + were + verb-ing",
              "Negativo y pregunta: wasn't/weren't + verb-ing | Was/Were + sujeto + verb-ing?",
              "Reglas de -ing: quitar 'e' final (make -> making), duplicar CVC (run -> running)"
            ],
            explicacion:
              "El Pasado Continuo muestra una acción que estaba en desarrollo en un momento concreto del pasado:\n\n" +
              "• Estructura: 'was' o 'were' + verbo terminado en '-ing' ('She was studying at 6:00 p.m.').\n" +
              "• Reglas básicas del '-ing': si el verbo termina en una 'e' simple, se quita ('write -> writing'); si es consonante-vocal-consonante corto, se duplica la última consonante ('sit -> sitting').\n" +
              "• Los verbos de estado como 'know', 'like', 'love' o 'want' normalmente no se usan en continuo.",
            ejemplos: [
              { en: "At seven o'clock last night, I was doing my homework.", es: "A las siete en punto anoche, yo estaba haciendo mi tarea." },
              { en: "They were practicing for the presentation when I arrived.", es: "Ellos estaban practicando para la presentación cuando llegué." },
              { en: "He wasn't sleeping at midnight; he was reading.", es: "Él no estaba durmiendo a la medianoche; estaba leyendo." },
              { en: "What were you doing yesterday afternoon?", es: "¿Qué estabas haciendo ayer por la tarde?" }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Completa en pasado continuo: 'They ___ listening to the teacher.'",
                opciones: ["was", "were", "are"],
                correcta: 1,
                porqueError: "'They' es plural y en pasado continuo requiere 'were' + verbo-ing ('were listening')."
              },
              {
                pregunta: "¿Cuál es la forma correcta con '-ing' de 'write'?",
                opciones: ["writeing", "writing", "writting"],
                correcta: 1,
                porqueError: "Cuando un verbo termina en una 'e' muda simple ('write'), se elimina la 'e' antes de agregar '-ing' ('writing')."
              },
              {
                pregunta: "Completa: 'She ___ cooking dinner at eight p.m.'",
                opciones: ["were", "was", "did"],
                correcta: 1,
                porqueError: "Para 'She' en pasado continuo se usa 'was' + 'cooking'."
              },
              {
                pregunta: "¿Cuál es la forma '-ing' correcta de 'run'?",
                opciones: ["runing", "running", "runned"],
                correcta: 1,
                porqueError: "'Run' es un verbo corto consonante-vocal-consonante y duplica la 'n' ('running')."
              },
              {
                pregunta: "Completa la pregunta: '___ you studying when I called?'",
                opciones: ["Was", "Were", "Did"],
                correcta: 1,
                porqueError: "Con 'you' en pasado continuo se pregunta con 'Were' ('Were you studying...?')."
              }
            ], "Pasado continuo"),
            resumenUnidad:
              "Construiste oraciones en Pasado Continuo con 'was/were + verb-ing' para describir acciones en progreso en el pasado.",
            puntosClave: [
              "Usa 'was' con I/he/she/it y 'were' con you/we/they, seguido de verbo-ing.",
              "Quita la 'e' final en verbos como 'make -> making' o 'write -> writing'.",
              "Duplica la consonante final en verbos cortos como 'run -> running' o 'sit -> sitting'."
            ]
          }
        ]
      },
      {
        id: "s3_p7",
        num: 7,
        icono: "⚡",
        titulo: "Contraste entre Pasado Simple y Pasado Continuo (When / While)",
        descripcion: "Combina acciones en desarrollo con eventos puntuales que las interrumpen usando 'when' y 'while'.",
        contenidos: [
          {
            id: "s3_p7_c1",
            titulo: "Pasado Continuo vs. Pasado Simple con When y While",
            resumenCorto: "Acción larga en progreso (pasado continuo) vs. evento que ocurre o interrumpe (pasado simple).",
            subcontenidos: [
              "While suele introducir la acción en desarrollo (While I was walking...)",
              "When suele introducir el evento puntual o momento (When the phone rang...)",
              "Contraste narrativo en anécdotas y relatos"
            ],
            explicacion:
              "Al contar una anécdota, es común combinar ambos tiempos:\n\n" +
              "• El Pasado Continuo describe el contexto o acción prolongada que estaba ocurriendo ('I was walking home...').\n" +
              "• El Pasado Simple señala una acción puntual que sucedió en ese momento o interrumpió la actividad ('...when it started to rain').\n" +
              "• 'While' (mientras) suele ir con pasado continuo; 'when' (cuando) aparece con frecuencia antes del pasado simple.",
            ejemplos: [
              { en: "I was walking to school when I saw my best friend.", es: "Estaba caminando a la escuela cuando vi a mi mejor amigo." },
              { en: "While we were studying, the lights went out.", es: "Mientras estábamos estudiando, se fue la luz." },
              { en: "She was taking notes when the teacher asked a question.", es: "Ella estaba tomando notas cuando la maestra hizo una pregunta." },
              { en: "While he was cooking, his brother set the table.", es: "Mientras él estaba cocinando, su hermano puso la mesa." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Completa: 'I was doing my homework when the phone ___.'",
                opciones: ["was ringing", "rang", "ring"],
                correcta: 1,
                porqueError: "El evento puntual que interrumpe la acción en progreso va en pasado simple ('rang')."
              },
              {
                pregunta: "Completa: 'While we ___ to school, we met Sofía.'",
                opciones: ["were walking", "walk", "are walking"],
                correcta: 0,
                porqueError: "La acción prolongada en curso tras 'while' se expresa en pasado continuo ('were walking')."
              },
              {
                pregunta: "¿Qué conector suele acompañar a la acción en desarrollo ('was/were + -ing')?",
                opciones: ["While", "Yesterday", "Ago"],
                correcta: 0,
                porqueError: "'While' ('mientras') introduce comúnmente una acción en progreso."
              },
              {
                pregunta: "Elige la combinación correcta de tiempos en la anécdota:",
                opciones: [
                  "She was sleeping when her alarm went off.",
                  "She slept when her alarm was going off.",
                  "She sleeping when her alarm go off."
                ],
                correcta: 0,
                porqueError: "La acción en curso es 'was sleeping' y el evento puntual que ocurre es 'went off'."
              },
              {
                pregunta: "Completa: 'They were talking when the bell ___.'",
                opciones: ["ringed", "rang", "was ring"],
                correcta: 1,
                porqueError: "El pasado simple irregular de 'ring' es 'rang'."
              }
            ], "Pasado simple vs continuo"),
            resumenUnidad:
              "Contrastaste Pasado Continuo y Pasado Simple con 'when' y 'while' para narrar experiencias y anécdotas con claridad.",
            puntosClave: [
              "Pasado continuo: contexto o acción en desarrollo ('was/were + verb-ing').",
              "Pasado simple: acción puntual o evento que interrumpe.",
              "'While' suele introducir el pasado continuo; 'when' suele vincularse con el evento."
            ]
          }
        ]
      },
      {
        id: "s3_p8",
        num: 8,
        icono: "📖",
        titulo: "Compartir historias y experiencias pasadas (Proyecto integrador)",
        descripcion: "Redacta y narra una experiencia personal o anécdota integrando was/were, pasado simple y pasado continuo.",
        contenidos: [
          {
            id: "s3_p8_c1",
            titulo: "Narración de anécdotas y experiencias compartidas",
            resumenCorto: "Estructura de relato en pasado combinando escenarios, acciones y cierre.",
            subcontenidos: [
              "Escenario y estado inicial con was / were y marcadores de tiempo",
              "Acciones principales con verbos regulares e irregulares en pasado simple",
              "Detalles en progreso y cierre con when / while y reflexión"
            ],
            explicacion:
              "Para compartir una experiencia en inglés de forma ordenada:\n\n" +
              "1. Sitúa el momento y el lugar ('Last month, we were at...', 'It was a memorable day').\n" +
              "2. Narra los hechos principales usando pasado simple regular e irregular ('visited', 'went', 'took').\n" +
              "3. Añade contexto con pasado continuo ('was raining', 'were laughing') y cierra compartiendo cómo te sentiste.",
            ejemplos: [
              { en: "Last semester, we were in a school project team and we worked very hard.", es: "El semestre pasado estuvimos en un equipo de proyecto escolar y trabajamos mucho." },
              { en: "While we were preparing the slides, our computer suddenly restarted.", es: "Mientras estábamos preparando las diapositivas, nuestra computadora se reinició de repente." },
              { en: "We didn't panic; we solved the problem together and got a great grade.", es: "No entramos en pánico; resolvimos el problema juntos y obtuvimos una gran calificación." },
              { en: "It was an experience we still share with our friends today.", es: "Fue una experiencia que todavía compartimos con nuestros amigos hoy en día." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Elige el relato que combina correctamente pasado simple, continuo y negación:",
                opciones: [
                  "We were walking home when it started to rain, and we didn't have an umbrella.",
                  "We was walking home when it start to rain, and we didn't had an umbrella.",
                  "We walking home when it was start to rain, and we not have an umbrella."
                ],
                correcta: 0,
                porqueError: "Usa 'We were walking' (pasado continuo), 'started' (pasado simple) y 'didn't have' (negativo con verbo base)."
              },
              {
                pregunta: "Completa: 'Last year, I ___ to a new city and ___ many new people.'",
                opciones: ["moved / met", "move / meet", "was move / meeting"],
                correcta: 0,
                porqueError: "'Last year' exige pasado simple en ambos verbos: 'moved' (regular) y 'met' (irregular de meet)."
              },
              {
                pregunta: "Completa: '___ you enjoy the school trip last week? — Yes, I ___.'",
                opciones: ["Did / did", "Do / do", "Were / was"],
                correcta: 0,
                porqueError: "Para preguntar y responder brevemente sobre disfrutar una acción pasada se usa 'Did' y 'did'."
              },
              {
                pregunta: "Completa: 'The students ___ excited because the event ___ successful.'",
                opciones: ["were / was", "was / were", "are / is"],
                correcta: 0,
                porqueError: "'The students' es plural ('were') y 'the event' es singular ('was'), ambos en pasado."
              },
              {
                pregunta: "¿Cuál frase cierra adecuadamente una anécdota compartida?",
                opciones: [
                  "That memory is still very special to me.",
                  "That memory are still very special to I.",
                  "That memory were still tomorrow."
                ],
                correcta: 0,
                porqueError: "Conecta el pasado vivido con el presente de forma gramaticalmente correcta y natural."
              }
            ], "Experiencias pasadas"),
            resumenUnidad:
              "Integramos el pasado del verbo To Be, marcadores temporales, pasado simple y pasado continuo para narrar experiencias y compartir historias.",
            puntosClave: [
              "Usa 'was/were' para estados y ubicaciones en pasado.",
              "Distingue entre verbos regulares (-ed) e irregulares en pasado simple.",
              "Combina pasado continuo y pasado simple para dar dinamismo a tus relatos."
            ]
          }
        ]
      }
    ],

    renderHtml() {
      return window.KluandMotor.renderModulo("s3", {
        gradiente: "linear-gradient(135deg,#a855f7 0%,#7c3aed 100%)",
        sombra: "#5b21b6",
        acento: "#7e22ce",
        borde: "#e9d5ff",
        badgeBg: "#f3e8ff",
        badgeText: "#6b21a8"
      });
    }
  };
})();
