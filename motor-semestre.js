// semestre2.js - Inglés II (DGETI - CETIs 37)
// Compatible con motor-semestre.js (KluandMotor.renderModulo) e index.html

(function () {
  const ESTILO_S2 = {
    gradiente: "linear-gradient(135deg, #ff9600 0%, #f97316 100%)",
    sombra: "#c2410c",
    acento: "#ea580c",
    borde: "#fed7aa",
    badgeBg: "#ffedd5",
    badgeText: "#9a3412"
  };

  const SEMESTRE_2_DATA = {
    id: "s2",
    numero: 2,
    titulo: "Semestre 2 — Inglés II: These Are a Few of My Favorite Things",
    propositos: [
      {
        id: "s2_p1",
        icono: "💜",
        titulo: "Propósito 1: Gustos, preferencias y actividades favoritas",
        descripcion:
          "Expresa lo que te gusta, te encanta, disfrutas o prefieres usando verbos de preferencia, gerundios (-ing) y estructuras como prefer o would rather.",
        contenidos: [
          {
            id: "s2_p1_c1",
            titulo: "1.1 Like, Love, Enjoy y Hate + sustantivo o gerundio (-ing)",
            resumenCorto: "Cómo hablar de pasatiempos, comidas y acciones que te gustan o disgustan.",
            explicacion:
              "Para hablar de gustos y preferencias en inglés usamos verbos como love (amar / encantar), like (gustar), enjoy (disfrutar), don't mind (no importar / dar igual), dislike (disgustar) y hate (odiar).\n\n" +
              "• Regla del gerundio (-ing): Cuando después de like, love, enjoy o hate colocamos una acción (verbo), normalmente va con terminación -ing: I love listening to music / She enjoys reading.\n" +
              "• Sustantivos directos: También pueden ir seguidos de un sustantivo: I like pizza / They hate loud noise.\n" +
              "• Tercera persona singular (he, she, it): En presente simple afirmativo agregamos -s al verbo de preferencia (likes, loves, enjoys, hates). En negativa y pregunta usamos doesn't / Does + verbo base.",
            tablas: [
              {
                titulo: "Estructura básica de verbos de preferencia",
                encabezados: ["Tipo", "Fórmula", "Ejemplo"],
                filas: [
                  ["Afirmativa (I/You/We/They)", "Sujeto + like/love/enjoy + verbo-ing", "We enjoy playing soccer."],
                  ["Afirmativa (He/She/It)", "Sujeto + likes/loves/enjoys + verbo-ing", "She loves dancing salsa."],
                  ["Negativa", "Sujeto + don't/doesn't + like + verbo-ing", "He doesn't like waking up early."],
                  ["Pregunta", "Do/Does + sujeto + like + verbo-ing?", "Do you enjoy cooking pasta?"]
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
            ejercicios: [
              {
                pregunta: "Completa correctamente: 'Andrea enjoys ______ English songs.'",
                opciones: ["sing", "singing", "sings", "sang"],
                correcta: 1,
                porqueError: "Después de 'enjoy', el verbo de acción lleva terminación -ing ('singing')."
              },
              {
                pregunta: "Elige la opción correcta: 'Carlos ______ playing video games.'",
                opciones: ["love", "loving", "loves", "is love"],
                correcta: 2,
                porqueError: "Con 'Carlos' (he) en presente simple afirmativo agregamos -s ('loves')."
              },
              {
                pregunta: "Completa la pregunta: '______ you like drawing cartoons?'",
                opciones: ["Does", "Do", "Are", "Is"],
                correcta: 1,
                porqueError: "Con el pronombre 'you' en presente simple usamos el auxiliar 'Do'."
              }
            ],
            resumenUnidad: "Dominas cómo expresar gustos, aficiones y aversiones en presente simple.",
            puntosClave: [
              "Usa verbo + -ing después de enjoy, love, like o hate para expresar acciones.",
              "Agrega -s a likes, loves, enjoys y hates cuando el sujeto es he, she o it.",
              "Usa don't / doesn't para negar y Do / Does para preguntar."
            ]
          },
          {
            id: "s2_p1_c2",
            titulo: "1.2 Expresar elecciones: Prefer y Would rather",
            resumenCorto: "Compara dos opciones para indicar cuál eliges sobre la otra.",
            explicacion:
              "Cuando queremos decir que elegimos una cosa o actividad sobre otra, utilizamos prefer o would rather.\n\n" +
              "• Prefer: Se usa para preferencias generales. Puede ir seguido de sustantivo + to + sustantivo (I prefer tea to coffee) o de verbo-ing + to + verbo-ing (She prefers walking to driving).\n" +
              "• Would rather ('d rather): Se usa para elegir entre dos acciones en un momento o situación específica. Va seguido del verbo en forma base (sin 'to' y sin '-ing') y 'than' para comparar: I'd rather stay home than go out.",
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
            ejercicios: [
              {
                pregunta: "Completa: 'I would rather ______ water than soda.'",
                opciones: ["drinking", "to drink", "drink", "drinks"],
                correcta: 2,
                porqueError: "Después de 'would rather' el verbo va en su forma base sin 'to' ('drink')."
              },
              {
                pregunta: "Elige la preposición correcta: 'He prefers reading ______ watching TV.'",
                opciones: ["than", "to", "that", "as"],
                correcta: 1,
                porqueError: "Con 'prefer' entre dos actividades o cosas se usa 'to', no 'than'."
              }
            ],
            resumenUnidad: "Sabes contrastar dos opciones con 'prefer ... to ...' y 'would rather ... than ...'.",
            puntosClave: [
              "Prefer suele relacionar opciones con 'to' y puede usar -ing.",
              "Would rather ('d rather) va seguido de verbo en forma base sin 'to' y usa 'than'."
            ]
          }
        ]
      },
      {
        id: "s2_p2",
        icono: "⏰",
        titulo: "Propósito 2: Rutinas diarias y adverbios de frecuencia",
        descripcion:
          "Describe tus hábitos cotidianos, horarios escolares y qué tan seguido haces cada actividad.",
        contenidos: [
          {
            id: "s2_p2_c1",
            titulo: "2.1 Presente Simple para rutinas y horarios",
            resumenCorto: "Estructura afirmativa, negativa e interrogativa para hábitos diarios.",
            explicacion:
              "El Present Simple describe rutinas diarias, hábitos, horarios establecidos y verdades generales.\n\n" +
              "• Con I, you, we, they: el verbo se mantiene en forma base (wake up, study, go, have).\n" +
              "• Con he, she, it: en afirmativo agregamos -s (plays, wakes), -es a verbos que terminan en -o, -ch, -sh, -x, -z (goes, watches, washes) o -ies si terminan en consonante + y (studies → studies).",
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
            ejercicios: [
              {
                pregunta: "Completa: 'My sister ______ her homework in the afternoon.'",
                opciones: ["do", "does", "doing", "is do"],
                correcta: 1,
                porqueError: "Con 'My sister' (she) en presente simple afirmativo, 'do' cambia a 'does'."
              },
              {
                pregunta: "Elige la forma negativa correcta: 'They ______ eat breakfast at 5:00 a.m.'",
                opciones: ["doesn't", "don't", "aren't", "not"],
                correcta: 1,
                porqueError: "Con 'They' usamos el auxiliar negativo 'don't' + verbo en forma base ('eat')."
              }
            ],
            resumenUnidad: "Expresas rutinas y horarios escolares en Present Simple.",
            puntosClave: [
              "He / she / it agregan -s, -es o -ies en oraciones afirmativas.",
              "En preguntas y negaciones con does / doesn't, el verbo principal vuelve a su forma base."
            ]
          },
          {
            id: "s2_p2_c2",
            titulo: "2.2 Adverbios de frecuencia y su posición en la oración",
            resumenCorto: "Always, usually, often, sometimes, rarely y never en el lugar correcto.",
            explicacion:
              "Los adverbios de frecuencia indican con qué regularidad ocurre una acción: always (siempre), usually (usualmente), often (a menudo), sometimes (a veces), rarely (rara vez) y never (nunca).\n\n" +
              "• Regla de posición 1: Van ANTES del verbo principal (I always do my homework).\n" +
              "• Regla de posición 2: Van DESPUÉS del verbo to be (am, is, are) (She is never late).",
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
            ejercicios: [
              {
                pregunta: "Elige la oración con el orden correcto del adverbio:",
                opciones: [
                  "She arrives always early.",
                  "She always arrives early.",
                  "Always she arrives early.",
                  "She arrives early always."
                ],
                correcta: 1,
                porqueError: "El adverbio de frecuencia se coloca antes del verbo principal ('always arrives')."
              },
              {
                pregunta: "Completa con el verbo to be: 'He ______ tired on Fridays.'",
                opciones: ["often is", "is often", "often are", "are often"],
                correcta: 1,
                porqueError: "Con el verbo to be ('is'), el adverbio de frecuencia va después ('is often')."
              }
            ],
            resumenUnidad: "Ubicas correctamente los adverbios de frecuencia según el verbo de la oración.",
            puntosClave: [
              "Antes del verbo común: subject + adverb + verb.",
              "Después de am / is / are: subject + am/is/are + adverb."
            ]
          }
        ]
      },
      {
        id: "s2_p3",
        icono: "🎬",
        titulo: "Propósito 3: Acciones que ocurren ahora (Present Continuous)",
        descripcion:
          "Describe acciones en desarrollo en este momento y compáralas con tus rutinas habituales.",
        contenidos: [
          {
            id: "s2_p3_c1",
            titulo: "3.1 Presente Continuo: acciones en progreso",
            resumenCorto: "Forma am / is / are + verbo-ing para lo que pasa ahora mismo.",
            explicacion:
              "El Present Continuous se utiliza para acciones que están sucediendo en el momento de hablar o situaciones temporales.\n\n" +
              "• Estructura: Sujeto + am / is / are + verbo terminado en -ing.\n" +
              "• Ortografía de -ing: Si el verbo termina en -e simple, se quita la -e (make → making). Si es corto (consonante-vocal-consonante), se duplica la última consonante (run → running, sit → sitting).",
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
            ejercicios: [
              {
                pregunta: "Completa: 'Listen! The birds ______ in the trees.'",
                opciones: ["sing", "is singing", "are singing", "sings"],
                correcta: 2,
                porqueError: "'The birds' es plural, por lo que corresponde 'are singing'."
              },
              {
                pregunta: "¿Cuál es la forma -ing correcta del verbo 'write'?",
                opciones: ["writeing", "writting", "writing", "wroting"],
                correcta: 2,
                porqueError: "Cuando un verbo termina en -e muda, se elimina la -e antes de agregar -ing ('writing')."
              }
            ],
            resumenUnidad: "Construyes oraciones en Present Continuous para describir lo que ocurre ahora.",
            puntosClave: [
              "Usa am con I, is con he/she/it y are con you/we/they.",
              "Acompáñalo con expresiones como right now, at the moment, today, Look! o Listen!."
            ]
          },
          {
            id: "s2_p3_c2",
            titulo: "3.2 Present Simple vs. Present Continuous",
            resumenCorto: "Distingue entre hábitos permanentes y acciones temporales o del momento.",
            explicacion:
              "Elegir entre Present Simple y Present Continuous depende de si hablas de una rutina o de algo en curso:\n\n" +
              "• Present Simple: hábitos, rutinas y hechos (every day, usually, always). Ej.: I wear a uniform to school.\n" +
              "• Present Continuous: acciones en progreso o temporales (now, right now, today). Ej.: Today I am wearing casual clothes.",
            ejemplos: [
              { en: "Usually I walk to school, but today my dad is driving me.", es: "Usualmente camino a la escuela, pero hoy mi papá me está llevando en auto." },
              { en: "She speaks Spanish at home, but right now she is speaking English.", es: "Ella habla español en casa, pero ahora mismo está hablando inglés." },
              { en: "We always have lunch at 2:00 p.m., and today we are eating tacos.", es: "Siempre almorzamos a las 2:00 p.m., y hoy estamos comiendo tacos." },
              { en: "He plays guitar every weekend, and right now he is practicing a new song.", es: "Él toca la guitarra cada fin de semana, y ahora mismo está practicando una canción nueva." },
              { en: "They normally study in the library, but today they are studying online.", es: "Normalmente estudian en la biblioteca, pero hoy están estudiando en línea." },
              { en: "My mom works in an office, but this week she is working from home.", es: "Mi mamá trabaja en una oficina, pero esta semana está trabajando desde casa." },
              { en: "I usually read paper books, but right now I am reading on my tablet.", es: "Usualmente leo libros en papel, pero ahora mismo estoy leyendo en mi tableta." },
              { en: "Do you usually drink tea, or are you drinking coffee today?", es: "¿Normalmente tomas té, o estás tomando café hoy?" }
            ],
            ejercicios: [
              {
                pregunta: "Completa: 'Normally he ______ blue jeans, but today he ______ shorts.'",
                opciones: ["wears / is wearing", "is wearing / wears", "wear / wearing", "wears / wears"],
                correcta: 0,
                porqueError: "'Normally' indica rutina ('wears') y 'today' indica acción actual ('is wearing')."
              }
            ],
            resumenUnidad: "Diferencias claramente entre hábitos diarios y acciones en desarrollo.",
            puntosClave: [
              "Rutina o hábito → verbo base / verbo con -s.",
              "Acción en curso ahora o temporal → am / is / are + verbo-ing."
            ]
          }
        ]
      },
      {
        id: "s2_p4",
        icono: "🥗",
        titulo: "Propósito 4: Sustantivos contables e incontables (Some y Any)",
        descripcion:
          "Identifica alimentos y objetos contables o incontables y úsalos con a, an, some y any.",
        contenidos: [
          {
            id: "s2_p4_c1",
            titulo: "4.1 Sustantivos contables (Countable) e incontables (Uncountable)",
            resumenCorto: "Diferencia unidades que se cuentan de sustancias o conceptos incontables.",
            explicacion:
              "• Contables: se pueden contar por unidades y tienen singular y plural (one apple, two apples; a book, three books). En singular llevan a (sonido consonante) o an (sonido vocal).\n" +
              "• Incontables: líquidos, polvos, masas o conceptos abstractos que no se cuentan por unidad directa (water, milk, bread, rice, sugar, money, homework). No llevan plural ni a/an directo.",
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
            ejercicios: [
              {
                pregunta: "¿Cuál de estas palabras es un sustantivo INCONTABLE?",
                opciones: ["orange", "carrot", "milk", "cookie"],
                correcta: 2,
                porqueError: "'Milk' es un líquido incontable; no tiene plural directo como 'milks'."
              },
              {
                pregunta: "Elige el artículo correcto: 'I eat ______ egg every morning.'",
                opciones: ["a", "an", "some", "many"],
                correcta: 1,
                porqueError: "'Egg' es singular contable y empieza con sonido de vocal, por lo que lleva 'an'."
              }
            ],
            resumenUnidad: "Clasificas sustantivos contables e incontables en contextos cotidianos.",
            puntosClave: [
              "Contables singulares usan a / an y tienen forma plural.",
              "Incontables (water, milk, bread, rice, money, homework) no tienen plural directo."
            ]
          },
          {
            id: "s2_p4_c2",
            titulo: "4.2 Uso de Some y Any",
            resumenCorto: "Cuándo usar some (afirmaciones y ofrecimientos) y any (negaciones y preguntas).",
            explicacion:
              "• Some ('algo de / algunos-as'): se usa en oraciones afirmativas con plurales o incontables (I have some apples / We need some water), y en preguntas cuando ofrecemos o pedimos algo (Would you like some tea?).\n" +
              "• Any ('nada de / algún-algunos'): se usa en oraciones negativas (There isn't any milk / We don't have any tickets) y en preguntas generales (Do you have any brothers?).",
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
            ejercicios: [
              {
                pregunta: "Completa la negación: 'There isn't ______ sugar in the bowl.'",
                opciones: ["some", "any", "a", "many"],
                correcta: 1,
                porqueError: "En oraciones negativas ('isn't') usamos 'any'."
              },
              {
                pregunta: "Completa el ofrecimiento: 'Would you like ______ coffee?'",
                opciones: ["any", "some", "a", "few"],
                correcta: 1,
                porqueError: "Al ofrecer algo amablemente con 'Would you like...?' usamos 'some'."
              }
            ],
            resumenUnidad: "Aplicas correctamente 'some' y 'any' en afirmaciones, negaciones y preguntas.",
            puntosClave: [
              "Some: afirmaciones y ofrecimientos/peticiones amables.",
              "Any: oraciones negativas y preguntas generales."
            ]
          }
        ]
      },
      {
        id: "s2_p5",
        icono: "🔢",
        titulo: "Propósito 5: Preguntas y expresiones de cantidad",
        descripcion:
          "Pregunta y responde sobre cantidades con How much, How many, a lot of, many, much, a few y a little.",
        contenidos: [
          {
            id: "s2_p5_c1",
            titulo: "5.1 How much vs. How many",
            resumenCorto: "Pregunta por cantidades contables o incontables y por precios.",
            explicacion:
              "• How many + plural contable: se usa para preguntar '¿Cuántos/as?' de cosas que se cuentan por unidad (How many books?, How many students?).\n" +
              "• How much + incontable: se usa para preguntar '¿Cuánto/a?' de sustancias, tiempo o dinero (How much water?, How much time?). También sirve para preguntar precios: How much is this?",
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
            ejercicios: [
              {
                pregunta: "Completa: '______ apples do we need for the pie?'",
                opciones: ["How much", "How many", "How long", "How often"],
                correcta: 1,
                porqueError: "'Apples' es contable plural, por lo que se pregunta con 'How many'."
              },
              {
                pregunta: "Completa: '______ milk is in the carton?'",
                opciones: ["How many", "How much", "How few", "How old"],
                correcta: 1,
                porqueError: "'Milk' es incontable, así que usamos 'How much'."
              }
            ],
            resumenUnidad: "Formulas preguntas de cantidad de forma precisa según el sustantivo.",
            puntosClave: [
              "How many = contables plurales.",
              "How much = incontables y precios."
            ]
          },
          {
            id: "s2_p5_c2",
            titulo: "5.2 A lot of, Many, Much, A few y A little",
            resumenCorto: "Expresa grandes o pequeñas cantidades en respuestas cotidianas.",
            explicacion:
              "• A lot of / lots of: mucho(a/os/as); funciona con contables e incontables en oraciones afirmativas.\n" +
              "• Many: muchos/as (solo contables plurales; común en negativas y preguntas).\n" +
              "• Much: mucho/a (solo incontables; común en negativas y preguntas).\n" +
              "• A few: unos pocos / algunos (contables plurales).\n" +
              "• A little: un poco de (incontables).",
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
            ejercicios: [
              {
                pregunta: "Completa: 'I just need ______ olive oil for the salad.'",
                opciones: ["a few", "many", "a little", "few"],
                correcta: 2,
                porqueError: "'Olive oil' es incontable y queremos decir 'un poco', por eso usamos 'a little'."
              }
            ],
            resumenUnidad: "Describes cantidades grandes y pequeñas con cuantificadores adecuados.",
            puntosClave: [
              "A few y many van con contables plurales.",
              "A little y much van con incontables."
            ]
          }
        ]
      },
      {
        id: "s2_p6",
        icono: "⚖️",
        titulo: "Propósito 6: Comparaciones (Comparativos y As ... As)",
        descripcion:
          "Compara personas, lugares, objetos y actividades con adjetivos cortos, largos, irregulares e igualdad.",
        contenidos: [
          {
            id: "s2_p6_c1",
            titulo: "6.1 Adjetivos comparativos (-er than / more ... than)",
            resumenCorto: "Compara dos elementos aplicando reglas para adjetivos cortos, largos e irregulares.",
            explicacion:
              "Para comparar dos elementos usamos 'than' ('que'):\n\n" +
              "• Adjetivos cortos (1 sílaba o 2 que terminan en -y): agregamos -er + than (taller than, faster than). Si terminan en -y, cambian a -ier (easier than, happier than).\n" +
              "• Adjetivos largos (2 o más sílabas): usamos more + adjetivo + than (more interesting than, more expensive than).\n" +
              "• Irregulares: good → better than, bad → worse than.",
            tablas: [
              {
                titulo: "Cambios comunes en comparativos",
                encabezados: ["Adjetivo base", "Comparativo", "Significado"],
                filas: [
                  ["fast", "faster than", "más rápido que"],
                  ["easy", "easier than", "más fácil que"],
                  ["interesting", "more interesting than", "más interesante que"],
                  ["good", "better than", "mejor que"],
                  ["bad", "worse than", "peor que"]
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
            ejercicios: [
              {
                pregunta: "Completa: 'Studying with flashcards is ______ than memorizing lists.'",
                opciones: ["effective", "more effective", "effectiver", "most effective"],
                correcta: 1,
                porqueError: "'Effective' es largo, por lo que su comparativo es 'more effective'."
              },
              {
                pregunta: "¿Cuál es el comparativo correcto de 'good'?",
                opciones: ["gooder", "more good", "better", "best"],
                correcta: 2,
                porqueError: "'Good' es irregular y su forma comparativa es 'better'."
              }
            ],
            resumenUnidad: "Comparas dos elementos según la longitud o irregularidad del adjetivo.",
            puntosClave: [
              "Adjetivos cortos: -er than (cambiando -y por -ier).",
              "Adjetivos largos: more + adjetivo + than."
            ]
          },
          {
            id: "s2_p6_c2",
            titulo: "6.2 Comparación de igualdad: as + adjetivo + as",
            resumenCorto: "Expresa que dos cosas tienen el mismo nivel de una cualidad o no lo tienen.",
            explicacion:
              "Usamos as + adjetivo (en su forma simple, sin -er ni more) + as para decir 'tan ... como'.\n\n" +
              "• Afirmativa: I am as tall as my cousin (Soy tan alto/a como mi primo/a).\n" +
              "• Negativa: This test is not as difficult as the last one (Este examen no es tan difícil como el anterior).",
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
            ejercicios: [
              {
                pregunta: "Completa: 'Your backpack is ______ heavy ______ mine.'",
                opciones: ["more / than", "as / as", "so / than", "the / of"],
                correcta: 1,
                porqueError: "La igualdad en inglés se expresa con 'as + adjetivo + as'."
              }
            ],
            resumenUnidad: "Expresas igualdad o diferencia de grado con 'as ... as'.",
            puntosClave: [
              "El adjetivo entre 'as' y 'as' no lleva -er ni more."
            ]
          }
        ]
      },
      {
        id: "s2_p7",
        icono: "🏆",
        titulo: "Propósito 7: Superlativos (El más / La mejor de un grupo)",
        descripcion:
          "Destaca el elemento que sobresale dentro de un grupo usando the + adjetivo-est o the most + adjetivo.",
        contenidos: [
          {
            id: "s2_p7_c1",
            titulo: "7.1 Adjetivos superlativos (the -est / the most ...)",
            resumenCorto: "Destaca el máximo o mínimo dentro de un grupo de tres o más.",
            explicacion:
              "El superlativo compara un elemento contra todo un grupo y normalmente lleva 'the' antes del adjetivo:\n\n" +
              "• Adjetivos cortos: the + adjetivo + -est (the tallest, the fastest, the happiest).\n" +
              "• Adjetivos largos: the most + adjetivo (the most popular, the most interesting).\n" +
              "• Irregulares: good → the best, bad → the worst.",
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
            ejercicios: [
              {
                pregunta: "Completa: 'CETIs 37 has ______ English students in the region.'",
                opciones: ["the better", "the best", "best", "more good"],
                correcta: 1,
                porqueError: "El superlativo irregular de 'good' es 'the best'."
              },
              {
                pregunta: "Completa: 'This is ______ movie I have seen this year.'",
                opciones: ["the more funny", "the funniest", "funniest", "most funny"],
                correcta: 1,
                porqueError: "'Funny' termina en -y y es corto, así que su superlativo es 'the funniest'."
              }
            ],
            resumenUnidad: "Identificas y formas superlativos regulares e irregulares.",
            puntosClave: [
              "Usa 'the' antes del superlativo.",
              "Good → the best; bad → the worst."
            ]
          },
          {
            id: "s2_p7_c2",
            titulo: "7.2 Superlativos con 'in' y 'of'",
            resumenCorto: "Delimita el grupo o periodo usando 'in' para lugares/grupos y 'of' para plurales/tiempo.",
            explicacion:
              "• Usamos 'in' delante de lugares o grupos singulares: in the world, in Mexico, in my class, in my family.\n" +
              "• Usamos 'of' delante de plurales o periodos: of all, of the year, of my life.",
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
            ejercicios: [
              {
                pregunta: "Completa: 'She is the smartest student ______ our class.'",
                opciones: ["of", "in", "than", "at"],
                correcta: 1,
                porqueError: "Con un grupo singular como 'our class' usamos la preposición 'in'."
              }
            ],
            resumenUnidad: "Conectas superlativos con su contexto usando 'in' y 'of'.",
            puntosClave: [
              "In + lugar o grupo singular (in the world, in my class).",
              "Of + plural o tiempo (of all, of the year)."
            ]
          }
        ]
      },
      {
        id: "s2_p8",
        icono: "💡",
        titulo: "Propósito 8: Habilidades, permisos y consejos (Can, Could, Should)",
        descripcion:
          "Expresa habilidades, pide permisos o favores y da consejos saludables y de estudio con verbos modales.",
        contenidos: [
          {
            id: "s2_p8_c1",
            titulo: "8.1 Verbos modales Can y Could",
            resumenCorto: "Habilidad presente/pasada, permiso y peticiones corteses sin cambiar el verbo.",
            explicacion:
              "Los verbos modales can y could no agregan -s en tercera persona y van seguidos de un verbo en forma base sin 'to'.\n\n" +
              "• Can / can't: habilidad presente (I can swim) o permiso cotidiano (Can I open the window?).\n" +
              "• Could / couldn't: habilidad pasada (I could ride a bike at six) o petición educada (Could you help me, please?).",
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
            ejercicios: [
              {
                pregunta: "Elige la oración correcta:",
                opciones: [
                  "She cans speak French.",
                  "She can to speak French.",
                  "She can speak French.",
                  "She can speaking French."
                ],
                correcta: 2,
                porqueError: "Los verbos modales no llevan -s ni 'to' antes del verbo principal ('can speak')."
              }
            ],
            resumenUnidad: "Usas 'can' y 'could' para habilidades, permisos y solicitudes educadas.",
            puntosClave: [
              "Sujeto + can/could + verbo base (sin 'to').",
              "Could suena más formal o cortés al pedir algo."
            ]
          },
          {
            id: "s2_p8_c2",
            titulo: "8.2 Consejos y recomendaciones con Should y Shouldn't",
            resumenCorto: "Sugiere buenas prácticas de estudio, salud y convivencia.",
            explicacion:
              "Usamos should ('debería') para dar un consejo o recomendación positiva, y shouldn't ('no debería') para desaconsejar algo.\n\n" +
              "• Fórmula: Sujeto + should / shouldn't + verbo en forma base.",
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
            ejercicios: [
              {
                pregunta: "Completa el consejo: 'If you have a headache, you ______ rest and drink water.'",
                opciones: ["should", "shouldn't", "can't", "are"],
                correcta: 0,
                porqueError: "Para recomendar una acción positiva usamos 'should'."
              }
            ],
            resumenUnidad: "Das y solicitas consejos claros con 'should' y 'shouldn't'.",
            puntosClave: [
              "Should = buena idea / recomendación.",
              "Shouldn't = no es recomendable."
            ]
          }
        ]
      }
    ]
  };

  window.KluandSemestre2 = {
    data: SEMESTRE_2_DATA,
    renderHtml: function () {
      if (window.KluandMotor && typeof window.KluandMotor.renderModulo === "function") {
        return window.KluandMotor.renderModulo("s2", ESTILO_S2);
      }
      return `<div class="card"><h2>${SEMESTRE_2_DATA.titulo}</h2><p>Cargando motor de semestre...</p></div>`;
    }
  };
})();

