// semestre2.js - Inglés II (DGETI - CETIs 37)

(function () {
  const ESTILO_S2 = {
    gradiente: "linear-gradient(135deg, #ff9600 0%, #f97316 100%)",
    sombra: "#c2410c",
    acento: "#ea580c",
    borde: "#fed7aa",
    badgeBg: "#ffedd5",
    badgeText: "#9a3412"
  };

  const SEMESTRE_2 = {
    titulo: "Semestre 2 — Inglés II: These Are a Few of My Favorite Things",
    propositos: [
      {
        id: "s2_p1",
        icono: "💜",
        titulo: "Propósito 1: Gustos, preferencias y actividades favoritas",
        descripcion:
          "Expresa gustos, afinidades y elecciones entre opciones usando verbos de preferencia, gerundios (-ing), prefer y would rather.",
        contenidos: [
          {
            id: "s2_p1_c1",
            titulo: "Like, Love, Enjoy y Hate + Verb (-ing) / Noun",
            resumenCorto: "Expressing likes, dislikes, and hobbies with preference verbs.",
            explicacion:
              "Preference verbs such as love, like, enjoy, don't mind, dislike, and hate express how we feel about activities or things.\n\n" +
              "• Verb + -ing after preference verbs: When followed by an action, we usually use the -ing form (I love listening to music / She enjoys reading).\n" +
              "• Nouns: They can also take a noun directly (I like tacos / They hate loud noise).\n" +
              "• Third-person singular (he, she, it): Add -s in affirmative present simple (likes, loves, enjoys, hates), and use doesn't / Does + base verb in negatives and questions.",
            tablas: [
              {
                titulo: "Preference Verbs Pattern",
                encabezados: ["Form", "Structure", "Example"],
                filas: [
                  ["Affirmative (I/You/We/They)", "Subject + like/love/enjoy + verb-ing", "We enjoy playing soccer."],
                  ["Affirmative (He/She/It)", "Subject + likes/loves/enjoys + verb-ing", "She loves dancing salsa."],
                  ["Negative", "Subject + don't/doesn't + like + verb-ing", "He doesn't like waking up early."],
                  ["Question", "Do/Does + subject + like + verb-ing?", "Do you enjoy cooking pasta?"]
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
                pregunta: "Andrea enjoys ______ English songs.",
                opciones: ["sing", "singing", "sings", "sang"],
                correcta: 1,
                porqueError: "After 'enjoy', an action verb takes the -ing form ('singing')."
              },
              {
                pregunta: "Carlos ______ playing video games.",
                opciones: ["love", "loving", "loves", "is love"],
                correcta: 2,
                porqueError: "With 'Carlos' (he) in affirmative present simple, add -s ('loves')."
              },
              {
                pregunta: "______ you like drawing cartoons?",
                opciones: ["Does", "Do", "Are", "Is"],
                correcta: 1,
                porqueError: "Use 'Do' with 'you' in present simple questions."
              }
            ],
            resumenUnidad: "Talking about likes, hobbies, and dislikes with preference verbs.",
            puntosClave: [
              "Use verb + -ing after enjoy, love, like, or hate for actions.",
              "Add -s with he, she, or it in affirmative sentences.",
              "Use don't / doesn't and Do / Does for negatives and questions."
            ]
          },
          {
            id: "s2_p1_c2",
            titulo: "Prefer and Would Rather",
            resumenCorto: "Comparing two choices to show which one you pick.",
            explicacion:
              "Use prefer or would rather to state a choice between two options.\n\n" +
              "• Prefer: Used for general preferences. It can connect options with 'to' or take -ing forms (I prefer tea to coffee / She prefers walking to driving).\n" +
              "• Would rather ('d rather): Used for a specific choice or situation, followed by the base verb without 'to' and 'than' for comparison (I'd rather stay home than go out).",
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
                pregunta: "I would rather ______ water than soda.",
                opciones: ["drinking", "to drink", "drink", "drinks"],
                correcta: 2,
                porqueError: "'Would rather' is followed by the base verb without 'to' ('drink')."
              },
              {
                pregunta: "He prefers reading ______ watching TV.",
                opciones: ["than", "to", "that", "as"],
                correcta: 1,
                porqueError: "'Prefer' commonly uses 'to' between two choices."
              }
            ],
            resumenUnidad: "Choosing between two options using 'prefer' and 'would rather'.",
            puntosClave: [
              "Prefer often pairs two choices with 'to'.",
              "Would rather ('d rather) takes a base verb without 'to' and compares with 'than'."
            ]
          }
        ]
      },
      {
        id: "s2_p2",
        icono: "⏰",
        titulo: "Propósito 2: Rutinas diarias y frecuencia",
        descripcion:
          "Describe hábitos cotidianos, horarios escolares y frecuencia con Present Simple y adverbios de frecuencia.",
        contenidos: [
          {
            id: "s2_p2_c1",
            titulo: "Present Simple for Daily Routines",
            resumenCorto: "Habits, schedules, and facts in affirmative, negative, and question forms.",
            explicacion:
              "Use the Present Simple for daily habits, routines, schedules, and general truths.\n\n" +
              "• I, you, we, they: Keep the base verb (wake up, study, go, have).\n" +
              "• He, she, it: Add -s in affirmative (plays, wakes), -es after -o, -ch, -sh, -x, -z (goes, watches), or -ies after consonant + y (studies).",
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
                pregunta: "My sister ______ her homework in the afternoon.",
                opciones: ["do", "does", "doing", "is do"],
                correcta: 1,
                porqueError: "With 'My sister' (she) in affirmative present simple, 'do' becomes 'does'."
              },
              {
                pregunta: "They ______ eat breakfast at 5:00 a.m.",
                opciones: ["doesn't", "don't", "aren't", "not"],
                correcta: 1,
                porqueError: "Use 'don't' + base verb with 'They'."
              }
            ],
            resumenUnidad: "Describing daily routines and school schedules in Present Simple.",
            puntosClave: [
              "He / she / it take -s, -es, or -ies in affirmative sentences.",
              "Return to the base verb after does / doesn't."
            ]
          },
          {
            id: "s2_p2_c2",
            titulo: "Adverbs of Frequency",
            resumenCorto: "Word order for always, usually, often, sometimes, rarely, and never.",
            explicacion:
              "Adverbs of frequency show how often something happens: always, usually, often, sometimes, rarely, and never.\n\n" +
              "• Before main verbs: Subject + adverb + verb (I always do my homework).\n" +
              "• After 'to be' (am, is, are): Subject + be + adverb (She is never late).",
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
                pregunta: "Choose the sentence with correct adverb placement:",
                opciones: [
                  "She arrives always early.",
                  "She always arrives early.",
                  "Always she arrives early.",
                  "She arrives early always."
                ],
                correcta: 1,
                porqueError: "Place the adverb of frequency before the main verb ('always arrives')."
              },
              {
                pregunta: "He ______ tired on Fridays.",
                opciones: ["often is", "is often", "often are", "are often"],
                correcta: 1,
                porqueError: "Place the adverb after the verb 'to be' ('is often')."
              }
            ],
            resumenUnidad: "Placing adverbs of frequency accurately with main verbs and 'to be'.",
            puntosClave: [
              "Before regular verbs: subject + adverb + verb.",
              "After am / is / are: subject + am/is/are + adverb."
            ]
          }
        ]
      },
      {
        id: "s2_p3",
        icono: "🎬",
        titulo: "Propósito 3: Acciones en progreso (Present Continuous)",
        descripcion:
          "Describe lo que ocurre ahora mismo y compáralo con tus rutinas habituales.",
        contenidos: [
          {
            id: "s2_p3_c1",
            titulo: "Present Continuous (Actions Happening Now)",
            resumenCorto: "Forming am / is / are + verb-ing for actions in progress.",
            explicacion:
              "Use the Present Continuous for actions happening right now or temporary situations.\n\n" +
              "• Structure: Subject + am / is / are + verb-ing.\n" +
              "• Spelling rules: Drop final silent -e (make → making). Double the final consonant in short CVC verbs (run → running, sit → sitting).",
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
                pregunta: "Listen! The birds ______ in the trees.",
                opciones: ["sing", "is singing", "are singing", "sings"],
                correcta: 2,
                porqueError: "'The birds' is plural, so use 'are singing'."
              },
              {
                pregunta: "Choose the correct -ing spelling for 'write':",
                opciones: ["writeing", "writting", "writing", "wroting"],
                correcta: 2,
                porqueError: "Drop the silent -e before adding -ing ('writing')."
              }
            ],
            resumenUnidad: "Forming affirmative, negative, and interrogative Present Continuous sentences.",
            puntosClave: [
              "Use am with I, is with he/she/it, and are with you/we/they.",
              "Common time markers: right now, at the moment, today, Look!, Listen!."
            ]
          },
          {
            id: "s2_p3_c2",
            titulo: "Present Simple vs. Present Continuous",
            resumenCorto: "Contrasting permanent routines with actions in progress.",
            explicacion:
              "Choose between Present Simple and Present Continuous based on routine vs. current action:\n\n" +
              "• Present Simple: habits, routines, and regular schedules (I wear a uniform to school).\n" +
              "• Present Continuous: actions happening now or temporary changes (Today I am wearing casual clothes).",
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
                pregunta: "Normally he ______ blue jeans, but today he ______ shorts.",
                opciones: ["wears / is wearing", "is wearing / wears", "wear / wearing", "wears / wears"],
                correcta: 0,
                porqueError: "'Normally' signals routine ('wears') and 'today' signals current action ('is wearing')."
              }
            ],
            resumenUnidad: "Distinguishing daily routines from current or temporary actions.",
            puntosClave: [
              "Routine / habit → base verb or verb + -s.",
              "Action in progress / temporary → am / is / are + verb-ing."
            ]
          }
        ]
      },
      {
        id: "s2_p4",
        icono: "🥗",
        titulo: "Propósito 4: Sustantivos contables e incontables",
        descripcion:
          "Distingue sustantivos contables e incontables y aplícalos con a, an, some y any.",
        contenidos: [
          {
            id: "s2_p4_c1",
            titulo: "Countable vs. Uncountable Nouns",
            resumenCorto: "Items you can count individually vs. substances or concepts measured in bulk.",
            explicacion:
              "• Countable nouns: Have singular and plural forms (one apple, two apples; a book, three books). Singular countable nouns use 'a' (consonant sound) or 'an' (vowel sound).\n" +
              "• Uncountable nouns: Liquids, powders, mass foods, or abstract ideas (water, milk, bread, rice, sugar, money, homework). They do not take a direct plural or 'a/an'.",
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
                pregunta: "Which noun is UNCOUNTABLE?",
                opciones: ["orange", "carrot", "milk", "cookie"],
                correcta: 2,
                porqueError: "'Milk' is an uncountable liquid."
              },
              {
                pregunta: "I eat ______ egg every morning.",
                opciones: ["a", "an", "some", "many"],
                correcta: 1,
                porqueError: "'Egg' starts with a vowel sound, so it uses 'an'."
              }
            ],
            resumenUnidad: "Identifying countable and uncountable nouns in everyday contexts.",
            puntosClave: [
              "Countable singular nouns use a / an and have plural forms.",
              "Uncountable nouns (water, milk, bread, rice, money, homework) have no direct plural."
            ]
          },
          {
            id: "s2_p4_c2",
            titulo: "Some and Any",
            resumenCorto: "Using 'some' in affirmatives/offers and 'any' in negatives/questions.",
            explicacion:
              "• Some: Used in affirmative sentences with plural or uncountable nouns (I have some apples / We need some water), and in polite offers or requests (Would you like some tea?).\n" +
              "• Any: Used in negative sentences (There isn't any milk) and general questions (Do you have any questions?).",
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
                pregunta: "There isn't ______ sugar in the bowl.",
                opciones: ["some", "any", "a", "many"],
                correcta: 1,
                porqueError: "Use 'any' in negative sentences ('isn't')."
              },
              {
                pregunta: "Would you like ______ coffee?",
                opciones: ["any", "some", "a", "few"],
                correcta: 1,
                porqueError: "Use 'some' when offering something politely ('Would you like...?')."
              }
            ],
            resumenUnidad: "Using 'some' and 'any' across statements, questions, and offers.",
            puntosClave: [
              "Some: affirmatives and polite offers/requests.",
              "Any: negatives and general questions."
            ]
          }
        ]
      },
      {
        id: "s2_p5",
        icono: "🔢",
        titulo: "Propósito 5: Cantidades y cuantificadores",
        descripcion:
          "Pregunta y expresa cantidades con How much, How many, a lot of, many, much, a few y a little.",
        contenidos: [
          {
            id: "s2_p5_c1",
            titulo: "How Much vs. How Many",
            resumenCorto: "Asking about countable quantities, uncountable amounts, and prices.",
            explicacion:
              "• How many + plural countable noun: Asks about countable items (How many books?, How many students?).\n" +
              "• How much + uncountable noun: Asks about uncountable amounts (How much water?, How much time?) and also asks about prices (How much is this?).",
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
                pregunta: "______ apples do we need for the pie?",
                opciones: ["How much", "How many", "How long", "How often"],
                correcta: 1,
                porqueError: "'Apples' is plural countable, so use 'How many'."
              },
              {
                pregunta: "______ milk is in the carton?",
                opciones: ["How many", "How much", "How few", "How old"],
                correcta: 1,
                porqueError: "'Milk' is uncountable, so use 'How much'."
              }
            ],
            resumenUnidad: "Asking quantity questions with 'How many' and 'How much'.",
            puntosClave: [
              "How many = plural countable nouns.",
              "How much = uncountable nouns and prices."
            ]
          },
          {
            id: "s2_p5_c2",
            titulo: "Quantifiers: A Lot Of, Many, Much, A Few, A Little",
            resumenCorto: "Expressing large and small quantities clearly.",
            explicacion:
              "• A lot of / lots of: Large quantity with countable or uncountable nouns in affirmative sentences.\n" +
              "• Many: Large quantity with plural countable nouns (common in negatives and questions).\n" +
              "• Much: Large quantity with uncountable nouns (common in negatives and questions).\n" +
              "• A few: A small number of plural countable items.\n" +
              "• A little: A small amount of an uncountable noun.",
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
                pregunta: "I just need ______ olive oil for the salad.",
                opciones: ["a few", "many", "a little", "few"],
                correcta: 2,
                porqueError: "'Olive oil' is uncountable and means a small amount ('a little')."
              }
            ],
            resumenUnidad: "Describing quantities with 'a lot of', 'many', 'much', 'a few', and 'a little'.",
            puntosClave: [
              "A few and many go with plural countable nouns.",
              "A little and much go with uncountable nouns."
            ]
          }
        ]
      },
      {
        id: "s2_p6",
        icono: "⚖️",
        titulo: "Propósito 6: Comparativos e igualdad",
        descripcion:
          "Compara personas, lugares y cosas usando comparativos (-er than / more ... than) y as ... as.",
        contenidos: [
          {
            id: "s2_p6_c1",
            titulo: "Comparative Adjectives",
            resumenCorto: "Comparing two items with short, long, and irregular adjectives.",
            explicacion:
              "Use comparatives with 'than' to compare two people, places, or things.\n\n" +
              "• Short adjectives (1 syllable or ending in -y): Add -er + than (taller than, faster than; -y changes to -ier: easier than).\n" +
              "• Long adjectives (2+ syllables): Use more + adjective + than (more interesting than, more expensive than).\n" +
              "• Irregular forms: good → better than, bad → worse than.",
            tablas: [
              {
                titulo: "Common Comparative Forms",
                encabezados: ["Base Adjective", "Comparative", "Spanish"],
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
                pregunta: "Studying with flashcards is ______ than memorizing lists.",
                opciones: ["effective", "more effective", "effectiver", "most effective"],
                correcta: 1,
                porqueError: "'Effective' is a long adjective, so use 'more effective'."
              },
              {
                pregunta: "What is the comparative form of 'good'?",
                opciones: ["gooder", "more good", "better", "best"],
                correcta: 2,
                porqueError: "'Good' has the irregular comparative 'better'."
              }
            ],
            resumenUnidad: "Comparing two things using short, long, and irregular comparatives.",
            puntosClave: [
              "Short adjectives: -er than (-y → -ier).",
              "Long adjectives: more + adjective + than."
            ]
          },
          {
            id: "s2_p6_c2",
            titulo: "Equality Comparisons (As ... As)",
            resumenCorto: "Showing equal or unequal degree with 'as + adjective + as'.",
            explicacion:
              "Use as + base adjective + as to show two things have the same degree of a quality.\n\n" +
              "• Affirmative: Subject + am/is/are + as + adjective + as + comparison (I am as tall as my cousin).\n" +
              "• Negative: Subject + am/is/are + not + as + adjective + as + comparison (This test is not as hard as the last one).",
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
                pregunta: "Your backpack is ______ heavy ______ mine.",
                opciones: ["more / than", "as / as", "so / than", "the / of"],
                correcta: 1,
                porqueError: "Equal comparisons use 'as + adjective + as'."
              }
            ],
            resumenUnidad: "Expressing equal or unequal qualities with 'as ... as'.",
            puntosClave: [
              "Keep the base adjective between 'as' and 'as' (no -er or more)."
            ]
          }
        ]
      },
      {
        id: "s2_p7",
        icono: "🏆",
        titulo: "Propósito 7: Superlativos",
        descripcion:
          "Destaca el extremo dentro de un grupo usando superlativos y las preposiciones in y of.",
        contenidos: [
          {
            id: "s2_p7_c1",
            titulo: "Superlative Adjectives",
            resumenCorto: "Highlighting one item in a group with 'the -est' or 'the most ...'.",
            explicacion:
              "Use superlatives to compare one item against a whole group, usually preceded by 'the'.\n\n" +
              "• Short adjectives: the + adjective + -est (the tallest, the fastest, the happiest).\n" +
              "• Long adjectives: the most + adjective (the most popular, the most interesting).\n" +
              "• Irregular forms: good → the best, bad → the worst.",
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
                pregunta: "CETIs 37 has ______ English students in the region.",
                opciones: ["the better", "the best", "best", "more good"],
                correcta: 1,
                porqueError: "The irregular superlative of 'good' is 'the best'."
              },
              {
                pregunta: "This is ______ movie I have seen this year.",
                opciones: ["the more funny", "the funniest", "funniest", "most funny"],
                correcta: 1,
                porqueError: "'Funny' changes -y to -iest for the superlative ('the funniest')."
              }
            ],
            resumenUnidad: "Forming regular and irregular superlative adjectives.",
            puntosClave: [
              "Include 'the' before superlative adjectives.",
              "Good → the best; bad → the worst."
            ]
          },
          {
            id: "s2_p7_c2",
            titulo: "Superlatives with 'In' and 'Of'",
            resumenCorto: "Using 'in' for places/groups and 'of' for plurals/time periods.",
            explicacion:
              "• Use 'in' before places or singular groups: in the world, in Mexico, in my class, in my family.\n" +
              "• Use 'of' before plurals or time expressions: of all, of the year, of my life.",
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
                pregunta: "She is the smartest student ______ our class.",
                opciones: ["of", "in", "than", "at"],
                correcta: 1,
                porqueError: "Use 'in' with a singular group or place like 'our class'."
              }
            ],
            resumenUnidad: "Connecting superlatives to a group or time span with 'in' and 'of'.",
            puntosClave: [
              "In + place or singular group (in the world, in my class).",
              "Of + plural or time period (of all, of the year)."
            ]
          }
        ]
      },
      {
        id: "s2_p8",
        icono: "💡",
        titulo: "Propósito 8: Habilidades, permisos y consejos (Can, Could, Should)",
        descripcion:
          "Expresa habilidades, solicita permisos o favores y da consejos cotidianos con verbos modales.",
        contenidos: [
          {
            id: "s2_p8_c1",
            titulo: "Modal Verbs: Can and Could",
            resumenCorto: "Ability, permission, and polite requests with base verbs.",
            explicacion:
              "Modal verbs can and could do not take -s in third person and are followed by a base verb without 'to'.\n\n" +
              "• Can / can't: Present ability (I can swim) or everyday permission (Can I open the window?).\n" +
              "• Could / couldn't: Past ability (I could ride a bike at six) or polite requests (Could you help me, please?).",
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
                pregunta: "Choose the grammatically correct sentence:",
                opciones: [
                  "She cans speak French.",
                  "She can to speak French.",
                  "She can speak French.",
                  "She can speaking French."
                ],
                correcta: 2,
                porqueError: "Modals do not take -s or 'to' before the main verb ('can speak')."
              }
            ],
            resumenUnidad: "Using 'can' and 'could' for abilities, permissions, and requests.",
            puntosClave: [
              "Subject + can/could + base verb (without 'to').",
              "Could adds politeness when making a request."
            ]
          },
          {
            id: "s2_p8_c2",
            titulo: "Advice and Recommendations: Should / Shouldn't",
            resumenCorto: "Giving helpful advice and suggestions for study and daily life.",
            explicacion:
              "Use should for advice or recommendations, and shouldn't for things that are not advisable.\n\n" +
              "• Structure: Subject + should / shouldn't + base verb.",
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
                pregunta: "If you have a headache, you ______ rest and drink water.",
                opciones: ["should", "shouldn't", "can't", "are"],
                correcta: 0,
                porqueError: "Use 'should' to give a positive recommendation."
              }
            ],
            resumenUnidad: "Giving and asking for advice with 'should' and 'shouldn't'.",
            puntosClave: [
              "Should = helpful advice or recommendation.",
              "Shouldn't = not recommended."
            ]
          }
        ]
      }
    ]
  };

  window.KluandSemestre2 = {
    titulo: SEMESTRE_2.titulo,
    propositos: SEMESTRE_2.propositos,
    renderHtml() {
      if (window.KluandMotor && typeof window.KluandMotor.renderModulo === "function") {
        return window.KluandMotor.renderModulo("s2", ESTILO_S2);
      }
      return `<div class="card"><h2>${SEMESTRE_2.titulo}</h2></div>`;
    }
  };
})();

