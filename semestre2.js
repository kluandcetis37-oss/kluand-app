// semestre2.js - Inglés II (DGETI - CETIs 37)
// Módulo completo compatible con motor-semestre.js

(function () {
  const SEMESTRE_2_DATA = {
    id: 's2',
    numero: 2,
    titulo: 'Semestre 2 — Inglés II: These Are a Few of My Favorite Things',
    descripcion:
      'Expresión de gustos y preferencias, rutinas diarias, actividades en progreso, sustantivos contables e incontables, cuantificadores, comparativos y superlativos.',
    propositos: [
      {
        id: 'p1',
        titulo: 'Propósito 1: Gustos, preferencias y actividades favoritas (Like, Love, Enjoy, Hate)',
        resumen:
          'Expresar qué actividades, comidas, deportes o pasatiempos te gustan o te disgustan usando verbos de preferencia seguidos de gerundio (-ing) o sustantivo.',
        temas: [
          {
            id: 's2_p1_t1',
            titulo: 'Verbos de preferencia + sustantivo o gerundio (-ing)',
            explicacion: `
              <p>En inglés, para hablar de nuestros gustos y preferencias usamos verbos como <strong>love</strong> (encantar/amar), <strong>like</strong> (gustar), <strong>enjoy</strong> (disfrutar), <strong>don't mind</strong> (no importar/dar igual), <strong>dislike</strong> (disgustar) y <strong>hate</strong> (odiar).</p>
              <p><strong>Regla clave:</strong> Cuando después de estos verbos colocamos una <em>acción</em>, esa acción generalmente lleva terminación <strong>-ing</strong> (forma de gerundio). En tercera persona singular (<em>he, she, it</em>), recuerda agregar <strong>-s</strong> al verbo de preferencia (<em>likes, loves, enjoys, hates</em>).</p>
              <ul>
                <li><strong>Afirmativa:</strong> Sujeto + like/love/enjoy + sustantivo o verbo-ing.</li>
                <li><strong>Negativa:</strong> Sujeto + don't/doesn't + like/enjoy + sustantivo o verbo-ing.</li>
                <li><strong>Pregunta:</strong> Do/Does + sujeto + like + sustantivo o verbo-ing?</li>
              </ul>
            `,
            ejemplos: [
              { en: 'I love listening to music in the afternoon.', es: 'Me encanta escuchar música por la tarde.' },
              { en: 'She likes reading mystery novels before sleeping.', es: 'A ella le gusta leer novelas de misterio antes de dormir.' },
              { en: 'We enjoy playing soccer with our classmates.', es: 'Disfrutamos jugar fútbol con nuestros compañeros de clase.' },
              { en: 'My brother hates waking up early on Mondays.', es: 'Mi hermano odia despertarse temprano los lunes.' },
              { en: 'They don’t like eating spicy food at night.', es: 'A ellos no les gusta comer comida picante por la noche.' },
              { en: 'Does your best friend like watching anime?', es: '¿A tu mejor amigo(a) le gusta ver anime?' },
              { en: 'He doesn’t mind helping his sister with homework.', es: 'A él no le molesta ayudar a su hermana con la tarea.' },
              { en: 'I really like Mexican street tacos and fresh fruit.', es: 'Me gustan mucho los tacos callejeros mexicanos y la fruta fresca.' }
            ],
            ejercicios: [
              {
                tipo: 'opcion_multiple',
                pregunta: 'Completa correctamente: "Andrea enjoys ______ English songs."',
                opciones: ['sing', 'singing', 'sings', 'sang'],
                respuesta: 'singing',
                retroalimentacion: 'Después de "enjoy", el siguiente verbo lleva terminación -ing (singing).'
              },
              {
                tipo: 'opcion_multiple',
                pregunta: 'Elige la opción correcta en tercera persona: "Carlos ______ playing video games."',
                opciones: ['love', 'loving', 'loves', 'is love'],
                respuesta: 'loves',
                retroalimentacion: 'Con "he" (Carlos), en presente simple agregamos -s: "loves".'
              }
            ]
          },
          {
            id: 's2_p1_t2',
            titulo: 'Expresar preferencias con "Prefer" y "Would rather"',
            explicacion: `
              <p>Cuando comparamos dos opciones para decir cuál elegimos sobre otra, usamos <strong>prefer</strong> (preferir en general) o <strong>would rather</strong> (preferir en una situación específica).</p>
              <ul>
                <li><strong>Prefer + sustantivo/verbo-ing + to + sustantivo/verbo-ing:</strong> Se usa para gustos habituales. Ej.: <em>I prefer tea to coffee.</em></li>
                <li><strong>Would rather + verbo base + than + verbo base:</strong> El verbo va en su forma simple (sin <em>to</em> y sin <em>-ing</em>). La contracción es <strong>'d rather</strong>.</li>
              </ul>
            `,
            ejemplos: [
              { en: 'I prefer studying at home to studying in a noisy café.', es: 'Prefiero estudiar en casa que estudiar en una cafetería ruidosa.' },
              { en: 'She prefers cold weather to hot weather.', es: 'Ella prefiere el clima frío al clima caluroso.' },
              { en: 'We’d rather walk to school than take the bus.', es: 'Preferiríamos caminar a la escuela que tomar el autobús.' },
              { en: 'They prefer watching movies at home.', es: 'Ellos prefieren ver películas en casa.' },
              { en: 'He would rather stay home tonight than go to the party.', es: 'Él preferiría quedarse en casa esta noche que ir a la fiesta.' },
              { en: 'Do you prefer sweet or salty snacks?', es: '¿Prefieres botanas dulces o saladas?' },
              { en: 'My mom prefers drinking green tea in the morning.', es: 'Mi mamá prefiere tomar té verde por la mañana.' },
              { en: 'I’d rather practice speaking English with a partner.', es: 'Preferiría practicar hablar inglés con un compañero.' }
            ],
            ejercicios: [
              {
                tipo: 'opcion_multiple',
                pregunta: 'Completa: "I would rather ______ water than soda."',
                opciones: ['drinking', 'to drink', 'drink', 'drinks'],
                respuesta: 'drink',
                retroalimentacion: 'Después de "would rather", el verbo siempre va en forma base sin "to": drink.'
              }
            ]
          }
        ]
      },
      {
        id: 'p2',
        titulo: 'Propósito 2: Rutinas diarias y frecuencia (Present Simple & Adverbs of Frequency)',
        resumen:
          'Describir hábitos cotidianos, horarios escolares y la frecuencia con la que realizamos actividades.',
        temas: [
          {
            id: 's2_p2_t1',
            titulo: 'Presente Simple para hábitos y rutinas diarias',
            explicacion: `
              <p>El <strong>Present Simple</strong> se utiliza para hablar de acciones habituales, rutinas diarias, horarios y hechos permanentes.</p>
              <ul>
                <li><strong>I / You / We / They:</strong> El verbo queda en su forma base (<em>wake up, study, go</em>). Auxiliar negativo/interrogativo: <strong>do / don't</strong>.</li>
                <li><strong>He / She / It:</strong> Al verbo afirmativo se le agrega <strong>-s, -es o -ies</strong> (<em>wakes up, goes, studies</em>). Auxiliar negativo/interrogativo: <strong>does / doesn't</strong> (y el verbo principal vuelve a su forma base).</li>
              </ul>
            `,
            ejemplos: [
              { en: 'I wake up at 6:00 a.m. every school day.', es: 'Me despierto a las 6:00 a.m. todos los días de escuela.' },
              { en: 'Claudia takes the bus to CETIs 37 at 6:40 a.m.', es: 'Claudia toma el autobús al CETIs 37 a las 6:40 a.m.' },
              { en: 'Classes start at 7:00 a.m. and finish at 2:00 p.m.', es: 'Las clases empiezan a las 7:00 a.m. y terminan a las 2:00 p.m.' },
              { en: 'He studies English for thirty minutes every evening.', es: 'Él estudia inglés durante treinta minutos cada tarde.' },
              { en: 'We don’t have classes on Saturdays or Sundays.', es: 'No tenemos clases los sábados ni los domingos.' },
              { en: 'She doesn’t drink coffee before going to school.', es: 'Ella no toma café antes de ir a la escuela.' },
              { en: 'What time do you usually have lunch?', es: '¿A qué hora almuerzas normalmente?' },
              { en: 'Does your brother play any sport after school?', es: '¿Tu hermano practica algún deporte después de la escuela?' }
            ],
            ejercicios: [
              {
                tipo: 'opcion_multiple',
                pregunta: 'Elige la forma correcta: "My sister ______ her homework in the afternoon."',
                opciones: ['do', 'does', 'doing', 'is do'],
                respuesta: 'does',
                retroalimentacion: 'Con "My sister" (she), el verbo "do" en presente simple afirmativo cambia a "does".'
              }
            ]
          },
          {
            id: 's2_p2_t2',
            titulo: 'Adverbios de frecuencia y expresiones de tiempo',
            explicacion: `
              <p>Los <strong>adverbios de frecuencia</strong> indican qué tan seguido ocurre una acción: <strong>always</strong> (100% siempre), <strong>usually</strong> (85% usualmente), <strong>often</strong> (70% a menudo), <strong>sometimes</strong> (50% a veces), <strong>rarely</strong> (15% rara vez) y <strong>never</strong> (0% nunca).</p>
              <p><strong>Posición en la oración:</strong></p>
              <ul>
                <li>Van <strong>antes</strong> del verbo principal: <em>I <strong>always</strong> arrive on time.</em></li>
                <li>Van <strong>después</strong> del verbo <em>to be</em> (am/is/are): <em>She is <strong>never</strong> late.</em></li>
                <li>Las expresiones como <em>every day, once a week, twice a month</em> suelen ir al final de la oración.</li>
              </ul>
            `,
            ejemplos: [
              { en: 'I always brush my teeth after every meal.', es: 'Siempre me cepillo los dientes después de cada comida.' },
              { en: 'She usually checks her messages during recess.', es: 'Ella usualmente revisa sus mensajes durante el receso.' },
              { en: 'We often practice English vocabulary in pairs.', es: 'A menudo practicamos vocabulario en inglés en parejas.' },
              { en: 'He sometimes forgets his notebook at home.', es: 'Él a veces olvida su cuaderno en casa.' },
              { en: 'They are always ready for the English quiz.', es: 'Ellos siempre están listos para el cuestionario de inglés.' },
              { en: 'I rarely eat fast food during the week.', es: 'Rara vez como comida rápida entre semana.' },
              { en: 'My teacher is never angry when we ask questions.', es: 'Mi maestro(a) nunca se enoja cuando hacemos preguntas.' },
              { en: 'We visit our grandparents twice a month.', es: 'Visitamos a nuestros abuelos dos veces al mes.' }
            ],
            ejercicios: [
              {
                tipo: 'opcion_multiple',
                pregunta: '¿Cuál oración tiene el orden correcto del adverbio de frecuencia?',
                opciones: [
                  'She arrives always early.',
                  'She always arrives early.',
                  'Always she arrives early.',
                  'She arrives early always.'
                ],
                respuesta: 'She always arrives early.',
                retroalimentacion: 'El adverbio de frecuencia va antes del verbo principal ("always arrives").'
              }
            ]
          }
        ]
      },
      {
        id: 'p3',
        titulo: 'Propósito 3: Acciones en progreso ahora (Present Continuous)',
        resumen:
          'Describir lo que está sucediendo en este preciso momento y contrastarlo con las rutinas habituales.',
        temas: [
          {
            id: 's2_p3_t1',
            titulo: 'Presente Continuo: estructura afirmativa, negativa e interrogativa',
            explicacion: `
              <p>El <strong>Present Continuous</strong> (o Present Progressive) expresa acciones que están ocurriendo justo ahora, en el momento en que hablamos, o situaciones temporales.</p>
              <p><strong>Fórmula:</strong> Sujeto + <strong>am / is / are</strong> + verbo con <strong>-ing</strong>.</p>
              <ul>
                <li><strong>Reglas ortográficas de -ing:</strong> Si el verbo termina en <em>-e</em> muda, se elimina (<em>write → writing</em>). Si es corto y termina en consonante-vocal-consonante, se duplica la última consonante (<em>run → running, sit → sitting</em>).</li>
                <li><strong>Marcadores comunes:</strong> <em>now, right now, at the moment, today, look!, listen!</em></li>
              </ul>
            `,
            ejemplos: [
              { en: 'I am studying English on the Kluand app right now.', es: 'Estoy estudiando inglés en la aplicación Kluand ahora mismo.' },
              { en: 'The teacher is explaining the grammar rules on the board.', es: 'El maestro está explicando las reglas gramaticales en el pizarrón.' },
              { en: 'Students are working in teams at the moment.', es: 'Los estudiantes están trabajando en equipo en este momento.' },
              { en: 'Look! It is raining outside the classroom.', es: '¡Mira! Está lloviendo afuera del salón.' },
              { en: 'She isn’t using her phone; she is taking notes.', es: 'Ella no está usando su teléfono; está tomando apuntes.' },
              { en: 'We aren’t playing today because we have an exam.', es: 'No estamos jugando hoy porque tenemos un examen.' },
              { en: 'Are you listening to the pronunciation audio?', es: '¿Estás escuchando el audio de pronunciación?' },
              { en: 'What is your classmate doing right now?', es: '¿Qué está haciendo tu compañero(a) ahora mismo?' }
            ],
            ejercicios: [
              {
                tipo: 'opcion_multiple',
                pregunta: 'Completa: "Listen! The birds ______ in the trees."',
                opciones: ['sing', 'is singing', 'are singing', 'sings'],
                respuesta: 'are singing',
                retroalimentacion: '"The birds" es plural (they), por lo que usamos "are" + verbo con -ing: "are singing".'
              }
            ]
          },
          {
            id: 's2_p3_t2',
            titulo: 'Contraste: Present Simple vs. Present Continuous',
            explicacion: `
              <p>Es muy importante distinguir cuándo usar cada tiempo verbal:</p>
              <ul>
                <li><strong>Present Simple (Rutina / Verdad general):</strong> Lo que haces todos los días o normalmente. Ej.: <em>I wear a uniform to school.</em></li>
                <li><strong>Present Continuous (Ahora / Temporal):</strong> Lo que ocurre en este instante o esta semana. Ej.: <em>Today is Saturday, so I am wearing jeans.</em></li>
              </ul>
              <p><em>Nota:</em> Algunos verbos de estado (<em>like, love, want, know, understand, need</em>) casi nunca se usan en forma continua.</p>
            `,
            ejemplos: [
              { en: 'Usually I walk to school, but today my dad is driving me.', es: 'Usualmente camino a la escuela, pero hoy mi papá me está llevando en auto.' },
              { en: 'She speaks Spanish at home, but right now she is speaking English.', es: 'Ella habla español en casa, pero ahora mismo está hablando inglés.' },
              { en: 'We always have lunch at 2:00 p.m., and today we are eating tacos.', es: 'Siempre almorzamos a las 2:00 p.m., y hoy estamos comiendo tacos.' },
              { en: 'He plays guitar every weekend, and right now he is practicing a new song.', es: 'Él toca la guitarra cada fin de semana, y ahora mismo está practicando una canción nueva.' },
              { en: 'They normally study in the library, but today they are studying online.', es: 'Normalmente estudian en la biblioteca, pero hoy están estudiando en línea.' },
              { en: 'I understand the lesson now. (No se usa "I am understanding")', es: 'Entiendo la lección ahora.' },
              { en: 'My mom works in an office, but this week she is working from home.', es: 'Mi mamá trabaja en una oficina, pero esta semana está trabajando desde casa.' },
              { en: 'Do you usually drink tea, or are you drinking coffee today?', es: '¿Normalmente tomas té, o estás tomando café hoy?' }
            ],
            ejercicios: [
              {
                tipo: 'opcion_multiple',
                pregunta: 'Elige la opción correcta: "Normally he ______ blue jeans, but today he ______ shorts."',
                opciones: [
                  'wears / is wearing',
                  'is wearing / wears',
                  'wear / wearing',
                  'wears / wears'
                ],
                respuesta: 'wears / is wearing',
                retroalimentacion: '"Normally" indica rutina (Present Simple: wears) y "today" indica acción temporal (Present Continuous: is wearing).'
              }
            ]
          }
        ]
      },
      {
        id: 'p4',
        titulo: 'Propósito 4: Alimentos y objetos: Contables e Incontables (Countable & Uncountable)',
        resumen:
          'Clasificar alimentos y objetos que se pueden contar por unidad frente a los que se miden por cantidad o recipiente, usando a, an, some y any.',
        temas: [
          {
            id: 's2_p4_t1',
            titulo: 'Sustantivos contables e incontables',
            explicacion: `
              <p>En inglés dividimos los sustantivos en dos grupos:</p>
              <ul>
                <li><strong>Countable Nouns (Contables):</strong> Tienen singular y plural (<em>one apple, two apples; a book, three books</em>). En singular llevan <strong>a</strong> (antes de sonido consonante) o <strong>an</strong> (antes de sonido vocal).</li>
                <li><strong>Uncountable Nouns (Incontables):</strong> Líquidos, polvos, masas o conceptos que no se cuentan por unidad (<em>water, milk, rice, sugar, bread, money, homework, time</em>). <strong>No</strong> tienen plural ni llevan <em>a/an</em> directamente.</li>
              </ul>
            `,
            ejemplos: [
              { en: 'I have an apple and two bananas in my lunchbox.', es: 'Tengo una manzana y dos plátanos en mi lonchera.' },
              { en: 'There is a sandwich on the plate.', es: 'Hay un sándwich en el plato.' },
              { en: 'We need some water and fresh juice for the picnic.', es: 'Necesitamos algo de agua y jugo fresco para el día de campo.' },
              { en: 'She eats three eggs for breakfast on Sundays.', es: 'Ella come tres huevos en el desayuno los domingos.' },
              { en: 'Rice and beans are very common in Mexican meals.', es: 'El arroz y los frijoles son muy comunes en las comidas mexicanas.' },
              { en: 'Can you pass me the salt and sugar, please?', es: '¿Me puedes pasar la sal y el azúcar, por favor?' },
              { en: 'I have a lot of homework to finish tonight.', es: 'Tengo mucha tarea que terminar esta noche.' },
              { en: 'There are four chairs and a table in the kitchen.', es: 'Hay cuatro sillas y una mesa en la cocina.' }
            ],
            ejercicios: [
              {
                tipo: 'opcion_multiple',
                pregunta: '¿Cuál de los siguientes sustantivos es INCONTABLE en inglés?',
                opciones: ['orange', 'carrot', 'milk', 'cookie'],
                respuesta: 'milk',
                retroalimentacion: '"Milk" (leche) es un líquido incontable; no se dice "two milks", sino "two glasses of milk".'
              }
            ]
          },
          {
            id: 's2_p4_t2',
            titulo: 'Uso de Some y Any (afirmaciones, preguntas y ofrecimientos)',
            explicacion: `
              <p>Tanto <strong>some</strong> como <strong>any</strong> significan "algo de / algunos(as)" y se usan con sustantivos contables en plural e incontables:</p>
              <ul>
                <li><strong>Some:</strong> Se usa en oraciones <strong>afirmativas</strong> (<em>I have some oranges</em>) y en preguntas cuando <strong>ofrecemos o pedimos</strong> algo de forma amable (<em>Would you like some water?</em>).</li>
                <li><strong>Any:</strong> Se usa en oraciones <strong>negativas</strong> (<em>We don't have any milk</em>) y en <strong>preguntas generales</strong> de existencia (<em>Are there any tomatoes?</em>).</li>
              </ul>
            `,
            ejemplos: [
              { en: 'There are some strawberries in the refrigerator.', es: 'Hay algunas fresas en el refrigerador.' },
              { en: 'I need some help with this English exercise.', es: 'Necesito algo de ayuda con este ejercicio de inglés.' },
              { en: 'We don’t have any bread left for sandwiches.', es: 'No nos queda nada de pan para sándwiches.' },
              { en: 'There aren’t any sodas in the cooler.', es: 'No hay ningún refresco en la hielera.' },
              { en: 'Do you have any questions about the topic?', es: '¿Tienen alguna pregunta sobre el tema?' },
              { en: 'Is there any cheese in the kitchen?', es: '¿Hay algo de queso en la cocina?' },
              { en: 'Would you like some orange juice?', es: '¿Te gustaría un poco de jugo de naranja?' },
              { en: 'Can I have some extra napkins, please?', es: '¿Me puede dar unas servilletas extra, por favor?' }
            ],
            ejercicios: [
              {
                tipo: 'opcion_multiple',
                pregunta: 'Completa la oración negativa: "There isn’t ______ sugar in the bowl."',
                opciones: ['some', 'any', 'a', 'many'],
                respuesta: 'any',
                retroalimentacion: 'En oraciones negativas con sustantivos incontables usamos "any".'
              }
            ]
          }
        ]
      },
      {
        id: 'p5',
        titulo: 'Propósito 5: Cantidades y preguntas (How much, How many, A lot of, A few, A little)',
        resumen:
          'Preguntar y expresar cantidades exactas o aproximadas de alimentos, dinero, tiempo y objetos cotidianos.',
        temas: [
          {
            id: 's2_p5_t1',
            titulo: 'How much vs. How many',
            explicacion: `
              <p>Para preguntar "¿Cuánto(a)?" o "¿Cuántos(as)?" elegimos entre dos estructuras según el tipo de sustantivo:</p>
              <ul>
                <li><strong>How many + sustantivo contable plural:</strong> Para cosas que se cuentan una por una (<em>How many students, How many tacos, How many books</em>).</li>
                <li><strong>How much + sustantivo incontable:</strong> Para líquidos, ingredientes, tiempo o dinero (<em>How much water, How much time, How much money</em>). También sirve para preguntar el precio: <em>How much is it?</em></li>
              </ul>
            `,
            ejemplos: [
              { en: 'How many students are there in your group?', es: '¿Cuántos estudiantes hay en tu grupo?' },
              { en: 'How much water do you drink every day?', es: '¿Cuánta agua tomas todos los días?' },
              { en: 'How many tacos can you eat for lunch?', es: '¿Cuántos tacos puedes comer en el almuerzo?' },
              { en: 'How much money do we need for the bus fare?', es: '¿Cuánto dinero necesitamos para el pasaje del autobús?' },
              { en: 'How many hours do you sleep on school nights?', es: '¿Cuántas horas duermes en noches de escuela?' },
              { en: 'How much sugar do you put in your coffee?', es: '¿Cuánta azúcar le pones a tu café?' },
              { en: 'How much is this English workbook?', es: '¿Cuánto cuesta este cuaderno de trabajo de inglés?' },
              { en: 'How many brothers and sisters do you have?', es: '¿Cuántos hermanos y hermanas tienes?' }
            ],
            ejercicios: [
              {
                tipo: 'opcion_multiple',
                pregunta: 'Completa la pregunta: "______ apples do we need for the pie?"',
                opciones: ['How much', 'How many', 'How long', 'How often'],
                respuesta: 'How many',
                retroalimentacion: '"Apples" es contable en plural, por lo tanto se pregunta con "How many".'
              }
            ]
          },
          {
            id: 's2_p5_t2',
            titulo: 'Cuantificadores: a lot of, many, much, a few, a little',
            explicacion: `
              <p>Para responder sobre cantidades sin dar un número exacto usamos cuantificadores:</p>
              <ul>
                <li><strong>A lot of / Lots of:</strong> Mucho(a/os/as). Funciona tanto con contables como con incontables en afirmativo.</li>
                <li><strong>Many:</strong> Muchos(as) — solo con <strong>contables plurales</strong> (muy común en negativas y preguntas).</li>
                <li><strong>Much:</strong> Mucho(a) — solo con <strong>incontables</strong> (muy común en negativas y preguntas).</li>
                <li><strong>A few:</strong> Unos pocos / algunos (contables plurales).</li>
                <li><strong>A little:</strong> Un poco de (incontables).</li>
              </ul>
            `,
            ejemplos: [
              { en: 'There are a lot of books in the school library.', es: 'Hay muchos libros en la biblioteca de la escuela.' },
              { en: 'She drinks a lot of water after running.', es: 'Ella toma mucha agua después de correr.' },
              { en: 'We don’t have much time before the bell rings.', es: 'No tenemos mucho tiempo antes de que suene el timbre.' },
              { en: 'There aren’t many cars on the street early in the morning.', es: 'No hay muchos autos en la calle temprano por la mañana.' },
              { en: 'I only have a few coins in my backpack.', es: 'Solo tengo unas pocas monedas en mi mochila.' },
              { en: 'Please add a little salt to the soup.', es: 'Por favor agrega un poco de sal a la sopa.' },
              { en: 'A few classmates stayed after class to practice.', es: 'Unos pocos compañeros se quedaron después de clase para practicar.' },
              { en: 'We still have a little milk for cereal.', es: 'Todavía tenemos un poco de leche para el cereal.' }
            ],
            ejercicios: [
              {
                tipo: 'opcion_multiple',
                pregunta: 'Completa: "I just need ______ olive oil for the salad."',
                opciones: ['a few', 'many', 'a little', 'few'],
                respuesta: 'a little',
                retroalimentacion: '"Olive oil" (aceite de oliva) es incontable, así que usamos "a little".'
              }
            ]
          }
        ]
      },
      {
        id: 'p6',
        titulo: 'Propósito 6: Comparando personas, lugares y cosas (Comparative Adjectives)',
        resumen:
          'Establecer comparaciones entre dos elementos usando adjetivos cortos (-er than) y adjetivos largos (more ... than).',
        temas: [
          {
            id: 's2_p6_t1',
            titulo: 'Reglas de adjetivos comparativos (-er than / more ... than)',
            explicacion: `
              <p>Para comparar dos personas, lugares, objetos o actividades usamos la estructura con <strong>than</strong> (que):</p>
              <ul>
                <li><strong>Adjetivos cortos (1 sílaba, o 2 terminados en -y):</strong> Se agrega <strong>-er + than</strong>. Ej.: <em>tall → taller than, fast → faster than</em>. Si termina en <em>-y</em>, cambia a <em>-ier</em> (<em>happy → happier than, easy → easier than</em>). Si es CVC corto, duplica consonante (<em>big → bigger than</em>).</li>
                <li><strong>Adjetivos largos (2 o más sílabas):</strong> Se coloca <strong>more + adjetivo + than</strong>. Ej.: <em>more interesting than, more expensive than</em>.</li>
                <li><strong>Irregulares clave:</strong> <em>good → better than</em>, <em>bad → worse than</em>, <em>far → farther/further than</em>.</li>
              </ul>
            `,
            ejemplos: [
              { en: 'English is easier than physics for many students.', es: 'El inglés es más fácil que la física para muchos estudiantes.' },
              { en: 'Mexico City is bigger than Guadalajara.', es: 'La Ciudad de México es más grande que Guadalajara.' },
              { en: 'My new backpack is heavier than my old one.', es: 'Mi mochila nueva es más pesada que la anterior.' },
              { en: 'This movie is more interesting than the book.', es: 'Esta película es más interesante que el libro.' },
              { en: 'Fresh fruit is healthier than fried snacks.', es: 'La fruta fresca es más saludable que las botanas fritas.' },
              { en: 'A bicycle is cheaper than a motorcycle.', es: 'Una bicicleta es más barata que una motocicleta.' },
              { en: 'Today’s weather is better than yesterday’s weather.', es: 'El clima de hoy es mejor que el clima de ayer.' },
              { en: 'Traffic in the morning is worse than in the afternoon.', es: 'El tráfico en la mañana es peor que en la tarde.' }
            ],
            ejercicios: [
              {
                tipo: 'opcion_multiple',
                pregunta: 'Completa: "Studying with flashcards is ______ than memorizing lists."',
                opciones: ['effective', 'more effective', 'effectiver', 'most effective'],
                respuesta: 'more effective',
                retroalimentacion: '"Effective" es un adjetivo largo (3 sílabas), así que su comparativo es "more effective".'
              }
            ]
          },
          {
            id: 's2_p6_t2',
            titulo: 'Comparaciones de igualdad (as ... as / not as ... as)',
            explicacion: `
              <p>Cuando dos cosas tienen el mismo grado de una cualidad (o no lo tienen), usamos la estructura <strong>as + adjetivo normal + as</strong> ("tan ... como"):</p>
              <ul>
                <li><strong>Igualdad:</strong> <em>Andrea is <strong>as tall as</strong> Claudia.</em> (El adjetivo NO lleva <em>-er</em> ni <em>more</em>).</li>
                <li><strong>Desigualdad:</strong> <em>Math is <strong>not as difficult as</strong> people think.</em> (No es tan difícil como la gente piensa).</li>
              </ul>
            `,
            ejemplos: [
              { en: 'Listening practice is as important as grammar.', es: 'La práctica de escucha es tan importante como la gramática.' },
              { en: 'My phone is as fast as my laptop for quick searches.', es: 'Mi teléfono es tan rápido como mi laptop para búsquedas rápidas.' },
              { en: 'This exercise is not as hard as the previous one.', es: 'Este ejercicio no es tan difícil como el anterior.' },
              { en: 'Tacos al pastor are as delicious as tacos de suadero.', es: 'Los tacos al pastor son tan deliciosos como los tacos de suadero.' },
              { en: 'Winter in Mexico is not as cold as in Canada.', es: 'El invierno en México no es tan frío como en Canadá.' },
              { en: 'She runs as fast as the captain of the team.', es: 'Ella corre tan rápido como el capitán del equipo.' },
              { en: 'Online dictionaries are as useful as printed books.', es: 'Los diccionarios en línea son tan útiles como los libros impresos.' },
              { en: 'Saturday mornings are not as busy as Monday mornings.', es: 'Las mañanas de sábado no son tan ocupadas como las de lunes.' }
            ],
            ejercicios: [
              {
                tipo: 'opcion_multiple',
                pregunta: 'Completa: "Your backpack is ______ heavy ______ mine."',
                opciones: ['more / than', 'as / as', 'so / than', 'the / of'],
                respuesta: 'as / as',
                retroalimentacion: 'La estructura de comparación de igualdad utiliza "as + adjetivo + as".'
              }
            ]
          }
        ]
      },
      {
        id: 'p7',
        titulo: 'Propósito 7: Lo máximo y lo mejor del grupo (Superlative Adjectives)',
        resumen:
          'Destacar el elemento que sobresale por encima de todo un grupo utilizando adjetivos superlativos.',
        temas: [
          {
            id: 's2_p7_t1',
            titulo: 'Adjetivos superlativos (the -est / the most ...)',
            explicacion: `
              <p>Mientras el comparativo compara <strong>dos</strong> elementos, el <strong>superlativo</strong> destaca a <strong>uno</strong> dentro de un grupo de tres o más. Casi siempre lleva el artículo <strong>the</strong> antes del adjetivo:</p>
              <ul>
                <li><strong>Adjetivos cortos:</strong> <strong>the + adjetivo + -est</strong> (<em>the tallest, the fastest, the biggest, the happiest</em>).</li>
                <li><strong>Adjetivos largos:</strong> <strong>the most + adjetivo</strong> (<em>the most popular, the most comfortable</em>).</li>
                <li><strong>Irregulares:</strong> <em>good → the best</em>, <em>bad → the worst</em>, <em>far → the farthest/furthest</em>.</li>
              </ul>
            `,
            ejemplos: [
              { en: 'Mount Everest is the highest mountain in the world.', es: 'El monte Everest es la montaña más alta del mundo.' },
              { en: 'She is the fastest runner in our high school.', es: 'Ella es la corredora más rápida de nuestra preparatoria.' },
              { en: 'This is the most interesting subject this semester.', es: 'Esta es la materia más interesante de este semestre.' },
              { en: 'Friday is the best day of the school week.', es: 'El viernes es el mejor día de la semana escolar.' },
              { en: 'That was the worst storm of the entire year.', es: 'Esa fue la peor tormenta de todo el año.' },
              { en: 'Mexico has some of the most delicious dishes in the world.', es: 'México tiene algunos de los platillos más deliciosos del mundo.' },
              { en: 'Who is the tallest student in your classroom?', es: '¿Quién es el estudiante más alto de tu salón?' },
              { en: 'This chair is the most comfortable seat in the room.', es: 'Esta silla es el asiento más cómodo de la habitación.' }
            ],
            ejercicios: [
              {
                tipo: 'opcion_multiple',
                pregunta: 'Completa: "CETIs 37 has ______ English students in the region."',
                opciones: ['the better', 'the best', 'best', 'more good'],
                respuesta: 'the best',
                retroalimentacion: 'El superlativo irregular de "good" es "the best".'
              }
            ]
          },
          {
            id: 's2_p7_t2',
            titulo: 'Superlativos con "in" y "of" + experiencias personales',
            explicacion: `
              <p>Después de un superlativo usamos preposiciones específicas para delimitar el grupo:</p>
              <ul>
                <li><strong>in + lugar o grupo singular:</strong> <em>in the world, in Mexico, in my class, in my family</em>.</li>
                <li><strong>of + plural o periodo de tiempo:</strong> <em>of all, of the three, of the year, of my life</em>.</li>
              </ul>
            `,
            ejemplos: [
              { en: 'My grandmother is the kindest person in my family.', es: 'Mi abuela es la persona más amable de mi familia.' },
              { en: 'December is the coldest month of the year here.', es: 'Diciembre es el mes más frío del año aquí.' },
              { en: 'This is the cleanest classroom in the building.', es: 'Este es el salón más limpio del edificio.' },
              { en: 'Of all my hobbies, playing music is the most relaxing.', es: 'De todos mis pasatiempos, tocar música es el más relajante.' },
              { en: 'That was the happiest moment of my life.', es: 'Ese fue el momento más feliz de mi vida.' },
              { en: 'Which is the biggest city in your state?', es: '¿Cuál es la ciudad más grande de tu estado?' },
              { en: 'He is the youngest player on the school team.', es: 'Él es el jugador más joven del equipo escolar.' },
              { en: 'This app is the easiest tool of all to review verbs.', es: 'Esta aplicación es la herramienta más fácil de todas para repasar verbos.' }
            ],
            ejercicios: [
              {
                tipo: 'opcion_multiple',
                pregunta: 'Elige la preposición correcta: "She is the smartest student ______ our class."',
                opciones: ['of', 'in', 'than', 'at'],
                respuesta: 'in',
                retroalimentacion: 'Con grupos o lugares en singular ("our class") usamos "in".'
              }
            ]
          }
        ]
      },
      {
        id: 'p8',
        titulo: 'Propósito 8: Habilidades, permisos y consejos cotidianos (Can, Could, Should)',
        resumen:
          'Expresar habilidades personales, pedir permisos de forma educada y dar recomendaciones saludables o de estudio.',
        temas: [
          {
            id: 's2_p8_t1',
            titulo: 'Modal "Can" y "Could" para habilidades y peticiones',
            explicacion: `
              <p>Los verbos modales <strong>can</strong> y <strong>could</strong> tienen una gran ventaja: <strong>no cambian</strong> en tercera persona (nunca llevan <em>-s</em>) y el verbo siguiente va siempre en forma base sin <em>to</em>.</p>
              <ul>
                <li><strong>Can / Can't:</strong> Habilidad presente (<em>I can swim</em>) o permiso informal (<em>Can I go out?</em>).</li>
                <li><strong>Could / Couldn't:</strong> Habilidad pasada (<em>When I was six, I could ride a bike</em>) o petición muy educada (<em>Could you repeat that, please?</em>).</li>
              </ul>
            `,
            ejemplos: [
              { en: 'I can speak Spanish and a little English.', es: 'Puedo hablar español y un poco de inglés.' },
              { en: 'She can play the piano very well.', es: 'Ella sabe/puede tocar el piano muy bien.' },
              { en: 'We can’t use calculators during this math test.', es: 'No podemos usar calculadoras durante este examen de matemáticas.' },
              { en: 'Can you help me pronounce this word?', es: '¿Puedes ayudarme a pronunciar esta palabra?' },
              { en: 'Could you speak a bit slower, please?', es: '¿Podrías hablar un poco más despacio, por favor?' },
              { en: 'Could I borrow your pen for a second?', es: '¿Podría pedirte prestada tu pluma por un segundo?' },
              { en: 'My little brother couldn’t swim last year, but now he can.', es: 'Mi hermanito no sabía nadar el año pasado, pero ahora sí puede.' },
              { en: 'Students can check their progress on the home screen.', es: 'Los estudiantes pueden revisar su progreso en la pantalla principal.' }
            ],
            ejercicios: [
              {
                tipo: 'opcion_multiple',
                pregunta: 'Elige la oración gramaticalmente correcta:',
                opciones: [
                  'She cans speak French.',
                  'She can to speak French.',
                  'She can speak French.',
                  'She can speaking French.'
                ],
                respuesta: 'She can speak French.',
                retroalimentacion: 'Los modales como "can" nunca llevan -s ni "to" antes del verbo principal.'
              }
            ]
          },
          {
            id: 's2_p8_t2',
            titulo: 'Modal "Should" y "Shouldn’t" para consejos y recomendaciones',
            explicacion: `
              <p>Usamos <strong>should</strong> (debería) y <strong>shouldn't</strong> (no debería) para dar consejos, sugerencias o expresar lo que consideramos recomendable hacer.</p>
              <p><strong>Fórmula:</strong> Sujeto + <strong>should / shouldn't</strong> + verbo en forma base.</p>
            `,
            ejemplos: [
              { en: 'You should practice English for 15 minutes every day.', es: 'Deberías practicar inglés durante 15 minutos todos los días.' },
              { en: 'Students should sleep at least eight hours before an exam.', es: 'Los estudiantes deberían dormir al menos ocho horas antes de un examen.' },
              { en: 'You shouldn’t eat too much junk food before training.', es: 'No deberías comer demasiada comida chatarra antes de entrenar.' },
              { en: 'She should drink more water during hot days.', es: 'Ella debería tomar más agua durante los días calurosos.' },
              { en: 'We shouldn’t leave our homework until Sunday night.', es: 'No deberíamos dejar nuestra tarea hasta el domingo por la noche.' },
              { en: 'What should I do to improve my English listening?', es: '¿Qué debería hacer para mejorar mi comprensión auditiva en inglés?' },
              { en: 'He should bring an umbrella because it looks cloudy.', es: 'Él debería traer un paraguas porque se ve nublado.' },
              { en: 'You should always read the instructions carefully.', es: 'Siempre deberías leer las instrucciones con cuidado.' }
            ],
            ejercicios: [
              {
                tipo: 'opcion_multiple',
                pregunta: 'Completa el consejo: "If you have a headache, you ______ rest and drink water."',
                opciones: ['should', 'shouldn’t', 'can’t', 'are'],
                respuesta: 'should',
                retroalimentacion: 'Para dar una recomendación positiva usamos "should".'
              }
            ]
          }
        ]
      }
    ]
  };

  window.KluandSemestre2 = {
    data: SEMESTRE_2_DATA,
    renderHtml: function () {
      if (typeof window.renderizarModuloSemestre === 'function') {
        return window.renderizarModuloSemestre(SEMESTRE_2_DATA);
      }
      if (window.KluandMotor && typeof window.KluandMotor.render === 'function') {
        return window.KluandMotor.render(SEMESTRE_2_DATA);
      }
      return `
        <div class="card">
          <h2>${SEMESTRE_2_DATA.titulo}</h2>
          <p>${SEMESTRE_2_DATA.descripcion}</p>
          ${SEMESTRE_2_DATA.propositos
            .map(
              (p) => `
              <div class="card" style="margin-top:12px;">
                <h3>${p.titulo}</h3>
                <p>${p.resumen}</p>
                ${p.temas
                  .map(
                    (t) => `
                    <div style="margin-top:10px;padding-top:10px;border-top:1px solid var(--border);">
                      <h4>${t.titulo}</h4>
                      <div>${t.explicacion}</div>
                      <ul>
                        ${t.ejemplos
                          .map(
                            (ej) => `
                            <li>
                              <strong>${ej.en}</strong> — <span>${ej.es}</span>
                              <button type="button" onclick="speakEnglish('${ej.en.replace(/'/g, "\\'")}')">🔊</button>
                            </li>`
                          )
                          .join('')}
                      </ul>
                    </div>`
                  )
                  .join('')}
              </div>`
            )
            .join('')}
        </div>
      `;
    }
  };
})();


