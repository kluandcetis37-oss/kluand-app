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

  window.KluandSemestre1 = {
    titulo: "Semestre 1 · Inglés I — To Be, or Not to Be, That Is the Question",

    propositos: [
      // =========================================================================
      // PROPÓSITO FORMATIVO 1
      // =========================================================================
      {
        id: "s1_p1",
        num: 1,
        icono: "👋",
        titulo: "Propósito 1: Se presenta y presenta a otras personas en distintos contextos sociales y culturales",
        descripcion: "Presenta información personal, pronombres, sustantivos, números, países, nacionalidades y saludos con el verbo to be afirmativo.",
        contenidos: [
          crearContenido({
            id: "s1_p1_c1",
            titulo: "Contenido 1: Verbo To Be (Forma Afirmativa)",
            resumenCorto: "Conjugación afirmativa (am, is, are), estructura y contracciones cotidianas.",
            subcontenidos: [
              "¿Qué es y para qué sirve el verbo To Be?",
              "Estructura: Sujeto + am / is / are + complemento",
              "Contracciones: I'm, He's, She's, It's, You're, We're, They're"
            ],
            explicacion:
              "El verbo 'to be' significa 'ser' o 'estar' en presente. Sirve para identificar personas o cosas, indicar edad, nacionalidad, profesión, lugar o estado de ánimo.\n\n" +
              "• Regla clave: En inglés SIEMPRE se escribe un sujeto antes del verbo.\n" +
              "• Estructura: Sujeto + am / is / are + complemento.\n" +
              "• En el habla diaria se usan contracciones ('I'm', 'He's', 'She's', 'It's', 'You're', 'We're', 'They're').",
            tablas: [
              {
                titulo: "Verbo To Be — Afirmativa y Contracciones",
                encabezados: ["Sujeto", "Forma Completa", "Contracción", "Uso / Significado"],
                filas: [
                  ["I", "I am", "I'm", "Yo soy / estoy"],
                  ["You", "You are", "You're", "Tú eres / estás; ustedes son / están"],
                  ["He / She / It", "He / She / It is", "He's / She's / It's", "Él / Ella / Eso es o está"],
                  ["We / They", "We / They are", "We're / They're", "Nosotros / Ellos son o están"]
                ]
              }
            ],
            ejemplos: [
              { en: "I am a student at CETIs 37.", es: "Soy estudiante en el CETIs 37." },
              { en: "She is my classmate from Mexico.", es: "Ella es mi compañera de clase de México." },
              { en: "He is very friendly and helpful.", es: "Él es muy amable y servicial." },
              { en: "It is a new English notebook.", es: "Es un cuaderno nuevo de inglés." },
              { en: "We are ready for the first class.", es: "Estamos listos para la primera clase." },
              { en: "You are a great partner in the team.", es: "Eres un gran compañero en el equipo." },
              { en: "They are happy in the school library.", es: "Ellos están contentos en la biblioteca escolar." },
              { en: "I'm excited to practice English today.", es: "Estoy emocionado por practicar inglés hoy." }
            ],
            ejerciciosBase: [
              { pregunta: "I ___ a new student at CETIs 37.", opciones: ["am", "is", "are"], correcta: 0, porqueError: "Con 'I' siempre corresponde 'am' (o 'I'm')." },
              { pregunta: "She ___ my best friend.", opciones: ["am", "is", "are"], correcta: 1, porqueError: "Con 'she' se emplea 'is'." },
              { pregunta: "We ___ in the classroom right now.", opciones: ["am", "is", "are"], correcta: 2, porqueError: "Con 'we' se utiliza 'are'." },
              { pregunta: "They ___ from Puebla.", opciones: ["am", "is", "are"], correcta: 2, porqueError: "Con 'they' se utiliza 'are'." },
              { pregunta: "He ___ fifteen years old.", opciones: ["am", "is", "are"], correcta: 1, porqueError: "Con 'he' la forma afirmativa es 'is'." }
            ],
            resumenUnidad: "Dominaste el uso afirmativo de am, is, are y sus contracciones en presentaciones y descripciones.",
            puntosClave: [
              "I -> am (I'm); He/She/It -> is ('s); You/We/They -> are ('re).",
              "Nunca omitas el sujeto antes del verbo.",
              "Úsalo para identidad, edad, origen, lugares y estados."
            ]
          }),

          crearContenido({
            id: "s1_p1_c2",
            titulo: "Contenido 2: Pronombres Personales",
            resumenCorto: "Pronombres de sujeto, pronunciación guiada, equivalencia en español y reglas de uso.",
            subcontenidos: [
              "¿Qué son y para qué se usan los pronombres personales?",
              "Tabla: Inglés, pronunciación guiada y español",
              "Reglas de 'I' en mayúscula, 'It' singular y 'They' plural"
            ],
            explicacion:
              "Los pronombres personales de sujeto sustituyen a nombres de personas, animales o cosas para evitar repeticiones.\n\n" +
              "• 'I' siempre va en mayúscula.\n" +
              "• 'You' sirve para singular ('tú/usted') y plural ('ustedes').\n" +
              "• 'It' se usa para cosas, animales, lugares o clima en singular; 'They' se usa para plurales.",
            tablas: [
              {
                titulo: "Pronombres Personales de Sujeto",
                encabezados: ["Inglés", "Pronunciación en inglés", "Español"],
                filas: [
                  ["I", "/ai/", "Yo"],
                  ["You", "/iú/", "Tú / Usted / Ustedes"],
                  ["He", "/jí/", "Él"],
                  ["She", "/shí/", "Ella"],
                  ["It", "/it/", "Eso / Ello (cosa, animal, clima)"],
                  ["We", "/uí/", "Nosotros / Nosotras"],
                  ["They", "/déi/", "Ellos / Ellas"]
                ]
              }
            ],
            ejemplos: [
              { en: "I live in Mexico.", es: "Yo vivo en México." },
              { en: "You are my lab partner.", es: "Tú eres mi compañero/a de laboratorio." },
              { en: "He plays soccer on Fridays.", es: "Él juega fútbol los viernes." },
              { en: "She speaks English and Spanish.", es: "Ella habla inglés y español." },
              { en: "It is a very big school.", es: "Es una escuela muy grande." },
              { en: "We study together every afternoon.", es: "Nosotros estudiamos juntos cada tarde." },
              { en: "They are from CETIs 37.", es: "Ellos son del CETIs 37." },
              { en: "You and I are good friends.", es: "Tú y yo somos buenos amigos." }
            ],
            ejerciciosBase: [
              { pregunta: "Sofía is my sister. ___ is a student.", opciones: ["He", "She", "It"], correcta: 1, porqueError: "'Sofía' es mujer en singular, por lo que corresponde 'She'." },
              { pregunta: "Carlos is my brother. ___ is tall.", opciones: ["He", "She", "They"], correcta: 0, porqueError: "'Carlos' es hombre en singular, por lo que corresponde 'He'." },
              { pregunta: "The dog is friendly. ___ is small.", opciones: ["He", "It", "We"], correcta: 1, porqueError: "Un animal en singular se reemplaza con 'It'." },
              { pregunta: "Ana and I are friends. ___ study together.", opciones: ["They", "We", "You"], correcta: 1, porqueError: "'Ana and I' incluye a 'I', por lo que equivale a 'We'." },
              { pregunta: "The books are on the desk. ___ are new.", opciones: ["It", "They", "He"], correcta: 1, porqueError: "Objetos en plural ('books') se reemplazan con 'They'." }
            ],
            resumenUnidad: "Identificaste los 7 pronombres personales, su pronunciación y cómo sustituyen nombres.",
            puntosClave: [
              "Son 7: I, You, He, She, It, We, They.",
              "'I' siempre va en mayúscula.",
              "'It' es singular neutro; 'They' es plural."
            ]
          }),

          crearContenido({
            id: "s1_p1_c3",
            titulo: "Contenido 3: Sustantivos Comunes y Propios; Singulares y Plurales",
            resumenCorto: "Sustantivos comunes vs. propios y reglas de plurales regulares e irregulares.",
            subcontenidos: [
              "Sustantivos comunes (minúscula) vs. propios (mayúscula)",
              "Reglas de plural: -s, -es, -ies",
              "Plurales irregulares: children, people, men, women"
            ],
            explicacion:
              "Los sustantivos nombran personas, lugares, objetos o ideas.\n\n" +
              "• Comunes: nombres generales en minúscula ('book, city, student'). Propios: nombres específicos SIEMPRE en mayúscula ('Andrea, Mexico, CETIs 37, Monday').\n" +
              "• Plurales: añade '-s' por regla general ('books'); '-es' si termina en -s, -x, -ch, -sh ('boxes, buses'); '-ies' si termina en consonante + 'y' ('cities'); y aprende irregulares como 'child -> children' y 'person -> people'.",
            tablas: [
              {
                titulo: "Clasificación y Plurales de Sustantivos",
                encabezados: ["Tipo / Regla", "Singular", "Plural"],
                filas: [
                  ["Propios (Mayúscula)", "Mexico / Monday / Sofía", "Mexico / Mondays / Sofías"],
                  ["Regla general (+s)", "book / pen", "books / pens"],
                  ["Terminación -s, -x, -ch, -sh (+es)", "box / bus / watch", "boxes / buses / watches"],
                  ["Consonante + y (-> -ies)", "city / country", "cities / countries"],
                  ["Irregulares", "child / person / man / woman", "children / people / men / women"]
                ]
              }
            ],
            ejemplos: [
              { en: "Elena is a new student at CETIs 37.", es: "Elena es una nueva estudiante en el CETIs 37." },
              { en: "We have three English books in our bag.", es: "Tenemos tres libros de inglés en nuestra mochila." },
              { en: "Mexico City is a very large city.", es: "La Ciudad de México es una ciudad muy grande." },
              { en: "There are two buses near the school.", es: "Hay dos autobuses cerca de la escuela." },
              { en: "Those children are playing in the yard.", es: "Esos niños están jugando en el patio." },
              { en: "My friend bought two boxes of pencils.", es: "Mi amigo compró dos cajas de lápices." },
              { en: "English is my favorite subject.", es: "Inglés es mi materia favorita." },
              { en: "People from many towns study here.", es: "Personas de muchos pueblos estudian aquí." }
            ],
            ejerciciosBase: [
              { pregunta: "Choose the proper noun:", opciones: ["student", "Claudia", "notebook"], correcta: 1, porqueError: "'Claudia' es un nombre propio y lleva mayúscula inicial." },
              { pregunta: "Plural of 'box':", opciones: ["boxs", "boxes", "boxies"], correcta: 1, porqueError: "Los sustantivos terminados en '-x' forman su plural con '-es': 'boxes'." },
              { pregunta: "Plural of 'city':", opciones: ["citys", "cities", "cityes"], correcta: 1, porqueError: "Consonante + 'y' cambia a '-ies': 'cities'." },
              { pregunta: "Plural of 'child':", opciones: ["childs", "children", "childrens"], correcta: 1, porqueError: "'child' tiene plural irregular: 'children'." },
              { pregunta: "Plural of 'person':", opciones: ["persons", "people", "peoples"], correcta: 1, porqueError: "El plural común de 'person' es 'people'." }
            ],
            resumenUnidad: "Diferenciaste sustantivos comunes y propios y formaste plurales regulares e irregulares.",
            puntosClave: [
              "Sustantivos propios siempre van con mayúscula inicial.",
              "Usa '-s' general, '-es' tras -s/-x/-ch/-sh y '-ies' tras consonante + y.",
              "Irregulares clave: child -> children, person -> people, man -> men, woman -> women."
            ]
          }),

          crearContenido({
            id: "s1_p1_c4",
            titulo: "Contenido 4: Información Personal (Name, Age, Nationality)",
            resumenCorto: "Estructuras para decir y preguntar nombre, edad y nacionalidad.",
            subcontenidos: [
              "Nombre: My name is... / What is your name?",
              "Edad con verbo To Be: I am ... years old / How old are you?",
              "Nacionalidad: I am Mexican / What is your nationality?"
            ],
            explicacion:
              "Para dar o pedir información personal básica en inglés:\n\n" +
              "• Nombre: 'My name is...' o 'I'm...'. Pregunta: 'What is your name?'.\n" +
              "• Edad: Se expresa con 'to be' ('I am 16 years old'), nunca con 'have'. Pregunta: 'How old are you?'.\n" +
              "• Nacionalidad: Se dice 'I am Mexican', 'She is Canadian' (con mayúscula inicial).",
            tablas: [
              {
                titulo: "Datos Personales Básicos",
                encabezados: ["Dato", "Pregunta", "Respuesta"],
                filas: [
                  ["Name", "What is your name?", "My name is Valeria. / I'm Valeria."],
                  ["Age", "How old are you?", "I am sixteen years old."],
                  ["Nationality", "What is your nationality?", "I am Mexican."]
                ]
              }
            ],
            ejemplos: [
              { en: "My name is Valeria Gómez.", es: "Mi nombre es Valeria Gómez." },
              { en: "I am sixteen years old.", es: "Tengo dieciséis años." },
              { en: "I am Mexican and I study at CETIs 37.", es: "Soy mexicano/a y estudio en el CETIs 37." },
              { en: "His name is Diego and he is fifteen.", es: "Su nombre es Diego y tiene quince años." },
              { en: "Her name is Camila and she is Colombian.", es: "Su nombre es Camila y es colombiana." },
              { en: "What is your name and how old are you?", es: "¿Cuál es tu nombre y cuántos años tienes?" },
              { en: "What is your nationality?", es: "¿Cuál es tu nacionalidad?" },
              { en: "They are seventeen years old and very friendly.", es: "Tienen diecisiete años y son muy amigables." }
            ],
            ejerciciosBase: [
              { pregunta: "My ___ is Sebastián.", opciones: ["name", "old", "from"], correcta: 0, porqueError: "Para presentar tu nombre se usa 'My name is...'." },
              { pregunta: "I ___ sixteen years old.", opciones: ["have", "am", "has"], correcta: 1, porqueError: "En inglés la edad se expresa con 'to be' ('I am'), no con 'have'." },
              { pregunta: "She is ___.", opciones: ["Mexico", "Mexican", "mexican"], correcta: 1, porqueError: "'Mexican' es una nacionalidad y se escribe con mayúscula inicial." },
              { pregunta: "___ old are you?", opciones: ["What", "How", "Who"], correcta: 1, porqueError: "Para preguntar la edad se dice 'How old are you?'." },
              { pregunta: "___ is your nationality?", opciones: ["How", "What", "Where"], correcta: 1, porqueError: "Para pedir la nacionalidad se usa 'What is your nationality?'." }
            ],
            resumenUnidad: "Aprendiste a preguntar y responder por nombre, edad y nacionalidad.",
            puntosClave: [
              "Edad siempre con verbo To Be: 'I am ... years old'.",
              "Pregunta por nombre ('What is your name?'), edad ('How old are you?') y nacionalidad ('What is your nationality?').",
              "Nacionalidades siempre en mayúscula."
            ]
          }),

          crearContenido({
            id: "s1_p1_c5",
            titulo: "Contenido 5: Números Cardinales y Ordinales",
            resumenCorto: "Números cardinales (cantidad/edad) y ordinales (orden, pisos y fechas).",
            subcontenidos: [
              "Cardinales: one, two, three... twenty, forty, one hundred",
              "Ordinales: first (1st), second (2nd), third (3rd), fifth (5th), ninth (9th)...",
              "Cuándo usar cada uno en contexto escolar y cotidiano"
            ],
            explicacion:
              "• Números cardinales ('one, two, three, ten, twenty, forty, one hundred'): expresan cantidad, conteo y edad.\n" +
              "• Números ordinales ('first, second, third, fourth, fifth...'): expresan orden, posición, pisos o fechas.\n" +
              "• Cuida ortografías como 'forty' (sin 'u'), 'fifth', 'ninth', 'twelfth' y 'twentieth'.",
            tablas: [
              {
                titulo: "Cardinales y Ordinales Clave",
                encabezados: ["Valor", "Cardinal", "Ordinal"],
                filas: [
                  ["1 / 1st", "one", "first"],
                  ["2 / 2nd", "two", "second"],
                  ["3 / 3rd", "three", "third"],
                  ["5 / 5th", "five", "fifth"],
                  ["9 / 9th", "nine", "ninth"],
                  ["12 / 12th", "twelve", "twelfth"],
                  ["20 / 20th", "twenty", "twentieth"]
                ]
              }
            ],
            ejemplos: [
              { en: "I have twenty-five English words in my list.", es: "Tengo veinticinco palabras en inglés en mi lista." },
              { en: "This is my first year at CETIs 37.", es: "Este es mi primer año en el CETIs 37." },
              { en: "She finished in second place.", es: "Ella terminó en segundo lugar." },
              { en: "Our classroom is on the third floor.", es: "Nuestro salón está en el tercer piso." },
              { en: "There are thirty students in the group.", es: "Hay treinta estudiantes en el grupo." },
              { en: "Today is the fifth of May.", es: "Hoy es el cinco de mayo." },
              { en: "He is twelve years old.", es: "Él tiene doce años." },
              { en: "We are on the tenth page.", es: "Estamos en la décima página." }
            ],
            ejerciciosBase: [
              { pregunta: "Ordinal number for 1st:", opciones: ["oneth", "first", "one"], correcta: 1, porqueError: "1st se escribe 'first'." },
              { pregunta: "Ordinal number for 2nd:", opciones: ["second", "twoth", "two"], correcta: 0, porqueError: "2nd se escribe 'second'." },
              { pregunta: "Ordinal number for 3rd:", opciones: ["threeth", "third", "three"], correcta: 1, porqueError: "3rd se escribe 'third'." },
              { pregunta: "Cardinal number for 40:", opciones: ["fourty", "forty", "fortieth"], correcta: 1, porqueError: "40 en inglés se escribe 'forty' (sin 'u')." },
              { pregunta: "Our classroom is on the ___ floor.", opciones: ["three", "third", "thirty"], correcta: 1, porqueError: "Para pisos de un edificio se emplea número ordinal: 'third'." }
            ],
            resumenUnidad: "Distingues números cardinales (cantidad) y ordinales (orden, pisos y fechas).",
            puntosClave: [
              "Cardinales = cantidad y edad.",
              "Ordinales = orden, posición, pisos y fechas.",
              "Revisa ortografía de 'forty', 'fifth', 'ninth', 'twelfth' y 'twentieth'."
            ]
          }),

          crearContenido({
            id: "s1_p1_c6",
            titulo: "Contenido 6: Países y Nacionalidades",
            resumenCorto: "Relación entre países y nacionalidades, uso de 'from' y mayúsculas.",
            subcontenidos: [
              "I am from + país vs. I am + nacionalidad",
              "Tabla de países y nacionalidades frecuentes",
              "Mayúscula inicial obligatoria en países y nacionalidades"
            ],
            explicacion:
              "Para hablar del lugar de origen se usa 'from + país' ('I am from Mexico'), y para indicar el gentilicio se usa directamente 'to be + nacionalidad' ('I am Mexican').\n\n" +
              "• Tanto los países como las nacionalidades se escriben siempre con mayúscula inicial.",
            tablas: [
              {
                titulo: "Países y Nacionalidades",
                encabezados: ["País", "Nacionalidad", "Ejemplo"],
                filas: [
                  ["Mexico", "Mexican", "I am from Mexico. / I am Mexican."],
                  ["United States", "American", "He is from the US. / He is American."],
                  ["Canada", "Canadian", "She is from Canada. / She is Canadian."],
                  ["Spain", "Spanish", "They are from Spain. / They are Spanish."],
                  ["Brazil / Colombia", "Brazilian / Colombian", "He is Brazilian. / She is Colombian."],
                  ["Japan / France", "Japanese / French", "Yuki is Japanese. / Luc is French."]
                ]
              }
            ],
            ejemplos: [
              { en: "Mexico is a great country, and I am Mexican.", es: "México es un gran país y soy mexicano/a." },
              { en: "She is from Canada; she is Canadian.", es: "Ella es de Canadá; es canadiense." },
              { en: "He is from the United States; he is American.", es: "Él es de Estados Unidos; es estadounidense." },
              { en: "They are from Spain and speak Spanish.", es: "Ellos son de España y hablan español." },
              { en: "Mateo is from Brazil; he is Brazilian.", es: "Mateo es de Brasil; es brasileño." },
              { en: "Yuki is from Japan; she is Japanese.", es: "Yuki es de Japón; es japonesa." },
              { en: "Lucía is from Colombia; she is Colombian.", es: "Lucía es de Colombia; es colombiana." },
              { en: "Where are you from? I am from Mexico.", es: "¿De dónde eres? Soy de México." }
            ],
            ejerciciosBase: [
              { pregunta: "Nationality for Mexico:", opciones: ["Mexico", "Mexican", "mexican"], correcta: 1, porqueError: "La nacionalidad de Mexico es 'Mexican' (con mayúscula)." },
              { pregunta: "Country for Canadian:", opciones: ["Canada", "Canadia", "canadian"], correcta: 0, porqueError: "El país correspondiente a Canadian es 'Canada'." },
              { pregunta: "I am ___ Mexico.", opciones: ["of", "from", "in"], correcta: 1, porqueError: "Para indicar origen de un país se usa 'from'." },
              { pregunta: "She is from Brazil. She is ___.", opciones: ["Brazil", "Brazilian", "Brazilese"], correcta: 1, porqueError: "De Brazil se forma 'Brazilian'." },
              { pregunta: "Where ___ you from?", opciones: ["am", "is", "are"], correcta: 2, porqueError: "Con 'you' la pregunta de procedencia usa 'are'." }
            ],
            resumenUnidad: "Expresaste país de origen ('from + país') y nacionalidad ('to be + nacionalidad') con mayúsculas.",
            puntosClave: [
              "Usa 'from' antes del país ('from Mexico'), no antes de la nacionalidad ('I am Mexican').",
              "Países y nacionalidades siempre llevan mayúscula inicial.",
              "Pregunta común: 'Where are you from?'."
            ]
          }),

          crearContenido({
            id: "s1_p1_c7",
            titulo: "Contenido 7: Saludos Formales e Informales",
            resumenCorto: "Saludos y despedidas según la hora del día y el contexto social o escolar.",
            subcontenidos: [
              "Formales: Good morning, Good afternoon, Good evening, Nice to meet you",
              "Informales: Hi, Hey, What's up?, How are you doing?",
              "Despedidas: Good night, Goodbye, Bye, See you later, See you tomorrow"
            ],
            explicacion:
              "La elección de un saludo o despedida depende de la hora del día y del nivel de confianza.\n\n" +
              "• Formales: con profesores, directivos o personas conocidas recientemente ('Good morning', 'Good afternoon', 'Good evening', 'Nice to meet you').\n" +
              "• Informales: con amigos y compañeros ('Hi', 'Hey', 'What's up?').\n" +
              "• 'Good evening' saluda al llegar por la noche; 'Good night' despide de noche o al ir a dormir.",
            tablas: [
              {
                titulo: "Saludos y Despedidas",
                encabezados: ["Contexto", "Expresión", "Uso"],
                filas: [
                  ["Formal (Mañana / Tarde)", "Good morning / Good afternoon", "Saludos de mañana o tarde"],
                  ["Formal (Noche - llegada)", "Good evening", "Saludo al llegar por la noche"],
                  ["Formal (Presentación)", "Nice to meet you (too)", "Al conocer a alguien"],
                  ["Informal", "Hi / Hey / What's up?", "Con amigos y compañeros"],
                  ["Despedida", "Good night / Goodbye / See you later", "Al despedirse o dormir"]
                ]
              }
            ],
            ejemplos: [
              { en: "Good morning, teacher. How are you?", es: "Buenos días, profesor/a. ¿Cómo está?" },
              { en: "Hi! How are you doing today?", es: "¡Hola! ¿Cómo te va hoy?" },
              { en: "Good afternoon, everyone.", es: "Buenas tardes a todos/as." },
              { en: "Good evening, Mr. Hernández.", es: "Buenas noches (al llegar), Sr. Hernández." },
              { en: "Nice to meet you! My name is Sofía.", es: "¡Mucho gusto! Mi nombre es Sofía." },
              { en: "Hey! See you tomorrow in class.", es: "¡Ey! Nos vemos mañana en clase." },
              { en: "Good night, Mom. See you in the morning.", es: "Buenas noches (al ir a dormir), mamá. Nos vemos en la mañana." },
              { en: "Have a nice day! Goodbye.", es: "¡Que tengas un buen día! Adiós." }
            ],
            ejerciciosBase: [
              { pregunta: "Formal greeting at 9:00 AM:", opciones: ["Good night", "Good morning", "What's up"], correcta: 1, porqueError: "A las 9:00 AM corresponde 'Good morning'." },
              { pregunta: "Informal greeting with a friend:", opciones: ["Good evening, sir", "Hi!", "How do you do?"], correcta: 1, porqueError: "'Hi!' es un saludo informal." },
              { pregunta: "Greeting when arriving at 8:00 PM:", opciones: ["Good night", "Good evening", "Good morning"], correcta: 1, porqueError: "Al llegar por la noche se dice 'Good evening'." },
              { pregunta: "Farewell when going to sleep:", opciones: ["Good evening", "Good night", "Nice to meet you"], correcta: 1, porqueError: "Al ir a dormir o despedirse de noche se usa 'Good night'." },
              { pregunta: "Polite phrase when meeting someone new:", opciones: ["See you later", "Nice to meet you", "Good night"], correcta: 1, porqueError: "Al conocer a alguien se dice 'Nice to meet you'." }
            ],
            resumenUnidad: "Seleccionaste saludos y despedidas formales o informales según la hora y el contexto.",
            puntosClave: [
              "'Good evening' = saludo al llegar de noche; 'Good night' = despedida de noche.",
              "Trato formal con docentes y autoridades; informal con compañeros.",
              "Responde a 'Nice to meet you' con 'Nice to meet you too!'."
            ]
          })
        ]
      },

      // =========================================================================
      // PROPÓSITO FORMATIVO 2
      // =========================================================================
      {
        id: "s1_p2",
        num: 2,
        icono: "🗣️",
        titulo: "Propósito 2: Sigue indicaciones y participa en interacciones básicas dentro del aula",
        descripcion: "Comprende y formula imperativos, materiales y verbos escolares y expresiones útiles en clase.",
        contenidos: [
          crearContenido({
            id: "s1_p2_c1",
            titulo: "Contenido 1: Imperativos (Formas Afirmativa y Negativa)",
            resumenCorto: "Órdenes e instrucciones directas con verbo base y negación con Don't.",
            subcontenidos: [
              "Afirmativo: Verbo en forma base (+ Please)",
              "Negativo: Don't + verbo en forma base",
              "Uso en instrucciones y normas del aula"
            ],
            explicacion:
              "Los imperativos sirven para dar instrucciones, órdenes, consejos o peticiones directas.\n\n" +
              "• Afirmativo: comienza directamente con el verbo en forma simple ('Open your book', 'Sit down').\n" +
              "• Negativo: comienza con 'Don't' + verbo en forma simple ('Don't talk', 'Don't use your phone').\n" +
              "• Agregar 'please' vuelve la instrucción más cortés.",
            tablas: [
              {
                titulo: "Imperativos Afirmativos y Negativos",
                encabezados: ["Forma", "Estructura", "Ejemplo"],
                filas: [
                  ["Afirmativa", "Verbo base + complemento", "Open your notebook."],
                  ["Negativa", "Don't + verbo base + complemento", "Don't use your phone in class."],
                  ["Cortés", "Please + imperativo / imperativo, please", "Please listen carefully."]
                ]
              }
            ],
            ejemplos: [
              { en: "Open your notebook.", es: "Abre tu libreta." },
              { en: "Listen carefully to the audio.", es: "Escucha con atención el audio." },
              { en: "Please sit down.", es: "Por favor, siéntate." },
              { en: "Don't use your phone in class.", es: "No uses tu teléfono en clase." },
              { en: "Don't run in the hallway.", es: "No corras en el pasillo." },
              { en: "Write your name on the page.", es: "Escribe tu nombre en la página." },
              { en: "Don't forget your homework.", es: "No olvides tu tarea." },
              { en: "Stand up, please.", es: "Ponte de pie, por favor." }
            ],
            ejerciciosBase: [
              { pregunta: "___ your book to page ten.", opciones: ["Open", "Opens", "Opening"], correcta: 0, porqueError: "El imperativo afirmativo usa el verbo en forma base sin conjugar: 'Open'." },
              { pregunta: "___ talk while the teacher is speaking.", opciones: ["No", "Don't", "Not"], correcta: 1, porqueError: "La forma negativa del imperativo inicia con 'Don't'." },
              { pregunta: "___ your name at the top of the sheet.", opciones: ["Write", "Writes", "Wrote"], correcta: 0, porqueError: "Usa la forma base del verbo: 'Write'." },
              { pregunta: "___ forget to bring your ID.", opciones: ["Don't", "Doesn't", "Aren't"], correcta: 0, porqueError: "Para negar una instrucción en imperativo se usa 'Don't'." },
              { pregunta: "Please ___ down and take out your pen.", opciones: ["sit", "sits", "sitting"], correcta: 0, porqueError: "El imperativo lleva el verbo simple: 'sit'." }
            ],
            resumenUnidad: "Formulaste instrucciones afirmativas y negativas claras para el entorno escolar.",
            puntosClave: [
              "Afirmativo = verbo en forma base ('Listen', 'Read').",
              "Negativo = 'Don't' + verbo en forma base ('Don't run').",
              "Usa 'please' para sonar amable."
            ]
          }),

          crearContenido({
            id: "s1_p2_c2",
            titulo: "Contenido 2: Instrucciones y Materiales Comunes del Aula",
            resumenCorto: "Vocabulario de útiles y mobiliario escolar en indicaciones cotidianas.",
            subcontenidos: [
              "Materiales: pencil, pen, eraser, ruler, notebook, textbook, scissors, glue, backpack",
              "Espacio del aula: board, desk, chair, marker, dictionary, worksheet",
              "Instrucciones con materiales escolares"
            ],
            explicacion:
              "Conocer el nombre de los materiales e instrucciones del aula facilita seguir indicaciones desde el primer día de clases.\n\n" +
              "• Ejemplos de útiles: 'pencil' (lápiz), 'pen' (pluma), 'eraser' (goma), 'ruler' (regla), 'notebook' (libreta), 'backpack' (mochila).\n" +
              "• Se combinan con verbos como 'take out' (sacar), 'put' (poner), 'use' (usar) o 'look at' (mirar).",
            tablas: [
              {
                titulo: "Materiales y Elementos del Aula",
                encabezados: ["Inglés", "Español", "Uso frecuente en clase"],
                filas: [
                  ["pencil / pen", "lápiz / pluma", "Write or draw notes"],
                  ["eraser / ruler", "goma / regla", "Erase mistakes / draw straight lines"],
                  ["notebook / textbook", "libreta / libro de texto", "Take notes / follow lessons"],
                  ["backpack / desk", "mochila / pupitre o escritorio", "Carry supplies / work in class"],
                  ["board / marker", "pintarrón / marcador", "Read or write explanations"]
                ]
              }
            ],
            ejemplos: [
              { en: "Put your pencil on the desk.", es: "Pon tu lápiz sobre el escritorio." },
              { en: "I need a blue pen and an eraser.", es: "Necesito una pluma azul y una goma." },
              { en: "Take out your English notebook.", es: "Saca tu libreta de inglés." },
              { en: "Look at the whiteboard, please.", es: "Mira el pintarrón, por favor." },
              { en: "Pass out the worksheets.", es: "Repartan las hojas de trabajo." },
              { en: "Use a ruler to draw a line.", es: "Usa una regla para trazar una línea." },
              { en: "Keep your backpack under your desk.", es: "Mantén tu mochila debajo de tu escritorio." },
              { en: "Check the dictionary for new words.", es: "Consulta el diccionario para palabras nuevas." }
            ],
            ejerciciosBase: [
              { pregunta: "You use an ___ to remove pencil marks.", opciones: ["eraser", "ruler", "backpack"], correcta: 0, porqueError: "'eraser' es la goma para borrar marcas de lápiz." },
              { pregunta: "You draw a straight line with a ___.", opciones: ["ruler", "glue", "chair"], correcta: 0, porqueError: "'ruler' es la regla." },
              { pregunta: "You carry your books inside a ___.", opciones: ["board", "backpack", "marker"], correcta: 1, porqueError: "'backpack' es la mochila." },
              { pregunta: "Take out your ___ to write class notes.", opciones: ["notebook", "eraser", "chair"], correcta: 0, porqueError: "'notebook' es la libreta donde se toman apuntes." },
              { pregunta: "Look at the ___ to see the teacher's examples.", opciones: ["whiteboard", "glue", "ruler"], correcta: 0, porqueError: "'whiteboard' es el pintarrón donde se escriben ejemplos." }
            ],
            resumenUnidad: "Identificaste útiles y elementos del aula y los aplicaste en instrucciones escolares.",
            puntosClave: [
              "Domina 'pencil, pen, eraser, ruler, notebook, backpack, whiteboard'.",
              "Asocia cada objeto con su acción en clase ('take out', 'put', 'look at')."
            ]
          }),

          crearContenido({
            id: "s1_p2_c3",
            titulo: "Contenido 3: Verbos Frecuentes para Actividades Escolares",
            resumenCorto: "Verbos de acción en clase: open, close, read, listen, write, repeat, match, check.",
            subcontenidos: [
              "Lectura y escucha: read, listen, look, check",
              "Producción e interacción: write, repeat, speak, answer, complete",
              "Organización en actividades: open, close, underline, circle, match"
            ],
            explicacion:
              "Durante una clase de inglés, los docentes emplean verbos de acción precisos para indicar qué habilidad vas a trabajar.\n\n" +
              "• 'Read' = leer; 'Listen' = escuchar; 'Write' = escribir; 'Repeat' = repetir.\n" +
              "• 'Open' y 'close' se usan para libros, puertas o archivos; 'match' = relacionar; 'complete' = completar.",
            tablas: [
              {
                titulo: "Verbos Escolares Frecuentes",
                encabezados: ["Verbo", "Español", "Contexto de Actividad"],
                filas: [
                  ["open / close", "abrir / cerrar", "Open/Close your book"],
                  ["read / listen", "leer / escuchar", "Read a text / Listen to an audio"],
                  ["write / repeat", "escribir / repetir", "Write answers / Repeat out loud"],
                  ["complete / match", "completar / relacionar", "Complete blanks / Match columns"],
                  ["underline / check", "subrayar / revisar", "Underline key words / Check work"]
                ]
              }
            ],
            ejemplos: [
              { en: "Read the text on page ten.", es: "Lee el texto de la página diez." },
              { en: "Listen to the conversation twice.", es: "Escucha la conversación dos veces." },
              { en: "Close your book and look at me.", es: "Cierra tu libro y mírame." },
              { en: "Write the answers in your notebook.", es: "Escribe las respuestas en tu libreta." },
              { en: "Repeat the new words out loud.", es: "Repite las palabras nuevas en voz alta." },
              { en: "Underline the correct answer.", es: "Subraya la respuesta correcta." },
              { en: "Match the questions with the answers.", es: "Relaciona las preguntas con las respuestas." },
              { en: "Check your work before you finish.", es: "Revisa tu trabajo antes de terminar." }
            ],
            ejerciciosBase: [
              { pregunta: "___ to the audio track and answer the questions.", opciones: ["Listen", "Write", "Close"], correcta: 0, porqueError: "Para un audio o conversación se usa 'Listen'." },
              { pregunta: "___ the short article and find the main idea.", opciones: ["Read", "Listen", "Close"], correcta: 0, porqueError: "Para un artículo o texto escrito se usa 'Read'." },
              { pregunta: "___ your book; the activity is over.", opciones: ["Close", "Read", "Spell"], correcta: 0, porqueError: "Al terminar la actividad se dice 'Close your book'." },
              { pregunta: "___ the missing words in the sentences.", opciones: ["Complete", "Close", "Listen"], correcta: 0, porqueError: "Rellenar espacios faltantes corresponde a 'Complete'." },
              { pregunta: "___ the correct option with a line.", opciones: ["Underline", "Listen", "Close"], correcta: 0, porqueError: "'Underline' significa subrayar." }
            ],
            resumenUnidad: "Reconociste y aplicaste verbos frecuentes de actividades escolares en instrucciones de clase.",
            puntosClave: [
              "'Listen' va con audios/voces; 'Read' va con textos.",
              "'Complete', 'match' y 'underline' son habituales en ejercicios escritos.",
              "'Check' ayuda a revisar antes de entregar."
            ]
          }),

          crearContenido({
            id: "s1_p2_c4",
            titulo: "Contenido 4: Expresiones Útiles para la Interacción en Clase",
            resumenCorto: "Frases esenciales para pedir ayuda, repetición, traducción, deletreo o permiso.",
            subcontenidos: [
              "Traducción y vocabulario: How do you say ... in English?",
              "Permisos: May I go to the bathroom? / May I come in?",
              "Aclaración: Can you repeat that, please? / How do you spell ...? / I don't understand."
            ],
            explicacion:
              "Participar en clase requiere frases prácticas para comunicarte en inglés cuando necesitas apoyo o permiso.\n\n" +
              "• Pedir traducción: 'How do you say [palabra] in English?'.\n" +
              "• Pedir que repitan: 'Can you repeat that, please?'.\n" +
              "• Pedir permiso: 'May I go to the bathroom, please?' o 'May I come in?'.",
            tablas: [
              {
                titulo: "Expresiones de Aula Esenciales",
                encabezados: ["Expresión en Inglés", "Español", "Cuándo usarla"],
                filas: [
                  ["How do you say ... in English?", "¿Cómo se dice ... en inglés?", "Pedir traducción de una palabra"],
                  ["May I go to the bathroom?", "¿Puedo ir al baño?", "Pedir permiso para salir al baño"],
                  ["Can you repeat that, please?", "¿Puede repetir eso, por favor?", "Pedir que repitan algo"],
                  ["How do you spell ...?", "¿Cómo se deletrea ...?", "Pedir el deletreo de una palabra"],
                  ["I don't understand.", "No entiendo.", "Indicar que necesitas explicación"]
                ]
              }
            ],
            ejemplos: [
              { en: "How do you say 'tarea' in English?", es: "¿Cómo se dice 'tarea' en inglés?" },
              { en: "May I go to the bathroom, please?", es: "¿Puedo ir al baño, por favor?" },
              { en: "Can you repeat that, please?", es: "¿Puedes repetir eso, por favor?" },
              { en: "How do you spell 'backpack'?", es: "¿Cómo se deletrea 'backpack'?" },
              { en: "Sorry, I don't understand this part.", es: "Disculpa, no entiendo esta parte." },
              { en: "Can you speak more slowly, please?", es: "¿Puedes hablar más despacio, por favor?" },
              { en: "May I come in?", es: "¿Puedo pasar?" },
              { en: "Thank you for your help.", es: "Gracias por tu ayuda." }
            ],
            ejerciciosBase: [
              { pregunta: "You want to know the English word for 'ventana'. You ask:", opciones: ["How do you say 'ventana' in English?", "May I go to the bathroom?", "I don't understand."], correcta: 0, porqueError: "'How do you say ... in English?' se usa para pedir una traducción." },
              { pregunta: "You need permission to leave for the restroom. You say:", opciones: ["Can you repeat that?", "May I go to the bathroom, please?", "How do you spell it?"], correcta: 1, porqueError: "'May I go to the bathroom, please?' es la forma cortés de pedir ir al baño." },
              { pregunta: "You didn't hear the instruction clearly. You ask:", opciones: ["Can you repeat that, please?", "May I come in?", "How do you say 'book'?"], correcta: 0, porqueError: "'Can you repeat that, please?' pide repetir lo dicho." },
              { pregunta: "You want to know the letters of a word. You ask:", opciones: ["How do you spell that word?", "May I go to the bathroom?", "Good night."], correcta: 0, porqueError: "'How do you spell...?' pregunta cómo se deletrea." },
              { pregunta: "The explanation is unclear and you need help. You say:", opciones: ["I don't understand.", "See you later.", "Good afternoon."], correcta: 0, porqueError: "'I don't understand.' comunica que no comprendiste." }
            ],
            resumenUnidad: "Incorporaste frases prácticas para pedir permisos, repetición, traducción o ayuda en clase.",
            puntosClave: [
              "'How do you say ... in English?' pide traducción; 'How do you spell ...?' pide deletreo.",
              "'May I go to the bathroom, please?' solicita permiso de forma respetuosa.",
              "'Can you repeat that, please?' ayuda cuando no escuchaste bien."
            ]
          })
        ]
      },

      // =========================================================================
      // PROPÓSITO FORMATIVO 3
      // =========================================================================
      {
        id: "s1_p3",
        num: 3,
        icono: "🏠",
        titulo: "Propósito 3: Identifica y describe objetos y espacios cotidianos del hogar o la escuela",
        descripcion: "Describe objetos y espacios usando adjetivos, demostrativos, artículos, mobiliario, colores y tamaños.",
        contenidos: [
          crearContenido({
            id: "s1_p3_c1",
            titulo: "Contenido 1: Adjetivos Comunes",
            resumenCorto: "Adjetivos calificativos comunes, posición antes del sustantivo y ausencia de plural.",
            subcontenidos: [
              "Adjetivos frecuentes: new, old, clean, dirty, good, bad, easy, difficult, quiet, noisy",
              "Posición en inglés: Adjetivo + Sustantivo",
              "Los adjetivos no cambian en plural"
            ],
            explicacion:
              "Los adjetivos describen cualidades o estados de personas, lugares o cosas.\n\n" +
              "• En inglés van ANTES del sustantivo ('a new classroom', 'an easy exercise') o después del verbo 'to be' ('The classroom is new').\n" +
              "• No tienen género ni forma plural ('good books', nunca 'goods books').",
            tablas: [
              {
                titulo: "Adjetivos Comunes y Opuestos",
                encabezados: ["Adjetivo", "Opuesto", "Ejemplo"],
                filas: [
                  ["new", "old", "a new book / an old chair"],
                  ["clean", "dirty", "a clean desk / a dirty floor"],
                  ["easy", "difficult / hard", "an easy task / a hard question"],
                  ["quiet", "noisy", "a quiet library / a noisy room"],
                  ["good", "bad", "a good grade / a bad day"]
                ]
              }
            ],
            ejemplos: [
              { en: "This is a new classroom.", es: "Este es un salón nuevo." },
              { en: "The exercise is very easy.", es: "El ejercicio es muy fácil." },
              { en: "We have a clean desk.", es: "Tenemos un escritorio limpio." },
              { en: "That bag is heavy.", es: "Esa mochila es pesada." },
              { en: "The library is quiet.", es: "La biblioteca es silenciosa." },
              { en: "It is a good idea.", es: "Es una buena idea." },
              { en: "The old chair is broken.", es: "La silla vieja está rota." },
              { en: "English is fun and useful.", es: "El inglés es divertido y útil." }
            ],
            ejerciciosBase: [
              { pregunta: "Choose the correct word order:", opciones: ["a book new", "a new book", "a news book"], correcta: 1, porqueError: "En inglés el adjetivo va antes del sustantivo ('a new book') y no lleva plural." },
              { pregunta: "Opposite of 'clean':", opciones: ["dirty", "quiet", "easy"], correcta: 0, porqueError: "Lo opuesto a 'clean' (limpio) es 'dirty' (sucio)." },
              { pregunta: "Opposite of 'easy':", opciones: ["difficult", "clean", "new"], correcta: 0, porqueError: "Lo opuesto a 'easy' (fácil) es 'difficult' (difícil)." },
              { pregunta: "Opposite of 'quiet':", opciones: ["noisy", "old", "good"], correcta: 0, porqueError: "Lo opuesto a 'quiet' (tranquilo/silencioso) es 'noisy' (ruidoso)." },
              { pregunta: "Choose the correct plural phrase:", opciones: ["good students", "goods students", "students good"], correcta: 0, porqueError: "Los adjetivos no toman '-s' en plural ('good students')." }
            ],
            resumenUnidad: "Describiste objetos y espacios con adjetivos comunes respetando su orden y forma.",
            puntosClave: [
              "Adjetivo antes del sustantivo ('a clean desk') o tras 'to be' ('The desk is clean').",
              "Los adjetivos nunca se pluralizan en inglés."
            ]
          }),

          crearContenido({
            id: "s1_p3_c2",
            titulo: "Contenido 2: Demostrativos (this, that, these, those)",
            resumenCorto: "Señalamiento de cercanía/lejanía y singular/plural con this, that, these y those.",
            subcontenidos: [
              "Singular: this (cerca) / that (lejos)",
              "Plural: these (cerca) / those (lejos)",
              "Concordancia con is / are y sustantivos"
            ],
            explicacion:
              "Los demostrativos indican la distancia física y el número del sustantivo:\n\n" +
              "• 'This' (singular cerca) y 'These' (plural cerca).\n" +
              "• 'That' (singular lejos) y 'Those' (plural lejos).",
            tablas: [
              {
                titulo: "Sistema de Demostrativos",
                encabezados: ["Distancia", "Singular", "Plural"],
                filas: [
                  ["Cerca (aquí)", "this (+ is)", "these (+ are)"],
                  ["Lejos (allá)", "that (+ is)", "those (+ are)"]
                ]
              }
            ],
            ejemplos: [
              { en: "This book is in my hand.", es: "Este libro está en mi mano." },
              { en: "That window over there is open.", es: "Aquella ventana de allá está abierta." },
              { en: "These markers are mine.", es: "Estos marcadores son míos." },
              { en: "Those students are in the garden.", es: "Aquellos estudiantes están en el jardín." },
              { en: "This is my English notebook.", es: "Esta es mi libreta de inglés." },
              { en: "That is the principal's office.", es: "Aquella es la oficina de la dirección." },
              { en: "Are these your pencils?", es: "¿Estos son tus lápices?" },
              { en: "Those chairs are empty.", es: "Aquellas sillas están vacías." }
            ],
            ejerciciosBase: [
              { pregunta: "You hold one notebook in your hand:", opciones: ["This", "These", "Those"], correcta: 0, porqueError: "Es un objeto singular cercano: 'This'." },
              { pregunta: "You point to desks far in the back:", opciones: ["This", "Those", "That"], correcta: 1, porqueError: "Son varios objetos lejanos (plural): 'Those'." },
              { pregunta: "___ markers right here are blue.", opciones: ["This", "These", "That"], correcta: 1, porqueError: "'markers' es plural y está cerca: 'These'." },
              { pregunta: "Look at ___ tree over there!", opciones: ["that", "these", "those"], correcta: 0, porqueError: "'tree' es singular y está lejos: 'that'." },
              { pregunta: "___ are my shoes here.", opciones: ["This", "These", "That"], correcta: 1, porqueError: "'are' y 'shoes' indican plural cercano: 'These'." }
            ],
            resumenUnidad: "Distingues this, that, these y those según distancia y singular/plural.",
            puntosClave: [
              "this / these = cerca; that / those = lejos.",
              "this / that = singular; these / those = plural."
            ]
          }),

          crearContenido({
            id: "s1_p3_c3",
            titulo: "Contenido 3: Artículos Definidos e Indefinidos (the, a, an)",
            resumenCorto: "Uso de 'a' y 'an' según sonido inicial y 'the' para elementos específicos o conocidos.",
            subcontenidos: [
              "a + sonido consonante (a book, a university)",
              "an + sonido vocálico (an eraser, an hour)",
              "the + sustantivo específico, único o ya conocido"
            ],
            explicacion:
              "• 'A' y 'an' significan 'un' o 'una' en singular: usa 'an' antes de sonido de vocal ('an apple', 'an hour') y 'a' antes de sonido de consonante ('a table', 'a university').\n" +
              "• 'The' ('el, la, los, las') se usa cuando hablamos de algo específico, único o ya mencionado ('the teacher', 'the door').",
            tablas: [
              {
                titulo: "Uso de a, an y the",
                encabezados: ["Artículo", "Regla / Contexto", "Ejemplo"],
                filas: [
                  ["a", "Sonido consonante en singular", "a chair / a university"],
                  ["an", "Sonido vocálico en singular", "an orange / an hour"],
                  ["the", "Específico, único o plural definido", "the classroom / the books"]
                ]
              }
            ],
            ejemplos: [
              { en: "I have a pen and an eraser.", es: "Tengo una pluma y una goma." },
              { en: "She is an honest student.", es: "Ella es una estudiante honesta." },
              { en: "The door of the classroom is closed.", es: "La puerta del salón está cerrada." },
              { en: "He eats an apple at break time.", es: "Él come una manzana en el receso." },
              { en: "This is a new uniform.", es: "Este es un uniforme nuevo." },
              { en: "The moon shines at night.", es: "La luna brilla de noche." },
              { en: "Can you pass me a ruler?", es: "¿Me puedes pasar una regla?" },
              { en: "She is an English teacher.", es: "Ella es profesora de inglés." }
            ],
            ejerciciosBase: [
              { pregunta: "I need ___ eraser.", opciones: ["a", "an", "the"], correcta: 1, porqueError: "'eraser' empieza con sonido vocálico, por lo que lleva 'an'." },
              { pregunta: "She studies at ___ university.", opciones: ["a", "an", "many"], correcta: 0, porqueError: "'university' suena con consonante inicial (/yu/), así que lleva 'a'." },
              { pregunta: "We meet in ___ hour.", opciones: ["a", "an", "few"], correcta: 1, porqueError: "La 'h' de 'hour' es muda y empieza con sonido vocálico: 'an hour'." },
              { pregunta: "Please close ___ classroom door.", opciones: ["a", "an", "the"], correcta: 2, porqueError: "Se refiere a una puerta específica conocida: 'the'." },
              { pregunta: "He has ___ new backpack.", opciones: ["a", "an", "these"], correcta: 0, porqueError: "'new' inicia con sonido consonántico /n/: 'a'." }
            ],
            resumenUnidad: "Aplicaste 'a' y 'an' según el sonido inicial y 'the' para referencias específicas.",
            puntosClave: [
              "Guíate por el sonido inicial, no solo por la letra ('an hour', 'a university').",
              "Usa 'the' para algo específico o ya identificado en el contexto."
            ]
          }),

          crearContenido({
            id: "s1_p3_c4",
            titulo: "Contenido 4: Objetos del Aula y del Hogar",
            resumenCorto: "Vocabulario cotidiano de objetos escolares y domésticos en contexto.",
            subcontenidos: [
              "Objetos del aula: whiteboard, projector, notebook, desk, backpack, clock",
              "Objetos del hogar: lamp, stove, refrigerator, television, blanket, key",
              "Descripción simple de su ubicación o función"
            ],
            explicacion:
              "Conocer objetos cotidianos de la casa y la escuela permite describir entornos familiares con naturalidad.\n\n" +
              "• En el aula: 'whiteboard, projector, desk, notebook, backpack'.\n" +
              "• En el hogar: 'refrigerator, stove, lamp, blanket, television'.",
            tablas: [
              {
                titulo: "Objetos del Aula y del Hogar",
                encabezados: ["Espacio", "Objetos en Inglés", "Español"],
                filas: [
                  ["Aula", "whiteboard / desk / projector", "pintarrón / escritorio / proyector"],
                  ["Hogar (cocina)", "refrigerator / stove / sink", "refrigerador / estufa / lavabo"],
                  ["Hogar (general)", "lamp / blanket / key", "lámpara / cobija / llave"]
                ]
              }
            ],
            ejemplos: [
              { en: "The clock is on the wall.", es: "El reloj está en la pared." },
              { en: "There is a lamp next to the bed.", es: "Hay una lámpara junto a la cama." },
              { en: "The refrigerator is in the kitchen.", es: "El refrigerador está en la cocina." },
              { en: "We sit on chairs in class.", es: "Nos sentamos en sillas en clase." },
              { en: "My notebook is inside my backpack.", es: "Mi libreta está dentro de mi mochila." },
              { en: "The sofa is in the living room.", es: "El sofá está en la sala." },
              { en: "The whiteboard is clean today.", es: "El pintarrón está limpio hoy." },
              { en: "The stove is in the kitchen.", es: "La estufa está en la cocina." }
            ],
            ejerciciosBase: [
              { pregunta: "You keep food cold in a ___.", opciones: ["refrigerator", "whiteboard", "ruler"], correcta: 0, porqueError: "'refrigerator' es el electrodoméstico para conservar alimentos." },
              { pregunta: "You cook meals on a ___.", opciones: ["stove", "chair", "clock"], correcta: 0, porqueError: "'stove' es la estufa." },
              { pregunta: "The teacher writes on the ___.", opciones: ["whiteboard", "blanket", "stove"], correcta: 0, porqueError: "'whiteboard' es el pintarrón del aula." },
              { pregunta: "You use a ___ to unlock a door.", opciones: ["key", "lamp", "desk"], correcta: 0, porqueError: "'key' significa llave." },
              { pregunta: "You turn on a ___ to light a dark corner.", opciones: ["lamp", "stove", "notebook"], correcta: 0, porqueError: "'lamp' es lámpara." }
            ],
            resumenUnidad: "Identificaste objetos frecuentes del aula y del hogar en oraciones cotidianas.",
            puntosClave: [
              "Distingue objetos escolares ('whiteboard, desk') y domésticos ('refrigerator, stove, lamp').",
              "Combínalos con artículos y demostrativos para describir espacios."
            ]
          }),

          crearContenido({
            id: "s1_p3_c5",
            titulo: "Contenido 5: Muebles",
            resumenCorto: "Vocabulario esencial de mobiliario para describir habitaciones y aulas.",
            subcontenidos: [
              "Muebles principales: table, desk, chair, sofa, armchair, bed, closet, bookshelf",
              "Relación entre muebles y espacios de la casa o escuela"
            ],
            explicacion:
              "Los muebles ('furniture', sustantivo incontable en inglés) completan la descripción de habitaciones y salones.\n\n" +
              "• Algunos muebles comunes son 'table' (mesa), 'desk' (escritorio), 'chair' (silla), 'sofa' (sofá), 'bed' (cama), 'closet' (clóset) y 'bookshelf' (librero).",
            tablas: [
              {
                titulo: "Muebles Frecuentes",
                encabezados: ["Inglés", "Español", "Espacio habitual"],
                filas: [
                  ["bed / closet", "cama / clóset", "Recámara / Bedroom"],
                  ["sofa / armchair", "sofá / sillón", "Sala / Living room"],
                  ["table / chair", "mesa / silla", "Comedor / Cocina / Aula"],
                  ["bookshelf / desk", "librero / escritorio", "Estudio / Recámara / Aula"]
                ]
              }
            ],
            ejemplos: [
              { en: "My books are on the bookshelf.", es: "Mis libros están en el librero." },
              { en: "The sofa is comfortable.", es: "El sofá es cómodo." },
              { en: "She studies at a wooden desk.", es: "Ella estudia en un escritorio de madera." },
              { en: "My clothes are in the closet.", es: "Mi ropa está en el clóset." },
              { en: "The dining table is big.", es: "El comedor (la mesa del comedor) es grande." },
              { en: "There is a small table by the bed.", es: "Hay una mesita junto a la cama." },
              { en: "We have four chairs around the table.", es: "Tenemos cuatro sillas alrededor de la mesa." },
              { en: "The armchair is near the window.", es: "El sillón está cerca de la ventana." }
            ],
            ejerciciosBase: [
              { pregunta: "You keep your books organized on a ___.", opciones: ["bookshelf", "stove", "sink"], correcta: 0, porqueError: "'bookshelf' es el librero o estante para libros." },
              { pregunta: "You sleep in a ___.", opciones: ["bed", "bookshelf", "table"], correcta: 0, porqueError: "'bed' significa cama." },
              { pregunta: "You store clothes inside a ___.", opciones: ["closet", "chair", "lamp"], correcta: 0, porqueError: "'closet' es el clóset o armario." },
              { pregunta: "A comfortable seat for one person in a living room:", opciones: ["armchair", "bed", "desk"], correcta: 0, porqueError: "'armchair' es un sillón individual." },
              { pregunta: "A piece of furniture for studying or working with school supplies:", opciones: ["desk", "bed", "sofa"], correcta: 0, porqueError: "'desk' es el escritorio." }
            ],
            resumenUnidad: "Nombraste muebles habituales para describir habitaciones y espacios escolares.",
            puntosClave: [
              "Vocabulario clave: 'bed, sofa, armchair, table, chair, desk, closet, bookshelf'.",
              "En inglés 'furniture' es incontable (no se dice 'furnitures')."
            ]
          }),

          crearContenido({
            id: "s1_p3_c6",
            titulo: "Contenido 6: Colores y Tamaños",
            resumenCorto: "Colores y tamaños para detallar objetos y lugares en inglés.",
            subcontenidos: [
              "Colores: red, blue, green, yellow, orange, purple, pink, black, white, brown, gray",
              "Tamaños: big/large, small/little, tall, short, long, wide, narrow",
              "Orden: Tamaño + Color + Sustantivo (a small blue pen)"
            ],
            explicacion:
              "Los colores y tamaños permiten describir con precisión cualquier objeto o espacio.\n\n" +
              "• Cuando combinas tamaño y color antes de un sustantivo, el tamaño suele ir primero y luego el color ('a big green backpack', 'a small yellow notebook').",
            tablas: [
              {
                titulo: "Colores y Tamaños",
                encabezados: ["Categoría", "Palabras en Inglés", "Español"],
                filas: [
                  ["Colores primarios/básicos", "red, blue, yellow, green", "rojo, azul, amarillo, verde"],
                  ["Otros colores", "orange, purple, pink, black, white, brown, gray", "naranja, morado, rosa, negro, blanco, café, gris"],
                  ["Tamaños", "big / large, small / little, tall, short, long", "grande, pequeño, alto, bajo/corto, largo"]
                ]
              }
            ],
            ejemplos: [
              { en: "My backpack is purple and pink.", es: "Mi mochila es morada y rosa." },
              { en: "The classroom is big and bright.", es: "El salón es grande y luminoso." },
              { en: "She has a small notebook.", es: "Ella tiene una libreta pequeña." },
              { en: "That is a long table.", es: "Aquella es una mesa larga." },
              { en: "The green pencil is on the floor.", es: "El lápiz verde está en el piso." },
              { en: "He wears a black jacket.", es: "Él lleva una chamarra negra." },
              { en: "It is a short text.", es: "Es un texto corto." },
              { en: "The white board is clean.", es: "El pintarrón blanco está limpio." }
            ],
            ejerciciosBase: [
              { pregunta: "Color formed by mixing red and blue:", opciones: ["purple", "yellow", "green"], correcta: 0, porqueError: "Rojo y azul forman 'purple' (morado)." },
              { pregunta: "Opposite of 'big':", opciones: ["small", "tall", "long"], correcta: 0, porqueError: "Lo opuesto a 'big' (grande) es 'small' (pequeño)." },
              { pregunta: "Color of grass and leaves:", opciones: ["green", "white", "black"], correcta: 0, porqueError: "El pasto y las hojas suelen ser 'green' (verde)." },
              { pregunta: "Natural order before a noun:", opciones: ["a big blue bag", "a blue big bag", "a bag big blue"], correcta: 0, porqueError: "El tamaño ('big') suele ir antes del color ('blue') y del sustantivo ('bag')." },
              { pregunta: "Opposite of 'long':", opciones: ["short", "big", "white"], correcta: 0, porqueError: "Lo opuesto a 'long' (largo) es 'short' (corto)." }
            ],
            resumenUnidad: "Describiste objetos y espacios combinando colores y tamaños correctamente.",
            puntosClave: [
              "Colores básicos: 'red, blue, yellow, green, orange, purple, pink, black, white, brown, gray'.",
              "Tamaños frecuentes: 'big, small, tall, short, long'."
            ]
          })
        ]
      },

      // =========================================================================
      // PROPÓSITO FORMATIVO 4
      // =========================================================================
      {
        id: "s1_p4",
        num: 4,
        icono: "📋",
        titulo: "Propósito 4: Solicita y proporciona información personal básica en contextos escolares y comunitarios",
        descripcion: "Usa to be negativo/interrogativo, yes/no questions, posesivos, teléfonos, direcciones, deletreo y profesiones.",
        contenidos: [
          crearContenido({
            id: "s1_p4_c1",
            titulo: "Contenido 1: Verbo To Be (Formas Interrogativa y Negativa)",
            resumenCorto: "Negación con not / isn't / aren't e inversión sujeto-verbo en preguntas.",
            subcontenidos: [
              "Negativa: Sujeto + am not / isn't / aren't + complemento",
              "Interrogativa: Am / Is / Are + Sujeto + complemento?",
              "Sin auxiliares 'do/does' con el verbo to be"
            ],
            explicacion:
              "Para negar o preguntar con 'to be' no se usa 'do' ni 'does'.\n\n" +
              "• Negativa: agrega 'not' después del verbo ('I am not' / 'I'm not', 'is not' / 'isn't', 'are not' / 'aren't').\n" +
              "• Interrogativa: coloca 'Am', 'Is' o 'Are' antes del sujeto.",
            tablas: [
              {
                titulo: "Negativa e Interrogativa con To Be",
                encabezados: ["Forma", "Estructura", "Ejemplo"],
                filas: [
                  ["Negativa", "Sujeto + am not / isn't / aren't + ...", "She isn't in the lab."],
                  ["Interrogativa", "Am / Is / Are + Sujeto + ...?", "Are you a student here?"]
                ]
              }
            ],
            ejemplos: [
              { en: "I am not late for class.", es: "No llego tarde a clase." },
              { en: "She isn't from Canada.", es: "Ella no es de Canadá." },
              { en: "They aren't in the gym.", es: "Ellos no están en el gimnasio." },
              { en: "Are you a student at CETIs 37?", es: "¿Eres estudiante del CETIs 37?" },
              { en: "Is he your classmate?", es: "¿Él es tu compañero de clase?" },
              { en: "Is it raining outside?", es: "¿Está lloviendo afuera?" },
              { en: "Aren't we ready for the quiz?", es: "¿No estamos listos para el examen breve?" },
              { en: "He is not absent today.", es: "Él no está ausente hoy." }
            ],
            ejerciciosBase: [
              { pregunta: "Question form of 'She is a new student.':", opciones: ["Is she a new student?", "Does she is a new student?", "She is a new student?"], correcta: 0, porqueError: "Con 'to be' se invierte el verbo antes del sujeto ('Is she...') sin usar 'does'." },
              { pregunta: "The books ___ on the floor.", opciones: ["isn't", "aren't", "am not"], correcta: 1, porqueError: "'The books' es plural y su negativo es 'aren't'." },
              { pregunta: "___ he from Puebla?", opciones: ["Are", "Am", "Is"], correcta: 2, porqueError: "Con 'he' en pregunta se usa 'Is'." },
              { pregunta: "Negative form of 'I am tired.':", opciones: ["I amn't tired.", "I'm not tired.", "I isn't tired."], correcta: 1, porqueError: "La forma negativa con 'I' es 'I am not' o 'I'm not'." },
              { pregunta: "___ they ready for class?", opciones: ["Is", "Are", "Am"], correcta: 1, porqueError: "Con 'they' en pregunta se usa 'Are'." }
            ],
            resumenUnidad: "Formaste oraciones negativas y preguntas con el verbo to be correctamente.",
            puntosClave: [
              "Negativo: 'I'm not', 'isn't', 'aren't'.",
              "Pregunta: 'Am / Is / Are + sujeto + ...?'."
            ]
          }),

          crearContenido({
            id: "s1_p4_c2",
            titulo: "Contenido 2: Preguntas Cerradas (Yes/No)",
            resumenCorto: "Preguntas de respuesta sí/no y respuestas cortas afirmativas o negativas.",
            subcontenidos: [
              "Estructura: Am / Is / Are + sujeto + complemento?",
              "Respuestas afirmativas: Yes, I am. / Yes, she is. / Yes, they are.",
              "Respuestas negativas: No, I'm not. / No, he isn't. / No, they aren't."
            ],
            explicacion:
              "Las preguntas cerradas (Yes/No) se responden confirmando o negando con 'Yes' o 'No' + pronombre + forma de 'to be'.\n\n" +
              "• En respuestas cortas afirmativas NO se contrae el verbo al final ('Yes, I am.', no 'Yes, I'm.').",
            tablas: [
              {
                titulo: "Preguntas Yes/No y Respuestas Cortas",
                encabezados: ["Pregunta", "Respuesta Afirmativa", "Respuesta Negativa"],
                filas: [
                  ["Are you ready?", "Yes, I am.", "No, I'm not."],
                  ["Is she Mexican?", "Yes, she is.", "No, she isn't."],
                  ["Are they teachers?", "Yes, they are.", "No, they aren't."]
                ]
              }
            ],
            ejemplos: [
              { en: "Are you ready? Yes, I am.", es: "¿Estás listo/a? Sí." },
              { en: "Is she from Mexico? Yes, she is.", es: "¿Ella es de México? Sí." },
              { en: "Are they teachers? No, they aren't.", es: "¿Ellos son maestros? No." },
              { en: "Is this your pen? Yes, it is.", es: "¿Esta es tu pluma? Sí." },
              { en: "Are we in group A? Yes, we are.", es: "¿Estamos en el grupo A? Sí." },
              { en: "Is he sixteen? No, he isn't.", es: "¿Él tiene dieciséis? No." },
              { en: "Are you from Toluca? No, I'm not.", es: "¿Eres de Toluca? No." },
              { en: "Is the school open? Yes, it is.", es: "¿Está abierta la escuela? Sí." }
            ],
            ejerciciosBase: [
              { pregunta: "Affirmative short answer to 'Are you ready?':", opciones: ["Yes, I'm.", "Yes, I am.", "Yes, I'm not."], correcta: 1, porqueError: "En respuestas cortas afirmativas no se usa contracción al final: 'Yes, I am.'." },
              { pregunta: "Is she your classmate? — No, ___.", opciones: ["she isn't", "she aren't", "she is"], correcta: 0, porqueError: "La respuesta corta negativa con 'she' es 'No, she isn't.'." },
              { pregunta: "___ they in the library? — Yes, they are.", opciones: ["Is", "Are", "Am"], correcta: 1, porqueError: "Para 'they' la pregunta inicia con 'Are'." },
              { pregunta: "Is this your notebook? — Yes, ___.", opciones: ["it is", "it isn't", "they are"], correcta: 0, porqueError: "'this notebook' singular se retoma con 'it is'." },
              { pregunta: "Are you fifteen? — No, ___.", opciones: ["I'm not", "I am", "he isn't"], correcta: 0, porqueError: "La respuesta corta negativa con 'I' es 'No, I'm not.'." }
            ],
            resumenUnidad: "Formulaste preguntas Yes/No y respondiste de forma corta y natural.",
            puntosClave: [
              "No contraigas el verbo en respuestas afirmativas cortas ('Yes, I am.').",
              "Usa 'No, ... isn't / aren't / 'm not' en respuestas negativas cortas."
            ]
          }),

          crearContenido({
            id: "s1_p4_c3",
            titulo: "Contenido 3: Adjetivos Posesivos (my, your, his, etc.)",
            resumenCorto: "Adjetivos posesivos my, your, his, her, its, our, their colocados antes del sustantivo.",
            subcontenidos: [
              "Correspondencia con pronombres personales",
              "Posición obligatoria antes de un sustantivo",
              "Diferencia entre his (de él) y her (de ella)"
            ],
            explicacion:
              "Los adjetivos posesivos ('my, your, his, her, its, our, their') indican a quién pertenece algo y van SIEMPRE antes de un sustantivo.\n\n" +
              "• 'His' = de él; 'her' = de ella; 'its' = de animal/cosa; 'our' = de nosotros; 'their' = de ellos/ellas.",
            tablas: [
              {
                titulo: "Adjetivos Posesivos",
                encabezados: ["Sujeto", "Adjetivo Posesivo", "Ejemplo"],
                filas: [
                  ["I / You", "my / your", "my name / your book"],
                  ["He / She / It", "his / her / its", "his bag / her pen / its tail"],
                  ["We / They", "our / their", "our school / their classroom"]
                ]
              }
            ],
            ejemplos: [
              { en: "My name is Daniel.", es: "Mi nombre es Daniel." },
              { en: "What is your address?", es: "¿Cuál es tu dirección?" },
              { en: "His backpack is blue.", es: "Su mochila (de él) es azul." },
              { en: "Her English notebook is neat.", es: "Su libreta de inglés (de ella) está limpia." },
              { en: "Our school is CETIs 37.", es: "Nuestra escuela es el CETIs 37." },
              { en: "Their classroom is on the second floor.", es: "Su salón (de ellos) está en el segundo piso." },
              { en: "The cat licks its paw.", es: "El gato lame su pata." },
              { en: "Is that your phone number?", es: "¿Ese es tu número de teléfono?" }
            ],
            ejerciciosBase: [
              { pregunta: "Sofía forgot ___ notebook at home.", opciones: ["his", "her", "their"], correcta: 1, porqueError: "'Sofía' es femenino singular, por lo que su posesivo es 'her'." },
              { pregunta: "Carlos has ___ ID card in his pocket.", opciones: ["his", "her", "our"], correcta: 0, porqueError: "'Carlos' es masculino singular, por lo que su posesivo es 'his'." },
              { pregunta: "We love ___ English teacher.", opciones: ["our", "their", "its"], correcta: 0, porqueError: "Para 'We' el adjetivo posesivo es 'our'." },
              { pregunta: "The students opened ___ books.", opciones: ["their", "his", "her"], correcta: 0, porqueError: "Para el plural 'The students' corresponde 'their'." },
              { pregunta: "What is ___ phone number? (a ti)", opciones: ["your", "my", "his"], correcta: 0, porqueError: "Dirigiéndose a 'you' se usa 'your'." }
            ],
            resumenUnidad: "Expresaste pertenencia antes de sustantivos usando my, your, his, her, its, our y their.",
            puntosClave: [
              "Van antes del sustantivo ('my book', 'her bag').",
              "'his' = masculino; 'her' = femenino; 'their' = plural."
            ]
          }),

          crearContenido({
            id: "s1_p4_c4",
            titulo: "Contenido 4: Números de Teléfono y Direcciones",
            resumenCorto: "Preguntar y proporcionar números telefónicos dígito por dígito y direcciones básicas.",
            subcontenidos: [
              "Preguntas: What is your phone number? / What is your address?",
              "Lectura de dígitos telefónicos y 'zero' / 'oh'",
              "Vocabulario de dirección: Street, Avenue, number"
            ],
            explicacion:
              "Al dar un número de teléfono en inglés, se suele decir dígito por dígito ('five-five-four-eight...'), pronunciando el 0 como 'zero' o 'oh'.\n\n" +
              "• Para direcciones se indica número y calle/avenida ('45 Morelos Street', 'Juárez Avenue').",
            tablas: [
              {
                titulo: "Teléfonos y Direcciones",
                encabezados: ["Dato", "Pregunta Común", "Ejemplo de Respuesta"],
                filas: [
                  ["Teléfono", "What is your phone number?", "It's 5-5-4-2-9-8-1-0."],
                  ["Dirección", "What is your address?", "I live on Juárez Avenue, number 12."]
                ]
              }
            ],
            ejemplos: [
              { en: "My phone number is five-five-four-eight-two-nine-one-zero.", es: "Mi número de teléfono es 55-48-29-10." },
              { en: "What is your phone number?", es: "¿Cuál es tu número de teléfono?" },
              { en: "I live on Juárez Avenue.", es: "Vivo en la avenida Juárez." },
              { en: "My address is 45 Morelos Street.", es: "Mi dirección es calle Morelos 45." },
              { en: "Her number is zero-nine-eight-seven.", es: "Su número es 0987." },
              { en: "We live near the central park.", es: "Vivimos cerca del parque central." },
              { en: "Please write your address on the form.", es: "Por favor escribe tu dirección en el formulario." },
              { en: "His phone number is easy to remember.", es: "Su número de teléfono es fácil de recordar." }
            ],
            ejerciciosBase: [
              { pregunta: "Ask someone for their phone number:", opciones: ["What is your phone number?", "How old are you?", "Where is the eraser?"], correcta: 0, porqueError: "'What is your phone number?' pregunta el número telefónico." },
              { pregunta: "Ask someone where they live or their address:", opciones: ["What is your address?", "What is your nationality?", "Is this a pen?"], correcta: 0, porqueError: "'What is your address?' pregunta por la dirección." },
              { pregunta: "Digits '7 - 3 - 0' read as:", opciones: ["seven - three - zero", "seventy - three", "seventeen - zero"], correcta: 0, porqueError: "Los dígitos telefónicos se leen uno por uno: 'seven - three - zero'." },
              { pregunta: "Complete: 'I live ___ Hidalgo Street.'", opciones: ["on", "at", "under"], correcta: 0, porqueError: "Para calles o avenidas se usa habitualmente 'on' ('on Hidalgo Street')." },
              { pregunta: "Write your ___ on the registration sheet.", opciones: ["address", "pencil", "eraser"], correcta: 0, porqueError: "'address' significa dirección." }
            ],
            resumenUnidad: "Solicitaste y compartiste números telefónicos y direcciones sencillas.",
            puntosClave: [
              "Lee teléfonos dígito por dígito ('zero' para 0).",
              "Usa 'What is your phone number?' y 'What is your address?'."
            ]
          }),

          crearContenido({
            id: "s1_p4_c5",
            titulo: "Contenido 5: Alfabeto y Deletreo Básico",
            resumenCorto: "Deletrear nombres, apellidos y correos electrónicos (at y dot).",
            subcontenidos: [
              "Pregunta: How do you spell your name / last name?",
              "Vocales y consonantes clave del alfabeto en inglés",
              "Correos electrónicos: '@' = at, '.' = dot"
            ],
            explicacion:
              "Deletrear en inglés es indispensable para aclarar nombres, apellidos y correos electrónicos.\n\n" +
              "• Pregunta: 'How do you spell your last name?'.\n" +
              "• En correos electrónicos: '@' se lee 'at' y el punto '.' se lee 'dot' ('ana.lopez@gmail.com' -> 'ana dot lopez at gmail dot com').",
            tablas: [
              {
                titulo: "Símbolos y Letras Clave al Deletrear",
                encabezados: ["Elemento", "Lectura en Inglés", "Ejemplo"],
                filas: [
                  ["@", "at", "sofia at gmail dot com"],
                  [".", "dot", "cetis37 dot edu dot mx"],
                  ["A / E / I / O / U", "/ei/ /i/ /ai/ /ou/ /iú/", "Vocales en inglés"]
                ]
              }
            ],
            ejemplos: [
              { en: "How do you spell your last name?", es: "¿Cómo deletreas tu apellido?" },
              { en: "My name is spelled S-O-F-I-A.", es: "Mi nombre se deletrea S-O-F-I-A." },
              { en: "My email is ana.lopez at gmail dot com.", es: "Mi correo es ana.lopez@gmail.com." },
              { en: "Can you spell that again, please?", es: "¿Puedes deletrear eso de nuevo, por favor?" },
              { en: "H-E-R-N-A-N-D-E-Z.", es: "H-E-R-N-A-N-D-E-Z." },
              { en: "The dot is before com.", es: "El punto va antes de com." },
              { en: "Spell your first name, please.", es: "Deletrea tu primer nombre, por favor." },
              { en: "K-L-U-A-N-D.", es: "K-L-U-A-N-D." }
            ],
            ejerciciosBase: [
              { pregunta: "Ask how to spell a last name:", opciones: ["How do you spell your last name?", "What is your age?", "Where is the bus?"], correcta: 0, porqueError: "'How do you spell...?' pregunta cómo se deletrea." },
              { pregunta: "In an email address, '@' is read as:", opciones: ["at", "dot", "and"], correcta: 0, porqueError: "El símbolo '@' en correos se dice 'at'." },
              { pregunta: "In an email address, '.' is read as:", opciones: ["dot", "at", "is"], correcta: 0, porqueError: "El punto '.' en correos se dice 'dot'." },
              { pregunta: "Vowel 'E' is pronounced like:", opciones: ["/i/", "/ei/", "/ai/"], correcta: 0, porqueError: "La letra 'E' en inglés suena /i/." },
              { pregunta: "Vowel 'I' is pronounced like:", opciones: ["/ai/", "/i/", "/ou/"], correcta: 0, porqueError: "La letra 'I' en inglés suena /ai/." }
            ],
            resumenUnidad: "Deletreaste nombres, apellidos y direcciones de correo electrónico con claridad.",
            puntosClave: [
              "Usa 'How do you spell...?' para pedir deletreo.",
              "En correos: '@' = 'at' y '.' = 'dot'."
            ]
          }),

          crearContenido({
            id: "s1_p4_c6",
            titulo: "Contenido 6: Profesiones Comunes en Contexto y Vocabulario Escolar",
            resumenCorto: "Ocupaciones frecuentes (teacher, doctor, cook, driver) y vocabulario escolar.",
            subcontenidos: [
              "Profesiones: teacher, doctor, nurse, cook, driver, engineer, student",
              "Vocabulario escolar: classroom, principal, library, laboratory, schedule, exam",
              "Uso de 'a' o 'an' con profesiones en singular"
            ],
            explicacion:
              "Al hablar de ocupaciones en singular en inglés se coloca 'a' o 'an' antes de la profesión ('She is a teacher', 'He is an engineer').\n\n" +
              "• Se combina con vocabulario escolar como 'classroom, library, laboratory, schedule, exam'.",
            tablas: [
              {
                titulo: "Profesiones y Vocabulario Escolar",
                encabezados: ["Inglés", "Español", "Contexto"],
                filas: [
                  ["teacher / student", "maestro/a / estudiante", "Escuela / Aula"],
                  ["doctor / nurse", "médico/a / enfermero/a", "Clínica / Hospital"],
                  ["cook / driver", "cocinero/a / conductor/a", "Cocina / Transporte"],
                  ["library / laboratory", "biblioteca / laboratorio", "Espacios escolares"]
                ]
              }
            ],
            ejemplos: [
              { en: "My mother is a nurse and my father is a driver.", es: "Mi mamá es enfermera y mi papá es conductor." },
              { en: "She is an English teacher at CETIs 37.", es: "Ella es maestra de inglés en el CETIs 37." },
              { en: "He works as a doctor in the local clinic.", es: "Él trabaja como médico en la clínica local." },
              { en: "The cook prepares lunch in the cafeteria.", es: "El/la cocinero/a prepara la comida en la cafetería." },
              { en: "We have a science exam on Friday.", es: "Tenemos un examen de ciencias el viernes." },
              { en: "Check your class schedule every morning.", es: "Revisa tu horario de clases cada mañana." },
              { en: "The school library is open at noon.", es: "La biblioteca escolar está abierta al mediodía." },
              { en: "I am a high school student.", es: "Soy estudiante de bachillerato." }
            ],
            ejerciciosBase: [
              { pregunta: "She teaches English. She is a ___.", opciones: ["teacher", "driver", "cook"], correcta: 0, porqueError: "Quien enseña en clase es 'teacher'." },
              { pregunta: "He drives a bus. He is a ___.", opciones: ["driver", "nurse", "student"], correcta: 0, porqueError: "Quien conduce es 'driver'." },
              { pregunta: "We borrow books in the school ___.", opciones: ["library", "stove", "bathroom"], correcta: 0, porqueError: "'library' es la biblioteca." },
              { pregunta: "She is ___ engineer.", opciones: ["an", "a", "many"], correcta: 0, porqueError: "'engineer' empieza con sonido vocálico, por eso lleva 'an'." },
              { pregunta: "Your weekly list of classes is your ___.", opciones: ["schedule", "eraser", "backpack"], correcta: 0, porqueError: "'schedule' significa horario." }
            ],
            resumenUnidad: "Identificaste profesiones comunes y vocabulario escolar en oraciones contextualizadas.",
            puntosClave: [
              "Usa 'a / an' con profesiones en singular ('a teacher', 'an engineer').",
              "Conecta ocupaciones y vocabulario escolar ('library, laboratory, schedule')."
            ]
          })
        ]
      },

      // =========================================================================
      // PROPÓSITO FORMATIVO 5
      // =========================================================================
      {
        id: "s1_p5",
        num: 5,
        icono: "❓",
        titulo: "Propósito 5: Hace preguntas sencillas para obtener información general",
        descripcion: "Formula preguntas con wh-, orden correcto, preposiciones de tiempo, años, días, meses, horas, lugares y materias.",
        contenidos: [
          crearContenido({
            id: "s1_p5_c1",
            titulo: "Contenido 1: Preguntas Abiertas con Wh- (what, where, when, who, how)",
            resumenCorto: "Palabras interrogativas wh- para pedir información específica y no solo sí/no.",
            subcontenidos: [
              "what (qué/cuál), where (dónde), when (cuándo), who (quién), how (cómo)",
              "Relación entre cada palabra wh- y el tipo de respuesta"
            ],
            explicacion:
              "Las preguntas con 'wh-' solicitan datos concretos:\n\n" +
              "• 'What' = qué / cuál; 'Where' = dónde (lugar); 'When' = cuándo (tiempo/fecha); 'Who' = quién (persona); 'How' = cómo (manera/estado).",
            tablas: [
              {
                titulo: "Palabras Interrogativas Wh-",
                encabezados: ["Palabra", "Significado", "Tipo de Dato que Pide"],
                filas: [
                  ["What", "Qué / Cuál", "Objeto, información o definición"],
                  ["Where", "Dónde", "Lugar o ubicación"],
                  ["When", "Cuándo", "Día, mes, fecha o momento"],
                  ["Who", "Quién", "Persona"],
                  ["How", "Cómo", "Manera, medio o estado"]
                ]
              }
            ],
            ejemplos: [
              { en: "What is your favorite subject?", es: "¿Cuál es tu materia favorita?" },
              { en: "Where is the chemistry lab?", es: "¿Dónde está el laboratorio de química?" },
              { en: "When is the English test?", es: "¿Cuándo es el examen de inglés?" },
              { en: "Who is your new classmate?", es: "¿Quién es tu nuevo compañero de clase?" },
              { en: "How do you go to school?", es: "¿Cómo vas a la escuela?" },
              { en: "What time is the first class?", es: "¿A qué hora es la primera clase?" },
              { en: "Where do you live?", es: "¿Dónde vives?" },
              { en: "Who is that student?", es: "¿Quién es ese estudiante?" }
            ],
            ejerciciosBase: [
              { pregunta: "___ is the library? — On the first floor.", opciones: ["Where", "Who", "When"], correcta: 0, porqueError: "'Where' pregunta por un lugar." },
              { pregunta: "___ is the exam? — On Friday.", opciones: ["When", "Where", "Who"], correcta: 0, porqueError: "'When' pregunta por tiempo o fecha." },
              { pregunta: "___ is our new teacher? — Ms. Ortiz.", opciones: ["Who", "Where", "What"], correcta: 0, porqueError: "'Who' pregunta por una persona." },
              { pregunta: "___ is your favorite color? — Blue.", opciones: ["What", "Who", "Where"], correcta: 0, porqueError: "'What' pregunta por una cosa o información." },
              { pregunta: "___ are you today? — Very well, thanks.", opciones: ["How", "Where", "Who"], correcta: 0, porqueError: "'How' pregunta por el estado o manera." }
            ],
            resumenUnidad: "Elegiste la palabra wh- adecuada según la información que deseas obtener.",
            puntosClave: [
              "Where = lugar; When = tiempo; Who = persona; What = cosa/dato; How = modo/estado."
            ]
          }),

          crearContenido({
            id: "s1_p5_c2",
            titulo: "Contenido 2: Verbo To Be (Revisión de la Forma Interrogativa)",
            resumenCorto: "Inversión verbo + sujeto en preguntas con to be y preguntas wh- + to be.",
            subcontenidos: [
              "Estructura: (Wh-) + Am / Is / Are + sujeto + complemento?",
              "Concordancia del verbo con sujeto singular o plural"
            ],
            explicacion:
              "En las preguntas con 'to be', 'am / is / are' va antes del sujeto ('Where is she?', 'Are they ready?').",
            tablas: [
              {
                titulo: "Preguntas con To Be",
                encabezados: ["Tipo", "Patrón", "Ejemplo"],
                filas: [
                  ["Cerrada", "Am/Is/Are + Sujeto + ...?", "Is he at school?"],
                  ["Abierta", "Wh- + am/is/are + Sujeto + ...?", "Where are the books?"]
                ]
              }
            ],
            ejemplos: [
              { en: "Where are you right now?", es: "¿Dónde estás en este momento?" },
              { en: "Is the teacher in the classroom?", es: "¿Está el maestro/a en el salón?" },
              { en: "Who is absent today?", es: "¿Quién está ausente hoy?" },
              { en: "Are your friends at school?", es: "¿Están tus amigos en la escuela?" },
              { en: "What is this on the desk?", es: "¿Qué es esto sobre el escritorio?" },
              { en: "Is it cold in the morning?", es: "¿Hace frío por la mañana?" },
              { en: "Are we late for English?", es: "¿Llegamos tarde a inglés?" },
              { en: "Where is the principal's office?", es: "¿Dónde está la dirección?" }
            ],
            ejerciciosBase: [
              { pregunta: "Where ___ your school bag?", opciones: ["is", "are", "am"], correcta: 0, porqueError: "'your school bag' es singular y lleva 'is'." },
              { pregunta: "Who ___ those students?", opciones: ["are", "is", "am"], correcta: 0, porqueError: "'those students' es plural y lleva 'are'." },
              { pregunta: "___ it cold today?", opciones: ["Is", "Are", "Am"], correcta: 0, porqueError: "Con 'it' en pregunta se usa 'Is'." },
              { pregunta: "What ___ your favorite subject?", opciones: ["is", "are", "am"], correcta: 0, porqueError: "'your favorite subject' es singular: 'is'." },
              { pregunta: "Where ___ you from?", opciones: ["are", "is", "am"], correcta: 0, porqueError: "Con 'you' se usa 'are'." }
            ],
            resumenUnidad: "Revisaste la inversión de am, is y are en preguntas abiertas y cerradas.",
            puntosClave: [
              "Coloca am/is/are antes del sujeto en preguntas."
            ]
          }),

          crearContenido({
            id: "s1_p5_c3",
            titulo: "Contenido 3: Orden de las Palabras en Preguntas",
            resumenCorto: "Construcción ordenada de preguntas evitando el orden afirmativo.",
            subcontenidos: [
              "Orden correcto: (Wh-) + Verbo/Auxiliar + Sujeto + Resto + ?",
              "Errores comunes al copiar el orden de una oración afirmativa"
            ],
            explicacion:
              "En inglés, una pregunta no sigue el orden afirmativo 'Sujeto + Verbo'; el verbo o auxiliar precede al sujeto ('When is the class?', no 'When the class is?').",
            tablas: [
              {
                titulo: "Orden en Preguntas",
                encabezados: ["Correcto", "Incorrecto", "Motivo"],
                filas: [
                  ["When is our class?", "When our class is?", "El verbo 'is' va antes del sujeto 'our class'."],
                  ["Where are you going?", "Where you are going?", "El verbo/auxiliar precede al sujeto."]
                ]
              }
            ],
            ejemplos: [
              { en: "Where is your school located?", es: "¿Dónde está ubicada tu escuela?" },
              { en: "When is our next class?", es: "¿Cuándo es nuestra siguiente clase?" },
              { en: "How are you feeling today?", es: "¿Cómo te sientes hoy?" },
              { en: "What is your English teacher's name?", es: "¿Cuál es el nombre de tu maestro/a de inglés?" },
              { en: "Are you ready for the activity?", es: "¿Estás listo/a para la actividad?" },
              { en: "Who is your partner today?", es: "¿Quién es tu pareja hoy?" },
              { en: "Where are the notebooks?", es: "¿Dónde están las libretas?" },
              { en: "How old is your brother?", es: "¿Cuántos años tiene tu hermano?" }
            ],
            ejerciciosBase: [
              { pregunta: "Choose the correct question order:", opciones: ["Where is the library?", "Where the library is?", "Library where is?"], correcta: 0, porqueError: "En preguntas con 'to be', 'is' va antes del sujeto 'the library'." },
              { pregunta: "Choose the correct question order:", opciones: ["When is the test?", "When the test is?", "Test when is?"], correcta: 0, porqueError: "La estructura correcta es 'When + is + sujeto?'." },
              { pregunta: "Choose the correct question order:", opciones: ["Are they ready?", "They are ready?", "Ready are they?"], correcta: 0, porqueError: "Invierte 'Are' y 'they' al preguntar." },
              { pregunta: "Choose the correct question order:", opciones: ["How old are you?", "How old you are?", "Are how old you?"], correcta: 0, porqueError: "La forma correcta es 'How old are you?'." },
              { pregunta: "Choose the correct question order:", opciones: ["What is your name?", "What your name is?", "Name what is your?"], correcta: 0, porqueError: "'What is your name?' mantiene 'is' antes de 'your name'." }
            ],
            resumenUnidad: "Ordenaste palabras para formular preguntas naturales y correctas en inglés.",
            puntosClave: [
              "Mantén el verbo o auxiliar antes del sujeto en preguntas."
            ]
          }),

          crearContenido({
            id: "s1_p5_c4",
            titulo: "Contenido 4: Preposiciones de Tiempo (in, on, at)",
            resumenCorto: "Uso de 'at' para horas, 'on' para días/fechas e 'in' para meses, años y periodos.",
            subcontenidos: [
              "at + hora exacta o momento puntual (at 8:00 AM, at noon, at night)",
              "on + día de la semana o fecha (on Monday, on May 5th)",
              "in + mes, año, estación o parte del día (in October, in 2026, in the morning)"
            ],
            explicacion:
              "• 'At': horas exactas ('at 7:00'), 'at noon', 'at night'.\n" +
              "• 'On': días de la semana y fechas ('on Tuesday', 'on March 21st').\n" +
              "• 'In': meses, años, estaciones y 'in the morning / afternoon / evening'.",
            tablas: [
              {
                titulo: "Preposiciones de Tiempo: in, on, at",
                encabezados: ["Preposición", "Uso Principal", "Ejemplos"],
                filas: [
                  ["at", "Horas y momentos puntuales", "at 8:00 AM / at noon / at night"],
                  ["on", "Días y fechas", "on Monday / on September 16th"],
                  ["in", "Meses, años, estaciones, partes del día", "in May / in 2026 / in the morning"]
                ]
              }
            ],
            ejemplos: [
              { en: "Our class starts at seven o'clock.", es: "Nuestra clase empieza a las siete en punto." },
              { en: "We have English on Mondays and Wednesdays.", es: "Tenemos inglés los lunes y miércoles." },
              { en: "School starts in August.", es: "Las clases empiezan en agosto." },
              { en: "I study in the afternoon.", es: "Estudio por la tarde." },
              { en: "The meeting is at noon.", es: "La reunión es al mediodía." },
              { en: "My birthday is in November.", es: "Mi cumpleaños es en noviembre." },
              { en: "We rest on Sundays.", es: "Descansamos los domingos." },
              { en: "He does homework at night.", es: "Él hace tarea por la noche." }
            ],
            ejerciciosBase: [
              { pregunta: "Class begins ___ eight o'clock.", opciones: ["at", "on", "in"], correcta: 0, porqueError: "Para horas exactas se usa 'at'." },
              { pregunta: "We have English ___ Wednesdays.", opciones: ["on", "in", "at"], correcta: 0, porqueError: "Para días de la semana se usa 'on'." },
              { pregunta: "The school year begins ___ August.", opciones: ["in", "on", "at"], correcta: 0, porqueError: "Para meses se usa 'in'." },
              { pregunta: "I do homework ___ the afternoon.", opciones: ["in", "on", "at"], correcta: 0, porqueError: "Se dice 'in the afternoon'." },
              { pregunta: "She sleeps ___ night.", opciones: ["at", "on", "in"], correcta: 0, porqueError: "Se dice 'at night'." }
            ],
            resumenUnidad: "Aplicaste 'at', 'on' e 'in' según el tipo de referencia temporal.",
            puntosClave: [
              "at = hora / noon / night.",
              "on = día / fecha.",
              "in = mes / año / in the morning-afternoon-evening."
            ]
          }),

          crearContenido({
            id: "s1_p5_c5",
            titulo: "Contenido 5: Años, Días y Meses",
            resumenCorto: "Los 7 días de la semana, los 12 meses del año, lectura de años y mayúsculas.",
            subcontenidos: [
              "Días: Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday",
              "Meses: January a December",
              "Lectura de años (ej. 2026 -> twenty twenty-six) y mayúsculas"
            ],
            explicacion:
              "Los días de la semana y los meses del año en inglés SIEMPRE se escriben con mayúscula inicial.\n\n" +
              "• Los años suelen leerse en dos pares ('2026' -> 'twenty twenty-six') o 'two thousand twenty-six'.",
            tablas: [
              {
                titulo: "Días y Meses del Año",
                encabezados: ["Grupo", "Elementos en Inglés", "Nota"],
                filas: [
                  ["Días (7)", "Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday", "Siempre en mayúscula"],
                  ["Meses (1-6)", "January, February, March, April, May, June", "Siempre en mayúscula"],
                  ["Meses (7-12)", "July, August, September, October, November, December", "Siempre en mayúscula"]
                ]
              }
            ],
            ejemplos: [
              { en: "Today is Monday, November thirtieth.", es: "Hoy es lunes treinta de noviembre." },
              { en: "December is the last month of the year.", es: "Diciembre es el último mes del año." },
              { en: "We are in the year twenty twenty-six.", es: "Estamos en el año 2026." },
              { en: "Classes run from Monday to Friday.", es: "Las clases van de lunes a viernes." },
              { en: "February has twenty-eight or twenty-nine days.", es: "Febrero tiene veintiocho o veintinueve días." },
              { en: "Independence Day in Mexico is in September.", es: "El Día de la Independencia en México es en septiembre." },
              { en: "Saturday and Sunday are the weekend.", es: "Sábado y domingo son el fin de semana." },
              { en: "Our school year begins in August.", es: "Nuestro ciclo escolar inicia en agosto." }
            ],
            ejerciciosBase: [
              { pregunta: "Day between Tuesday and Thursday:", opciones: ["Wednesday", "Friday", "Sunday"], correcta: 0, porqueError: "Entre Tuesday y Thursday está 'Wednesday'." },
              { pregunta: "First month of the year:", opciones: ["January", "March", "June"], correcta: 0, porqueError: "El primer mes es 'January'." },
              { pregunta: "Last month of the year:", opciones: ["December", "October", "July"], correcta: 0, porqueError: "El último mes es 'December'." },
              { pregunta: "Days that form the weekend:", opciones: ["Saturday and Sunday", "Monday and Tuesday", "Wednesday and Thursday"], correcta: 0, porqueError: "El fin de semana corresponde a 'Saturday and Sunday'." },
              { pregunta: "Capitalization rule for days and months:", opciones: ["Always capitalized", "Always lowercase", "Only at the end"], correcta: 0, porqueError: "Días y meses siempre llevan mayúscula inicial en inglés." }
            ],
            resumenUnidad: "Conociste los días, meses y lectura de años respetando siempre las mayúsculas.",
            puntosClave: [
              "Todos los días y meses comienzan con mayúscula.",
              "Los años como 2026 se leen 'twenty twenty-six' o 'two thousand twenty-six'."
            ]
          }),

          crearContenido({
            id: "s1_p5_c6",
            titulo: "Contenido 6: Horas y Momentos del Día",
            resumenCorto: "Preguntar y decir la hora (o'clock, half past, quarter) y momentos del día.",
            subcontenidos: [
              "Pregunta: What time is it?",
              "Expresiones: o'clock, half past, quarter past, quarter to",
              "Momentos del día: morning, noon, afternoon, evening, night"
            ],
            explicacion:
              "Para preguntar la hora se usa 'What time is it?' y para responder 'It is...'.\n\n" +
              "• 'o'clock' indica hora en punto ('eight o'clock'); 'half past' indica media hora ('half past seven' = 7:30).",
            tablas: [
              {
                titulo: "Horas y Momentos del Día",
                encabezados: ["Expresión", "Significado", "Ejemplo"],
                filas: [
                  ["o'clock", "Hora en punto", "It's nine o'clock."],
                  ["half past", "Y media (:30)", "It's half past six."],
                  ["morning / afternoon", "Mañana / Tarde", "in the morning / in the afternoon"],
                  ["evening / night", "Tarde-noche / Noche", "in the evening / at night"]
                ]
              }
            ],
            ejemplos: [
              { en: "It is eight o'clock in the morning.", es: "Son las ocho en punto de la mañana." },
              { en: "Class begins at seven-thirty.", es: "La clase empieza a las siete treinta." },
              { en: "Break time is at ten-fifteen.", es: "El receso es a las diez quince." },
              { en: "Lunch is at two in the afternoon.", es: "La comida es a las dos de la tarde." },
              { en: "What time is it right now?", es: "¿Qué hora es ahora mismo?" },
              { en: "It is half past six.", es: "Son las seis y media." },
              { en: "School ends at one o'clock.", es: "La escuela termina a la una en punto." },
              { en: "I go to sleep at ten at night.", es: "Me voy a dormir a las diez de la noche." }
            ],
            ejerciciosBase: [
              { pregunta: "Ask for the current time:", opciones: ["What time is it?", "Where are you from?", "How do you spell it?"], correcta: 0, porqueError: "'What time is it?' es la pregunta para saber la hora." },
              { pregunta: "'It is half past seven' means:", opciones: ["7:30", "7:00", "8:30"], correcta: 0, porqueError: "'half past seven' es 7:30." },
              { pregunta: "'Eight o'clock' means:", opciones: ["8:00", "8:15", "8:45"], correcta: 0, porqueError: "'o'clock' indica la hora en punto (8:00)." },
              { pregunta: "12:00 PM is also called:", opciones: ["noon", "midnight", "evening"], correcta: 0, porqueError: "El mediodía (12:00 PM) es 'noon'." },
              { pregunta: "Time of day after noon and before evening:", opciones: ["afternoon", "morning", "midnight"], correcta: 0, porqueError: "La tarde después del mediodía es 'afternoon'." }
            ],
            resumenUnidad: "Preguntaste y expresaste la hora y los momentos del día con precisión.",
            puntosClave: [
              "Pregunta: 'What time is it?'.",
              "'o'clock' = en punto; 'half past' = y media."
            ]
          }),

          crearContenido({
            id: "s1_p5_c7",
            titulo: "Contenido 7: Lugares en la Comunidad",
            resumenCorto: "Espacios públicos y de servicios en la comunidad (school, hospital, park, library, market).",
            subcontenidos: [
              "Lugares comunitarios: school, hospital, park, library, market, bank, pharmacy, museum",
              "Ubicación y uso cotidiano en la ciudad o colonia"
            ],
            explicacion:
              "Nombrar los lugares de tu comunidad permite ubicar servicios, pedir direcciones o describir tu entorno.\n\n" +
              "• Algunos lugares clave son 'school, hospital, park, library, market, bank, pharmacy, museum'.",
            tablas: [
              {
                titulo: "Lugares de la Comunidad",
                encabezados: ["Inglés", "Español", "Actividad / Uso"],
                filas: [
                  ["school / library", "escuela / biblioteca", "Estudiar y consultar libros"],
                  ["hospital / pharmacy", "hospital / farmacia", "Salud y medicamentos"],
                  ["park / market", "parque / mercado", "Pasear / Comprar alimentos"],
                  ["bank / museum", "banco / museo", "Trámites financieros / Cultura"]
                ]
              }
            ],
            ejemplos: [
              { en: "There is a big park near my house.", es: "Hay un parque grande cerca de mi casa." },
              { en: "The pharmacy is next to the clinic.", es: "La farmacia está junto a la clínica." },
              { en: "We buy fruit at the local market.", es: "Compramos fruta en el mercado local." },
              { en: "The public library is very quiet.", es: "La biblioteca pública es muy silenciosa." },
              { en: "The bus stop is in front of CETIs 37.", es: "La parada de autobús está frente al CETIs 37." },
              { en: "My brother works at the bank.", es: "Mi hermano trabaja en el banco." },
              { en: "We visit the museum on Saturdays.", es: "Visitamos el museo los sábados." },
              { en: "The hospital is two blocks away.", es: "El hospital está a dos cuadras." }
            ],
            ejerciciosBase: [
              { pregunta: "Place where doctors treat patients:", opciones: ["hospital", "market", "park"], correcta: 0, porqueError: "'hospital' es el lugar de atención médica." },
              { pregunta: "Green outdoor space to walk or relax:", opciones: ["park", "bank", "pharmacy"], correcta: 0, porqueError: "'park' es el parque." },
              { pregunta: "Place where you read or borrow books:", opciones: ["library", "market", "bank"], correcta: 0, porqueError: "'library' es la biblioteca." },
              { pregunta: "Place where you buy medicine:", opciones: ["pharmacy", "school", "museum"], correcta: 0, porqueError: "'pharmacy' es la farmacia." },
              { pregunta: "Place with historical or artistic exhibitions:", opciones: ["museum", "bank", "park"], correcta: 0, porqueError: "'museum' es el museo." }
            ],
            resumenUnidad: "Identificaste lugares de la comunidad y su función cotidiana.",
            puntosClave: [
              "Distingue 'library' (biblioteca) y 'pharmacy' (farmacia).",
              "Ubica lugares en tu comunidad usando frases sencillas."
            ]
          }),

          crearContenido({
            id: "s1_p5_c8",
            titulo: "Contenido 8: Materias Escolares",
            resumenCorto: "Nombres de asignaturas en inglés y su uso en horarios y preferencias.",
            subcontenidos: [
              "Materias: English, Math, Spanish, Biology, Chemistry, Physics, History, Geography, P.E.",
              "Mayúscula inicial en idiomas y asignaturas nombradas como materias"
            ],
            explicacion:
              "Hablar de materias escolares ('subjects') permite comentar horarios, gustos y actividades académicas.\n\n" +
              "• Los idiomas ('English, Spanish') y las materias escolares en inglés suelen escribirse con mayúscula inicial.",
            tablas: [
              {
                titulo: "Materias Escolares Frecuentes",
                encabezados: ["Inglés", "Español"],
                filas: [
                  ["English / Spanish", "Inglés / Español"],
                  ["Mathematics (Math)", "Matemáticas"],
                  ["Biology / Chemistry / Physics", "Biología / Química / Física"],
                  ["History / Geography / P.E.", "Historia / Geografía / Educación Física"]
                ]
              }
            ],
            ejemplos: [
              { en: "English is my favorite class this semester.", es: "Inglés es mi clase favorita este semestre." },
              { en: "We have Math on Tuesday mornings.", es: "Tenemos Matemáticas los martes por la mañana." },
              { en: "Chemistry lab is very interesting.", es: "El laboratorio de Química es muy interesante." },
              { en: "History helps us understand the past.", es: "Historia nos ayuda a comprender el pasado." },
              { en: "We practice sports in P.E. class.", es: "Practicamos deportes en la clase de Educación Física." },
              { en: "Biology is about living things.", es: "Biología trata sobre los seres vivos." },
              { en: "Geography teaches us about countries and maps.", es: "Geografía nos enseña sobre países y mapas." },
              { en: "I like Computer Science.", es: "Me gusta Informática / Ciencias de la Computación." }
            ],
            ejerciciosBase: [
              { pregunta: "Subject that studies numbers and equations:", opciones: ["Math", "History", "Geography"], correcta: 0, porqueError: "'Math' es Matemáticas." },
              { pregunta: "Subject about living organisms:", opciones: ["Biology", "P.E.", "Geography"], correcta: 0, porqueError: "'Biology' es Biología." },
              { pregunta: "Subject about maps, countries, and capitals:", opciones: ["Geography", "Math", "Chemistry"], correcta: 0, porqueError: "'Geography' es Geografía." },
              { pregunta: "Physical Education is commonly abbreviated as:", opciones: ["P.E.", "M.D.", "I.D."], correcta: 0, porqueError: "Educación Física se abrevia 'P.E.'." },
              { pregunta: "Subject about past events:", opciones: ["History", "Biology", "Math"], correcta: 0, porqueError: "'History' es Historia." }
            ],
            resumenUnidad: "Nombraste asignaturas escolares y las integraste en frases sobre tu horario y gustos.",
            puntosClave: [
              "Conoce 'Math, Biology, Chemistry, Physics, History, Geography, P.E., English'."
            ]
          })
        ]
      },

      // =========================================================================
      // PROPÓSITO FORMATIVO 6
      // =========================================================================
      {
        id: "s1_p6",
        num: 6,
        icono: "🧩",
        titulo: "Propósito 6: Describe personas, vestimenta y clima en contextos cotidianos, respetando la diversidad",
        descripcion: "Aplica there is/are, preposiciones de lugar, características físicas, lugares locales, habitaciones y objetos cotidianos.",
        contenidos: [
          crearContenido({
            id: "s1_p6_c1",
            titulo: "Contenido 1: There is / There are",
            resumenCorto: "Expresar existencia en singular (there is) y plural (there are) en afirmativa, negativa y pregunta.",
            subcontenidos: [
              "There is ('s) / There isn't / Is there...? (singular e incontables)",
              "There are / There aren't / Are there...? (plural)"
            ],
            explicacion:
              "'There is' y 'there are' significan 'hay' para indicar la existencia de algo en un lugar.\n\n" +
              "• Usa 'There is' para un elemento singular o incontable ('There is a desk').\n" +
              "• Usa 'There are' para plural ('There are thirty students').",
            tablas: [
              {
                titulo: "There is vs. There are",
                encabezados: ["Número", "Afirmativa", "Negativa / Pregunta"],
                filas: [
                  ["Singular / Incontable", "There is ('s) a...", "There isn't... / Is there...?"],
                  ["Plural", "There are...", "There aren't... / Are there...?"]
                ]
              }
            ],
            ejemplos: [
              { en: "There is a new student in our group.", es: "Hay un nuevo estudiante en nuestro grupo." },
              { en: "There are thirty desks in the classroom.", es: "Hay treinta pupitres en el salón." },
              { en: "There isn't any water in the bottle.", es: "No hay agua en la botella." },
              { en: "There aren't many people in the library.", es: "No hay muchas personas en la biblioteca." },
              { en: "Is there a whiteboard here? Yes, there is.", es: "¿Hay un pintarrón aquí? Sí." },
              { en: "Are there computers in the lab? Yes, there are.", es: "¿Hay computadoras en el laboratorio? Sí." },
              { en: "There is a tree in front of the school.", es: "Hay un árbol frente a la escuela." },
              { en: "There are five semesters in this program.", es: "Hay cinco semestres en este programa." }
            ],
            ejerciciosBase: [
              { pregunta: "___ a new book on the table.", opciones: ["There is", "There are", "Are there"], correcta: 0, porqueError: "'a new book' es singular, por lo que corresponde 'There is'." },
              { pregunta: "___ many students in the yard.", opciones: ["There are", "There is", "Is there"], correcta: 0, porqueError: "'many students' es plural, por lo que corresponde 'There are'." },
              { pregunta: "___ a clock in the classroom? — Yes, there is.", opciones: ["Is there", "Are there", "There are"], correcta: 0, porqueError: "La pregunta singular inicia con 'Is there'." },
              { pregunta: "___ any chairs here? — No, there aren't.", opciones: ["Are there", "Is there", "There is"], correcta: 0, porqueError: "'any chairs' es plural y la respuesta usa 'aren't': 'Are there'." },
              { pregunta: "There ___ any milk left.", opciones: ["isn't", "aren't", "are"], correcta: 0, porqueError: "'milk' es incontable/singular en negativo: 'isn't'." }
            ],
            resumenUnidad: "Expresaste existencia en singular y plural con there is y there are.",
            puntosClave: [
              "There is = singular / incontable; There are = plural."
            ]
          }),

          crearContenido({
            id: "s1_p6_c2",
            titulo: "Contenido 2: Preposiciones de Lugar (in, on, under)",
            resumenCorto: "Ubicar personas y objetos con in (dentro), on (sobre) y under (debajo).",
            subcontenidos: [
              "in (dentro / en un espacio cerrado)",
              "on (sobre una superficie o contacto)",
              "under (debajo de)"
            ],
            explicacion:
              "Las preposiciones de lugar indican dónde está algo:\n\n" +
              "• 'in' = dentro de ('in the bag', 'in the room').\n" +
              "• 'on' = sobre/encima de ('on the desk', 'on the wall').\n" +
              "• 'under' = debajo de ('under the chair', 'under the bed').",
            tablas: [
              {
                titulo: "Preposiciones de Lugar",
                encabezados: ["Preposición", "Posición", "Ejemplo"],
                filas: [
                  ["in", "Dentro de", "The pen is in the pencil case."],
                  ["on", "Sobre / encima de", "The notebook is on the desk."],
                  ["under", "Debajo de", "The bag is under the table."]
                ]
              }
            ],
            ejemplos: [
              { en: "The book is on the table.", es: "El libro está sobre la mesa." },
              { en: "The pencils are in the pencil case.", es: "Los lápices están dentro de la lapicera." },
              { en: "The backpack is under the chair.", es: "La mochila está debajo de la silla." },
              { en: "There is milk in the refrigerator.", es: "Hay leche dentro del refrigerador." },
              { en: "The eraser is on the desk.", es: "La goma está sobre el escritorio." },
              { en: "The shoes are under the bed.", es: "Los zapatos están debajo de la cama." },
              { en: "She puts her notebook in her bag.", es: "Ella pone su libreta en su bolsa." },
              { en: "The cat is sleeping under the sofa.", es: "El gato está durmiendo debajo del sofá." }
            ],
            ejerciciosBase: [
              { pregunta: "The book is ___ the desk (on top surface).", opciones: ["on", "in", "under"], correcta: 0, porqueError: "Estar sobre la superficie del escritorio se expresa con 'on'." },
              { pregunta: "The keys are ___ my backpack (inside).", opciones: ["in", "on", "under"], correcta: 0, porqueError: "Estar dentro de la mochila se expresa con 'in'." },
              { pregunta: "The dog is sleeping ___ the bed (below).", opciones: ["under", "on", "in"], correcta: 0, porqueError: "Estar debajo de la cama se expresa con 'under'." },
              { pregunta: "Water is ___ the bottle.", opciones: ["in", "on", "under"], correcta: 0, porqueError: "El líquido está dentro de la botella: 'in'." },
              { pregunta: "The shoes are ___ the chair (below it).", opciones: ["under", "in", "on"], correcta: 0, porqueError: "Debajo de la silla se dice 'under'." }
            ],
            resumenUnidad: "Ubicaste objetos con precisión usando in, on y under.",
            puntosClave: [
              "in = dentro; on = sobre; under = debajo."
            ]
          }),

          crearContenido({
            id: "s1_p6_c3",
            titulo: "Contenido 3: Características Físicas",
            resumenCorto: "Describir estatura, cabello y rasgos físicos con respeto y diversidad.",
            subcontenidos: [
              "Estatura y complexión: tall, short, medium height",
              "Cabello y rasgos: long, short, curly, straight, dark, brown, glasses",
              "Respeto a la diversidad corporal y cultural"
            ],
            explicacion:
              "Describimos características físicas de manera objetiva y respetuosa, valorando la diversidad de cada persona.\n\n" +
              "• Usa 'to be' para estatura ('She is tall', 'He is short') y 'have / has' para cabello o anteojos ('She has curly hair', 'He wears glasses').",
            tablas: [
              {
                titulo: "Características Físicas",
                encabezados: ["Rasgo", "Vocabulario en Inglés", "Español"],
                filas: [
                  ["Estatura", "tall / short / medium height", "alto/a / bajo/a / estatura media"],
                  ["Cabello", "long / short / curly / straight", "largo / corto / rizado / lacio"],
                  ["Color / Accesorios", "dark / brown / black / glasses", "oscuro / café / negro / lentes"]
                ]
              }
            ],
            ejemplos: [
              { en: "She is tall and has long dark hair.", es: "Ella es alta y tiene el cabello oscuro y largo." },
              { en: "He is short and wears glasses.", es: "Él es bajo y usa lentes." },
              { en: "They are friendly students with different hairstyles.", es: "Son estudiantes amigables con distintos estilos de cabello." },
              { en: "My friend has curly brown hair.", es: "Mi amigo/a tiene el cabello castaño rizado." },
              { en: "He is of medium height.", es: "Él es de estatura media." },
              { en: "She has short straight black hair.", es: "Ella tiene el cabello negro, corto y lacio." },
              { en: "All students deserve respect.", es: "Todos los estudiantes merecen respeto." },
              { en: "We are proud of who we are.", es: "Estamos orgullosos de quiénes somos." }
            ],
            ejerciciosBase: [
              { pregunta: "Opposite of 'tall' in height:", opciones: ["short", "curly", "green"], correcta: 0, porqueError: "Lo opuesto a 'tall' (alto) es 'short' (bajo)." },
              { pregunta: "Opposite of 'straight' hair:", opciones: ["curly", "tall", "clean"], correcta: 0, porqueError: "Lo opuesto a 'straight' (lacio) es 'curly' (rizado)." },
              { pregunta: "She ___ long black hair.", opciones: ["has", "is", "are"], correcta: 0, porqueError: "Para tener cabello en tercera persona singular se usa 'has'." },
              { pregunta: "He ___ glasses when he reads.", opciones: ["wears", "is", "are"], correcta: 0, porqueError: "Para usar lentes/ropa se emplea 'wears'." },
              { pregunta: "In English descriptions, we should always be ___.", opciones: ["respectful", "rude", "noisy"], correcta: 0, porqueError: "Describir a las personas siempre debe hacerse de forma respetuosa." }
            ],
            resumenUnidad: "Describiste rasgos físicos y estilos con vocabulario claro y respetuoso.",
            puntosClave: [
              "Usa 'to be' para estatura ('tall, short') y 'has/have' para cabello.",
              "Valora y respeta la diversidad en todo contexto."
            ]
          }),

          crearContenido({
            id: "s1_p6_c4",
            titulo: "Contenido 4: Lugares de la Localidad",
            resumenCorto: "Espacios de la localidad (park, school, hospital, plaza, market) en descripciones.",
            subcontenidos: [
              "Lugares locales: park, school, hospital, clinic, market, plaza, sports center",
              "Describir su presencia y ubicación en la localidad"
            ],
            explicacion:
              "Conocer los lugares de tu localidad ayuda a orientar a otras personas y describir dónde vives o estudias ('park, school, hospital, plaza, market').",
            tablas: [
              {
                titulo: "Lugares de la Localidad",
                encabezados: ["Inglés", "Español"],
                filas: [
                  ["park / plaza", "parque / plaza"],
                  ["school / clinic / hospital", "escuela / clínica / hospital"],
                  ["market / sports center", "mercado / deportivo"]
                ]
              }
            ],
            ejemplos: [
              { en: "The local park is very green.", es: "El parque local es muy verde." },
              { en: "Our school is CETIs 37.", es: "Nuestra escuela es el CETIs 37." },
              { en: "The hospital is near the main avenue.", es: "El hospital está cerca de la avenida principal." },
              { en: "We meet at the town square.", es: "Nos reunimos en la plaza del pueblo." },
              { en: "There is a sports center in the neighborhood.", es: "Hay un centro deportivo en la colonia." },
              { en: "The market is busy on Sundays.", es: "El mercado está concurrido los domingos." },
              { en: "The clinic is two blocks from here.", es: "La clínica está a dos cuadras de aquí." },
              { en: "I walk past the park every day.", es: "Paso caminando junto al parque todos los días." }
            ],
            ejerciciosBase: [
              { pregunta: "Place where people play sports in the neighborhood:", opciones: ["sports center", "clinic", "bank"], correcta: 0, porqueError: "'sports center' es el espacio deportivo." },
              { pregunta: "Central public square in a town:", opciones: ["plaza", "stove", "eraser"], correcta: 0, porqueError: "'plaza' es la plaza pública." },
              { pregunta: "There ___ a clinic near my home.", opciones: ["is", "are", "am"], correcta: 0, porqueError: "'a clinic' es singular y lleva 'is'." },
              { pregunta: "There ___ many parks in the city.", opciones: ["are", "is", "am"], correcta: 0, porqueError: "'many parks' es plural y lleva 'are'." },
              { pregunta: "Where we study high school:", opciones: ["school", "market", "hospital"], correcta: 0, porqueError: "'school' es la escuela." }
            ],
            resumenUnidad: "Ubicaste y describiste espacios de tu localidad usando there is y there are.",
            puntosClave: [
              "Combina 'there is / there are' con lugares de tu localidad."
            ]
          }),

          crearContenido({
            id: "s1_p6_c5",
            titulo: "Contenido 5: Habitaciones de la Casa",
            resumenCorto: "Áreas de la vivienda (bedroom, kitchen, living room, bathroom, dining room, yard).",
            subcontenidos: [
              "Habitaciones: bedroom, kitchen, living room, dining room, bathroom, yard/patio",
              "Actividades y elementos característicos de cada habitación"
            ],
            explicacion:
              "Cada habitación de la casa cumple funciones distintas: 'bedroom' (recámara), 'kitchen' (cocina), 'living room' (sala), 'dining room' (comedor), 'bathroom' (baño) y 'yard/patio' (patio).",
            tablas: [
              {
                titulo: "Habitaciones de la Casa",
                encabezados: ["Inglés", "Español", "Actividad Típica"],
                filas: [
                  ["bedroom", "recámara / dormitorio", "Dormir y descansar"],
                  ["kitchen", "cocina", "Preparar alimentos"],
                  ["living room / dining room", "sala / comedor", "Convivir / Comer en familia"],
                  ["bathroom / yard", "baño / patio", "Aseo personal / Espacio exterior"]
                ]
              }
            ],
            ejemplos: [
              { en: "I sleep in my bedroom.", es: "Duermo en mi recámara." },
              { en: "We cook dinner in the kitchen.", es: "Preparamos la cena en la cocina." },
              { en: "The family watches TV in the living room.", es: "La familia ve la televisión en la sala." },
              { en: "The bathroom is clean and bright.", es: "El baño está limpio y luminoso." },
              { en: "We eat together in the dining room.", es: "Comemos juntos en el comedor." },
              { en: "The plants are in the patio.", es: "Las plantas están en el patio." },
              { en: "There is a desk in my bedroom.", es: "Hay un escritorio en mi recámara." },
              { en: "The car is in the garage.", es: "El auto está en el garaje." }
            ],
            ejerciciosBase: [
              { pregunta: "Room where you cook food:", opciones: ["kitchen", "bathroom", "bedroom"], correcta: 0, porqueError: "'kitchen' es la cocina." },
              { pregunta: "Room where you sleep:", opciones: ["bedroom", "kitchen", "garage"], correcta: 0, porqueError: "'bedroom' es la recámara." },
              { pregunta: "Room where families relax or watch TV together:", opciones: ["living room", "bathroom", "kitchen"], correcta: 0, porqueError: "'living room' es la sala." },
              { pregunta: "Room where you wash your hands or take a shower:", opciones: ["bathroom", "dining room", "yard"], correcta: 0, porqueError: "'bathroom' es el baño." },
              { pregunta: "Outdoor area at home:", opciones: ["yard", "kitchen", "bedroom"], correcta: 0, porqueError: "'yard' o 'patio' es el patio o jardín." }
            ],
            resumenUnidad: "Identificaste las habitaciones de la casa y las actividades que se realizan en cada una.",
            puntosClave: [
              "Domina 'bedroom, kitchen, living room, dining room, bathroom, yard'."
            ]
          }),

          crearContenido({
            id: "s1_p6_c6",
            titulo: "Contenido 6: Objetos Cotidianos",
            resumenCorto: "Pertenencias y objetos diarios (keys, wallet, cell phone, umbrella, glasses, watch).",
            subcontenidos: [
              "Objetos diarios: keys, wallet, cell phone, umbrella, glasses, watch, water bottle",
              "Frases para localizar o mencionar objetos cotidianos"
            ],
            explicacion:
              "Los objetos cotidianos acompañan nuestras rutinas diarias ('keys, wallet, cell phone, umbrella, glasses, watch, water bottle').",
            tablas: [
              {
                titulo: "Objetos Cotidianos",
                encabezados: ["Inglés", "Español"],
                filas: [
                  ["keys / wallet", "llaves / cartera"],
                  ["cell phone / watch", "teléfono celular / reloj de pulso"],
                  ["umbrella / glasses", "paraguas / lentes"],
                  ["water bottle / headphones", "botella de agua / audífonos"]
                ]
              }
            ],
            ejemplos: [
              { en: "I have my keys and my student ID.", es: "Tengo mis llaves y mi credencial de estudiante." },
              { en: "Take an umbrella because it might rain.", es: "Lleva un paraguas porque puede llover." },
              { en: "My cell phone is on the desk.", es: "Mi celular está sobre el escritorio." },
              { en: "She wears glasses to read.", es: "Ella usa lentes para leer." },
              { en: "He has a reusable water bottle.", es: "Él tiene una botella de agua reutilizable." },
              { en: "Where are my headphones?", es: "¿Dónde están mis audífonos?" },
              { en: "My wallet is in my pocket.", es: "Mi cartera está en mi bolsillo." },
              { en: "This watch is a gift.", es: "Este reloj es un regalo." }
            ],
            ejerciciosBase: [
              { pregunta: "You use an ___ when it rains.", opciones: ["umbrella", "wallet", "watch"], correcta: 0, porqueError: "'umbrella' es el paraguas." },
              { pregunta: "You keep money and cards in a ___.", opciones: ["wallet", "umbrella", "desk"], correcta: 0, porqueError: "'wallet' es la cartera." },
              { pregunta: "You check the time on your ___.", opciones: ["watch", "key", "eraser"], correcta: 0, porqueError: "'watch' es el reloj de pulso." },
              { pregunta: "You drink water from a ___.", opciones: ["water bottle", "wallet", "board"], correcta: 0, porqueError: "'water bottle' es la botella de agua." },
              { pregunta: "You use ___ to listen to audio privately.", opciones: ["headphones", "keys", "plates"], correcta: 0, porqueError: "'headphones' son los audífonos." }
            ],
            resumenUnidad: "Nombraste objetos cotidianos y los integraste en oraciones de uso diario.",
            puntosClave: [
              "Vocabulario útil: 'keys, wallet, cell phone, umbrella, glasses, watch, water bottle, headphones'."
            ]
          })
        ]
      },

      // =========================================================================
      // PROPÓSITO FORMATIVO 7
      // =========================================================================
      {
        id: "s1_p7",
        num: 7,
        icono: "💡",
        titulo: "Propósito 7: Expresa gustos y opiniones simples en situaciones cotidianas",
        descripcion: "Integra wh- con why, favorite/prefer, verbo -ing, very, adjetivos de opinión, pasatiempos/eventos y because, and, so.",
        contenidos: [
          crearContenido({
            id: "s1_p7_c1",
            titulo: "Contenido 1: Revisión de Preguntas Abiertas con Wh- (what, where, when, who, how, why)",
            resumenCorto: "Repaso de palabras wh- incorporando 'why' para preguntar razones o motivos.",
            subcontenidos: [
              "what, where, when, who, how + why (por qué)",
              "Conexión de 'Why...?' con respuestas que explican motivos"
            ],
            explicacion:
              "Además de 'what, where, when, who' y 'how', se incorpora 'why' ('por qué') para preguntar por la razón o causa de algo.",
            tablas: [
              {
                titulo: "Wh- incluyendo Why",
                encabezados: ["Palabra", "Uso", "Ejemplo"],
                filas: [
                  ["Why", "Pregunta por causa o razón", "Why do you like English?"],
                  ["What / How", "Cosa/opinión o manera", "What is your favorite hobby?"]
                ]
              }
            ],
            ejemplos: [
              { en: "Why do you like English?", es: "¿Por qué te gusta el inglés?" },
              { en: "What is your favorite movie?", es: "¿Cuál es tu película favorita?" },
              { en: "Where do you hang out with friends?", es: "¿Dónde convives con tus amigos?" },
              { en: "When is your free time?", es: "¿Cuándo tienes tiempo libre?" },
              { en: "Who is your favorite singer?", es: "¿Quién es tu cantante favorito/a?" },
              { en: "How do you study for exams?", es: "¿Cómo estudias para los exámenes?" },
              { en: "Why is she smiling?", es: "¿Por qué está sonriendo ella?" },
              { en: "What do you do on weekends?", es: "¿Qué haces los fines de semana?" }
            ],
            ejerciciosBase: [
              { pregunta: "___ do you like music? — Because it relaxes me.", opciones: ["Why", "Where", "Who"], correcta: 0, porqueError: "'Why' pregunta por la razón o motivo." },
              { pregunta: "___ is your favorite sport?", opciones: ["What", "Why", "Who"], correcta: 0, porqueError: "'What' pregunta por cuál es tu deporte favorito." },
              { pregunta: "___ do you play soccer?", opciones: ["When", "Who", "What"], correcta: 0, porqueError: "'When' pregunta por cuándo o en qué momento." },
              { pregunta: "___ is your favorite artist?", opciones: ["Who", "When", "Where"], correcta: 0, porqueError: "'Who' pregunta por una persona." },
              { pregunta: "___ do you practice drawing?", opciones: ["How", "Who", "What"], correcta: 0, porqueError: "'How' pregunta por la manera o frecuencia." }
            ],
            resumenUnidad: "Utilizaste 'why' junto con las demás preguntas wh- para pedir opiniones y razones.",
            puntosClave: [
              "'Why' pregunta por qué; suele responderse explicando el motivo."
            ]
          }),

          crearContenido({
            id: "s1_p7_c2",
            titulo: "Contenido 2: Uso de Favorite en Frases Simples y Uso de Prefer",
            resumenCorto: "Expresar lo favorito ('My favorite color is blue') y preferencias ('I prefer coffee').",
            subcontenidos: [
              "favorite + sustantivo (My favorite color is blue)",
              "prefer + sustantivo o actividad (I prefer coffee)"
            ],
            explicacion:
              "• 'Favorite' indica lo preferido entre varios elementos y va antes del sustantivo ('My favorite color is blue').\n" +
              "• 'Prefer' expresa elegir una opción sobre otra ('I prefer tea', 'She prefers music').",
            tablas: [
              {
                titulo: "Favorite vs. Prefer",
                encabezados: ["Estructura", "Ejemplo"],
                filas: [
                  ["My favorite + sustantivo + is...", "My favorite color is blue."],
                  ["Sujeto + prefer(s) + opción", "I prefer coffee. / He prefers soccer."]
                ]
              }
            ],
            ejemplos: [
              { en: "My favorite color is blue.", es: "Mi color favorito es el azul." },
              { en: "I prefer coffee in the morning.", es: "Prefiero el café por la mañana." },
              { en: "What is your favorite sport?", es: "¿Cuál es tu deporte favorito?" },
              { en: "She prefers music over video games.", es: "Ella prefiere la música sobre los videojuegos." },
              { en: "Pizza is my favorite food.", es: "La pizza es mi comida favorita." },
              { en: "We prefer working in pairs.", es: "Preferimos trabajar en parejas." },
              { en: "His favorite day is Friday.", es: "Su día favorito es el viernes." },
              { en: "Do you prefer mornings or afternoons?", es: "¿Prefieres las mañanas o las tardes?" }
            ],
            ejerciciosBase: [
              { pregunta: "My ___ color is blue.", opciones: ["favorite", "prefer", "prefers"], correcta: 0, porqueError: "Antes de 'color' va 'favorite'." },
              { pregunta: "I ___ tea to soda.", opciones: ["prefer", "favorite", "favorites"], correcta: 0, porqueError: "Para expresar preferencia se usa el verbo 'prefer'." },
              { pregunta: "She ___ reading in the afternoon.", opciones: ["prefers", "prefer", "favorite"], correcta: 0, porqueError: "Con 'she' en presente simple el verbo lleva '-s': 'prefers'." },
              { pregunta: "What is your ___ food?", opciones: ["favorite", "prefer", "preferring"], correcta: 0, porqueError: "Antes de 'food' se usa 'favorite'." },
              { pregunta: "We ___ studying together.", opciones: ["prefer", "prefers", "favorite"], correcta: 0, porqueError: "Con 'we' se usa 'prefer'." }
            ],
            resumenUnidad: "Expresaste gustos favoritos y preferencias personales en oraciones simples.",
            puntosClave: [
              "'favorite' acompaña un sustantivo; 'prefer' expresa preferencia."
            ]
          }),

          crearContenido({
            id: "s1_p7_c3",
            titulo: "Contenido 3: Verbo -ing (Gerundio)",
            resumenCorto: "Formación de verbos con -ing para nombrar actividades y pasatiempos.",
            subcontenidos: [
              "Forma -ing: reading, listening, drawing, playing, studying",
              "Ajustes ortográficos básicos: quitar 'e' muda (making) y duplicar consonante (running)"
            ],
            explicacion:
              "La terminación '-ing' permite nombrar actividades o pasatiempos ('reading, listening, drawing, playing').\n\n" +
              "• Si el verbo termina en '-e' simple, suele quitarse antes de '-ing' ('make -> making').\n" +
              "• En verbos cortos de consonante-vocal-consonante acentuados, se duplica la última consonante ('run -> running').",
            tablas: [
              {
                titulo: "Formación del Verbo -ing",
                encabezados: ["Regla", "Verbo Base", "Forma -ing"],
                filas: [
                  ["General (+ -ing)", "read / play / study", "reading / playing / studying"],
                  ["Sin -e final", "make / dance", "making / dancing"],
                  ["Doble consonante", "run / swim", "running / swimming"]
                ]
              }
            ],
            ejemplos: [
              { en: "Reading English stories is fun.", es: "Leer historias en inglés es divertido." },
              { en: "Listening to music helps me relax.", es: "Escuchar música me ayuda a relajarme." },
              { en: "Drawing is a creative activity.", es: "Dibujar es una actividad creativa." },
              { en: "Playing soccer is popular here.", es: "Jugar fútbol es popular aquí." },
              { en: "Studying every day improves your English.", es: "Estudiar todos los días mejora tu inglés." },
              { en: "Running in the morning feels great.", es: "Correr por la mañana se siente muy bien." },
              { en: "Cooking with family is nice.", es: "Cocinar en familia es agradable." },
              { en: "Writing poems is her hobby.", es: "Escribir poemas es su pasatiempo." }
            ],
            ejerciciosBase: [
              { pregunta: "-ing form of 'read':", opciones: ["reading", "readed", "readding"], correcta: 0, porqueError: "Se agrega '-ing': 'reading'." },
              { pregunta: "-ing form of 'run':", opciones: ["running", "runing", "runeing"], correcta: 0, porqueError: "Se duplica la 'n' final: 'running'." },
              { pregunta: "-ing form of 'make':", opciones: ["making", "makeing", "makking"], correcta: 0, porqueError: "Se elimina la 'e' final antes de '-ing': 'making'." },
              { pregunta: "___ to music is my favorite hobby.", opciones: ["Listening", "Listen", "Listens"], correcta: 0, porqueError: "Como actividad/sujeto se usa la forma '-ing': 'Listening'." },
              { pregunta: "-ing form of 'play':", opciones: ["playing", "plaing", "playying"], correcta: 0, porqueError: "Solo se agrega '-ing': 'playing'." }
            ],
            resumenUnidad: "Formaste verbos con -ing para hablar de actividades y pasatiempos.",
            puntosClave: [
              "Agrega '-ing' ('reading, playing'); cuida 'making' y 'running'."
            ]
          }),

          crearContenido({
            id: "s1_p7_c4",
            titulo: "Contenido 4: Intensificadores Básicos (very)",
            resumenCorto: "Uso de 'very' ('muy') antes de adjetivos para intensificar opiniones.",
            subcontenidos: [
              "Posición: very + adjetivo (very good, very interesting, very easy)",
              "Diferencia con el español al dar opiniones"
            ],
            explicacion:
              "'Very' significa 'muy' y se coloca directamente antes del adjetivo ('very good', 'very interesting', 'very easy').",
            tablas: [
              {
                titulo: "Uso de Very",
                encabezados: ["Estructura", "Ejemplo"],
                filas: [
                  ["very + adjetivo", "This class is very interesting."],
                  ["to be + very + adjetivo", "They are very friendly."]
                ]
              }
            ],
            ejemplos: [
              { en: "This activity is very easy.", es: "Esta actividad es muy fácil." },
              { en: "Our teacher is very patient.", es: "Nuestro maestro/a es muy paciente." },
              { en: "It is very hot today.", es: "Hace mucho calor hoy." },
              { en: "That book is very interesting.", es: "Ese libro es muy interesante." },
              { en: "I am very happy in class.", es: "Estoy muy feliz en clase." },
              { en: "The exam was very short.", es: "El examen fue muy corto." },
              { en: "They are very helpful.", es: "Ellos son muy serviciales." },
              { en: "English is very useful.", es: "El inglés es muy útil." }
            ],
            ejerciciosBase: [
              { pregunta: "This lesson is ___ interesting.", opciones: ["very", "many", "few"], correcta: 0, porqueError: "Para intensificar un adjetivo ('interesting') se usa 'very'." },
              { pregunta: "Our classmates are ___ nice.", opciones: ["very", "much a", "few"], correcta: 0, porqueError: "'very nice' significa muy simpáticos/amables." },
              { pregunta: "Correct order:", opciones: ["very easy", "easy very", "very an easy"], correcta: 0, porqueError: "'very' va antes del adjetivo: 'very easy'." },
              { pregunta: "I am ___ happy today.", opciones: ["very", "many", "few"], correcta: 0, porqueError: "'very happy' significa muy feliz." },
              { pregunta: "This song is ___ popular.", opciones: ["very", "many", "few"], correcta: 0, porqueError: "'very popular' significa muy popular." }
            ],
            resumenUnidad: "Intensificaste opiniones y descripciones usando 'very' antes del adjetivo.",
            puntosClave: [
              "Coloca 'very' antes del adjetivo ('very good', 'very easy')."
            ]
          }),

          crearContenido({
            id: "s1_p7_c5",
            titulo: "Contenido 5: Adjetivos (big/small, hot/cold y afines)",
            resumenCorto: "Pares de adjetivos contrastantes para expresar opiniones sobre cosas, clima y experiencias.",
            subcontenidos: [
              "big / small, hot / cold, fun / boring, good / bad, fast / slow",
              "Elección del adjetivo según el contexto"
            ],
            explicacion:
              "Conocer pares de adjetivos opuestos ('big/small', 'hot/cold', 'fun/boring', 'good/bad') te permite expresar opiniones claras.",
            tablas: [
              {
                titulo: "Adjetivos Contrastantes de Opinión",
                encabezados: ["Adjetivo", "Opuesto"],
                filas: [
                  ["big / large", "small / little"],
                  ["hot", "cold"],
                  ["fun", "boring"],
                  ["good", "bad"]
                ]
              }
            ],
            ejemplos: [
              { en: "The weather is hot in the afternoon.", es: "El clima es caluroso por la tarde." },
              { en: "It is cold in the morning.", es: "Hace frío por la mañana." },
              { en: "This game is fun, not boring.", es: "Este juego es divertido, no aburrido." },
              { en: "The school is big.", es: "La escuela es grande." },
              { en: "My phone is small.", es: "Mi teléfono es pequeño." },
              { en: "That is a good movie.", es: "Esa es una buena película." },
              { en: "The bus is fast.", es: "El autobús es rápido." },
              { en: "I feel happy today.", es: "Me siento feliz hoy." }
            ],
            ejerciciosBase: [
              { pregunta: "Opposite of 'hot':", opciones: ["cold", "big", "fun"], correcta: 0, porqueError: "Lo opuesto a 'hot' (caliente/caluroso) es 'cold' (frío)." },
              { pregunta: "Opposite of 'fun':", opciones: ["boring", "small", "cold"], correcta: 0, porqueError: "Lo opuesto a 'fun' (divertido) es 'boring' (aburrido)." },
              { pregunta: "Opposite of 'small':", opciones: ["big", "cold", "boring"], correcta: 0, porqueError: "Lo opuesto a 'small' (pequeño) es 'big' (grande)." },
              { pregunta: "Opposite of 'good':", opciones: ["bad", "hot", "tall"], correcta: 0, porqueError: "Lo opuesto a 'good' (bueno) es 'bad' (malo)." },
              { pregunta: "In winter, the weather is often ___.", opciones: ["cold", "hot", "sunny only"], correcta: 0, porqueError: "En invierno suele hacer frío ('cold')." }
            ],
            resumenUnidad: "Utilizaste pares de adjetivos opuestos para expresar gustos y opiniones.",
            puntosClave: [
              "Pares clave: 'big/small', 'hot/cold', 'fun/boring', 'good/bad'."
            ]
          }),

          crearContenido({
            id: "s1_p7_c6",
            titulo: "Contenido 6: Actividades, Eventos Comunes y Pasatiempos",
            resumenCorto: "Vocabulario de actividades escolares/sociales, eventos y pasatiempos.",
            subcontenidos: [
              "Eventos: birthday party, school festival, sports match, concert, exam",
              "Pasatiempos: listening to music, reading, drawing, playing video games, dancing"
            ],
            explicacion:
              "Hablar de pasatiempos ('hobbies') y eventos ('events') permite compartir intereses en conversaciones cotidianas.",
            tablas: [
              {
                titulo: "Eventos y Pasatiempos",
                encabezados: ["Categoría", "Ejemplos en Inglés", "Español"],
                filas: [
                  ["Pasatiempos", "listening to music, reading, drawing, dancing", "escuchar música, leer, dibujar, bailar"],
                  ["Eventos", "birthday party, school event, concert, match", "fiesta de cumpleaños, evento escolar, concierto, partido"]
                ]
              }
            ],
            ejemplos: [
              { en: "My hobby is listening to music.", es: "Mi pasatiempo es escuchar música." },
              { en: "We are going to a birthday party on Saturday.", es: "Vamos a una fiesta de cumpleaños el sábado." },
              { en: "Drawing and reading are my hobbies.", es: "Dibujar y leer son mis pasatiempos." },
              { en: "There is a school event on Friday.", es: "Hay un evento escolar el viernes." },
              { en: "He likes playing video games.", es: "A él le gusta jugar videojuegos." },
              { en: "She enjoys taking photos.", es: "A ella le gusta tomar fotos." },
              { en: "The concert is in the evening.", es: "El concierto es por la tarde-noche." },
              { en: "Dancing is a fun hobby.", es: "Bailar es un pasatiempo divertido." }
            ],
            ejerciciosBase: [
              { pregunta: "Celebration on the day someone was born:", opciones: ["birthday party", "math exam", "bus stop"], correcta: 0, porqueError: "'birthday party' es fiesta de cumpleaños." },
              { pregunta: "Hobby that uses pencils or colors on paper:", opciones: ["drawing", "driving", "sleeping"], correcta: 0, porqueError: "'drawing' es dibujar." },
              { pregunta: "Live music performance:", opciones: ["concert", "eraser", "closet"], correcta: 0, porqueError: "'concert' es concierto." },
              { pregunta: "Hobby of moving to music:", opciones: ["dancing", "cooking", "reading"], correcta: 0, porqueError: "'dancing' es bailar." },
              { pregunta: "Hobby of reading books or stories:", opciones: ["reading", "running", "cleaning"], correcta: 0, porqueError: "'reading' es leer." }
            ],
            resumenUnidad: "Nombraste pasatiempos y eventos comunes para conversar sobre tu tiempo libre.",
            puntosClave: [
              "Identifica pasatiempos ('drawing, dancing, reading') y eventos ('birthday party, concert')."
            ]
          }),

          crearContenido({
            id: "s1_p7_c7",
            titulo: "Contenido 7: Conjunciones: because, and, so",
            resumenCorto: "Conectar ideas con 'and' (adición), 'because' (razón) y 'so' (resultado).",
            subcontenidos: [
              "and = y (une ideas similares)",
              "because = porque (explica el motivo o razón)",
              "so = así que / por eso (indica la consecuencia)"
            ],
            explicacion:
              "Las conjunciones 'and', 'because' y 'so' dan fluidez a tus opiniones:\n\n" +
              "• 'and' suma ideas ('I like coffee and tea').\n" +
              "• 'because' da la razón ('I study because I want to learn').\n" +
              "• 'so' muestra el resultado ('It is hot, so I drink water').",
            tablas: [
              {
                titulo: "Conjunciones: because, and, so",
                encabezados: ["Conjunción", "Función", "Ejemplo"],
                filas: [
                  ["and", "Une ideas similares", "I read and draw."],
                  ["because", "Introduce la causa/razón", "I smile because I'm happy."],
                  ["so", "Introduce el resultado", "I'm tired, so I rest."]
                ]
              }
            ],
            ejemplos: [
              { en: "I like English because it is useful.", es: "Me gusta el inglés porque es útil." },
              { en: "She reads books and listens to music.", es: "Ella lee libros y escucha música." },
              { en: "It is raining, so I take my umbrella.", es: "Está lloviendo, así que llevo mi paraguas." },
              { en: "He studies hard because he wants good grades.", es: "Él estudia mucho porque quiere buenas calificaciones." },
              { en: "I have a pen and a notebook.", es: "Tengo una pluma y una libreta." },
              { en: "The class is fun, so we pay attention.", es: "La clase es divertida, por eso ponemos atención." },
              { en: "I am tired because I woke up early.", es: "Estoy cansado/a porque desperté temprano." },
              { en: "We smile and greet our classmates.", es: "Sonreímos y saludamos a nuestros compañeros." }
            ],
            ejerciciosBase: [
              { pregunta: "I like English ___ it is interesting.", opciones: ["because", "so", "or"], correcta: 0, porqueError: "'because' introduce la razón de por qué te gusta." },
              { pregunta: "She likes drawing ___ painting.", opciones: ["and", "because", "so"], correcta: 0, porqueError: "'and' une dos actividades similares." },
              { pregunta: "It is cold, ___ I wear a sweater.", opciones: ["so", "because", "who"], correcta: 0, porqueError: "'so' introduce la consecuencia o resultado." },
              { pregunta: "He is happy ___ he passed the test.", opciones: ["because", "so", "and"], correcta: 0, porqueError: "'because' explica el motivo de su alegría." },
              { pregunta: "We have a quiz tomorrow, ___ I am studying.", opciones: ["so", "because", "who"], correcta: 0, porqueError: "'so' indica el resultado ('por eso estoy estudiando')." }
            ],
            resumenUnidad: "Conectaste ideas y explicaste razones o resultados con because, and y so.",
            puntosClave: [
              "and = suma/une; because = razón; so = resultado."
            ]
          })
        ]
      },

      // =========================================================================
      // PROPÓSITO FORMATIVO 8
      // =========================================================================
      {
        id: "s1_p8",
        num: 8,
        icono: "🔑",
        titulo: "Propósito 8: Expresar pertenencia de forma clara y respetuosa",
        descripcion: "Expresa pertenencia con pronombres posesivos, genitivo sajón ('s), whose, objetos personales, materiales y frases cortas.",
        contenidos: [
          crearContenido({
            id: "s1_p8_c1",
            titulo: "Contenido 1: Pronombres Posesivos (mine, yours, his, hers)",
            resumenCorto: "Pronombres posesivos sin sustantivo detrás para evitar repetir el objeto.",
            subcontenidos: [
              "mine (mío), yours (tuyo/de ustedes), his (suyo de él), hers (suyo de ella), ours, theirs",
              "No van seguidos de sustantivo ('This book is mine')"
            ],
            explicacion:
              "Los pronombres posesivos ('mine, yours, his, hers, ours, theirs') reemplazan al sustantivo poseído y NO van seguidos de un sustantivo ('This pen is mine', no 'This mine pen').",
            tablas: [
              {
                titulo: "Adjetivo Posesivo vs. Pronombre Posesivo",
                encabezados: ["Adjetivo (+ sustantivo)", "Pronombre (sin sustantivo)"],
                filas: [
                  ["my book", "mine"],
                  ["your pen", "yours"],
                  ["his / her bag", "his / hers"],
                  ["our / their school", "ours / theirs"]
                ]
              }
            ],
            ejemplos: [
              { en: "This notebook is mine.", es: "Esta libreta es mía." },
              { en: "Is this pen yours?", es: "¿Esta pluma es tuya?" },
              { en: "That blue backpack is his.", es: "Aquella mochila azul es suya (de él)." },
              { en: "The pink folder is hers.", es: "La carpeta rosa es suya (de ella)." },
              { en: "This classroom is ours.", es: "Este salón es nuestro." },
              { en: "Those desks are theirs.", es: "Aquellos pupitres son suyos (de ellos)." },
              { en: "That ruler is mine, not yours.", es: "Esa regla es mía, no tuya." },
              { en: "The green bag is hers.", es: "La bolsa verde es suya (de ella)." }
            ],
            ejerciciosBase: [
              { pregunta: "This pencil is ___ (my pencil).", opciones: ["mine", "my", "me"], correcta: 0, porqueError: "Al ir al final sin sustantivo se usa el pronombre posesivo 'mine'." },
              { pregunta: "Is this eraser ___? (your eraser)", opciones: ["yours", "your", "you"], correcta: 0, porqueError: "Sin sustantivo detrás corresponde 'yours'." },
              { pregunta: "That jacket belongs to Sofía. It is ___.", opciones: ["hers", "his", "mine"], correcta: 0, porqueError: "Para ella sin sustantivo detrás se usa 'hers'." },
              { pregunta: "That backpack belongs to Carlos. It is ___.", opciones: ["his", "hers", "yours"], correcta: 0, porqueError: "Para él sin sustantivo detrás se usa 'his'." },
              { pregunta: "Those books are ___ (their books).", opciones: ["theirs", "their", "they"], correcta: 0, porqueError: "Sin sustantivo detrás corresponde 'theirs'." }
            ],
            resumenUnidad: "Usaste pronombres posesivos (mine, yours, his, hers, ours, theirs) sin repetir el sustantivo.",
            puntosClave: [
              "Pronombres posesivos van solos ('It's mine / hers / his / yours')."
            ]
          }),

          crearContenido({
            id: "s1_p8_c2",
            titulo: "Contenido 2: Genitivo Sajón ('s) con Nombres Propios en Singular",
            resumenCorto: "Indicar posesión con nombre propio singular + 's ('It's María's').",
            subcontenidos: [
              "Estructura: Nombre propio singular + 's + objeto (o al final: It's María's)",
              "Uso respetuoso y claro al identificar pertenencias"
            ],
            explicacion:
              "Para expresar que algo pertenece a una persona nombrada en singular se añade apóstrofo + s ('s) al nombre ('María's book', 'Carlos's pen', 'It's Ana's').",
            tablas: [
              {
                titulo: "Genitivo Sajón en Singular",
                encabezados: ["Con Sustantivo", "Sin Repetir Sustantivo"],
                filas: [
                  ["María's notebook", "It's María's."],
                  ["Mateo's backpack", "It's Mateo's."]
                ]
              }
            ],
            ejemplos: [
              { en: "It is María's pencil case.", es: "Es la lapicera de María." },
              { en: "That is Mateo's backpack.", es: "Aquella es la mochila de Mateo." },
              { en: "Where is Valeria's notebook?", es: "¿Dónde está la libreta de Valeria?" },
              { en: "It is Diego's English book.", es: "Es el libro de inglés de Diego." },
              { en: "That ruler is Ana's.", es: "Esa regla es de Ana." },
              { en: "Is this Karla's water bottle?", es: "¿Esta es la botella de agua de Karla?" },
              { en: "Those are Luis's glasses.", es: "Esos son los lentes de Luis." },
              { en: "It's Elena's turn to speak.", es: "Es el turno de Elena para hablar." }
            ],
            ejerciciosBase: [
              { pregunta: "This is ___ book (belonging to Sofía).", opciones: ["Sofía's", "Sofías'", "Sofía"], correcta: 0, porqueError: "Con nombre propio singular se agrega 's: 'Sofía's'." },
              { pregunta: "That pen is ___ (belonging to Mateo).", opciones: ["Mateo's", "Mateo", "Mateos'"], correcta: 0, porqueError: "La forma correcta es 'Mateo's'." },
              { pregunta: "It's ___ backpack (belonging to Ana).", opciones: ["Ana's", "Anas", "Ana is"], correcta: 0, porqueError: "Se escribe 'Ana's'." },
              { pregunta: "Where is ___ notebook? (belonging to Diego)", opciones: ["Diego's", "Diego", "Diegos"], correcta: 0, porqueError: "Se usa el genitivo sajón 'Diego's'." },
              { pregunta: "This ruler is ___ (belonging to Carla).", opciones: ["Carla's", "Carla", "Carlas"], correcta: 0, porqueError: "Se escribe 'Carla's'." }
            ],
            resumenUnidad: "Expresaste pertenencia con nombres propios singulares usando 's.",
            puntosClave: [
              "Nombre singular + 's indica posesión ('María's book', 'It's Ana's')."
            ]
          }),

          crearContenido({
            id: "s1_p8_c3",
            titulo: "Contenido 3: Preguntas con Whose",
            resumenCorto: "Preguntar a quién pertenece un objeto con 'Whose' ('Whose pencil is this?').",
            subcontenidos: [
              "Whose + objeto singular + is this/that?",
              "Whose + objetos plurales + are these/those?",
              "No confundir 'whose' (de quién) con 'who's' (quién es)"
            ],
            explicacion:
              "'Whose' significa '¿De quién...?' y pregunta por el dueño de algo ('Whose pencil is this?', 'Whose books are these?'). No se confunde con 'who's' ('who is').",
            tablas: [
              {
                titulo: "Preguntas con Whose",
                encabezados: ["Número", "Pregunta Modelo", "Ejemplo de Respuesta"],
                filas: [
                  ["Singular", "Whose pencil is this?", "It's mine. / It's Luis's."],
                  ["Plural", "Whose books are these?", "They are hers. / They're Ana's."]
                ]
              }
            ],
            ejemplos: [
              { en: "Whose pencil is this?", es: "¿De quién es este lápiz?" },
              { en: "Whose backpack is on the floor?", es: "¿De quién es la mochila que está en el piso?" },
              { en: "Whose books are these?", es: "¿De quiénes son estos libros?" },
              { en: "Whose jacket is this?", es: "¿De quién es esta chamarra?" },
              { en: "Whose phone is ringing?", es: "¿De quién está sonando el teléfono?" },
              { en: "Whose eraser is on the desk?", es: "¿De quién es la goma que está en el escritorio?" },
              { en: "Whose ruler is that?", es: "¿De quién es aquella regla?" },
              { en: "Whose homework is this?", es: "¿De quién es esta tarea?" }
            ],
            ejerciciosBase: [
              { pregunta: "___ pencil is this? — It's mine.", opciones: ["Whose", "Who's", "Where"], correcta: 0, porqueError: "'Whose' pregunta de quién es un objeto." },
              { pregunta: "___ books are these? — They are María's.", opciones: ["Whose", "Who's", "What"], correcta: 0, porqueError: "'Whose books are these?' pregunta por el dueño de los libros." },
              { pregunta: "___ backpack is this?", opciones: ["Whose", "Who's", "When"], correcta: 0, porqueError: "Usa 'Whose' para preguntar por pertenencia." },
              { pregunta: "'Who's' is the contraction of:", opciones: ["who is", "whose is", "who are"], correcta: 0, porqueError: "'who's' significa 'who is' (quién es), distinto de 'whose' (de quién)." },
              { pregunta: "___ eraser is on the table?", opciones: ["Whose", "Who's", "How"], correcta: 0, porqueError: "Para preguntar de quién es la goma se usa 'Whose'." }
            ],
            resumenUnidad: "Formulaste preguntas sobre pertenencia con 'Whose' en singular y plural.",
            puntosClave: [
              "'Whose' = de quién; 'who's' = who is."
            ]
          }),

          crearContenido({
            id: "s1_p8_c4",
            titulo: "Contenido 4: Objetos Personales y Escolares",
            resumenCorto: "Identificar objetos personales y escolares al preguntar o devolver pertenencias.",
            subcontenidos: [
              "Pertenencias comunes: notebook, pencil case, charger, headphones, sweater, ID card, lunchbox, calculator"
            ],
            explicacion:
              "Nombrar objetos personales y escolares ('charger, headphones, sweater, ID card, lunchbox, calculator, pencil case') ayuda a devolver o reclamar pertenencias con claridad.",
            tablas: [
              {
                titulo: "Objetos Personales y Escolares",
                encabezados: ["Inglés", "Español"],
                filas: [
                  ["pencil case / calculator", "lapicera / calculadora"],
                  ["charger / headphones", "cargador / audífonos"],
                  ["sweater / ID card / lunchbox", "suéter / credencial / lonchera"]
                ]
              }
            ],
            ejemplos: [
              { en: "I left my calculator on the desk.", es: "Dejé mi calculadora sobre el escritorio." },
              { en: "Is this your student ID card?", es: "¿Esta es tu credencial de estudiante?" },
              { en: "My sweater is in my locker.", es: "Mi suéter está en mi casillero." },
              { en: "Whose lunchbox is this?", es: "¿De quién es esta lonchera?" },
              { en: "She has a new pencil case.", es: "Ella tiene una lapicera nueva." },
              { en: "Do you have a phone charger?", es: "¿Tienes un cargador de teléfono?" },
              { en: "My headphones are in my bag.", es: "Mis audífonos están en mi bolsa." },
              { en: "Please write your name on your notebook.", es: "Por favor escribe tu nombre en tu libreta." }
            ],
            ejerciciosBase: [
              { pregunta: "School card that identifies you as a student:", opciones: ["ID card", "lunchbox", "sweater"], correcta: 0, porqueError: "'ID card' es la credencial de identificación." },
              { pregunta: "Device used to charge a phone battery:", opciones: ["charger", "eraser", "ruler"], correcta: 0, porqueError: "'charger' es el cargador." },
              { pregunta: "Container used to carry food to school:", opciones: ["lunchbox", "charger", "calculator"], correcta: 0, porqueError: "'lunchbox' es la lonchera." },
              { pregunta: "Tool used for math calculations:", opciones: ["calculator", "sweater", "headphones"], correcta: 0, porqueError: "'calculator' es la calculadora." },
              { pregunta: "Warm garment worn over a shirt:", opciones: ["sweater", "eraser", "charger"], correcta: 0, porqueError: "'sweater' es el suéter." }
            ],
            resumenUnidad: "Identificaste objetos personales y escolares en situaciones de pertenencia.",
            puntosClave: [
              "Ubica y nombra pertenencias como 'ID card, charger, headphones, sweater, lunchbox, calculator'."
            ]
          }),

          crearContenido({
            id: "s1_p8_c5",
            titulo: "Contenido 5: Colores y Materiales",
            resumenCorto: "Describir objetos por color y material (plastic, metal, wooden, paper, cotton, leather, glass).",
            subcontenidos: [
              "Materiales: plastic, metal, wooden, paper, cotton, leather, glass",
              "Descripciones combinando color y material"
            ],
            explicacion:
              "Indicar el color y el material ('plastic, metal, wooden, paper, cotton, leather, glass') ayuda a distinguir objetos similares.",
            tablas: [
              {
                titulo: "Materiales Comunes",
                encabezados: ["Inglés", "Español", "Ejemplo"],
                filas: [
                  ["plastic / metal", "plástico / metal", "a blue plastic ruler / a metal pen"],
                  ["wooden / paper", "de madera / de papel", "a wooden desk / paper sheets"],
                  ["cotton / leather / glass", "algodón / piel o cuero / vidrio", "a cotton shirt / a glass cup"]
                ]
              }
            ],
            ejemplos: [
              { en: "It is a small wooden ruler.", es: "Es una regla pequeña de madera." },
              { en: "She has a black leather bag.", es: "Ella tiene una bolsa negra de piel." },
              { en: "That is a clear plastic bottle.", es: "Aquella es una botella de plástico transparente." },
              { en: "My notebook has paper pages.", es: "Mi libreta tiene hojas de papel." },
              { en: "He wears a soft cotton shirt.", es: "Él lleva una camisa suave de algodón." },
              { en: "The pen is made of metal.", es: "La pluma es de metal." },
              { en: "Be careful with the glass cup.", es: "Ten cuidado con el vaso de vidrio." },
              { en: "It's a blue plastic folder.", es: "Es una carpeta azul de plástico." }
            ],
            ejerciciosBase: [
              { pregunta: "Ruler made of wood is a ___ ruler.", opciones: ["wooden", "glass", "cotton"], correcta: 0, porqueError: "'wooden' significa de madera." },
              { pregunta: "Fabric material from the cotton plant:", opciones: ["cotton", "metal", "glass"], correcta: 0, porqueError: "'cotton' es algodón." },
              { pregunta: "Fragile material used in windows or cups:", opciones: ["glass", "cotton", "wooden"], correcta: 0, porqueError: "'glass' es vidrio." },
              { pregunta: "Material used in many bottles and folders:", opciones: ["plastic", "cotton", "leather"], correcta: 0, porqueError: "'plastic' es plástico." },
              { pregunta: "Material used for notebooks and sheets:", opciones: ["paper", "metal", "glass"], correcta: 0, porqueError: "'paper' es papel." }
            ],
            resumenUnidad: "Describiste pertenencias combinando colores y materiales con precisión.",
            puntosClave: [
              "Materiales clave: 'plastic, metal, wooden, paper, cotton, leather, glass'."
            ]
          }),

          crearContenido({
            id: "s1_p8_c6",
            titulo: "Contenido 6: Frases Simples para Indicar Pertenencia",
            resumenCorto: "Expresiones corteses y directas ('It's Ana's', 'It's mine', 'Is this yours?') para aclarar pertenencia.",
            subcontenidos: [
              "Respuestas directas: It's mine. / It's Ana's. / They're hers.",
              "Consultas corteses: Excuse me, is this yours?"
            ],
            explicacion:
              "En la vida escolar es común devolver o confirmar a quién pertenece un objeto usando frases breves y corteses como 'It's Ana's', 'It's mine' o 'Excuse me, is this yours?'.",
            tablas: [
              {
                titulo: "Frases de Pertenencia en Contexto",
                encabezados: ["Situación", "Expresión en Inglés", "Español"],
                filas: [
                  ["Objeto propio", "It's mine.", "Es mío/a."],
                  ["Objeto de otra persona", "It's Ana's. / It's hers.", "Es de Ana. / Es suyo (de ella)."],
                  ["Preguntar con cortesía", "Excuse me, is this yours?", "Disculpa, ¿esto es tuyo?"]
                ]
              }
            ],
            ejemplos: [
              { en: "It's Ana's.", es: "Es de Ana." },
              { en: "It's mine.", es: "Es mío/a." },
              { en: "Excuse me, I think this is yours.", es: "Disculpa, creo que esto es tuyo." },
              { en: "That's not mine; it's hers.", es: "Eso no es mío; es de ella." },
              { en: "This book belongs to Carlos.", es: "Este libro pertenece a Carlos." },
              { en: "Is this yours? Yes, thank you.", es: "¿Esto es tuyo? Sí, gracias." },
              { en: "Those keys are his.", es: "Esas llaves son de él." },
              { en: "That's our group's project.", es: "Ese es el proyecto de nuestro grupo." }
            ],
            ejerciciosBase: [
              { pregunta: "Say politely that a found pen might belong to the listener:", opciones: ["Excuse me, I think this is yours.", "Good night.", "I am fifteen."], correcta: 0, porqueError: "Es una forma cortés de preguntar si un objeto pertenece a la otra persona." },
              { pregunta: "Say that the notebook belongs to you:", opciones: ["It's mine.", "It's theirs.", "Good morning."], correcta: 0, porqueError: "'It's mine.' indica que es tuyo/mío." },
              { pregunta: "Say that the eraser belongs to Ana:", opciones: ["It's Ana's.", "It's Ana.", "Are Ana's."], correcta: 0, porqueError: "'It's Ana's.' indica pertenencia de Ana." },
              { pregunta: "Polite response when someone returns your item:", opciones: ["Yes, thank you.", "No, I don't.", "Good evening."], correcta: 0, porqueError: "Agradecer ('Yes, thank you.') es la respuesta natural." },
              { pregunta: "Say it's not yours, it belongs to her:", opciones: ["That's not mine; it's hers.", "That's mine; it's not.", "Good afternoon."], correcta: 0, porqueError: "Contrasta 'not mine' con 'hers' (de ella)." }
            ],
            resumenUnidad: "Expresaste y confirmaste pertenencia de forma clara y cortés en situaciones cotidianas.",
            puntosClave: [
              "Usa 'It's mine', 'It's Ana's' y 'Excuse me, is this yours?' con respeto."
            ]
          })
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
