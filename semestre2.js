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
          pregunta: `[Repaso ${vuelta + 1} · ${temaEtiqueta}] ${base.pregunta}`,
          opciones: [...base.opciones],
          correcta: base.correcta,
          porqueError: `${base.porqueError} (Refuerzo de regla: ${base.opciones[base.correcta]}).`
        });
      }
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
            titulo: "There is / There are y preposiciones de lugar",
            resumenCorto: "Existencia en singular y plural, formas negativas/interrogativas y ubicación espacial.",
            subcontenidos: [
              "There is (singular) / There are (plural) en afirmativo, negativo y pregunta",
              "Preposiciones: in, on, under, next to, behind, in front of, between",
              "Descripción de tu salón, casa o comunidad"
            ],
            explicacion:
              "Para indicar que algo existe o se encuentra en un lugar usamos 'there is' y 'there are':\n\n" +
              "• Usa 'There is' ('There's') con sustantivos singulares o incontables ('There is a computer on the desk').\n" +
              "• Usa 'There are' con sustantivos plurales ('There are thirty students in the room').\n" +
              "• En negativo: 'There isn't' / 'There aren't'. En pregunta: 'Is there...?' / 'Are there...?'.\n" +
              "• Las preposiciones ubican los objetos: 'in' (dentro de), 'on' (sobre/en superficie), 'under' (debajo de), 'next to' (junto a), 'between' (entre dos).",
            ejemplos: [
              { en: "There is a whiteboard in front of the students.", es: "Hay un pizarrón frente a los estudiantes." },
              { en: "There are many trees next to the school garden.", es: "Hay muchos árboles junto al jardín de la escuela." },
              { en: "Is there a library near here? — Yes, there is.", es: "¿Hay una biblioteca cerca de aquí? — Sí, sí hay." },
              { en: "My backpack is under the chair, between two books.", es: "Mi mochila está debajo de la silla, entre dos libros." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Completa: '___ many books on the teacher's desk.'",
                opciones: ["There is", "There are", "Is there"],
                correcta: 1,
                porqueError: "'Many books' es plural, por lo que corresponde 'There are'."
              },
              {
                pregunta: "Completa: '___ a clock on the classroom wall.'",
                opciones: ["There are", "Are there", "There is"],
                correcta: 2,
                porqueError: "'A clock' es singular, por lo tanto se usa 'There is'."
              },
              {
                pregunta: "Si una lámpara está encima de la mesa tocando la superficie, ¿qué preposición usas?",
                opciones: ["under", "on", "behind"],
                correcta: 1,
                porqueError: "'On' indica que algo está sobre una superficie; 'under' es debajo y 'behind' es detrás."
              },
              {
                pregunta: "Elige la pregunta correcta para preguntar por la existencia de una cafetería:",
                opciones: ["There is a cafeteria here?", "Is there a cafeteria here?", "Are there a cafeteria here?"],
                correcta: 1,
                porqueError: "En preguntas singulares con 'there is' se invierte el orden a 'Is there...?'."
              },
              {
                pregunta: "Completa: 'The student sits ___ Ana and Luis.'",
                opciones: ["between", "in", "under"],
                correcta: 0,
                porqueError: "'Between' significa 'entre' dos personas o cosas."
              }
            ], "There is/are y lugar"),
            resumenUnidad:
              "Aprendiste a expresar existencia con 'there is' y 'there are' y a ubicar personas y objetos con preposiciones de lugar.",
            puntosClave: [
              "'There is' para singular; 'There are' para plural.",
              "Invierte a 'Is there...?' o 'Are there...?' para preguntar.",
              "Distingue 'in' (dentro), 'on' (sobre), 'under' (debajo) y 'between' (entre)."
            ]
          }
        ]
      },
      {
        id: "s2_p2",
        num: 2,
        icono: "🔄",
        titulo: "Presente simple: hábitos y rutinas (afirmativo)",
        descripcion: "Describe actividades habituales, rutinas diarias y hechos generales aplicando la regla de la tercera persona.",
        contenidos: [
          {
            id: "s2_p2_c1",
            titulo: "Estructura afirmativa y regla de -s / -es / -ies",
            resumenCorto: "Verbos base con I/you/we/they y terminaciones de tercera persona con he/she/it.",
            subcontenidos: [
              "I, You, We, They + verbo en forma base (study, play, work)",
              "He, She, It + verbo con -s, -es o -ies (studies, watches, goes)",
              "Rutinas escolares y personales cotidianas"
            ],
            explicacion:
              "El Presente Simple expresa hábitos, rutinas y verdades generales:\n\n" +
              "• Con 'I', 'you', 'we' y 'they' el verbo va en su forma base ('I study every day').\n" +
              "• Con 'he', 'she' e 'it' agregas '-s' a la mayoría de los verbos ('she reads').\n" +
              "• Si el verbo termina en -o, -ch, -sh, -ss, -x agregas '-es' ('goes', 'watches').\n" +
              "• Si termina en consonante + 'y', cambias la 'y' por '-ies' ('study -> studies').",
            ejemplos: [
              { en: "I wake up at six o'clock on weekdays.", es: "Me despierto a las seis en punto entre semana." },
              { en: "Andrea studies English and programming at CETIs 37.", es: "Andrea estudia inglés y programación en el CETIs 37." },
              { en: "He watches movies in English with subtitles.", es: "Él ve películas en inglés con subtítulos." },
              { en: "We play soccer every Friday afternoon.", es: "Nosotros jugamos fútbol cada viernes por la tarde." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Completa: 'My brother ___ video games after homework.'",
                opciones: ["play", "plays", "playes"],
                correcta: 1,
                porqueError: "'My brother' es tercera persona singular (he) y 'play' lleva vocal antes de 'y', por lo que solo agrega '-s' ('plays')."
              },
              {
                pregunta: "Completa: 'She ___ her teeth before going to bed.'",
                opciones: ["brush", "brushs", "brushes"],
                correcta: 2,
                porqueError: "Los verbos terminados en -sh forman la tercera persona singular agregando '-es' ('brushes')."
              },
              {
                pregunta: "Completa: 'We ___ to school by bus every morning.'",
                opciones: ["goes", "go", "gos"],
                correcta: 1,
                porqueError: "Con 'We' (nosotros) el verbo permanece en forma base sin '-s' ('go')."
              },
              {
                pregunta: "¿Cuál es la forma correcta de 'study' con 'she'?",
                opciones: ["studys", "studyes", "studies"],
                correcta: 2,
                porqueError: "Consonante ('d') + 'y' cambia a '-ies' en tercera persona singular ('studies')."
              },
              {
                pregunta: "Elige la oración correcta en presente simple:",
                opciones: ["They likes music.", "He listens to music.", "I listens to music."],
                correcta: 1,
                porqueError: "'He' lleva 'listens'; 'They' e 'I' llevan el verbo base sin '-s'."
              }
            ], "Presente simple afirmativo"),
            resumenUnidad:
              "Dominaste el Presente Simple afirmativo para hablar de rutinas y aplicaste correctamente '-s', '-es' y '-ies' con 'he', 'she' e 'it'.",
            puntosClave: [
              "Solo 'he', 'she', 'it' (y singulares equivalentes) agregan '-s / -es / -ies' en afirmativo.",
              "Terminaciones en -ch, -sh, -x, -o, -ss agregan '-es'.",
              "Consonante + 'y' se transforma en '-ies'."
            ]
          }
        ]
      },
      {
        id: "s2_p3",
        num: 3,
        icono: "🚫",
        titulo: "Presente simple: negativo, preguntas y respuestas cortas",
        descripcion: "Usa los auxiliares 'do / don't' y 'does / doesn't' sin alterar el verbo principal.",
        contenidos: [
          {
            id: "s2_p3_c1",
            titulo: "Don't / Doesn't y preguntas con Do / Does",
            resumenCorto: "Uso de auxiliares en negativo e interrogativo manteniendo el verbo base.",
            subcontenidos: [
              "Negativos: don't (I/you/we/they) y doesn't (he/she/it)",
              "Preguntas: Do + sujeto + verbo base? / Does + sujeto + verbo base?",
              "Regla de oro: al usar 'does' o 'doesn't', el verbo NO lleva '-s'"
            ],
            explicacion:
              "Para negar o preguntar en Presente Simple usamos los auxiliares 'do' y 'does':\n\n" +
              "• Con 'I', 'you', 'we', 'they': negativo 'don't' + verbo base; pregunta 'Do + sujeto + verbo base?'.\n" +
              "• Con 'he', 'she', 'it': negativo 'doesn't' + verbo base; pregunta 'Does + sujeto + verbo base?'.\n" +
              "• Importante: cuando ya aparece 'does' o 'doesn't', la '-s' ya está en el auxiliar, así que el verbo principal va en forma base ('She doesn't eat meat', nunca 'doesn't eats').",
            ejemplos: [
              { en: "I don't drink coffee at night.", es: "No tomo café por la noche." },
              { en: "He doesn't like spicy food.", es: "A él no le gusta la comida picante." },
              { en: "Do you speak English? — Yes, I do.", es: "¿Hablas inglés? — Sí, sí hablo." },
              { en: "Does she live near CETIs 37? — No, she doesn't.", es: "¿Ella vive cerca del CETIs 37? — No, no vive ahí." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Completa: 'She ___ play the guitar.'",
                opciones: ["don't", "doesn't", "isn't"],
                correcta: 1,
                porqueError: "Con 'She' en presente simple negativo se utiliza 'doesn't' + verbo base."
              },
              {
                pregunta: "¿Cuál oración negativa está escrita correctamente?",
                opciones: ["He doesn't works here.", "He doesn't work here.", "He don't work here."],
                correcta: 1,
                porqueError: "Después de 'doesn't', el verbo principal va en forma base ('work'), sin '-s'."
              },
              {
                pregunta: "Completa la pregunta: '___ they study on Saturdays?'",
                opciones: ["Does", "Do", "Are"],
                correcta: 1,
                porqueError: "Con el pronombre plural 'they' y el verbo 'study' se usa el auxiliar 'Do'."
              },
              {
                pregunta: "¿Cuál es la respuesta corta negativa correcta para 'Does he cook?'?",
                opciones: ["No, he don't.", "No, he doesn't.", "No, he isn't."],
                correcta: 1,
                porqueError: "Las preguntas iniciadas con 'Does he...' se responden en negativo con 'No, he doesn't.'."
              },
              {
                pregunta: "Completa: 'We ___ go to school on Sundays.'",
                opciones: ["doesn't", "aren't", "don't"],
                correcta: 2,
                porqueError: "Con 'We' en presente simple negativo se usa 'don't'."
              }
            ], "Presente simple negativo/preguntas"),
            resumenUnidad:
              "Aprendiste a negar con 'don't / doesn't', formular preguntas con 'do / does' y mantener el verbo principal en su forma base.",
            puntosClave: [
              "Usa 'don't / Do' con I, you, we, they.",
              "Usa 'doesn't / Does' con he, she, it.",
              "Nunca pongas '-s' al verbo principal cuando uses 'does' o 'doesn't'."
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
            titulo: "Adverbios de frecuencia y su posición en la oración",
            resumenCorto: "Escala de frecuencia y ubicación antes del verbo principal o después de To Be.",
            subcontenidos: [
              "Escala: always (100%), usually, often, sometimes, rarely/seldom, never (0%)",
              "Posición: antes de verbos normales (I always study) y después de To Be (I am never late)",
              "Evitar doble negación con 'never'"
            ],
            explicacion:
              "Los adverbios de frecuencia indican qué tan seguido ocurre una acción:\n\n" +
              "• Orden aproximado: always (siempre) > usually (usualmente) > often (a menudo) > sometimes (a veces) > rarely (rara vez) > never (nunca).\n" +
              "• Van ANTES del verbo principal ('She usually arrives early').\n" +
              "• Van DESPUÉS del verbo 'to be' ('He is always helpful').\n" +
              "• 'Never' ya tiene sentido negativo; no uses 'don't' junto con 'never' ('I never eat fish', no 'I don't never').",
            ejemplos: [
              { en: "I always check my messages before class.", es: "Siempre reviso mis mensajes antes de clase." },
              { en: "She is never late for her morning sessions.", es: "Ella nunca llega tarde a sus sesiones de la mañana." },
              { en: "We sometimes have lunch together in the courtyard.", es: "A veces comemos juntos en el patio." },
              { en: "He usually listens to podcasts on the bus.", es: "Él usualmente escucha pódcasts en el camión." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "¿Dónde se ubica correctamente el adverbio de frecuencia con un verbo normal?",
                opciones: ["I always drink water.", "I drink always water.", "Always I drink water."],
                correcta: 0,
                porqueError: "Con verbos principales como 'drink', el adverbio de frecuencia va antes del verbo ('I always drink')."
              },
              {
                pregunta: "¿Cuál oración con el verbo 'to be' tiene el orden correcto?",
                opciones: ["She always is tired.", "She is always tired.", "Is she always tired."],
                correcta: 1,
                porqueError: "Con el verbo 'to be' ('is'), el adverbio de frecuencia va después del verbo ('is always')."
              },
              {
                pregunta: "¿Cuál oración evita correctamente la doble negación?",
                opciones: ["I don't never eat meat.", "I never eat meat.", "I don't never not eat meat."],
                correcta: 1,
                porqueError: "'Never' ya expresa negación por sí solo; no se combina con 'don't'."
              },
              {
                pregunta: "¿Qué adverbio indica una frecuencia cercana al 0%?",
                opciones: ["always", "usually", "never"],
                correcta: 2,
                porqueError: "'Never' significa 'nunca' (0%); 'always' es 'siempre' (100%)."
              },
              {
                pregunta: "Completa: 'They ___ go to the cinema on weekends.'",
                opciones: ["sometimes", "are sometimes", "sometimes are"],
                correcta: 0,
                porqueError: "Ante el verbo de acción 'go', 'sometimes' se coloca directamente antes ('They sometimes go')."
              }
            ], "Adverbios de frecuencia"),
            resumenUnidad:
              "Aprendiste a graduar la frecuencia de tus hábitos y a colocar correctamente los adverbios según el tipo de verbo.",
            puntosClave: [
              "Antes del verbo principal ('always study'), después de To Be ('am always').",
              "No combines 'don't/doesn't' con 'never'.",
              "Conoce la escala: always, usually, often, sometimes, rarely, never."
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
            titulo: "Like / Love / Hate / Prefer y verbo modal Can",
            resumenCorto: "Verbos de preferencia con sustantivos o -ing/infinitivo y 'can / can't' para habilidad.",
            subcontenidos: [
              "Gustos y preferencias: like, love, enjoy, prefer, don't like, hate",
              "Habilidad y posibilidad: can (poder/saber) / can't (no poder/no saber)",
              "Verbo base sin 'to' después de 'can': 'I can swim', no 'I can to swim'"
            ],
            explicacion:
              "Para hablar de tus cosas favoritas y de tus habilidades en inglés:\n\n" +
              "• Con 'like', 'love' o 'prefer' puedes mencionar un sustantivo ('I love music') o una acción ('I like reading / to read').\n" +
              "• El verbo modal 'can' expresa habilidad o posibilidad y NO cambia con tercera persona ('He can play', nunca 'He cans').\n" +
              "• Después de 'can' o 'can't' el verbo siguiente va en forma base SIN 'to' ('She can speak English').",
            ejemplos: [
              { en: "I love listening to rock and pop music.", es: "Me encanta escuchar música rock y pop." },
              { en: "My favorite hobby is drawing digital art.", es: "Mi pasatiempo favorito es dibujar arte digital." },
              { en: "Can you play a musical instrument? — Yes, I can.", es: "¿Sabes tocar algún instrumento musical? — Sí, sí sé." },
              { en: "He can't drive a car yet, but he can ride a bike.", es: "Él todavía no sabe manejar un auto, pero sabe andar en bicicleta." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "¿Cuál oración con 'can' está escrita correctamente?",
                opciones: ["She can to sing well.", "She can sings well.", "She can sing well."],
                correcta: 2,
                porqueError: "Después de 'can' el verbo va en forma base sin 'to' y sin '-s' ('can sing')."
              },
              {
                pregunta: "Completa: 'I ___ chocolate, it is my favorite sweet.'",
                opciones: ["hate", "love", "can't"],
                correcta: 1,
                porqueError: "Si es tu dulce favorito, el verbo adecuado es 'love' (amar/encantar)."
              },
              {
                pregunta: "¿Cómo se forma la pregunta de habilidad con 'can'?",
                opciones: ["Do you can swim?", "Can you swim?", "You can swim?"],
                correcta: 1,
                porqueError: "Con 'can' se pregunta invirtiendo el orden ('Can you...?'), sin usar 'do'."
              },
              {
                pregunta: "¿Cuál es la forma negativa contraída de 'cannot'?",
                opciones: ["can't", "cann't", "don't can"],
                correcta: 0,
                porqueError: "La contracción estándar de 'cannot' es 'can't'."
              },
              {
                pregunta: "Completa: 'My friends ___ playing basketball.'",
                opciones: ["likes", "like", "can to like"],
                correcta: 1,
                porqueError: "'My friends' es plural, por lo que lleva 'like' sin '-s'."
              }
            ], "Gustos y Can"),
            resumenUnidad:
              "Expresaste tus gustos y pasatiempos favoritos y utilizaste 'can / can't' para hablar de habilidades y posibilidades.",
            puntosClave: [
              "'Can' no cambia en tercera persona y no lleva 'to' antes del verbo siguiente.",
              "Pregunta con 'Can + sujeto + verbo base?'.",
              "Usa 'like / love / enjoy / prefer' para gustos y cosas favoritas."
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
            titulo: "Contables vs. incontables y uso de some, any, much, many",
            resumenCorto: "Diferencia entre unidades contables y masas/líquidos/conceptos incontables.",
            subcontenidos: [
              "Contables (tienen singular y plural): apples, tacos, books",
              "Incontables (no tienen plural ni 'a/an'): water, milk, rice, money, homework",
              "Some (afirmativo/ofrecimientos), any (negativos/preguntas), many (contables) y much (incontables)"
            ],
            explicacion:
              "En inglés es clave distinguir si un sustantivo se puede contar por unidades sueltas o no:\n\n" +
              "• Contables: tienen forma plural ('two apples'). Se usa 'many' en preguntas/negativos ('How many apples?').\n" +
              "• Incontables: se tratan como singular y no llevan 'a/an' ni '-s' al final ('water', 'time', 'homework'). Se usa 'much' en preguntas/negativos ('How much water?').\n" +
              "• 'Some' suele usarse en oraciones afirmativas ('I have some snacks') y 'any' en negativas o preguntas ('I don't have any money' / 'Do you have any questions?').",
            ejemplos: [
              { en: "There are some apples and bananas in the basket.", es: "Hay algunas manzanas y plátanos en la canasta." },
              { en: "We don't have any milk left in the fridge.", es: "No nos queda nada de leche en el refrigerador." },
              { en: "How many classes do you have today?", es: "¿Cuántas clases tienes hoy?" },
              { en: "How much water do you drink every day?", es: "¿Cuánta agua bebes cada día?" }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "¿Cuál palabra es un sustantivo incontable en inglés?",
                opciones: ["apple", "water", "pencil"],
                correcta: 1,
                porqueError: "'Water' (agua) es incontable; 'apple' y 'pencil' se cuentan por unidades."
              },
              {
                pregunta: "Completa la pregunta para un sustantivo plural contable: 'How ___ books are there?'",
                opciones: ["much", "many", "some"],
                correcta: 1,
                porqueError: "'Books' es plural contable, por lo que se pregunta con 'How many'."
              },
              {
                pregunta: "Completa la oración negativa: 'I don't have ___ homework today.'",
                opciones: ["some", "any", "a"],
                correcta: 1,
                porqueError: "En oraciones negativas se utiliza 'any' (y 'homework' es incontable, no lleva 'a')."
              },
              {
                pregunta: "Completa la oración afirmativa: 'She bought ___ oranges at the market.'",
                opciones: ["any", "much", "some"],
                correcta: 2,
                porqueError: "En oraciones afirmativas con plurales o incontables se usa 'some'."
              },
              {
                pregunta: "Completa: 'How ___ time do we have for the activity?'",
                opciones: ["many", "much", "few"],
                correcta: 1,
                porqueError: "'Time' (tiempo en general) es incontable, por lo que se usa 'How much'."
              }
            ], "Contables e incontables"),
            resumenUnidad:
              "Diferenciaste sustantivos contables e incontables y aplicaste 'some', 'any', 'many' y 'much' según el contexto.",
            puntosClave: [
              "Contables plurales -> 'many'; incontables -> 'much'.",
              "'Some' en oraciones afirmativas; 'any' en negativas y la mayoría de preguntas.",
              "Sustantivos incontables como 'water', 'milk' o 'homework' no llevan plural con '-s'."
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
            titulo: "Palabras interrogativas Wh- y estructura de preguntas",
            resumenCorto: "Significado de cada Wh- word y orden Wh- + auxiliar/To Be + sujeto.",
            subcontenidos: [
              "Who (quién), What (qué/cuál), Where (dónde), When (cuándo)",
              "Why (por qué -> respuesta con 'because'), How (cómo / qué tal)",
              "Orden correcto: Wh- word + do/does/am/is/are + sujeto + verbo"
            ],
            explicacion:
              "Las preguntas con 'Wh-' piden información específica y no se responden solo con 'sí' o 'no':\n\n" +
              "• 'Who' = quién(es) | 'What' = qué / cuál | 'Where' = dónde | 'When' = cuándo.\n" +
              "• 'Why' = por qué (se suele responder con 'because' = porque) | 'How' = cómo.\n" +
              "• Estructura: coloca la palabra 'Wh-' al principio, seguida del auxiliar ('do/does') o verbo 'to be' ('am/is/are') y el sujeto ('Where do you live?').",
            ejemplos: [
              { en: "Where do you live? — I live in Mexico City.", es: "¿Dónde vives? — Vivo en la Ciudad de México." },
              { en: "When is your favorite holiday? — It is in November.", es: "¿Cuándo es tu festividad favorita? — Es en noviembre." },
              { en: "Why do you study English? — Because I want to travel.", es: "¿Por qué estudias inglés? — Porque quiero viajar." },
              { en: "Who is your best friend at CETIs 37?", es: "¿Quién es tu mejor amigo o amiga en el CETIs 37?" }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "¿Qué palabra interrogativa preguntas para saber un LUGAR?",
                opciones: ["When", "Where", "Who"],
                correcta: 1,
                porqueError: "'Where' pregunta por lugar ('dónde'); 'When' es tiempo y 'Who' es persona."
              },
              {
                pregunta: "¿Qué palabra interrogativa preguntas para saber un MOTIVO o RAZÓN?",
                opciones: ["Why", "What", "How"],
                correcta: 0,
                porqueError: "'Why' pregunta por causa o motivo ('por qué')."
              },
              {
                pregunta: "Elige la pregunta bien estructurada:",
                opciones: ["What time does the movie start?", "What time starts the movie?", "What time do the movie starts?"],
                correcta: 0,
                porqueError: "Se usa el auxiliar 'does' (por ser 'the movie', singular) y el verbo base 'start'."
              },
              {
                pregunta: "¿Qué pregunta corresponde a una PERSONA?",
                opciones: ["Where is she?", "Who is she?", "When is she?"],
                correcta: 1,
                porqueError: "'Who' significa 'quién' y se usa para identificar personas."
              },
              {
                pregunta: "Completa: '___ do you go to the gym? — Twice a week.'",
                opciones: ["How often", "Who", "Where"],
                correcta: 0,
                porqueError: "'Twice a week' indica frecuencia, por lo que corresponde 'How often'."
              }
            ], "Preguntas Wh-"),
            resumenUnidad:
              "Formulaste preguntas abiertas con 'Who', 'What', 'Where', 'When', 'Why' y 'How' manteniendo el orden interrogativo.",
            puntosClave: [
              "'Where' = lugar; 'When' = tiempo; 'Who' = persona; 'Why' = razón.",
              "Mantén la palabra 'Wh-' al inicio seguida del auxiliar o verbo To Be.",
              "Responde a 'Why' explicando la causa (a menudo con 'because')."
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
            titulo: "Descripción integral de favoritos, entorno y hábitos",
            resumenCorto: "Redacción y expresión oral combinando los contenidos del Semestre 2.",
            subcontenidos: [
              "Entorno y existencia con there is / there are y preposiciones",
              "Hábitos y frecuencia con presente simple y adverbios",
              "Cosas favoritas, gustos y habilidades con like / love / can"
            ],
            explicacion:
              "En este cierre del Semestre 2 unes los recursos de la unidad para describir tus cosas favoritas y tu rutina:\n\n" +
              "1. Describe tu espacio o escuela con 'there is / there are' y preposiciones.\n" +
              "2. Explica tus rutinas y frecuencia con Presente Simple y adverbios ('always', 'sometimes').\n" +
              "3. Destaca tus favoritos y habilidades ('My favorite subject is...', 'I love...', 'I can...').",
            ejemplos: [
              { en: "In my room, there is a desk next to the window and a guitar on the wall.", es: "En mi cuarto hay un escritorio junto a la ventana y una guitarra en la pared." },
              { en: "I usually study in the afternoon and I never miss my English class.", es: "Usualmente estudio por la tarde y nunca falto a mi clase de inglés." },
              { en: "My favorite thing is listening to music while I do homework.", es: "Mi cosa favorita es escuchar música mientras hago la tarea." },
              { en: "I can play volleyball and I love spending time with my friends.", es: "Sé jugar voleibol y me encanta pasar tiempo con mis amigos." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Elige el párrafo que integra correctamente rutina, frecuencia y gustos:",
                opciones: [
                  "I always wake up early, I love music, and I can play the piano.",
                  "I always wakes up early, I loves music, and I can to play the piano.",
                  "I wake up always early, I don't never sleep late, and I can plays."
                ],
                correcta: 0,
                porqueError: "Mantiene el verbo base con 'I', coloca 'always' antes del verbo y usa 'can play' sin 'to'."
              },
              {
                pregunta: "Completa: 'There ___ two posters on my wall and there ___ a lamp on my desk.'",
                opciones: ["are / is", "is / are", "are / are"],
                correcta: 0,
                porqueError: "'Two posters' es plural ('are') y 'a lamp' es singular ('is')."
              },
              {
                pregunta: "Completa: 'My sister ___ coffee, so she always drinks tea.'",
                opciones: ["doesn't like", "don't like", "isn't like"],
                correcta: 0,
                porqueError: "'My sister' es tercera persona singular y requiere 'doesn't like'."
              },
              {
                pregunta: "Completa: 'How ___ books do you read every month?'",
                opciones: ["many", "much", "some"],
                correcta: 0,
                porqueError: "'Books' es sustantivo contable plural, por lo que corresponde 'many'."
              },
              {
                pregunta: "¿Cuál frase describe adecuadamente un pasatiempo favorito?",
                opciones: ["My favorite hobby is cooking pasta with my family.", "My favorite hobby are cook pasta.", "My favorite hobby can to cook."],
                correcta: 0,
                porqueError: "Usa 'is' con el sujeto singular 'My favorite hobby' y una expresión natural de actividad."
              }
            ], "Favoritos y rutina integral"),
            resumenUnidad:
              "Integramos existencia, ubicación, presente simple, frecuencia, gustos, habilidades y preguntas para hablar de tus cosas favoritas y tu vida diaria.",
            puntosClave: [
              "Combina 'there is / there are' para describir espacios.",
              "Cuida la regla de tercera persona en Presente Simple y el verbo base tras 'can' o 'doesn't'.",
              "Usa adverbios de frecuencia para dar precisión a tus hábitos."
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
