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

  window.KluandSemestre1 = {
    titulo: "Semestre 1 · Inglés I — To Be, or Not to Be, That Is the Question",

    propositos: [
      {
        id: "s1_p1",
        num: 1,
        icono: "👋",
        titulo: "Saludos, presentaciones y datos personales",
        descripcion: "Saluda según la hora y el contexto, preséntate y comparte datos personales básicos.",
        contenidos: [
          {
            id: "s1_p1_c1",
            titulo: "Greetings, Farewells & Personal Introductions",
            resumenCorto: "Time-based greetings, polite introductions, age with To Be, and farewells.",
            subcontenidos: [
              "Good morning / Good afternoon / Good evening / Good night",
              "Hello / Hi, My name is..., I'm..., Nice to meet you",
              "Age with To Be (I am ... years old) & farewells"
            ],
            explicacion:
              "En inglés, los saludos y presentaciones dependen de la hora del día y del nivel de formalidad.\n\n" +
              "• 'Good morning' se usa por la mañana; 'Good afternoon' por la tarde; 'Good evening' al llegar por la noche, y 'Good night' al despedirse o ir a dormir.\n" +
              "• Para presentarte se usa 'My name is...' o 'I'm...', y para responder a 'Nice to meet you' se dice 'Nice to meet you too!'.\n" +
              "• La edad se expresa con el verbo 'to be' ('I am 15 years old'), no con 'have'.",
            tablas: [
              {
                titulo: "Greetings & Introductions",
                encabezados: ["Expression", "Context / Use"],
                filas: [
                  ["Good morning / afternoon / evening", "Greeting by time of day (arrival)"],
                  ["Good night / See you tomorrow", "Farewell or going to bed"],
                  ["My name is... / I'm...", "Introducing your name"],
                  ["Nice to meet you! / ...too!", "Polite greeting & reply"]
                ]
              }
            ],
            ejemplos: [
              { en: "Good morning! My name is Sofía and I am fifteen years old.", es: "Buenos días, me llamo Sofía y tengo quince años." },
              { en: "Hi, I'm Mateo. I am from Ecatepec and I study at CETIs 37.", es: "Hola, soy Mateo. Soy de Ecatepec y estudio en el CETIs 37." },
              { en: "Good evening, Mr. López. How are you today?", es: "Buenas noches, Sr. López, ¿cómo está hoy?" },
              { en: "Nice to meet you too! See you tomorrow in class.", es: "Mucho gusto en conocerte también, nos vemos mañana en clase." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "It is 8:30 p.m. and you arrive at a meeting. Which greeting do you use?",
                opciones: ["Good night", "Good evening", "Good afternoon"],
                correcta: 1,
                porqueError: "'Good evening' se usa al llegar por la tarde-noche; 'Good night' es para despedirse o ir a dormir."
              },
              {
                pregunta: "Choose the correct sentence for age:",
                opciones: ["I have 16 years.", "I am 16 years old.", "My age have 16."],
                correcta: 1,
                porqueError: "La edad en inglés se expresa con el verbo To Be ('I am...'), no con 'have'."
              },
              {
                pregunta: "Someone says: 'Nice to meet you!' What is a natural reply?",
                opciones: ["Nice to meet you too!", "Good night, teacher.", "I have fifteen."],
                correcta: 0,
                porqueError: "'Nice to meet you too!' corresponde al saludo inicial al conocer a alguien."
              },
              {
                pregunta: "Which greeting fits 9:00 a.m.?",
                opciones: ["Good evening", "Good morning", "Good night"],
                correcta: 1,
                porqueError: "'Good morning' corresponde a la mañana."
              },
              {
                pregunta: "Choose the correct introduction:",
                opciones: ["My name are Ana from Mexico.", "I'm Ana and I am from Mexico.", "Me name is Ana of Mexico."],
                correcta: 1,
                porqueError: "Con 'I' se usa 'am' o 'I'm', y para procedencia se emplea 'from'."
              }
            ]),
            resumenUnidad:
              "You practiced greetings by time of day, personal introductions, age with To Be, and polite responses.",
            puntosClave: [
              "Use 'Good evening' on arrival in the evening and 'Good night' when leaving.",
              "Express age with 'am / is / are', not 'have'.",
              "Reply to 'Nice to meet you' with 'Nice to meet you too!'."
            ]
          }
        ]
      },
      {
        id: "s1_p2",
        num: 2,
        icono: "⚡",
        titulo: "Verbo To Be en presente (afirmativo y contracciones)",
        descripcion: "Usa am, is, are y sus contracciones para describir identidad, estados y lugares.",
        contenidos: [
          {
            id: "s1_p2_c1",
            titulo: "Verb To Be — Affirmative & Contractions",
            resumenCorto: "Subject + am/is/are and contracted forms (I'm, He's, She's, It's, You're, We're, They're).",
            subcontenidos: [
              "What the verb To Be is (ser / estar)",
              "Contractions table for all subjects",
              "Affirmative sentence particles: Subject + am/is/are + complement"
            ],
            explicacion:
              "El verbo 'to be' significa 'ser' o 'estar' en presente y cambia según el sujeto.\n\n" +
              "• Partículas afirmativas: Sujeto + am / is / are + complemento.\n" +
              "• Las contracciones unen el pronombre y el verbo con un apóstrofo en el habla cotidiana.",
            tablas: [
              {
                titulo: "Affirmative & Contractions Table",
                encabezados: ["Subject", "Full Form", "Contraction", "Particles"],
                filas: [
                  ["I", "I am", "I'm", "Subject (I) + am + complement"],
                  ["He / She / It", "He is / She is / It is", "He's / She's / It's", "Subject + is + complement"],
                  ["You / We / They", "You are / We are / They are", "You're / We're / They're", "Subject + are + complement"]
                ]
              }
            ],
            ejemplos: [
              { en: "I am a high school student at CETIs 37.", es: "Soy estudiante de bachillerato en el CETIs 37." },
              { en: "She's very focused on her English project.", es: "Ella está muy concentrada en su proyecto de inglés." },
              { en: "We are ready for today's lesson.", es: "Nosotros estamos listos para la lección de hoy." },
              { en: "They're my classmates from group 1A.", es: "Ellos son mis compañeros de clase del grupo 1A." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "My best friends ___ in the library.",
                opciones: ["am", "is", "are"],
                correcta: 2,
                porqueError: "'My best friends' es plural (equivale a 'they') y lleva 'are'."
              },
              {
                pregunta: "Contraction of 'She is':",
                opciones: ["She's", "Shes'", "She're"],
                correcta: 0,
                porqueError: "La contracción correcta de 'She is' es 'She's'."
              },
              {
                pregunta: "I ___ happy to be here.",
                opciones: ["is", "am", "are"],
                correcta: 1,
                porqueError: "El pronombre 'I' siempre lleva 'am' en presente."
              },
              {
                pregunta: "Choose the correct sentence:",
                opciones: ["It are a big school.", "We is in class.", "He is my cousin."],
                correcta: 2,
                porqueError: "'He' concuerda con 'is'; 'It' y 'We' requieren 'is' y 'are' respectivamente."
              },
              {
                pregunta: "Contraction of 'We are':",
                opciones: ["We's", "We're", "Wer'e"],
                correcta: 1,
                porqueError: "'We are' se contrae como 'We're'."
              }
            ]),
            resumenUnidad:
              "You identified affirmative forms and contractions of 'to be' across singular and plural subjects.",
            puntosClave: [
              "I -> am (I'm); He/She/It -> is (He's/She's/It's); You/We/They -> are (You're/We're/They're).",
              "Match the verb to singular or plural subjects.",
              "Use contractions naturally in everyday conversation."
            ]
          }
        ]
      },
      {
        id: "s1_p3",
        num: 3,
        icono: "❓",
        titulo: "Verbo To Be en negativo y preguntas (Yes/No)",
        descripcion: "Forma oraciones negativas, preguntas Yes/No y respuestas cortas con el verbo To Be.",
        contenidos: [
          {
            id: "s1_p3_c1",
            titulo: "Verb To Be — Negative & Interrogative Particles",
            resumenCorto: "Subject + am/is/are + not (isn't / aren't) and Am/Is/Are + Subject + complement + ?.",
            subcontenidos: [
              "Negative particles: Subject + am/is/are + not",
              "Interrogative particles: Am / Is / Are + Subject + complement + ?",
              "Short answers: Yes, I am. / No, I'm not."
            ],
            explicacion:
              "Para negar o preguntar con 'to be' no se usan auxiliares como 'do' o 'does'.\n\n" +
              "• Negativo: coloca 'not' después de 'am / is / are' ('I'm not', 'isn't', 'aren't').\n" +
              "• Interrogativo: coloca 'Am / Is / Are' antes del sujeto y cierra con '?' al final.",
            tablas: [
              {
                titulo: "Negative & Interrogative Structure",
                encabezados: ["Form", "Particles Order", "Example"],
                filas: [
                  ["Negative", "Subject + am/is/are + not + complement", "He isn't late."],
                  ["Interrogative", "Am/Is/Are + Subject + complement + ?", "Are they ready?"],
                  ["Short Answer (+)", "Yes, + Subject pronoun + am/is/are.", "Yes, I am."],
                  ["Short Answer (-)", "No, + Subject pronoun + 'm not / isn't / aren't.", "No, they aren't."]
                ]
              }
            ],
            ejemplos: [
              { en: "I'm not late; I arrived ten minutes early.", es: "No llego tarde; llegué diez minutos temprano." },
              { en: "Is your classroom on the second floor? — Yes, it is.", es: "¿Tu salón está en el segundo piso? — Sí, ahí está." },
              { en: "Are they your brothers? — No, they aren't.", es: "¿Ellos son tus hermanos? — No, no lo son." },
              { en: "The lab isn't closed right now.", es: "El laboratorio no está cerrado en este momento." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Question form of 'She is a new student.':",
                opciones: ["Is she a new student?", "Does she is a new student?", "She is a new student?"],
                correcta: 0,
                porqueError: "Con To Be se invierte el orden ('Is she...') y no se usa 'does'."
              },
              {
                pregunta: "Affirmative short answer to 'Are you ready?':",
                opciones: ["Yes, I'm.", "Yes, I am.", "Yes, I'm not."],
                correcta: 1,
                porqueError: "En respuestas cortas afirmativas no se usa contracción al final ('Yes, I am.')."
              },
              {
                pregunta: "The books ___ on the floor.",
                opciones: ["isn't", "aren't", "am not"],
                correcta: 1,
                porqueError: "'The books' es plural y su negativo es 'aren't'."
              },
              {
                pregunta: "___ he from Puebla? — No, he isn't.",
                opciones: ["Are", "Am", "Is"],
                correcta: 2,
                porqueError: "Para 'he' en pregunta se usa 'Is' al inicio."
              },
              {
                pregunta: "Negative form of 'I am tired.':",
                opciones: ["I amn't tired.", "I'm not tired.", "I isn't tired."],
                correcta: 1,
                porqueError: "La forma negativa contraída correcta con 'I' es 'I'm not'."
              }
            ]),
            resumenUnidad:
              "You formed negative statements, Yes/No questions, and short answers with the verb To Be.",
            puntosClave: [
              "Do not use 'do/does' with 'am / is / are'.",
              "Invert verb + subject in Yes/No questions.",
              "Do not contract affirmative short answers ('Yes, I am.')."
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
            titulo: "Articles (a / an), Plurals & Classroom Objects",
            resumenCorto: "Initial sound rule for a/an, plural endings (-s / -es), and classroom vocabulary.",
            subcontenidos: [
              "a + consonant sound (a book, a university)",
              "an + vowel sound (an eraser, an hour)",
              "Plural nouns (-s, -es) & classroom objects"
            ],
            explicacion:
              "Los artículos 'a' y 'an' significan 'un' o 'una' en singular y dependen del SONIDO inicial de la palabra que sigue.\n\n" +
              "• 'An' va antes de sonidos de vocal ('an eraser', 'an hour' con 'h' muda).\n" +
              "• 'A' va antes de sonidos de consonante ('a pen', 'a university' que suena /yu.../).",
            tablas: [
              {
                titulo: "A / An & Plural Nouns",
                encabezados: ["Rule", "Singular", "Plural"],
                filas: [
                  ["Consonant sound -> a", "a pencil / a university", "pencils / universities"],
                  ["Vowel sound -> an", "an eraser / an hour", "erasers / hours"],
                  ["Ends in -s, -sh, -ch, -x, -o -> -es", "a box / a watch", "boxes / watches"]
                ]
              }
            ],
            ejemplos: [
              { en: "I have a blue pen and an orange eraser in my backpack.", es: "Tengo una pluma azul y una goma naranja en mi mochila." },
              { en: "She wants to enter a university next year.", es: "Ella quiere entrar a una universidad el próximo año." },
              { en: "The class starts in an hour.", es: "La clase empieza en una hora." },
              { en: "We have two dictionaries and five notebooks on the desk.", es: "Tenemos dos diccionarios y cinco libretas sobre el escritorio." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Please pass me ___ eraser.",
                opciones: ["a", "an", "one a"],
                correcta: 1,
                porqueError: "'Eraser' comienza con sonido de vocal y requiere 'an'."
              },
              {
                pregunta: "Why is it 'a university'?",
                opciones: ["Consonant sound /yu/", "It is plural", "Starts with vowel letter"],
                correcta: 0,
                porqueError: "La elección depende del sonido: 'university' inicia con sonido consonántico (/yu/)."
              },
              {
                pregunta: "Plural of 'box':",
                opciones: ["boxs", "boxes", "a boxes"],
                correcta: 1,
                porqueError: "Los sustantivos terminados en -x forman su plural agregando '-es' ('boxes')."
              },
              {
                pregunta: "I need ___ new notebook for English.",
                opciones: ["an", "a", "many a"],
                correcta: 1,
                porqueError: "'New' empieza con sonido consonántico /n/ y lleva 'a'."
              },
              {
                pregunta: "Choose the correct plural phrase:",
                opciones: ["three pencils", "an pencils", "a pencils"],
                correcta: 0,
                porqueError: "En plural no se usa 'a' ni 'an' ('three pencils')."
              }
            ]),
            resumenUnidad:
              "You applied 'a' and 'an' by initial sound and formed plural nouns for classroom items.",
            puntosClave: [
              "Follow the initial sound, not only the first letter.",
              "'An hour' (silent h) vs. 'a university' (/yu/ sound).",
              "Never use 'a' or 'an' before plural nouns."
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
            titulo: "Possessive Adjectives & Family Members",
            resumenCorto: "Possessive adjectives before nouns and family relationship vocabulary.",
            subcontenidos: [
              "my, your, his, her, its, our, their",
              "No plural change on possessive adjectives (my books)",
              "Family members: mother, father, brother, sister, grandparents"
            ],
            explicacion:
              "Cada adjetivo posesivo corresponde a un poseedor y va antes del sustantivo.\n\n" +
              "• 'His' = de él; 'her' = de ella; 'their' = de ellos/ellas.\n" +
              "• No cambian en plural ('my sister' / 'my sisters').",
            tablas: [
              {
                titulo: "Subject Pronouns & Possessive Adjectives",
                encabezados: ["Subject", "Possessive", "Example"],
                filas: [
                  ["I / You", "my / your", "my book / your name"],
                  ["He / She / It", "his / her / its", "his sister / her pen"],
                  ["We / They", "our / their", "our school / their parents"]
                ]
              }
            ],
            ejemplos: [
              { en: "My mother is a teacher and my father is an engineer.", es: "Mi mamá es maestra y mi papá es ingeniero." },
              { en: "Carlos is visiting his grandparents this weekend.", es: "Carlos está visitando a sus abuelos este fin de semana." },
              { en: "Valeria loves her little brother.", es: "Valeria quiere mucho a su hermanito." },
              { en: "Our family lives near CETIs 37.", es: "Nuestra familia vive cerca del CETIs 37." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Sofía forgot ___ notebook at home.",
                opciones: ["his", "her", "their"],
                correcta: 1,
                porqueError: "'Sofía' es femenino singular (she) y su posesivo es 'her'."
              },
              {
                pregunta: "Luis and David are with ___ parents.",
                opciones: ["their", "her", "its"],
                correcta: 0,
                porqueError: "'Luis and David' equivalen a 'they', cuyo posesivo es 'their'."
              },
              {
                pregunta: "Choose the correct plural noun with possessive:",
                opciones: ["mys books", "my books", "mine books"],
                correcta: 1,
                porqueError: "Los adjetivos posesivos no llevan '-s' en plural ('my books')."
              },
              {
                pregunta: "I like ___ new English book.",
                opciones: ["my", "his", "our"],
                correcta: 0,
                porqueError: "Para 'I' el adjetivo posesivo es 'my'."
              },
              {
                pregunta: "We are proud of ___ school.",
                opciones: ["their", "our", "your"],
                correcta: 1,
                porqueError: "Para 'We' el adjetivo posesivo es 'our'."
              }
            ]),
            resumenUnidad:
              "You used possessive adjectives to express ownership and family relationships accurately.",
            puntosClave: [
              "'His' is for male owners; 'her' is for female owners.",
              "'Their' matches plural owners ('they').",
              "Possessive adjectives stay unchanged before plural nouns."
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
            titulo: "Demonstratives: This, That, These & Those",
            resumenCorto: "Near vs. far and singular vs. plural agreement with is and are.",
            subcontenidos: [
              "Near: this (singular + is) / these (plural + are)",
              "Far: that (singular + is) / those (plural + are)",
              "Agreement with nouns and To Be"
            ],
            explicacion:
              "Los demostrativos señalan si algo está cerca o lejos y si es singular o plural.\n\n" +
              "• Singular usa 'this' (cerca) o 'that' (lejos) con 'is'.\n" +
              "• Plural usa 'these' (cerca) o 'those' (lejos) con 'are'.",
            tablas: [
              {
                titulo: "Demonstratives Matrix",
                encabezados: ["Distance", "Singular (+ is)", "Plural (+ are)"],
                filas: [
                  ["Near (here)", "This is my pen.", "These are my pens."],
                  ["Far (there)", "That is the library.", "Those are the books."]
                ]
              }
            ],
            ejemplos: [
              { en: "This is my phone right here in my hand.", es: "Este es mi teléfono aquí mismo en mi mano." },
              { en: "These are my notes from today's class.", es: "Estos son mis apuntes de la clase de hoy." },
              { en: "That building over there is the school library.", es: "Aquel edificio de allá es la biblioteca de la escuela." },
              { en: "Those students near the door are my friends.", es: "Aquellos estudiantes cerca de la puerta son mis amigos." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "You hold one book in your hand:",
                opciones: ["This", "Those", "These"],
                correcta: 0,
                porqueError: "Es singular y está cerca, por lo que corresponde 'This'."
              },
              {
                pregunta: "You point to buildings far across the street:",
                opciones: ["This", "Those", "That"],
                correcta: 1,
                porqueError: "Son plurales y están lejos, por lo que corresponde 'Those'."
              },
              {
                pregunta: "___ are my favorite pens here on my desk.",
                opciones: ["This", "That", "These"],
                correcta: 2,
                porqueError: "'Are' y 'pens' indican plural, y 'here' indica cercanía: 'These'."
              },
              {
                pregunta: "Look at ___ bird high in the sky!",
                opciones: ["that", "these", "those"],
                correcta: 0,
                porqueError: "'Bird' es singular y está lejos en el cielo: 'that'."
              },
              {
                pregunta: "Choose the correct agreement:",
                opciones: ["These is a pencil.", "Those are notebooks.", "That are chairs."],
                correcta: 1,
                porqueError: "'Those' es plural y concuerda con 'are' y 'notebooks'."
              }
            ]),
            resumenUnidad:
              "You distinguished 'this', 'that', 'these', and 'those' by distance and number.",
            puntosClave: [
              "Singular: 'this' / 'that' + 'is'.",
              "Plural: 'these' / 'those' + 'are'.",
              "'Here' signals near; 'over there' signals far."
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
            titulo: "Numbers, Days, Months, Dates & Telling Time",
            resumenCorto: "Capitalization of days/months, on/in/at prepositions, and time expressions.",
            subcontenidos: [
              "Capitalized days of the week and months",
              "Prepositions: on (days/dates), in (months/years), at (times)",
              "Telling time: o'clock, half past, quarter past / to"
            ],
            explicacion:
              "Para fechas, días y horas en inglés:\n\n" +
              "• Los días y meses siempre llevan mayúscula inicial ('Monday', 'September').\n" +
              "• Usa 'on' para días y fechas, 'in' para meses/años y 'at' para horas exactas.",
            tablas: [
              {
                titulo: "Time Prepositions & Clock Expressions",
                encabezados: ["Preposition / Term", "Use", "Example"],
                filas: [
                  ["on", "Days of the week & dates", "on Monday / on May 5th"],
                  ["in", "Months, seasons & years", "in August / in 2026"],
                  ["at", "Specific clock times", "at 9:00 a.m. / at noon"],
                  ["o'clock / half past", "On the hour / :30", "seven o'clock / half past six"]
                ]
              }
            ],
            ejemplos: [
              { en: "English class is on Mondays and Wednesdays at nine o'clock.", es: "La clase de inglés es los lunes y miércoles a las nueve en punto." },
              { en: "My birthday is in August, on August fifteenth.", es: "Mi cumpleaños es en agosto, el quince de agosto." },
              { en: "What time is it? — It is half past six.", es: "¿Qué hora es? — Son las seis y media." },
              { en: "School starts in September.", es: "Las clases empiezan en septiembre." }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Choose the properly capitalized option:",
                opciones: ["on friday in april", "on Friday in April", "in Friday on april"],
                correcta: 1,
                porqueError: "Días y meses llevan mayúscula inicial ('Friday', 'April'), con 'on' para día y 'in' para mes."
              },
              {
                pregunta: "The meeting is ___ ten o'clock.",
                opciones: ["in", "on", "at"],
                correcta: 2,
                porqueError: "Para horas específicas se usa 'at'."
              },
              {
                pregunta: "What time is 'It is half past seven'?",
                opciones: ["7:30", "7:15", "6:30"],
                correcta: 0,
                porqueError: "'Half past seven' significa media hora después de las siete (7:30)."
              },
              {
                pregunta: "We have a quiz ___ Friday.",
                opciones: ["in", "at", "on"],
                correcta: 2,
                porqueError: "Antes de un día de la semana se usa 'on'."
              },
              {
                pregunta: "Independence Day is ___ September.",
                opciones: ["on", "in", "at"],
                correcta: 1,
                porqueError: "Con meses solos se utiliza 'in'."
              }
            ]),
            resumenUnidad:
              "You practiced numbers, days, months, dates, and telling time with proper capitalization and prepositions.",
            puntosClave: [
              "Capitalize days and months.",
              "Use 'at' for times, 'on' for days/dates, and 'in' for months.",
              "'Half past' means :30 and 'o'clock' means on the hour."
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
            titulo: "Comprehensive Personal Introduction",
            resumenCorto: "Combining greetings, To Be, possessives, demonstratives, and time in a complete profile.",
            subcontenidos: [
              "Greeting, name, age & origin with To Be",
              "Family & objects with possessives, a/an & demonstratives",
              "Class schedule & closing"
            ],
            explicacion:
              "Una presentación personal integral reúne los recursos del Semestre 1 en oraciones claras.\n\n" +
              "• Inicia con saludo, nombre, edad ('am') y procedencia.\n" +
              "• Integra posesivos, demostrativos y horarios ('on' / 'at') antes de despedirte.",
            tablas: [
              {
                titulo: "Personal Profile Checklist",
                encabezados: ["Section", "Key Structures"],
                filas: [
                  ["Identity & Age", "Hi, I'm... / I am 15 years old / I am from..."],
                  ["Family & Items", "my / his / her / their + noun; this / that / these / those"],
                  ["Schedule & Closing", "on [day] at [time] / Nice to meet you!"]
                ]
              }
            ],
            ejemplos: [
              { en: "Hello! My name is Camila and I am fifteen years old.", es: "Hola, me llamo Camila y tengo quince años." },
              { en: "I am from Mexico and I study at CETIs 37.", es: "Soy de México y estudio en el CETIs 37." },
              { en: "This is my backpack, and my mother bought it for me.", es: "Esta es mi mochila y mi mamá me la compró." },
              { en: "My favorite class is on Tuesday at eleven o'clock. Nice to meet you!", es: "Mi clase favorita es el martes a las once en punto, ¡mucho gusto en conocerte!" }
            ],
            ejercicios: generar20Ejercicios([
              {
                pregunta: "Choose the well-written introduction:",
                opciones: [
                  "Hi! I am Diego, I have 15 years, and her sister is 12.",
                  "Hi! I am Diego, I am 15 years old, and my sister is 12.",
                  "Hi! I is Diego, I am 15 years old, and my sister are 12."
                ],
                correcta: 1,
                porqueError: "Usa 'I am 15 years old' para la edad y 'my sister is' en singular."
              },
              {
                pregunta: "This is ___ brother; ___ name is Leo.",
                opciones: ["my / his", "mine / he", "I / her"],
                correcta: 0,
                porqueError: "'My' va antes de 'brother' y 'his' indica pertenencia masculina."
              },
              {
                pregunta: "Our English session is ___ Thursday ___ ten o'clock.",
                opciones: ["in / on", "on / at", "at / in"],
                correcta: 1,
                porqueError: "Se usa 'on' antes del día ('Thursday') y 'at' antes de la hora ('ten o'clock')."
              },
              {
                pregunta: "Those are ___ books over there, and this is ___ pen here.",
                opciones: ["their / my", "they / me", "them / mine"],
                correcta: 0,
                porqueError: "Ambos espacios van antes de sustantivo ('books' y 'pen'), por lo que llevan posesivos ('their', 'my')."
              },
              {
                pregunta: "Choose a natural closing:",
                opciones: ["Nice to meet you! Have a great day!", "Good morning! I am not here.", "What time is it? No, I am not."],
                correcta: 0,
                porqueError: "Es un cierre cordial y coherente al terminar una presentación."
              }
            ]),
            resumenUnidad:
              "You integrated greetings, To Be, possessives, demonstratives, and time expressions into a complete personal profile.",
            puntosClave: [
              "Check subject-verb agreement with To Be.",
              "Match possessives and demonstratives to number and distance.",
              "Capitalize proper nouns, days, and months."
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
