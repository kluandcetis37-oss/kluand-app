(function () {
  function generar20Ejercicios(baseEjercicios) {
    const lista = [];
    for (let i = 0; i < 20; i++) {
      const base = baseEjercicios[i % baseEjercicios.length];
      lista.push({
        pregunta: base.pregunta,
        opciones: [...base.opciones],
        correcta: base.correcta,
        porqueError: base.porqueError
      });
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
            titulo: "Past of To Be — Was & Were",
            resumenCorto: "Singular and plural past forms of To Be, contractions (wasn't / weren't), and short answers.",
            subcontenidos: [
              "Affirmative: I/he/she/it + was | you/we/they + were",
              "Negative: wasn't (was not) / weren't (were not)",
              "Questions & short answers: Was she...? / Were they...?"
            ],
            explicacion:
              "El pasado del verbo 'to be' ('ser' o 'estar' en pasado) tiene dos formas: 'was' y 'were'.\n\n" +
              "• Usa 'was' con 'I, he, she, it' y 'were' con 'you, we, they'.\n" +
              "• Para negar o preguntar no se usa 'did'; se usa 'wasn't / weren't' o se invierte 'Was / Were + sujeto'.",
            tablas: [
              {
                titulo: "Was / Were Conjugation",
                encabezados: ["Subject", "Affirmative", "Negative", "Question"],
                filas: [
                  ["I / He / She / It", "was", "wasn't (was not)", "Was + subject...?"],
                  ["You / We / They", "were", "weren't (were not)", "Were + subject...?"]
                ]
              }
            ],
            ejemplos: [
              { en: "I was very excited on my first day at CETIs 37.", es: "Estaba muy emocionado en mi primer día en el CETIs 37." },
              { en: "We were at the science fair last Friday.", es: "Estuvimos en la feria de ciencias el viernes pasado." },
              { en: "The weather wasn't cold yesterday afternoon.", es: "El clima no estuvo frío ayer por la tarde." },
              { en: "Were you at home last night? — Yes, I was.", es: "¿Estuviste en casa anoche? — Sí, sí estuve." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Yesterday, my friends and I ___ at the park.",
                opciones: ["was", "were", "is"],
                correcta: 1,
                porqueError: "'My friends and I' es plural (equivale a 'we') en pasado y lleva 'were'."
              },
              {
                pregunta: "She ___ tired after the long trip.",
                opciones: ["were", "are", "was"],
                correcta: 2,
                porqueError: "'She' es singular en pasado y corresponde 'was'."
              },
              {
                pregunta: "Contraction of 'were not':",
                opciones: ["wasn't", "weren't", "werent't"],
                correcta: 1,
                porqueError: "La contracción correcta de 'were not' es 'weren't'."
              },
              {
                pregunta: "___ they happy with the result?",
                opciones: ["Was", "Were", "Do"],
                correcta: 1,
                porqueError: "Con 'they' en pasado de To Be se pregunta con 'Were'."
              },
              {
                pregunta: "Short answer to 'Was he at school?':",
                opciones: ["Yes, he was.", "Yes, he were.", "No, he weren't."],
                correcta: 0,
                porqueError: "Para 'he' en pasado se usa 'was' ('Yes, he was.')."
              }
            ]),
            resumenUnidad:
              "You described past states, locations, and feelings with was, were, wasn't, and weren't.",
            puntosClave: [
              "I / he / she / it -> was (wasn't); you / we / they -> were (weren't).",
              "Invert Was / Were before the subject to ask questions.",
              "Do not use did with was or were."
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
            titulo: "Past Time Expressions (Yesterday, Last, Ago)",
            resumenCorto: "Placement and meaning of past time markers for finished events.",
            subcontenidos: [
              "yesterday morning / afternoon / evening",
              "last night / last week / last month / last year",
              "[time period] + ago (two days ago, five years ago)"
            ],
            explicacion:
              "Los marcadores temporales del pasado sitúan cuándo ocurrió una acción ya terminada.\n\n" +
              "• Usa 'last night' (no 'yesterday night') y coloca 'ago' después de la cantidad de tiempo ('two days ago').",
            tablas: [
              {
                titulo: "Past Time Markers",
                encabezados: ["Marker", "Position / Pattern", "Example"],
                filas: [
                  ["yesterday", "Before or after clause", "Yesterday morning, it rained."],
                  ["last", "Before time unit (no 'the')", "last night / last weekend"],
                  ["ago", "After duration", "three days ago"]
                ]
              }
            ],
            ejemplos: [
              { en: "We visited our grandparents last weekend.", es: "Visitamos a nuestros abuelos el fin de semana pasado." },
              { en: "I finished my math project two days ago.", es: "Terminé mi proyecto de matemáticas hace dos días." },
              { en: "It rained heavily yesterday evening.", es: "Llovió fuerte ayer por la tarde-noche." },
              { en: "They moved to this neighborhood three years ago.", es: "Ellos se mudaron a esta colonia hace tres años." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Correct placement of 'ago':",
                opciones: ["Ago two days I arrived.", "I arrived two days ago.", "I arrived ago two days."],
                correcta: 1,
                porqueError: "'Ago' siempre va después de la cantidad de tiempo ('two days ago')."
              },
              {
                pregunta: "We had a great celebration ___ night.",
                opciones: ["yesterday", "last", "ago"],
                correcta: 1,
                porqueError: "Para 'noche' en pasado se dice 'last night'."
              },
              {
                pregunta: "Choose the natural past phrase:",
                opciones: ["yesterday night", "last night", "night ago"],
                correcta: 1,
                porqueError: "En inglés se usa 'last night', no 'yesterday night'."
              },
              {
                pregunta: "The bell rang ten minutes ___.",
                opciones: ["last", "yesterday", "ago"],
                correcta: 2,
                porqueError: "'Ten minutes ago' significa 'hace diez minutos'."
              },
              {
                pregunta: "I studied for the quiz ___ afternoon.",
                opciones: ["yesterday", "ago", "since"],
                correcta: 0,
                porqueError: "'Yesterday afternoon' significa 'ayer por la tarde'."
              }
            ]),
            resumenUnidad:
              "You located past events in time using yesterday, last, and ago.",
            puntosClave: [
              "Use 'last night', not 'yesterday night'.",
              "Place 'ago' after the time expression ('two days ago').",
              "Past markers anchor completed actions in past time."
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
            titulo: "Simple Past — Regular Verbs (-ed Spelling Rules)",
            resumenCorto: "Adding -ed, -d, or -ied and doubling final consonants in short CVC verbs.",
            subcontenidos: [
              "Most regular verbs: + -ed (walk -> walked)",
              "Ending in -e: + -d (like -> liked)",
              "Consonant + y -> -ied (study -> studied) | CVC -> double consonant (stop -> stopped)"
            ],
            explicacion:
              "Los verbos regulares en Pasado Simple tienen la misma forma para todos los pronombres y siguen reglas ortográficas claras.\n\n" +
              "• Cambia consonante + 'y' a '-ied' ('study -> studied'), pero si hay vocal antes de 'y' solo añade '-ed' ('play -> played').",
            tablas: [
              {
                titulo: "Regular Past Spelling Rules",
                encabezados: ["Ending / Pattern", "Base Verb", "Past Simple"],
                filas: [
                  ["Most verbs (+ -ed)", "walk / clean", "walked / cleaned"],
                  ["Ends in -e (+ -d)", "like / live", "liked / lived"],
                  ["Consonant + y (-> -ied)", "study / try", "studied / tried"],
                  ["Short CVC (double + -ed)", "stop / plan", "stopped / planned"]
                ]
              }
            ],
            ejemplos: [
              { en: "I studied with my classmates for two hours yesterday.", es: "Estudié con mis compañeros durante dos horas ayer." },
              { en: "She liked the presentation about renewable energy.", es: "A ella le gustó la presentación sobre energía renovable." },
              { en: "We stopped by the store on our way home.", es: "Paramos en la tienda de camino a casa." },
              { en: "They played basketball in the school court.", es: "Ellos jugaron baloncesto en la cancha de la escuela." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Regular past of 'study':",
                opciones: ["studyed", "studied", "studyd"],
                correcta: 1,
                porqueError: "Consonante ('d') + 'y' cambia a '-ied' ('studied')."
              },
              {
                pregunta: "Regular past of 'like':",
                opciones: ["liked", "likeed", "likied"],
                correcta: 0,
                porqueError: "Al terminar en 'e', solo se agrega '-d' ('liked')."
              },
              {
                pregunta: "Regular past of 'stop':",
                opciones: ["stoped", "stopped", "stopied"],
                correcta: 1,
                porqueError: "'Stop' es corto (CVC) y duplica la 'p' antes de '-ed' ('stopped')."
              },
              {
                pregunta: "Why is 'play' written 'played'?",
                opciones: ["Vowel before 'y' keeps 'y' + -ed", "It is irregular", "Ends in consonant"],
                correcta: 0,
                porqueError: "Cuando hay vocal antes de 'y', se conserva 'y' y se agrega '-ed' ('played')."
              },
              {
                pregunta: "Last week, we ___ a new topic in English.",
                opciones: ["start", "started", "starting"],
                correcta: 1,
                porqueError: "'Last week' indica pasado y el verbo regular lleva '-ed' ('started')."
              }
            ]),
            resumenUnidad:
              "You applied regular past spelling rules (-ed, -d, -ied, and consonant doubling).",
            puntosClave: [
              "Consonant + y -> -ied ('studied'); vowel + y -> -ed ('played').",
              "Verbs ending in -e add -d ('liked').",
              "Regular past forms are identical for all subjects."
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
            titulo: "Simple Past — Common Irregular Verbs",
            resumenCorto: "Irregular past forms (went, had, saw, made, took, bought) without -ed.",
            subcontenidos: [
              "go -> went, see -> saw, eat -> ate, drink -> drank",
              "have -> had, do -> did, make -> made, take -> took, buy -> bought",
              "No -ed on irregular affirmative past verbs"
            ],
            explicacion:
              "Los verbos irregulares no forman su pasado añadiendo '-ed'; cambian su forma.\n\n" +
              "• Evita formas inexistentes como 'goed', 'haved' o 'maked' en oraciones afirmativas del pasado.",
            tablas: [
              {
                titulo: "Common Irregular Verbs in Past Simple",
                encabezados: ["Base Form", "Past Simple", "Spanish Meaning"],
                filas: [
                  ["go / see", "went / saw", "ir / ver"],
                  ["have / make", "had / made", "tener / hacer"],
                  ["take / buy", "took / bought", "tomar / comprar"]
                ]
              }
            ],
            ejemplos: [
              { en: "We went to a museum in Mexico City last month.", es: "Fuimos a un museo en la Ciudad de México el mes pasado." },
              { en: "I had a great time with my family on Sunday.", es: "La pasé muy bien con mi familia el domingo." },
              { en: "She saw an interesting documentary about space.", es: "Ella vio un documental interesante sobre el espacio." },
              { en: "They bought new notebooks and markers for the term.", es: "Ellos compraron libretas y plumones nuevos para el periodo." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Irregular past of 'go':",
                opciones: ["goed", "went", "gone"],
                correcta: 1,
                porqueError: "El pasado simple irregular de 'go' es 'went', no 'goed'."
              },
              {
                pregunta: "Yesterday morning, I ___ breakfast at seven.",
                opciones: ["haved", "had", "has"],
                correcta: 1,
                porqueError: "El pasado simple de 'have' es 'had'."
              },
              {
                pregunta: "Irregular past of 'see':",
                opciones: ["seed", "saw", "seen"],
                correcta: 1,
                porqueError: "El pasado simple de 'see' es 'saw'."
              },
              {
                pregunta: "She ___ a delicious cake for her mom's birthday.",
                opciones: ["maked", "made", "making"],
                correcta: 1,
                porqueError: "El pasado simple irregular de 'make' es 'made'."
              },
              {
                pregunta: "Irregular past of 'buy':",
                opciones: ["buyed", "bought", "brought"],
                correcta: 1,
                porqueError: "El pasado simple de 'buy' es 'bought'."
              }
            ]),
            resumenUnidad:
              "You recognized and used common irregular verbs in past simple without adding -ed.",
            puntosClave: [
              "Irregular verbs change form in the past ('went', 'had', 'saw', 'made').",
              "Do not add -ed to irregular past verbs in affirmative sentences.",
              "Review verb forms regularly in the Verbs section."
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
            titulo: "Simple Past — Did & Didn't + Base Verb",
            resumenCorto: "Negative didn't + base verb, interrogative Did + subject + base verb, and short answers.",
            subcontenidos: [
              "Negative: subject + didn't + base verb",
              "Question: Did + subject + base verb + ?",
              "Short answers: Yes, I did. / No, I didn't."
            ],
            explicacion:
              "Con verbos de acción en Pasado Simple usamos 'did' y 'didn't' para todas las personas.\n\n" +
              "• Después de 'did' o 'didn't', el verbo principal vuelve a su forma base ('didn't go', nunca 'didn't went').",
            tablas: [
              {
                titulo: "Did / Didn't Structure",
                encabezados: ["Form", "Particles Order", "Example"],
                filas: [
                  ["Negative", "Subject + didn't + base verb", "He didn't go out."],
                  ["Interrogative", "Did + Subject + base verb + ?", "Did you finish?"],
                  ["Short Answer", "Yes, [subj] did. / No, [subj] didn't.", "No, they didn't."]
                ]
              }
            ],
            ejemplos: [
              { en: "I didn't watch TV last night; I read a book.", es: "No vi televisión anoche; leí un libro." },
              { en: "Did you finish your English assignment? — Yes, I did.", es: "¿Terminaste tu tarea de inglés? — Sí, sí la terminé." },
              { en: "He didn't go to the party because he was busy.", es: "Él no fue a la fiesta porque estaba ocupado." },
              { en: "Did they arrive on time? — No, they didn't.", es: "¿Ellos llegaron a tiempo? — No, no llegaron a tiempo." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Choose the correct negative sentence:",
                opciones: ["She didn't went there.", "She didn't go there.", "She don't went there."],
                correcta: 1,
                porqueError: "Después de 'didn't' se usa la forma base ('go'), no 'went'."
              },
              {
                pregunta: "___ you understand the explanation?",
                opciones: ["Do", "Did", "Were"],
                correcta: 1,
                porqueError: "Para preguntar sobre una acción pasada con verbo principal se usa 'Did'."
              },
              {
                pregunta: "Negative short answer to 'Did they visit the museum?':",
                opciones: ["No, they didn't.", "No, they don't.", "No, they weren't."],
                correcta: 0,
                porqueError: "Las preguntas con 'Did they...' se responden en negativo con 'No, they didn't.'."
              },
              {
                pregunta: "We ___ play soccer yesterday because it rained.",
                opciones: ["didn't", "weren't", "don't"],
                correcta: 0,
                porqueError: "Para negar una acción pasada con 'play' se usa 'didn't'."
              },
              {
                pregunta: "Which sentence contains a grammar error?",
                opciones: ["Did he buy a new phone?", "He didn't bought a new phone.", "He didn't buy a new phone."],
                correcta: 1,
                porqueError: "Con 'didn't' corresponde la forma base 'buy', no 'bought'."
              }
            ]),
            resumenUnidad:
              "You formed past negatives and questions with did and didn't while keeping main verbs in base form.",
            puntosClave: [
              "Did and didn't work with all subjects.",
              "Use the base verb after did or didn't.",
              "Answer briefly with Yes/No + subject + did/didn't."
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
            titulo: "Past Continuous — Was/Were + Verb-ing",
            resumenCorto: "Actions in progress at a past moment and -ing spelling adjustments.",
            subcontenidos: [
              "Affirmative: I/he/she/it + was + verb-ing | you/we/they + were + verb-ing",
              "Negative & question: wasn't/weren't + verb-ing | Was/Were + subject + verb-ing?",
              "-ing spelling: drop final -e (write -> writing), double CVC (run -> running)"
            ],
            explicacion:
              "El Pasado Continuo expresa una acción que estaba en desarrollo en un momento específico del pasado.\n\n" +
              "• Combina 'was' o 'were' con el verbo en '-ing'. Si el verbo termina en '-e' simple se elimina ('write -> writing'); si es corto CVC se duplica la consonante final ('run -> running').",
            tablas: [
              {
                titulo: "Past Continuous Structure & -ing Forms",
                encabezados: ["Pattern / Rule", "Base Verb", "Past Continuous Form"],
                filas: [
                  ["Singular (was + -ing)", "study", "was studying"],
                  ["Plural (were + -ing)", "listen", "were listening"],
                  ["Drop final -e + -ing", "write / make", "writing / making"],
                  ["CVC double + -ing", "run / sit", "running / sitting"]
                ]
              }
            ],
            ejemplos: [
              { en: "At seven o'clock last night, I was doing my homework.", es: "A las siete en punto anoche, yo estaba haciendo mi tarea." },
              { en: "They were practicing for the presentation when I arrived.", es: "Ellos estaban practicando para la presentación cuando llegué." },
              { en: "He wasn't sleeping at midnight; he was reading.", es: "Él no estaba durmiendo a la medianoche; estaba leyendo." },
              { en: "What were you doing yesterday afternoon?", es: "¿Qué estabas haciendo ayer por la tarde?" }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "They ___ listening to the teacher.",
                opciones: ["was", "were", "are"],
                correcta: 1,
                porqueError: "'They' es plural y en pasado continuo lleva 'were' + 'listening'."
              },
              {
                pregunta: "-ing form of 'write':",
                opciones: ["writeing", "writing", "writting"],
                correcta: 1,
                porqueError: "Al terminar en 'e' simple ('write'), se quita la 'e' antes de '-ing' ('writing')."
              },
              {
                pregunta: "She ___ cooking dinner at eight p.m.",
                opciones: ["were", "was", "did"],
                correcta: 1,
                porqueError: "Para 'She' en pasado continuo se usa 'was' + 'cooking'."
              },
              {
                pregunta: "-ing form of 'run':",
                opciones: ["runing", "running", "runned"],
                correcta: 1,
                porqueError: "'Run' es corto (CVC) y duplica la 'n' ('running')."
              },
              {
                pregunta: "___ you studying when I called?",
                opciones: ["Was", "Were", "Did"],
                correcta: 1,
                porqueError: "Con 'you' en pasado continuo se pregunta con 'Were'."
              }
            ]),
            resumenUnidad:
              "You formed past continuous sentences with was/were + verb-ing for actions in progress in the past.",
            puntosClave: [
              "Use was with I/he/she/it and were with you/we/they + verb-ing.",
              "Drop final -e before -ing ('write -> writing').",
              "Double final consonants in short CVC verbs ('run -> running')."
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
            titulo: "Past Continuous vs. Past Simple with When & While",
            resumenCorto: "Background action in progress vs. shorter or interrupting past event.",
            subcontenidos: [
              "While + action in progress (was/were + -ing)",
              "When + interrupting or specific event (past simple)",
              "Combining tenses in past narratives"
            ],
            explicacion:
              "Al narrar sucesos en pasado, el Pasado Continuo muestra la acción en curso y el Pasado Simple señala un evento puntual.\n\n" +
              "• 'While' suele acompañar a la acción en desarrollo; 'when' suele vincularse con el evento que ocurre o interrumpe.",
            tablas: [
              {
                titulo: "Past Continuous vs. Past Simple",
                encabezados: ["Tense", "Role in Narrative", "Connector"],
                filas: [
                  ["Past Continuous", "Ongoing background action", "Often with while"],
                  ["Past Simple", "Completed or interrupting action", "Often with when"]
                ]
              }
            ],
            ejemplos: [
              { en: "I was walking to school when I saw my best friend.", es: "Estaba caminando a la escuela cuando vi a mi mejor amigo." },
              { en: "While we were studying, the lights went out.", es: "Mientras estábamos estudiando, se fue la luz." },
              { en: "She was taking notes when the teacher asked a question.", es: "Ella estaba tomando notas cuando la maestra hizo una pregunta." },
              { en: "While he was cooking, his brother set the table.", es: "Mientras él estaba cocinando, su hermano puso la mesa." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "I was doing my homework when the phone ___.",
                opciones: ["was ringing", "rang", "ring"],
                correcta: 1,
                porqueError: "El evento puntual que interrumpe la acción va en pasado simple ('rang')."
              },
              {
                pregunta: "While we ___ to school, we met Sofía.",
                opciones: ["were walking", "walk", "are walking"],
                correcta: 0,
                porqueError: "La acción prolongada en curso tras 'while' va en pasado continuo ('were walking')."
              },
              {
                pregunta: "Connector often used with an action in progress:",
                opciones: ["While", "Yesterday", "Ago"],
                correcta: 0,
                porqueError: "'While' ('mientras') suele introducir una acción en progreso."
              },
              {
                pregunta: "Choose the correct tense combination:",
                opciones: [
                  "She was sleeping when her alarm went off.",
                  "She slept when her alarm was going off.",
                  "She sleeping when her alarm go off."
                ],
                correcta: 0,
                porqueError: "La acción en curso es 'was sleeping' y el evento puntual es 'went off'."
              },
              {
                pregunta: "They were talking when the bell ___.",
                opciones: ["ringed", "rang", "was ring"],
                correcta: 1,
                porqueError: "El pasado simple irregular de 'ring' es 'rang'."
              }
            ]),
            resumenUnidad:
              "You contrasted past continuous and past simple with when and while to tell clear stories.",
            puntosClave: [
              "Past continuous sets ongoing actions; past simple marks events.",
              "While commonly pairs with continuous actions.",
              "When commonly introduces the event or moment."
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
            titulo: "Sharing Past Stories & Experiences",
            resumenCorto: "Structuring a past narrative with setting, events, interruptions, and reflection.",
            subcontenidos: [
              "Setting & states with was / were and time markers",
              "Main actions with regular and irregular past simple",
              "Ongoing context with when / while and closing reflection"
            ],
            explicacion:
              "Integra las estructuras del Semestre 3 para relatar una experiencia personal de forma ordenada.\n\n" +
              "• Establece el contexto ('was/were'), narra los hechos ('went', 'worked') y añade detalles en progreso ('was/were + -ing').",
            tablas: [
              {
                titulo: "Narrative Structure",
                encabezados: ["Stage", "Example"],
                filas: [
                  ["Setting", "Last month, we were at the lab."],
                  ["Action & Context", "While we were testing, the power went out."],
                  ["Closing", "It was a memorable experience."]
                ]
              }
            ],
            ejemplos: [
              { en: "Last semester, we were in a school project team and we worked very hard.", es: "El semestre pasado estuvimos en un equipo de proyecto escolar y trabajamos mucho." },
              { en: "While we were preparing the slides, our computer suddenly restarted.", es: "Mientras estábamos preparando las diapositivas, nuestra computadora se reinició de repente." },
              { en: "We didn't panic; we solved the problem together and got a great grade.", es: "No entramos en pánico; resolvimos el problema juntos y obtuvimos una gran calificación." },
              { en: "It was an experience we still share with our friends today.", es: "Fue una experiencia que todavía compartimos con nuestros amigos hoy en día." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Choose the sentence combining past continuous, past simple, and negative past:",
                opciones: [
                  "We were walking home when it started to rain, and we didn't have an umbrella.",
                  "We was walking home when it start to rain, and we didn't had an umbrella.",
                  "We walking home when it was start to rain, and we not have an umbrella."
                ],
                correcta: 0,
                porqueError: "Combina 'were walking' (continuo), 'started' (pasado simple) y 'didn't have' (negativo con verbo base)."
              },
              {
                pregunta: "Last year, I ___ to a new city and ___ many new people.",
                opciones: ["moved / met", "move / meet", "was move / meeting"],
                correcta: 0,
                porqueError: "'Last year' exige pasado simple: 'moved' (regular) y 'met' (irregular)."
              },
              {
                pregunta: "___ you enjoy the school trip last week? — Yes, I ___.",
                opciones: ["Did / did", "Do / do", "Were / was"],
                correcta: 0,
                porqueError: "Para preguntar y responder sobre una acción pasada se usa 'Did' y 'did'."
              },
              {
                pregunta: "The students ___ excited because the event ___ successful.",
                opciones: ["were / was", "was / were", "are / is"],
                correcta: 0,
                porqueError: "'The students' es plural ('were') y 'the event' es singular ('was') en pasado."
              },
              {
                pregunta: "Choose an appropriate closing sentence:",
                opciones: [
                  "That memory is still very special to me.",
                  "That memory are still very special to I.",
                  "That memory were still tomorrow."
                ],
                correcta: 0,
                porqueError: "Conecta la experiencia pasada con el presente de forma gramaticalmente correcta."
              }
            ]),
            resumenUnidad:
              "You integrated past To Be, time markers, past simple, and past continuous to share personal stories.",
            puntosClave: [
              "Use was/were for past states and locations.",
              "Distinguish regular (-ed) and irregular past verbs.",
              "Combine past continuous and past simple for clear storytelling."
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
