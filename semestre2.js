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

  window.KluandSemestre2 = {
    titulo: "Semestre 2 · Inglés II — These Are a Few of My Favorite Things",

    propositos: [
      {
        id: "s2_p1",
        num: 1,
        icono: "📍",
        titulo: "Preposiciones de lugar y existencia (There is / There are)",
        descripcion: "Describe lugares, espacios escolares y objetos presentes usando 'there is', 'there are' y preposiciones espaciales.",
        contenidos: [
          {
            id: "s2_p1_c1",
            titulo: "There Is / There Are & Prepositions of Place",
            resumenCorto: "Singular and plural existence, negative/interrogative forms, and location prepositions.",
            subcontenidos: [
              "There is (singular) / There are (plural) in affirmative, negative & question",
              "Prepositions: in, on, under, next to, behind, in front of, between",
              "Describing classroom, home, and community spaces"
            ],
            explicacion:
              "Para señalar la existencia o ubicación de algo en un lugar usamos 'there is' y 'there are'.\n\n" +
              "• 'There is' ('There's') acompaña sustantivos singulares o incontables; 'There are' acompaña sustantivos plurales.\n" +
              "• Las preposiciones precisan dónde se encuentra un objeto o persona ('in' dentro, 'on' sobre superficie, 'under' debajo, 'between' entre dos).",
            tablas: [
              {
                titulo: "There Is / There Are Forms",
                encabezados: ["Number", "Affirmative", "Negative", "Question"],
                filas: [
                  ["Singular", "There is ('There's)", "There isn't", "Is there...?"],
                  ["Plural", "There are", "There aren't", "Are there...?"]
                ]
              }
            ],
            ejemplos: [
              { en: "There is a whiteboard in front of the students.", es: "Hay un pizarrón frente a los estudiantes." },
              { en: "There are many trees next to the school garden.", es: "Hay muchos árboles junto al jardín de la escuela." },
              { en: "Is there a library near here? — Yes, there is.", es: "¿Hay una biblioteca cerca de aquí? — Sí, sí hay." },
              { en: "My backpack is under the chair, between two books.", es: "Mi mochila está debajo de la silla, entre dos libros." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "___ many books on the teacher's desk.",
                opciones: ["There is", "There are", "Is there"],
                correcta: 1,
                porqueError: "'Many books' es plural, por lo que corresponde 'There are'."
              },
              {
                pregunta: "___ a clock on the classroom wall.",
                opciones: ["There are", "Are there", "There is"],
                correcta: 2,
                porqueError: "'A clock' es singular, por lo tanto se usa 'There is'."
              },
              {
                pregunta: "A lamp sits directly ___ the table surface.",
                opciones: ["under", "on", "behind"],
                correcta: 1,
                porqueError: "'On' indica estar sobre una superficie; 'under' es debajo y 'behind' es detrás."
              },
              {
                pregunta: "___ a cafeteria near the main gate?",
                opciones: ["There is", "Is there", "Are there"],
                correcta: 1,
                porqueError: "En preguntas singulares con 'there is' se invierte a 'Is there...?'. "
              },
              {
                pregunta: "The student sits ___ Ana and Luis.",
                opciones: ["between", "in", "under"],
                correcta: 0,
                porqueError: "'Between' significa 'entre' dos personas o cosas."
              }
            ]),
            resumenUnidad:
              "You expressed existence with 'there is' and 'there are' and located items using place prepositions.",
            puntosClave: [
              "Use 'There is' for singular and 'There are' for plural.",
              "Invert to 'Is there...?' or 'Are there...?' for questions.",
              "Distinguish 'in', 'on', 'under', 'next to', and 'between'."
            ]
          }
        ]
      },
      {
        id: "s2_p2",
        num: 2,
        icono: "🔄",
        titulo: "Presente simple: hábitos y rutinas (afirmativo)",
        descripcion: "Describe actividades habituales, rutinas diarias y hechos generales aplicando la regla de tercera persona.",
        contenidos: [
          {
            id: "s2_p2_c1",
            titulo: "Simple Present — Affirmative & Third-Person Endings",
            resumenCorto: "Base verbs with I/you/we/they and -s / -es / -ies endings with he/she/it.",
            subcontenidos: [
              "I, You, We, They + base verb (study, play, work)",
              "He, She, It + verb with -s, -es, or -ies (studies, watches, goes)",
              "Daily routines and general facts"
            ],
            explicacion:
              "El Presente Simple expresa hábitos, rutinas y verdades generales.\n\n" +
              "• Con 'I', 'you', 'we' y 'they' el verbo va en forma base.\n" +
              "• Con 'he', 'she' e 'it' se agrega '-s', '-es' (tras -o, -ch, -sh, -ss, -x) o '-ies' (consonante + 'y').",
            tablas: [
              {
                titulo: "Third-Person Singular Rules (He / She / It)",
                encabezados: ["Rule", "Base Verb", "He / She / It"],
                filas: [
                  ["General (+ -s)", "play / read", "plays / reads"],
                  ["Ends in -o, -ch, -sh, -x, -ss (+ -es)", "go / watch / brush", "goes / watches / brushes"],
                  ["Consonant + y -> -ies", "study / try", "studies / tries"]
                ]
              }
            ],
            ejemplos: [
              { en: "I wake up at six o'clock on weekdays.", es: "Me despierto a las seis en punto entre semana." },
              { en: "Andrea studies English and programming at CETIs 37.", es: "Andrea estudia inglés y programación en el CETIs 37." },
              { en: "He watches movies in English with subtitles.", es: "Él ve películas en inglés con subtítulos." },
              { en: "We play soccer every Friday afternoon.", es: "Nosotros jugamos fútbol cada viernes por la tarde." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "My brother ___ video games after homework.",
                opciones: ["play", "plays", "playes"],
                correcta: 1,
                porqueError: "'My brother' es tercera persona singular y 'play' tiene vocal antes de 'y', por lo que solo añade '-s'."
              },
              {
                pregunta: "She ___ her teeth before going to bed.",
                opciones: ["brush", "brushs", "brushes"],
                correcta: 2,
                porqueError: "Los verbos terminados en -sh añaden '-es' en tercera persona singular ('brushes')."
              },
              {
                pregunta: "We ___ to school by bus every morning.",
                opciones: ["goes", "go", "gos"],
                correcta: 1,
                porqueError: "Con 'We' el verbo va en forma base sin '-s' ('go')."
              },
              {
                pregunta: "Third-person form of 'study' with 'she':",
                opciones: ["studys", "studyes", "studies"],
                correcta: 2,
                porqueError: "Consonante + 'y' cambia a '-ies' ('studies')."
              },
              {
                pregunta: "Choose the correct simple present sentence:",
                opciones: ["They likes music.", "He listens to music.", "I listens to music."],
                correcta: 1,
                porqueError: "'He' lleva 'listens'; 'They' e 'I' llevan el verbo base sin '-s'."
              }
            ]),
            resumenUnidad:
              "You used affirmative Simple Present for routines and applied -s, -es, and -ies rules with he, she, and it.",
            puntosClave: [
              "Only he, she, and it add -s / -es / -ies in affirmative sentences.",
              "Add -es after -o, -ch, -sh, -x, and -ss.",
              "Change consonant + y to -ies."
            ]
          }
        ]
      },
      {
        id: "s2_p3",
        num: 3,
        icono: "🚫",
        titulo: "Presente simple: negativo, preguntas y respuestas cortas",
        descripcion: "Usa los auxiliares 'do / don't' y 'does / doesn't' manteniendo el verbo principal en forma base.",
        contenidos: [
          {
            id: "s2_p3_c1",
            titulo: "Simple Present — Do / Don't & Does / Doesn't",
            resumenCorto: "Auxiliary particles in negatives and questions keeping the main verb in base form.",
            subcontenidos: [
              "Negative particles: don't / doesn't + base verb",
              "Question particles: Do / Does + subject + base verb + ?",
              "Base verb rule after does / doesn't"
            ],
            explicacion:
              "En Presente Simple usamos 'do / don't' con 'I, you, we, they' y 'does / doesn't' con 'he, she, it'.\n\n" +
              "• Cuando aparece 'does' o 'doesn't', el verbo principal NO lleva '-s' porque el auxiliar ya marca la tercera persona.",
            tablas: [
              {
                titulo: "Do / Does Structure",
                encabezados: ["Subject Group", "Negative", "Question", "Short Answer"],
                filas: [
                  ["I / You / We / They", "don't + base verb", "Do + subj + base verb?", "Yes, I do. / No, I don't."],
                  ["He / She / It", "doesn't + base verb", "Does + subj + base verb?", "Yes, she does. / No, she doesn't."]
                ]
              }
            ],
            ejemplos: [
              { en: "I don't drink coffee at night.", es: "No tomo café por la noche." },
              { en: "He doesn't like spicy food.", es: "A él no le gusta la comida picante." },
              { en: "Do you speak English? — Yes, I do.", es: "¿Hablas inglés? — Sí, sí hablo." },
              { en: "Does she live near CETIs 37? — No, she doesn't.", es: "¿Ella vive cerca del CETIs 37? — No, no vive ahí." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "She ___ play the guitar.",
                opciones: ["don't", "doesn't", "isn't"],
                correcta: 1,
                porqueError: "Con 'She' en presente simple negativo se usa 'doesn't' + verbo base."
              },
              {
                pregunta: "Choose the correct negative sentence:",
                opciones: ["He doesn't works here.", "He doesn't work here.", "He don't work here."],
                correcta: 1,
                porqueError: "Después de 'doesn't' el verbo va en forma base ('work'), sin '-s'."
              },
              {
                pregunta: "___ they study on Saturdays?",
                opciones: ["Does", "Do", "Are"],
                correcta: 1,
                porqueError: "Con el sujeto plural 'they' y el verbo 'study' se usa 'Do'."
              },
              {
                pregunta: "Negative short answer to 'Does he cook?':",
                opciones: ["No, he don't.", "No, he doesn't.", "No, he isn't."],
                correcta: 1,
                porqueError: "Las preguntas con 'Does he...' se responden en negativo con 'No, he doesn't.'."
              },
              {
                pregunta: "We ___ go to school on Sundays.",
                opciones: ["doesn't", "aren't", "don't"],
                correcta: 2,
                porqueError: "Con 'We' en presente simple negativo se usa 'don't'."
              }
            ]),
            resumenUnidad:
              "You formed negatives with don't/doesn't, asked questions with do/does, and kept main verbs in base form.",
            puntosClave: [
              "Use don't / Do with I, you, we, they.",
              "Use doesn't / Does with he, she, it.",
              "Keep the main verb without -s after does or doesn't."
            ]
          }
        ]
      },
      {
        id: "s2_p4",
        num: 4,
        icono: "📊",
        titulo: "Adverbios de frecuencia y rutinas",
        descripcion: "Indica con qué frecuencia realizas acciones usando always, usually, sometimes, rarely y never.",
        contenidos: [
          {
            id: "s2_p4_c1",
            titulo: "Adverbs of Frequency & Word Order",
            resumenCorto: "Frequency scale and placement before main verbs or after To Be.",
            subcontenidos: [
              "Scale: always, usually, often, sometimes, rarely, never",
              "Position: before main verbs vs. after am/is/are",
              "Avoiding double negation with never"
            ],
            explicacion:
              "Los adverbios de frecuencia indican qué tan seguido ocurre una acción.\n\n" +
              "• Van antes de los verbos principales ('I always study') y después del verbo 'to be' ('She is never late').\n" +
              "• 'Never' ya es negativo; no se acompaña de 'don't' o 'doesn't'.",
            tablas: [
              {
                titulo: "Adverb Placement",
                encabezados: ["Verb Type", "Position", "Example"],
                filas: [
                  ["Main verb", "Before the verb", "I usually walk to school."],
                  ["Verb To Be", "After am / is / are", "He is always on time."]
                ]
              }
            ],
            ejemplos: [
              { en: "I always check my messages before class.", es: "Siempre reviso mis mensajes antes de clase." },
              { en: "She is never late for her morning sessions.", es: "Ella nunca llega tarde a sus sesiones de la mañana." },
              { en: "We sometimes have lunch together in the courtyard.", es: "A veces comemos juntos en el patio." },
              { en: "He usually listens to podcasts on the bus.", es: "Él usualmente escucha pódcasts en el camión." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Correct word order with a main verb:",
                opciones: ["I always drink water.", "I drink always water.", "Always I drink water."],
                correcta: 0,
                porqueError: "Ante un verbo principal como 'drink', el adverbio va antes ('I always drink')."
              },
              {
                pregunta: "Correct word order with To Be:",
                opciones: ["She always is tired.", "She is always tired.", "Is she always tired."],
                correcta: 1,
                porqueError: "Con el verbo 'to be' ('is'), el adverbio va después ('is always')."
              },
              {
                pregunta: "Correct sentence without double negation:",
                opciones: ["I don't never eat meat.", "I never eat meat.", "I don't never not eat meat."],
                correcta: 1,
                porqueError: "'Never' ya expresa negación por sí solo; no se combina con 'don't'."
              },
              {
                pregunta: "Adverb closest to 0% frequency:",
                opciones: ["always", "usually", "never"],
                correcta: 2,
                porqueError: "'Never' significa 'nunca' (0%); 'always' es 'siempre' (100%)."
              },
              {
                pregunta: "They ___ go to the cinema on weekends.",
                opciones: ["sometimes", "are sometimes", "sometimes are"],
                correcta: 0,
                porqueError: "Antes del verbo de acción 'go' va 'sometimes' ('They sometimes go')."
              }
            ]),
            resumenUnidad:
              "You used frequency adverbs accurately before main verbs and after the verb To Be.",
            puntosClave: [
              "Before main verbs, after To Be.",
              "Do not combine don't/doesn't with never.",
              "Know the order from always to never."
            ]
          }
        ]
      },
      {
        id: "s2_p5",
        num: 5,
        icono: "❤️",
        titulo: "Expresar gustos, preferencias y habilidades (Like / Love / Can)",
        descripcion: "Comunica lo que te gusta, prefieres o sabes hacer usando like, love, hate, prefer y can.",
        contenidos: [
          {
            id: "s2_p5_c1",
            titulo: "Like / Love / Prefer & Modal Can",
            resumenCorto: "Preference verbs and modal 'can / can't' for ability and possibility.",
            subcontenidos: [
              "Preferences: like, love, enjoy, prefer, don't like, hate",
              "Ability: can / can't + base verb (without 'to')",
              "Questions: Can + subject + base verb + ?"
            ],
            explicacion:
              "Para expresar gustos usamos verbos como 'like', 'love', 'prefer' o 'hate'; para expresar habilidad o posibilidad usamos 'can / can't'.\n\n" +
              "• 'Can' no cambia en tercera persona y va seguido de verbo base sin 'to' ('He can play', nunca 'He can to play').",
            tablas: [
              {
                titulo: "Can / Can't Patterns",
                encabezados: ["Form", "Pattern", "Example"],
                filas: [
                  ["Affirmative", "Subject + can + base verb", "She can swim well."],
                  ["Negative", "Subject + can't + base verb", "I can't drive yet."],
                  ["Question", "Can + Subject + base verb + ?", "Can you play chess?"]
                ]
              }
            ],
            ejemplos: [
              { en: "I love listening to rock and pop music.", es: "Me encanta escuchar música rock y pop." },
              { en: "My favorite hobby is drawing digital art.", es: "Mi pasatiempo favorito es dibujar arte digital." },
              { en: "Can you play a musical instrument? — Yes, I can.", es: "¿Sabes tocar algún instrumento musical? — Sí, sí sé." },
              { en: "He can't drive a car yet, but he can ride a bike.", es: "Él todavía no sabe manejar un auto, pero sabe andar en bicicleta." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Choose the correct sentence with 'can':",
                opciones: ["She can to sing well.", "She can sings well.", "She can sing well."],
                correcta: 2,
                porqueError: "Después de 'can' el verbo va en forma base sin 'to' y sin '-s'."
              },
              {
                pregunta: "I ___ chocolate; it is my favorite sweet.",
                opciones: ["hate", "love", "can't"],
                correcta: 1,
                porqueError: "Si es tu dulce favorito, el verbo adecuado es 'love'."
              },
              {
                pregunta: "Ability question with 'can':",
                opciones: ["Do you can swim?", "Can you swim?", "You can swim?"],
                correcta: 1,
                porqueError: "Con 'can' se pregunta invirtiendo el orden ('Can you...?'), sin usar 'do'."
              },
              {
                pregunta: "Contraction of 'cannot':",
                opciones: ["can't", "cann't", "don't can"],
                correcta: 0,
                porqueError: "La contracción estándar de 'cannot' es 'can't'."
              },
              {
                pregunta: "My friends ___ playing basketball.",
                opciones: ["likes", "like", "can to like"],
                correcta: 1,
                porqueError: "'My friends' es plural y lleva 'like' sin '-s'."
              }
            ]),
            resumenUnidad:
              "You expressed likes and preferences and used can / can't to talk about abilities.",
            puntosClave: [
              "Can does not change with third person and takes no 'to' before the verb.",
              "Ask questions with Can + subject + base verb.",
              "Use like, love, enjoy, and prefer for favorites."
            ]
          }
        ]
      },
      {
        id: "s2_p6",
        num: 6,
        icono: "🛒",
        titulo: "Sustantivos contables e incontables y cuantificadores",
        descripcion: "Distingue entre sustantivos contables e incontables y usa some, any, much, many y a lot of.",
        contenidos: [
          {
            id: "s2_p6_c1",
            titulo: "Countable vs. Uncountable Nouns & Quantifiers",
            resumenCorto: "Countable units vs. uncountable substances/concepts with some, any, much, and many.",
            subcontenidos: [
              "Countable nouns: apples, tacos, books (singular & plural)",
              "Uncountable nouns: water, milk, rice, money, homework",
              "Some (affirmative), any (negatives/questions), many (countable), much (uncountable)"
            ],
            explicacion:
              "Distingue entre sustantivos contables (se cuentan por unidades y tienen plural) e incontables (no tienen plural con '-s' ni 'a/an').\n\n" +
              "• 'Many' se usa con contables plurales y 'much' con incontables.\n" +
              "• 'Some' suele ir en afirmativas; 'any' suele ir en negativas y preguntas.",
            tablas: [
              {
                titulo: "Countable vs. Uncountable Guide",
                encabezados: ["Feature", "Countable", "Uncountable"],
                filas: [
                  ["Examples", "apples, books, chairs", "water, milk, homework, time"],
                  ["How many / How much", "How many apples?", "How much water?"],
                  ["Affirmative / Negative", "some apples / not any apples", "some water / not any water"]
                ]
              }
            ],
            ejemplos: [
              { en: "There are some apples and bananas in the basket.", es: "Hay algunas manzanas y plátanos en la canasta." },
              { en: "We don't have any milk left in the fridge.", es: "No nos queda nada de leche en el refrigerador." },
              { en: "How many classes do you have today?", es: "¿Cuántas clases tienes hoy?" },
              { en: "How much water do you drink every day?", es: "¿Cuánta agua bebes cada día?" }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Which word is an uncountable noun?",
                opciones: ["apple", "water", "pencil"],
                correcta: 1,
                porqueError: "'Water' es incontable; 'apple' y 'pencil' se cuentan por unidades."
              },
              {
                pregunta: "How ___ books are there?",
                opciones: ["much", "many", "some"],
                correcta: 1,
                porqueError: "'Books' es plural contable, por lo que corresponde 'How many'."
              },
              {
                pregunta: "I don't have ___ homework today.",
                opciones: ["some", "any", "a"],
                correcta: 1,
                porqueError: "En oraciones negativas se usa 'any' ('homework' es incontable y no lleva 'a')."
              },
              {
                pregunta: "She bought ___ oranges at the market.",
                opciones: ["any", "much", "some"],
                correcta: 2,
                porqueError: "En oraciones afirmativas con plurales se usa 'some'."
              },
              {
                pregunta: "How ___ time do we have for the activity?",
                opciones: ["many", "much", "few"],
                correcta: 1,
                porqueError: "'Time' es incontable y lleva 'How much'."
              }
            ]),
            resumenUnidad:
              "You distinguished countable and uncountable nouns and applied some, any, many, and much.",
            puntosClave: [
              "Many for countable plurals; much for uncountables.",
              "Some in affirmative statements; any in negatives and questions.",
              "Uncountable nouns like water, milk, and homework do not take plural -s."
            ]
          }
        ]
      },
      {
        id: "s2_p7",
        num: 7,
        icono: "💬",
        titulo: "Preguntas con Wh- y expresiones cotidianas",
        descripcion: "Formula preguntas abiertas con Who, What, Where, When, Why y How para obtener información.",
        contenidos: [
          {
            id: "s2_p7_c1",
            titulo: "Wh- Question Words & Word Order",
            resumenCorto: "Meanings of Who, What, Where, When, Why, and How with auxiliary/To Be inversion.",
            subcontenidos: [
              "Who (person), What (thing/choice), Where (place), When (time)",
              "Why (reason -> because), How (manner / degree)",
              "Word order: Wh- + do/does/am/is/are + subject + verb"
            ],
            explicacion:
              "Las preguntas con 'Wh-' solicitan información concreta y van al inicio de la oración.\n\n" +
              "• Mantén el orden 'Wh- word + auxiliar o verbo To Be + sujeto + verbo base'.",
            tablas: [
              {
                titulo: "Wh- Question Words",
                encabezados: ["Wh- Word", "Asks About", "Example"],
                filas: [
                  ["Who", "Person", "Who is your partner?"],
                  ["What", "Thing / idea", "What do you like?"],
                  ["Where", "Place", "Where do you study?"],
                  ["When", "Time / date", "When is the quiz?"],
                  ["Why / How", "Reason / manner", "Why do you practice? / How do you say this?"]
                ]
              }
            ],
            ejemplos: [
              { en: "Where do you live? — I live in Mexico City.", es: "¿Dónde vives? — Vivo en la Ciudad de México." },
              { en: "When is your favorite holiday? — It is in November.", es: "¿Cuándo es tu festividad favorita? — Es en noviembre." },
              { en: "Why do you study English? — Because I want to travel.", es: "¿Por qué estudias inglés? — Porque quiero viajar." },
              { en: "Who is your best friend at CETIs 37?", es: "¿Quién es tu mejor amigo o amiga en el CETIs 37?" }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Question word for a PLACE:",
                opciones: ["When", "Where", "Who"],
                correcta: 1,
                porqueError: "'Where' pregunta por lugar ('dónde'); 'When' es tiempo y 'Who' es persona."
              },
              {
                pregunta: "Question word for a REASON:",
                opciones: ["Why", "What", "How"],
                correcta: 0,
                porqueError: "'Why' pregunta por motivo o causa ('por qué')."
              },
              {
                pregunta: "Choose the well-formed question:",
                opciones: ["What time does the movie start?", "What time starts the movie?", "What time do the movie starts?"],
                correcta: 0,
                porqueError: "Usa el auxiliar 'does' con 'the movie' (singular) y el verbo base 'start'."
              },
              {
                pregunta: "Question for a PERSON:",
                opciones: ["Where is she?", "Who is she?", "When is she?"],
                correcta: 1,
                porqueError: "'Who' pregunta por personas ('quién')."
              },
              {
                pregunta: "___ do you go to the gym? — Twice a week.",
                opciones: ["How often", "Who", "Where"],
                correcta: 0,
                porqueError: "'Twice a week' indica frecuencia, por lo que corresponde 'How often'."
              }
            ]),
            resumenUnidad:
              "You formed Wh- questions with Who, What, Where, When, Why, and How using proper word order.",
            puntosClave: [
              "Where = place; When = time; Who = person; Why = reason.",
              "Place Wh- first, followed by auxiliary or To Be.",
              "Answer Why questions with a reason (often with because)."
            ]
          }
        ]
      },
      {
        id: "s2_p8",
        num: 8,
        icono: "🌟",
        titulo: "Mis cosas favoritas y rutina diaria (Proyecto integrador)",
        descripcion: "Integra lugares, rutinas, frecuencia, gustos, habilidades y preguntas en un perfil de tus favoritos.",
        contenidos: [
          {
            id: "s2_p8_c1",
            titulo: "Favorite Things & Daily Routine Integration",
            resumenCorto: "Combining spaces, simple present routines, frequency, likes, and can in one profile.",
            subcontenidos: [
              "Spaces & existence with there is / there are and prepositions",
              "Routines & frequency with simple present and adverbs",
              "Favorites & abilities with like / love and can"
            ],
            explicacion:
              "Integra los temas del Semestre 2 para describir tus espacios, rutinas y cosas favoritas.\n\n" +
              "• Combina 'there is/are', frecuencia, preferencias y habilidades con concordancia correcta.",
            tablas: [
              {
                titulo: "Integration Summary",
                encabezados: ["Topic", "Example Pattern"],
                filas: [
                  ["Spaces", "There is a desk next to the window."],
                  ["Routines", "I usually study in the afternoon."],
                  ["Likes & Ability", "I love music and I can play guitar."]
                ]
              }
            ],
            ejemplos: [
              { en: "In my room, there is a desk next to the window and a guitar on the wall.", es: "En mi cuarto hay un escritorio junto a la ventana y una guitarra en la pared." },
              { en: "I usually study in the afternoon and I never miss my English class.", es: "Usualmente estudio por la tarde y nunca falto a mi clase de inglés." },
              { en: "My favorite thing is listening to music while I do homework.", es: "Mi cosa favorita es escuchar música mientras hago la tarea." },
              { en: "I can play volleyball and I love spending time with my friends.", es: "Sé jugar voleibol y me encanta pasar tiempo con mis amigos." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Choose the sentence integrating routine, frequency, and ability:",
                opciones: [
                  "I always wake up early, I love music, and I can play the piano.",
                  "I always wakes up early, I loves music, and I can to play the piano.",
                  "I wake up always early, I don't never sleep late, and I can plays."
                ],
                correcta: 0,
                porqueError: "Mantiene el verbo base con 'I', coloca 'always' antes del verbo y usa 'can play' sin 'to'."
              },
              {
                pregunta: "There ___ two posters on my wall and there ___ a lamp on my desk.",
                opciones: ["are / is", "is / are", "are / are"],
                correcta: 0,
                porqueError: "'Two posters' es plural ('are') y 'a lamp' es singular ('is')."
              },
              {
                pregunta: "My sister ___ coffee, so she always drinks tea.",
                opciones: ["doesn't like", "don't like", "isn't like"],
                correcta: 0,
                porqueError: "'My sister' es tercera persona singular y lleva 'doesn't like'."
              },
              {
                pregunta: "How ___ books do you read every month?",
                opciones: ["many", "much", "some"],
                correcta: 0,
                porqueError: "'Books' es plural contable y lleva 'many'."
              },
              {
                pregunta: "Choose the natural statement about a favorite hobby:",
                opciones: ["My favorite hobby is cooking pasta with my family.", "My favorite hobby are cook pasta.", "My favorite hobby can to cook."],
                correcta: 0,
                porqueError: "Usa 'is' con el sujeto singular 'My favorite hobby' y una estructura natural."
              }
            ]),
            resumenUnidad:
              "You integrated spaces, routines, frequency, likes, and abilities to describe your favorite things and daily life.",
            puntosClave: [
              "Use there is / there are to describe spaces.",
              "Keep third-person rules in simple present and base verbs after can or doesn't.",
              "Use frequency adverbs for clarity."
            ]
          }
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
