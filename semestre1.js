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

  window.KluandSemestre1 = {
    titulo: "Semestre 1 · Inglés I — To Be, or Not to Be, That Is the Question",

    propositos: [
      {
        id: "s1_p1",
        num: 1,
        icono: "👋",
        titulo: "Saludos, presentaciones y datos personales",
        descripcion: "Saluda según la hora del día y el contexto, preséntate y comparte información personal básica.",
        contenidos: [
          {
            id: "s1_p1_c1",
            titulo: "Saludos, despedidas y presentaciones personales",
            resumenCorto: "Expresiones de cortesía, horarios del día, presentación de nombre, origen y edad.",
            subcontenidos: [
              "Saludos según la hora: Good morning, Good afternoon, Good evening",
              "Presentación personal: My name is..., I'm..., Nice to meet you",
              "Despedidas y datos básicos: Good night, See you tomorrow, I am ... years old"
            ],
            explicacion:
              "En inglés, la forma de saludar y presentarte cambia según la hora del día y el nivel de confianza:\n\n" +
              "• 'Good morning' se usa por la mañana; 'Good afternoon' por la tarde; 'Good evening' al llegar en la noche, y 'Good night' al despedirte o ir a dormir.\n" +
              "• Para presentarte puedes decir 'My name is...' o 'I'm...'. Al conocer a alguien se responde a 'Nice to meet you' con 'Nice to meet you too!'.\n" +
              "• Para decir tu edad en inglés se usa el verbo To Be ('I am sixteen years old'), nunca 'I have'.",
            ejemplos: [
              { en: "Good morning! My name is Sofía and I am fifteen years old.", es: "¡Buenos días! Me llamo Sofía y tengo quince años." },
              { en: "Hi, I'm Mateo. I am from Ecatepec and I study at CETIs 37.", es: "Hola, soy Mateo. Soy de Ecatepec y estudio en el CETIs 37." },
              { en: "Good evening, Mr. López. How are you today?", es: "Buenas noches, Sr. López. ¿Cómo está hoy?" },
              { en: "Nice to meet you too! See you tomorrow in class.", es: "¡Mucho gusto en conocerte también! Nos vemos mañana en clase." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Son las 8:30 p.m. y llegas a una reunión. ¿Qué saludo usas al entrar?",
                opciones: ["Good night", "Good evening", "Good afternoon"],
                correcta: 1,
                porqueError: "'Good evening' se usa al llegar por la tarde-noche; 'Good night' es para despedirse o ir a dormir."
              },
              {
                pregunta: "¿Cuál oración expresa correctamente la edad en inglés?",
                opciones: ["I have 16 years.", "I am 16 years old.", "My age have 16."],
                correcta: 1,
                porqueError: "La edad en inglés siempre se expresa con el verbo To Be ('I am...'), no con 'have'."
              },
              {
                pregunta: "Si alguien te dice 'Nice to meet you!', ¿cuál es la respuesta natural?",
                opciones: ["Nice to meet you too!", "Good night, teacher.", "I have fifteen."],
                correcta: 0,
                porqueError: "'Nice to meet you too!' significa 'Mucho gusto en conocerte también'."
              },
              {
                pregunta: "¿Cuál saludo corresponde a las 9:00 a.m.?",
                opciones: ["Good evening", "Good morning", "Good night"],
                correcta: 1,
                porqueError: "'Good morning' es el saludo de la mañana (antes del mediodía)."
              },
              {
                pregunta: "Elige la presentación correcta de nombre y procedencia:",
                opciones: ["My name are Ana from Mexico.", "I'm Ana and I am from Mexico.", "Me name is Ana of Mexico."],
                correcta: 1,
                porqueError: "Con 'I' corresponde 'am' o la contracción 'I'm', y para origen se usa 'from'."
              }
            ], "Saludos y presentaciones"),
            resumenUnidad:
              "Comprendiste cómo saludar y despedirte según la hora y la formalidad, presentarte con tu nombre y origen, y expresar tu edad correctamente con To Be.",
            puntosClave: [
              "Usa 'Good evening' al llegar en la noche y 'Good night' al despedirte.",
              "Expresa la edad con 'am / is / are', nunca con 'have'.",
              "Usa 'Nice to meet you too!' para corresponder a una presentación."
            ]
          }
        ]
      },
      {
        id: "s1_p2",
        num: 2,
        icono: "⚡",
        titulo: "Verbo To Be en presente (afirmativo y contracciones)",
        descripcion: "Utiliza 'am', 'is' y 'are' (y sus contracciones) para describir identidad, estados y lugares.",
        contenidos: [
          {
            id: "s1_p2_c1",
            titulo: "Formas afirmativas y contracciones de To Be",
            resumenCorto: "Uso de am, is y are con pronombres personales y nombres propios.",
            subcontenidos: [
              "I -> am / I'm",
              "He, She, It -> is / He's, She's, It's",
              "You, We, They -> are / You're, We're, They're"
            ],
            explicacion:
              "El verbo 'to be' significa 'ser' o 'estar' en presente y cambia según el sujeto:\n\n" +
              "• 'I' lleva 'am' ('I'm').\n" +
              "• 'He', 'She' e 'It' (o un sujeto singular como 'my brother' o 'the school') llevan 'is' ('He's', 'She's', 'It's').\n" +
              "• 'You', 'We' y 'They' (o sujetos plurales como 'my friends') llevan 'are' ('You're', 'We're', 'They're').",
            ejemplos: [
              { en: "I am a high school student at CETIs 37.", es: "Soy estudiante de bachillerato en el CETIs 37." },
              { en: "She's very focused on her English project.", es: "Ella está muy concentrada en su proyecto de inglés." },
              { en: "We are ready for today's lesson.", es: "Nosotros estamos listos para la lección de hoy." },
              { en: "They're my classmates from group 1A.", es: "Ellos son mis compañeros de clase del grupo 1A." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Completa: 'My best friends ___ in the library.'",
                opciones: ["am", "is", "are"],
                correcta: 2,
                porqueError: "'My best friends' es plural (equivale a 'they'), por lo que lleva 'are'."
              },
              {
                pregunta: "¿Cuál es la contracción correcta de 'She is'?",
                opciones: ["She's", "Shes'", "She're"],
                correcta: 0,
                porqueError: "La contracción de 'She is' se escribe 'She's' (apóstrofo antes de la 's')."
              },
              {
                pregunta: "Completa: 'I ___ happy to be here.'",
                opciones: ["is", "am", "are"],
                correcta: 1,
                porqueError: "El pronombre 'I' siempre utiliza 'am' en presente."
              },
              {
                pregunta: "Elige la oración correcta:",
                opciones: ["It are a big school.", "We is in class.", "He is my cousin."],
                correcta: 2,
                porqueError: "'He' concuerda con 'is'; 'It' y 'We' requieren 'is' y 'are' respectivamente."
              },
              {
                pregunta: "¿Cuál es la forma contraída de 'We are'?",
                opciones: ["We's", "We're", "Wer'e"],
                correcta: 1,
                porqueError: "'We are' se contrae como 'We're'."
              }
            ], "To Be afirmativo"),
            resumenUnidad:
              "Identificaste cómo seleccionar 'am', 'is' o 'are' según el sujeto y cómo aplicar contracciones en contextos cotidianos.",
            puntosClave: [
              "I + am (I'm); He/She/It + is (He's/She's/It's); You/We/They + are (You're/We're/They're).",
              "Revisa si el sujeto es singular o plural antes de elegir el verbo.",
              "Las contracciones son frecuentes al hablar y en textos informales."
            ]
          }
        ]
      },
      {
        id: "s1_p3",
        num: 3,
        icono: "❓",
        titulo: "Verbo To Be en negativo y preguntas (Yes/No)",
        descripcion: "Forma oraciones negativas, preguntas cerradas y respuestas cortas con el verbo To Be.",
        contenidos: [
          {
            id: "s1_p3_c1",
            titulo: "Negación, preguntas Yes/No y respuestas cortas",
            resumenCorto: "Uso de not / isn't / aren't, inversión verbo-sujeto y respuestas cortas.",
            subcontenidos: [
              "Negativos: I'm not, isn't (is not), aren't (are not)",
              "Preguntas Yes/No: Am / Is / Are + sujeto + complemento?",
              "Respuestas cortas: Yes, I am. / No, I'm not."
            ],
            explicacion:
              "Con el verbo 'to be' en presente no se usan auxiliares como 'do' o 'does':\n\n" +
              "• Para negar, agrega 'not' después del verbo ('I'm not', 'he isn't', 'they aren't').\n" +
              "• Para hacer preguntas Yes/No, coloca 'Am', 'Is' o 'Are' antes del sujeto ('Are you ready?').\n" +
              "• En respuestas cortas afirmativas no se contraen ('Yes, she is.'), mientras que en negativas sí ('No, she isn't.').",
            ejemplos: [
              { en: "I'm not late; I arrived ten minutes early.", es: "No llego tarde; llegué diez minutos temprano." },
              { en: "Is your classroom on the second floor? — Yes, it is.", es: "¿Tu salón está en el segundo piso? — Sí, ahí está." },
              { en: "Are they your brothers? — No, they aren't.", es: "¿Ellos son tus hermanos? — No, no lo son." },
              { en: "The lab isn't closed right now.", es: "El laboratorio no está cerrado en este momento." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Elige la pregunta correcta para 'She is a new student.'",
                opciones: ["Is she a new student?", "Does she is a new student?", "She is a new student?"],
                correcta: 0,
                porqueError: "Con el verbo To Be se invierte el orden ('Is she...') y no se usa 'does'."
              },
              {
                pregunta: "¿Cuál es una respuesta corta afirmativa correcta a 'Are you ready?'?",
                opciones: ["Yes, I'm.", "Yes, I am.", "Yes, I'm not."],
                correcta: 1,
                porqueError: "En respuestas cortas afirmativas con To Be no se usa contracción al final ('Yes, I am.')."
              },
              {
                pregunta: "Completa en negativo: 'The books ___ on the floor.'",
                opciones: ["isn't", "aren't", "am not"],
                correcta: 1,
                porqueError: "'The books' es plural, por lo que su negativo es 'aren't' (are not)."
              },
              {
                pregunta: "Completa: '___ he from Puebla? — No, he isn't.'",
                opciones: ["Are", "Am", "Is"],
                correcta: 2,
                porqueError: "Para 'he' en pregunta se utiliza 'Is' al inicio."
              },
              {
                pregunta: "Elige la negación correcta para 'I am tired.'",
                opciones: ["I amn't tired.", "I'm not tired.", "I isn't tired."],
                correcta: 1,
                porqueError: "La forma negativa contraída correcta con 'I' es 'I'm not'."
              }
            ], "To Be negativo e interrogativo"),
            resumenUnidad:
              "Aprendiste a construir negaciones con 'not', formular preguntas Yes/No invirtiendo el verbo y responder de forma breve y precisa.",
            puntosClave: [
              "No uses 'do/does' en preguntas o negaciones con 'am / is / are'.",
              "Invierte verbo + sujeto para preguntar ('Is he...?', 'Are you...?').",
              "Usa 'Yes, I am.' sin contraer en afirmativo corto."
            ]
          }
        ]
      },
      {
        id: "s1_p4",
        num: 4,
        icono: "🎒",
        titulo: "Artículos indefinidos (a / an), plurales y objetos del aula",
        descripcion: "Distingue entre 'a' y 'an' según el sonido inicial y forma plurales de objetos escolares.",
        contenidos: [
          {
            id: "s1_p4_c1",
            titulo: "a / an, sustantivos plurales y vocabulario del aula",
            resumenCorto: "Sonido consonántico vs. vocálico, reglas de plural y útiles escolares.",
            subcontenidos: [
              "a + sonido de consonante (a book, a university)",
              "an + sonido de vocal (an eraser, an hour)",
              "Plurales regulares (-s, -es) y vocabulario del aula"
            ],
            explicacion:
              "Los artículos indefinidos 'a' y 'an' significan 'un' o 'una' en singular y dependen del SONIDO inicial de la palabra siguiente:\n\n" +
              "• Usa 'an' antes de sonidos de vocal ('an apple', 'an eraser', 'an hour' donde la 'h' es muda).\n" +
              "• Usa 'a' antes de sonidos de consonante ('a pencil', 'a notebook', 'a university' que suena /yu.../).\n" +
              "• En plural nunca se usa 'a/an'; se agrega '-s' ('pens') o '-es' tras -s, -sh, -ch, -x, -o ('boxes', 'watches').",
            ejemplos: [
              { en: "I have a blue pen and an orange eraser in my backpack.", es: "Tengo una pluma azul y una goma naranja en mi mochila." },
              { en: "She wants to enter a university next year.", es: "Ella quiere entrar a una universidad el próximo año." },
              { en: "The class starts in an hour.", es: "La clase empieza en una hora." },
              { en: "We have two dictionaries and five notebooks on the desk.", es: "Tenemos dos diccionarios y cinco libretas sobre el escritorio." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Completa: 'Please pass me ___ eraser.'",
                opciones: ["a", "an", "one a"],
                correcta: 1,
                porqueError: "'Eraser' comienza con sonido de vocal, por lo que requiere 'an'."
              },
              {
                pregunta: "¿Por qué se dice 'a university'?",
                opciones: ["Porque empieza con sonido consonántico (/yu/).", "Porque está en plural.", "Porque 'u' siempre lleva 'a'."],
                correcta: 0,
                porqueError: "La regla depende del sonido: 'university' suena como /yu-ni-ver-si-ti/, sonido consonántico."
              },
              {
                pregunta: "¿Cuál es el plural correcto de 'box'?",
                opciones: ["boxs", "boxes", "a boxes"],
                correcta: 1,
                porqueError: "Los sustantivos terminados en -x forman su plural agregando '-es' ('boxes') y no llevan 'a'."
              },
              {
                pregunta: "Completa: 'I need ___ new notebook for English.'",
                opciones: ["an", "a", "many a"],
                correcta: 1,
                porqueError: "'New' empieza con sonido consonántico /n/, por lo tanto lleva 'a'."
              },
              {
                pregunta: "Elige la opción correcta en plural:",
                opciones: ["three pencils", "an pencils", "a pencils"],
                correcta: 0,
                porqueError: "En plural no se usa 'a' ni 'an'; se usa el número o sustantivo plural ('three pencils')."
              }
            ], "a / an y plurales"),
            resumenUnidad:
              "Aplicaste 'a' y 'an' según el sonido inicial y formaste plurales de objetos escolares y del aula.",
            puntosClave: [
              "Guíate por el sonido inicial, no solo por la letra escrita.",
              "'An hour' lleva 'an' (h muda); 'a university' lleva 'a' (sonido /yu/).",
              "No uses 'a' o 'an' con sustantivos en plural."
            ]
          }
        ]
      },
      {
        id: "s1_p5",
        num: 5,
        icono: "👨‍👩‍👧‍👦",
        titulo: "Adjetivos posesivos y miembros de la familia",
        descripcion: "Expresa pertenencia y relaciones familiares con my, your, his, her, its, our y their.",
        contenidos: [
          {
            id: "s1_p5_c1",
            titulo: "Adjetivos posesivos y vocabulario familiar",
            resumenCorto: "Relación entre pronombres y posesivos, sin cambio en plural.",
            subcontenidos: [
              "I -> my, You -> your, He -> his, She -> her",
              "It -> its, We -> our, They -> their",
              "Miembros de la familia: mother, father, brother, sister, grandparents"
            ],
            explicacion:
              "A diferencia del español (que usa 'su' para varias personas), en inglés cada posesivo corresponde a un poseedor específico y va antes del sustantivo:\n\n" +
              "• 'his' = su (de él) | 'her' = su (de ella) | 'their' = su (de ellos/ellas).\n" +
              "• 'my', 'your', 'our' = mi/mis, tu/tus, nuestro/nuestros.\n" +
              "• Los adjetivos posesivos NO cambian en plural: se dice 'my sister' y 'my sisters'.",
            ejemplos: [
              { en: "My mother is a teacher and my father is an engineer.", es: "Mi mamá es maestra y mi papá es ingeniero." },
              { en: "Carlos is visiting his grandparents this weekend.", es: "Carlos está visitando a sus abuelos este fin de semana." },
              { en: "Valeria loves her little brother.", es: "Valeria quiere mucho a su hermanito." },
              { en: "Our family lives near CETIs 37.", es: "Nuestra familia vive cerca del CETIs 37." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Completa: 'Sofía forgot ___ notebook at home.'",
                opciones: ["his", "her", "their"],
                correcta: 1,
                porqueError: "'Sofía' es femenino singular (she), por lo que el posesivo correspondiente es 'her'."
              },
              {
                pregunta: "Completa: 'Luis and David are with ___ parents.'",
                opciones: ["their", "her", "its"],
                correcta: 0,
                porqueError: "'Luis and David' equivalen a 'they', cuyo adjetivo posesivo es 'their'."
              },
              {
                pregunta: "¿Cuál frase muestra correctamente que el posesivo no cambia en plural?",
                opciones: ["mys books", "my books", "mine books"],
                correcta: 1,
                porqueError: "Los adjetivos posesivos en inglés no llevan '-s' en plural ('my books')."
              },
              {
                pregunta: "Completa: 'I like ___ new English book.' (hablando de tu propio libro)",
                opciones: ["my", "his", "our"],
                correcta: 0,
                porqueError: "Para 'I' (yo), el adjetivo posesivo es 'my'."
              },
              {
                pregunta: "Completa: 'We are proud of ___ school.'",
                opciones: ["their", "our", "your"],
                correcta: 1,
                porqueError: "Para 'We' (nosotros), el adjetivo posesivo es 'our'."
              }
            ], "Posesivos y familia"),
            resumenUnidad:
              "Utilizaste los adjetivos posesivos según el poseedor y los aplicaste en oraciones sobre la familia y pertenencias.",
            puntosClave: [
              "'His' es para él y 'her' es para ella.",
              "'Their' corresponde a ellos o ellas.",
              "El adjetivo posesivo no agrega '-s' cuando el sustantivo es plural."
            ]
          }
        ]
      },
      {
        id: "s1_p6",
        num: 6,
        icono: "👉",
        titulo: "Demostrativos (this, that, these, those)",
        descripcion: "Señala personas u objetos según distancia (cerca/lejos) y número (singular/plural).",
        contenidos: [
          {
            id: "s1_p6_c1",
            titulo: "This, that, these y those en contexto",
            resumenCorto: "Cerca vs. lejos y singular vs. plural con is y are.",
            subcontenidos: [
              "Cerca: This (singular + is) / These (plural + are)",
              "Lejos: That (singular + is) / Those (plural + are)",
              "Concordancia entre demostrativo, sustantivo y verbo To Be"
            ],
            explicacion:
              "Los demostrativos indican si algo está cerca o lejos y si es singular o plural:\n\n" +
              "• 'This' (este/esta/esto) = singular cerca + 'is'.\n" +
              "• 'These' (estos/estas) = plural cerca + 'are'.\n" +
              "• 'That' (ese/esa/aquel/aquella) = singular lejos + 'is'.\n" +
              "• 'Those' (esos/esas/aquellos/aquellas) = plural lejos + 'are'.",
            ejemplos: [
              { en: "This is my phone right here in my hand.", es: "Este es mi teléfono aquí mismo en mi mano." },
              { en: "These are my notes from today's class.", es: "Estos son mis apuntes de la clase de hoy." },
              { en: "That building over there is the school library.", es: "Aquel edificio de allá es la biblioteca de la escuela." },
              { en: "Those students near the door are my friends.", es: "Aquellos estudiantes cerca de la puerta son mis amigos." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Sostienes un libro en tu mano. ¿Qué demostrativo usas?",
                opciones: ["This", "Those", "These"],
                correcta: 0,
                porqueError: "Es un objeto singular y está cerca, por lo que corresponde 'This'."
              },
              {
                pregunta: "Señalas varios edificios lejos al otro lado de la calle. ¿Cuál usas?",
                opciones: ["This", "Those", "That"],
                correcta: 1,
                porqueError: "Son varios elementos (plural) y están lejos, por lo que corresponde 'Those'."
              },
              {
                pregunta: "Completa: '___ are my favorite pens here on my desk.'",
                opciones: ["This", "That", "These"],
                correcta: 2,
                porqueError: "'Are' y 'pens' indican plural, y 'here' indica cercanía: 'These'."
              },
              {
                pregunta: "Completa: 'Look at ___ bird high in the sky!'",
                opciones: ["that", "these", "those"],
                correcta: 0,
                porqueError: "'Bird' es singular y está lejos en el cielo, por lo que se usa 'that'."
              },
              {
                pregunta: "¿Cuál combinación es correcta?",
                opciones: ["These is a pencil.", "Those are notebooks.", "That are chairs."],
                correcta: 1,
                porqueError: "'Those' es plural y concuerda con 'are' y el sustantivo plural 'notebooks'."
              }
            ], "Demostrativos"),
            resumenUnidad:
              "Diferenciaste 'this', 'that', 'these' y 'those' según cercanía/lejanía y singular/plural con el verbo To Be correspondiente.",
            puntosClave: [
              "Singular: 'this' (cerca) y 'that' (lejos) con 'is'.",
              "Plural: 'these' (cerca) y 'those' (lejos) con 'are'.",
              "Palabras como 'here' sugieren cercanía; 'over there' sugieren distancia."
            ]
          }
        ]
      },
      {
        id: "s1_p7",
        num: 7,
        icono: "⏰",
        titulo: "Números, días, meses, fechas y la hora",
        descripcion: "Expresa cantidades, días de la semana, meses, fechas y horas en inglés.",
        contenidos: [
          {
            id: "s1_p7_c1",
            titulo: "Días, meses, fechas, números y la hora",
            resumenCorto: "Mayúsculas en días/meses, preposiciones on/in/at y lectura de la hora.",
            subcontenidos: [
              "Días de la semana y meses del año siempre con mayúscula inicial",
              "Preposiciones: on (días/fechas), in (meses/años), at (horas)",
              "La hora: o'clock, half past, quarter past / to y formato digital"
            ],
            explicacion:
              "Para hablar de tiempo y fechas en inglés ten en cuenta estas reglas esenciales:\n\n" +
              "• Los días de la semana (Monday, Tuesday...) y los meses (January, February...) siempre comienzan con MAYÚSCULA.\n" +
              "• Usa 'on' con días y fechas ('on Monday', 'on May 5th'), 'in' con meses ('in October') y 'at' con horas ('at 8:00 a.m.').\n" +
              "• Para horas exactas usa 'o'clock' ('It is seven o'clock').",
            ejemplos: [
              { en: "English class is on Mondays and Wednesdays at nine o'clock.", es: "La clase de inglés es los lunes y miércoles a las nueve en punto." },
              { en: "My birthday is in August, on August fifteenth.", es: "Mi cumpleaños es en agosto, el quince de agosto." },
              { en: "What time is it? — It is half past six.", es: "¿Qué hora es? — Son las seis y media." },
              { en: "School starts in September.", es: "Las clases empiezan en septiembre." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "¿Cuál opción tiene la ortografía correcta de día y mes?",
                opciones: ["on friday in april", "on Friday in April", "in Friday on april"],
                correcta: 1,
                porqueError: "En inglés los días y meses siempre van con mayúscula inicial ('Friday', 'April'), usando 'on' para día y 'in' para mes."
              },
              {
                pregunta: "Completa: 'The meeting is ___ ten o'clock.'",
                opciones: ["in", "on", "at"],
                correcta: 2,
                porqueError: "Para horas específicas se utiliza la preposición 'at'."
              },
              {
                pregunta: "¿Qué hora es 'It is half past seven'?",
                opciones: ["7:30", "7:15", "6:30"],
                correcta: 0,
                porqueError: "'Half past seven' significa media hora después de las siete (7:30)."
              },
              {
                pregunta: "Completa: 'We have a quiz ___ Friday.'",
                opciones: ["in", "at", "on"],
                correcta: 2,
                porqueError: "Antes de un día de la semana se usa 'on'."
              },
              {
                pregunta: "Completa: 'Independence Day is ___ September.'",
                opciones: ["on", "in", "at"],
                correcta: 1,
                porqueError: "Con meses solos se utiliza 'in'."
              }
            ], "Fechas, días y hora"),
            resumenUnidad:
              "Practicaste números, días, meses, fechas y horas aplicando las mayúsculas obligatorias y las preposiciones 'on', 'in' y 'at'.",
            puntosClave: [
              "Días y meses siempre inician con mayúscula.",
              "'At' para horas, 'on' para días y fechas, 'in' para meses.",
              "'Half past' indica ':30' y 'o'clock' indica hora en punto."
            ]
          }
        ]
      },
      {
        id: "s1_p8",
        num: 8,
        icono: "🏆",
        titulo: "Presentación personal integral",
        descripcion: "Integra saludos, verbo To Be, posesivos, demostrativos y tiempo en un perfil completo.",
        contenidos: [
          {
            id: "s1_p8_c1",
            titulo: "Integración oral y escrita de información personal",
            resumenCorto: "Estructura de presentación completa combinando los temas del Semestre 1.",
            subcontenidos: [
              "Saludo, nombre, edad y origen con verbo To Be",
              "Familia y objetos cercanos con posesivos, a/an y demostrativos",
              "Horarios de clase y despedida cordial"
            ],
            explicacion:
              "En una presentación personal completa combinas los recursos del Semestre 1 en párrafos claros y conectados:\n\n" +
              "1. Saluda y di tu nombre, edad y lugar de origen usando 'am / is / are'.\n" +
              "2. Presenta a tu familia y tus objetos con 'my / his / her / their', 'a / an' y 'this / that / these / those'.\n" +
              "3. Indica tus días y horarios con 'on' y 'at' y cierra con una despedida.",
            ejemplos: [
              { en: "Hello! My name is Camila and I am fifteen years old.", es: "¡Hola! Me llamo Camila y tengo quince años." },
              { en: "I am from Mexico and I study at CETIs 37.", es: "Soy de México y estudio en el CETIs 37." },
              { en: "This is my backpack, and my mother bought it for me.", es: "Esta es mi mochila y mi mamá me la compró." },
              { en: "My favorite class is on Tuesday at eleven o'clock. Nice to meet you!", es: "Mi clase favorita es el martes a las once en punto. ¡Mucho gusto en conocerte!" }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Elige la presentación personal mejor redactada:",
                opciones: [
                  "Hi! I am Diego, I have 15 years, and her sister is 12.",
                  "Hi! I am Diego, I am 15 years old, and my sister is 12.",
                  "Hi! I is Diego, I am 15 years old, and my sister are 12."
                ],
                correcta: 1,
                porqueError: "Usa 'I am 15 years old' para la edad y 'my sister is' para concordancia de singular."
              },
              {
                pregunta: "Completa: 'This is ___ brother; ___ name is Leo.'",
                opciones: ["my / his", "mine / he", "I / her"],
                correcta: 0,
                porqueError: "'My' precede al sustantivo 'brother', y 'his' indica que el nombre pertenece a él."
              },
              {
                pregunta: "Completa: 'Our English session is ___ Thursday ___ ten o'clock.'",
                opciones: ["in / on", "on / at", "at / in"],
                correcta: 1,
                porqueError: "Se usa 'on' antes del día ('Thursday') y 'at' antes de la hora ('ten o'clock')."
              },
              {
                pregunta: "Completa: 'Those are ___ books over there, and this is ___ pen here.'",
                opciones: ["their / my", "they / me", "them / mine"],
                correcta: 0,
                porqueError: "Ambos espacios van antes de un sustantivo ('books' y 'pen'), por lo que se usan adjetivos posesivos ('their', 'my')."
              },
              {
                pregunta: "¿Cuál cierre es adecuado al terminar una presentación?",
                opciones: ["Nice to meet you! Have a great day!", "Good morning! I am not here.", "What time is it? No, I am not."],
                correcta: 0,
                porqueError: "Agradecer el encuentro y desear un buen día es un cierre natural y cortés."
              }
            ], "Presentación integral"),
            resumenUnidad:
              "Integraste todas las estructuras básicas del Semestre 1 para presentarte, hablar de tu familia, señalar objetos y referirte a días y horas.",
            puntosClave: [
              "Revisa siempre la concordancia sujeto + verbo To Be.",
              "Aplica posesivos y demostrativos según el número y la distancia.",
              "Cuida las mayúsculas en nombres propios, días y meses."
            ]
          }
        ]
      }
    ],

    renderHtml() {
      return window.KluandMotor.renderModulo("s1", {
        gradiente: "linear-gradient(135deg,#1cb0f6 0%,#2563eb 100%)",
        sombra: "#1d4ed8",
        acento: "#0284c7",
        borde: "#bae6fd",
        badgeBg: "#e0f2fe",
        badgeText: "#0369a1"
      });
    }
  };
})();
