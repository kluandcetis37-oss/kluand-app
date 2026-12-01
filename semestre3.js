// semestre3.js - Inglés III (DGETI - CETIs 37)
// What We Were, We Share — Propósitos Formativos 1 a 8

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

  window.KluandSemestre3 = {
    titulo: "Semestre 3 · Inglés III — What We Were, We Share",

    propositos: [
      {
        id: "s3_p1",
        num: 1,
        icono: "⏮️",
        titulo: "Propósito 1: Habla sobre rutinas pasadas y recientes en la vida cotidiana",
        descripcion: "Pasado simple (verbos regulares), expresiones de tiempo pasado (yesterday, last week), actividades diarias, y rutinas escolares y del hogar.",
        contenidos: [
          crearContenido({
            id: "s3_p1_c1",
            titulo: "Contenido 1: Pasado Simple (Verbos Regulares)",
            resumenCorto: "Formar y entender el pasado simple con verbos regulares (-ed, -d, -ied) para rutinas pasadas.",
            subcontenidos: [
              "Regla general: verbo base + -ed (walked, cleaned, studied -> -ied)",
              "Verbos terminados en -e: + -d (lived, danced, liked)",
              "Forma igual para todos los pronombres en pasado afirmativo (I, you, he, she, we, they)"
            ],
            explicacion:
              "El 'Simple Past' con verbos regulares se utiliza para hablar de acciones terminadas en un momento del pasado, incluidas rutinas que ya ocurrieron ayer o la semana pasada.\n\n" +
              "• A la mayoría de los verbos regulares se les agrega '-ed' ('walked, washed, cleaned').\n" +
              "• Si el verbo termina en '-e', solo agregas '-d' ('lived, practiced').\n" +
              "• Si termina en consonante + 'y', cambias 'y' por '-ied' ('studied, tidied').\n" +
              "• A diferencia del presente simple, el verbo regular en pasado tiene la misma forma para 'I, you, he, she, we, they'.",
            tablas: [
              {
                titulo: "Formación de Verbos Regulares en Pasado",
                encabezados: ["Regla Ortográfica", "Verbo Base", "Pasado Simple"],
                filas: [
                  ["General (+ -ed)", "walk / clean / wash", "walked / cleaned / washed"],
                  ["Terminado en -e (+ -d)", "practice / live / share", "practiced / lived / shared"],
                  ["Consonante + y (-> -ied)", "study / tidy / try", "studied / tidied / tried"]
                ]
              }
            ],
            ejemplos: [
              { en: "I walked to school yesterday morning.", es: "Caminé a la escuela ayer por la mañana." },
              { en: "She studied for her biology quiz last night.", es: "Ella estudió para su examen corto de biología anoche." },
              { en: "We cleaned the living room on Saturday.", es: "Limpiamos la sala el sábado." },
              { en: "He washed the dishes after dinner yesterday.", es: "Él lavó los platos después de cenar ayer." },
              { en: "They practiced their English dialogue last week.", es: "Ellos practicaron su diálogo de inglés la semana pasada." },
              { en: "I tidied my desk before starting homework.", es: "Ordené mi escritorio antes de empezar la tarea." },
              { en: "She helped her mom in the kitchen yesterday.", es: "Ella ayudó a su mamá en la cocina ayer." },
              { en: "We watched a short documentary in class.", es: "Vimos un breve documental en clase." }
            ],
            ejerciciosBase: [
              { pregunta: "Yesterday I ___ to school because the bus was late.", opciones: ["walked", "walk", "walks"], correcta: 0, porqueError: "La acción ocurrió ayer ('Yesterday'), por lo que usamos pasado regular: 'walked'." },
              { pregunta: "She ___ for two hours last night.", opciones: ["studied", "studyed", "studys"], correcta: 0, porqueError: "'study' cambia consonante + 'y' a '-ied': 'studied'." },
              { pregunta: "We ___ our classroom after the activity.", opciones: ["cleaned", "clean", "cleans"], correcta: 0, porqueError: "Para pasado regular con 'We' agregamos '-ed': 'cleaned'." },
              { pregunta: "He ___ his homework before 6:00 p.m. yesterday.", opciones: ["finished", "finish", "finishes"], correcta: 0, porqueError: "La forma de pasado regular de 'finish' es 'finished'." },
              { pregunta: "They ___ the kitchen together last Sunday.", opciones: ["tidied", "tidyed", "tidys"], correcta: 0, porqueError: "'tidy' termina en consonante + 'y' y forma 'tidied'." }
            ],
            resumenUnidad: "Aplicaste las reglas de los verbos regulares en pasado simple para hablar de rutinas pasadas.",
            puntosClave: [
              "Agrega '-ed' en general, '-d' si termina en '-e', y '-ied' si termina en consonante + 'y'.",
              "El verbo en pasado simple afirmativo no cambia según el pronombre."
            ]
          }),
          crearContenido({
            id: "s3_p1_c2",
            titulo: "Contenido 2: Expresiones de Tiempo Pasado (yesterday, last week)",
            resumenCorto: "Ubicar rutinas o hechos en el tiempo pasado con yesterday, last night, last week y ago.",
            subcontenidos: [
              "yesterday / yesterday morning / yesterday afternoon",
              "last + periodo: last night, last week, last weekend, last month",
              "Expresiones con 'ago': two days ago, a week ago"
            ],
            explicacion:
              "Las expresiones de tiempo pasado indican cuándo ocurrió una acción concluida y ayudan a distinguir el pasado reciente de la rutina habitual.\n\n" +
              "• 'yesterday' se refiere al día anterior ('yesterday morning').\n" +
              "• 'last' acompaña periodos cerrados anteriores ('last night, last week, last weekend').\n" +
              "• Suelen ir al final o al inicio de la oración ('I visited my grandmother last week').",
            tablas: [
              {
                titulo: "Expresiones de Tiempo Pasado",
                encabezados: ["Expresión", "Traducción", "Ejemplo"],
                filas: [
                  ["yesterday", "ayer", "We reviewed notes yesterday afternoon."],
                  ["last night", "anoche", "She finished her project last night."],
                  ["last week / weekend", "la semana / el fin de semana pasado", "They visited family last weekend."]
                ]
              }
            ],
            ejemplos: [
              { en: "I finished my math worksheet yesterday afternoon.", es: "Terminé mi hoja de matemáticas ayer por la tarde." },
              { en: "She studied for her exam last night.", es: "Ella estudió para su examen anoche." },
              { en: "We cleaned our neighborhood park last week.", es: "Limpiamos el parque de nuestro vecindario la semana pasada." },
              { en: "He washed his uniform two days ago.", es: "Él lavó su uniforme hace dos días." },
              { en: "They practiced the presentation last weekend.", es: "Ellos practicaron la presentación el fin de semana pasado." },
              { en: "Yesterday morning I woke up at 6:00 a.m.", es: "Ayer por la mañana me desperté a las 6:00 a.m." },
              { en: "We talked about our school routines last Friday.", es: "Platicamos sobre nuestras rutinas escolares el viernes pasado." },
              { en: "She watered the plants three days ago.", es: "Ella regó las plantas hace tres días." }
            ],
            ejerciciosBase: [
              { pregunta: "Time phrase for the day before today:", opciones: ["yesterday", "tomorrow", "every day"], correcta: 0, porqueError: "'yesterday' significa ayer." },
              { pregunta: "We finished the group task ___ week.", opciones: ["last", "next", "every"], correcta: 0, porqueError: "'last week' significa la semana pasada." },
              { pregunta: "She reviewed her vocabulary ___ night.", opciones: ["last", "tomorrow", "always"], correcta: 0, porqueError: "'last night' significa anoche." },
              { pregunta: "I cleaned my room two days ___.", opciones: ["ago", "last", "yesterday"], correcta: 0, porqueError: "'two days ago' significa hace dos días." },
              { pregunta: "___ morning we had a school assembly.", opciones: ["Yesterday", "Next", "Usually"], correcta: 0, porqueError: "'Yesterday morning' indica ayer por la mañana." }
            ],
            resumenUnidad: "Ubicaste rutinas y actividades pasadas usando yesterday, last week/night y ago.",
            puntosClave: [
              "Usa 'yesterday' para ayer y 'last + periodo' para periodos pasados ('last week').",
              "'ago' se coloca después de la cantidad de tiempo ('two days ago')."
            ]
          }),
          crearContenido({
            id: "s3_p1_c3",
            titulo: "Contenido 3: Actividades Diarias",
            resumenCorto: "Relatar acciones diarias habituales cuando ya ocurrieron en un momento concreto.",
            subcontenidos: [
              "Acciones diarias regularizadas en pasado: walked, cooked, brushed, worked, rested",
              "Contraste entre rutina habitual y acción pasada puntual",
              "Describir cómo transcurrió el día anterior"
            ],
            explicacion:
              "Las mismas actividades diarias que describes en presente simple pueden relatarse en pasado simple cuando cuentas lo que hiciste en un día específico.\n\n" +
              "• Ejemplo: 'I usually walk to school, but yesterday I walked with Luis'.\n" +
              "• Verbos como 'cook, walk, clean, study, listen' pasan a 'cooked, walked, cleaned, studied, listened'.",
            tablas: [
              {
                titulo: "Actividades Diarias en Presente y Pasado",
                encabezados: ["Actividad", "Presente (Rutina)", "Pasado (Ayer)"],
                filas: [
                  ["caminar", "I walk", "I walked"],
                  ["cocinar", "She cooks", "She cooked"],
                  ["escuchar música", "We listen", "We listened"]
                ]
              }
            ],
            ejemplos: [
              { en: "I cooked pasta for lunch yesterday.", es: "Cociné pasta para la comida ayer." },
              { en: "She listened to music while walking home.", es: "Ella escuchó música mientras caminaba a casa." },
              { en: "He worked on his science notes for an hour.", es: "Él trabajó en sus notas de ciencias durante una hora." },
              { en: "We rested in the afternoon after chores.", es: "Descansamos por la tarde después de los quehaceres." },
              { en: "They played basketball in the yard yesterday.", es: "Ellos jugaron baloncesto en el patio ayer." },
              { en: "I brushed my teeth and packed my bag early.", es: "Me cepillé los dientes y preparé mi mochila temprano." },
              { en: "She walked her dog in the late afternoon.", es: "Ella paseó a su perro al final de la tarde." },
              { en: "We shared dinner with our family at 8:00 p.m.", es: "Compartimos la cena con nuestra familia a las 8:00 p.m." }
            ],
            ejerciciosBase: [
              { pregunta: "Yesterday afternoon I ___ dinner for my family.", opciones: ["cooked", "cook", "cooks"], correcta: 0, porqueError: "Con referencia a 'Yesterday afternoon' usamos 'cooked'." },
              { pregunta: "She ___ to a podcast on her way home.", opciones: ["listened", "listen", "listens"], correcta: 0, porqueError: "Pasado regular de 'listen' es 'listened'." },
              { pregunta: "We ___ in the afternoon after finishing school.", opciones: ["rested", "rest", "rests"], correcta: 0, porqueError: "Pasado regular de 'rest' es 'rested'." },
              { pregunta: "He ___ on his assignment last evening.", opciones: ["worked", "work", "works"], correcta: 0, porqueError: "Pasado regular de 'work' es 'worked'." },
              { pregunta: "They ___ to the park after lunch yesterday.", opciones: ["walked", "walk", "walks"], correcta: 0, porqueError: "Pasado regular de 'walk' es 'walked'." }
            ],
            resumenUnidad: "Relataste actividades diarias del pasado empleando verbos regulares correctamente.",
            puntosClave: [
              "Observa las marcas de tiempo para saber si relatas una acción pasada ('yesterday, last night')."
            ]
          }),
          crearContenido({
            id: "s3_p1_c4",
            titulo: "Contenido 4: Rutinas Escolares y del Hogar",
            resumenCorto: "Narrar tareas escolares y quehaceres domésticos realizados recientemente.",
            subcontenidos: [
              "Escuela: studied for a test, completed a worksheet, participated in class, copied notes",
              "Hogar: cleaned the room, washed clothes, mopped the floor, watered plants",
              "Relato coherente de responsabilidades diarias recientes"
            ],
            explicacion:
              "En la escuela y en el hogar cumplimos rutinas constantes; contar cómo las realizaste ayer o esta semana refuerza el uso del pasado simple.\n\n" +
              "• Escuela: 'studied for the quiz, completed the reading, participated in the discussion'.\n" +
              "• Hogar: 'cleaned the bedroom, watered the plants, washed the dishes'.",
            tablas: [
              {
                titulo: "Rutinas Escolares y del Hogar en Pasado",
                encabezados: ["Contexto", "Expresión en Pasado", "Español"],
                filas: [
                  ["Escuela", "studied for the quiz / completed the task", "estudió para el examen corto / completó la tarea"],
                  ["Hogar", "cleaned the room / watered the plants", "limpió el cuarto / regó las plantas"]
                ]
              }
            ],
            ejemplos: [
              { en: "We cleaned our bedroom and watered the plants on Saturday.", es: "Limpiamos nuestra recámara y regamos las plantas el sábado." },
              { en: "She completed her English worksheet before dinner.", es: "Ella completó su hoja de inglés antes de cenar." },
              { en: "He participated actively in the history class yesterday.", es: "Él participó activamente en la clase de historia ayer." },
              { en: "I organized my notebooks and folders last night.", es: "Organicé mis cuadernos y carpetas anoche." },
              { en: "They mopped the kitchen floor after lunch.", es: "Ellos trapearon el piso de la cocina después de comer." },
              { en: "We studied together for the chemistry quiz.", es: "Estudiamos juntos para el examen corto de química." },
              { en: "She folded her clothes and put them away.", es: "Ella dobló su ropa y la guardó." },
              { en: "He checked the homework schedule yesterday evening.", es: "Él revisó el horario de tareas ayer por la tarde-noche." }
            ],
            ejerciciosBase: [
              { pregunta: "Home routine in past: 'We ___ the plants yesterday.'", opciones: ["watered", "water", "waters"], correcta: 0, porqueError: "'watered' es el pasado regular de 'water' (regar)." },
              { pregunta: "School routine in past: 'She ___ her worksheet last night.'", opciones: ["completed", "complete", "completes"], correcta: 0, porqueError: "'completed' es el pasado regular de 'complete'." },
              { pregunta: "Household chore in past: 'He ___ his room on Saturday.'", opciones: ["cleaned", "clean", "cleans"], correcta: 0, porqueError: "'cleaned' es el pasado regular de 'clean'." },
              { pregunta: "Classroom action in past: 'They ___ in the group activity.'", opciones: ["participated", "participate", "participates"], correcta: 0, porqueError: "'participated' es el pasado regular de 'participate'." },
              { pregunta: "Study routine in past: 'I ___ my notes before the quiz.'", opciones: ["reviewed", "review", "reviews"], correcta: 0, porqueError: "'reviewed' es el pasado regular de 'review'." }
            ],
            resumenUnidad: "Expresaste rutinas escolares y del hogar recientes utilizando el pasado simple.",
            puntosClave: [
              "Combina acciones de escuela y hogar con marcas temporales pasadas para dar contexto."
            ]
          })
        ]
      },
      {
        id: "s3_p2",
        num: 2,
        icono: "🌟",
        titulo: "Propósito 2: Comparte experiencias personales recientes",
        descripcion: "Presente perfecto (Have/has + past participle) como introducción para experiencias personales, actividades con amigos, familia o comunidad, y eventos escolares o culturales.",
        contenidos: [
          crearContenido({
            id: "s3_p2_c1",
            titulo: "Contenido 1: Presente Perfecto (Have/has + past participle) - Introducción",
            resumenCorto: "Compartir experiencias personales recientes o de vida con 'have/has + participio pasado'.",
            subcontenidos: [
              "Estructura: I / You / We / They + have ('ve) + participio pasado",
              "Tercera persona: He / She / It + has ('s) + participio pasado",
              "Participios regulares (-ed: visited, played) e irregulares comunes (seen, eaten, done, been)"
            ],
            explicacion:
              "El 'Present Perfect' ('have/has + past participle') se introduce en este propósito para hablar de experiencias personales que conectan el pasado con el presente, sin necesidad de fijar una fecha exacta pasada.\n\n" +
              "• Usa 'have' ('ve) con 'I, you, we, they' ('I have visited the museum').\n" +
              "• Usa 'has' ('s) con 'he, she, it' ('She has joined the school band').\n" +
              "• El participio pasado de verbos regulares termina en '-ed' ('visited, played'), mientras que otros tienen formas irregulares ('seen, eaten, done, been').",
            tablas: [
              {
                titulo: "Estructura del Presente Perfecto",
                encabezados: ["Sujeto", "Auxiliar", "Participio Pasado", "Ejemplo"],
                filas: [
                  ["I / You / We / They", "have ('ve)", "visited / seen / done", "We have visited the art fair."],
                  ["He / She / It", "has ('s)", "joined / eaten / been", "She has joined the school choir."]
                ]
              }
            ],
            ejemplos: [
              { en: "I have visited the cultural center with my friends.", es: "He visitado el centro cultural con mis amigos." },
              { en: "She has participated in the school poetry contest.", es: "Ella ha participado en el concurso escolar de poesía." },
              { en: "We have helped in a community clean-up day.", es: "Hemos ayudado en una jornada de limpieza comunitaria." },
              { en: "He has seen a great traditional dance show.", es: "Él ha visto un gran espectáculo de danza tradicional." },
              { en: "They have organized a book swap for students.", es: "Ellos han organizado un intercambio de libros para estudiantes." },
              { en: "I have tried new local food at the festival.", es: "He probado comida local nueva en el festival." },
              { en: "She has learned a new song with her family.", es: "Ella ha aprendido una canción nueva con su familia." },
              { en: "We have taken photos of our school mural.", es: "Hemos tomado fotos de nuestro mural escolar." }
            ],
            ejerciciosBase: [
              { pregunta: "She ___ joined the school theater club.", opciones: ["has", "have", "is"], correcta: 0, porqueError: "Con 'She' en presente perfecto se usa 'has + participio pasado'." },
              { pregunta: "We ___ visited the community library this month.", opciones: ["have", "has", "are"], correcta: 0, porqueError: "Con 'We' en presente perfecto usamos 'have visited'." },
              { pregunta: "I have ___ the traditional dance festival.", opciones: ["seen", "see", "saw"], correcta: 0, porqueError: "En presente perfecto ('have + participio') se usa el participio pasado 'seen'." },
              { pregunta: "He ___ helped his neighbors with the garden.", opciones: ["has", "have", "am"], correcta: 0, porqueError: "Con 'He' corresponde el auxiliar 'has'." },
              { pregunta: "They have ___ a great cultural project.", opciones: ["done", "do", "did"], correcta: 0, porqueError: "El participio pasado de 'do' es 'done'." }
            ],
            resumenUnidad: "Conociste la estructura de 'have/has + past participle' para compartir experiencias personales.",
            puntosClave: [
              "'have' con I/you/we/they; 'has' con he/she/it.",
              "Acompaña el auxiliar con el participio pasado ('visited, seen, done')."
            ]
          }),
          crearContenido({
            id: "s3_p2_c2",
            titulo: "Contenido 2: Actividades con Amigos, Familia o Comunidad",
            resumenCorto: "Compartir vivencias compartidas con amistades, familia y vecinos usando presente perfecto.",
            subcontenidos: [
              "Con amigos: shared hobbies, played games, explored new places",
              "Con familia: cooked together, visited relatives, celebrated traditions",
              "Con la comunidad: volunteered, planted trees, helped neighbors"
            ],
            explicacion:
              "El lema 'What We Were, We Share' cobra vida cuando compartes experiencias vividas junto a tu familia, amistades o comunidad.\n\n" +
              "• Ejemplo con amigos: 'We have shared great moments at the park'.\n" +
              "• Ejemplo con la comunidad: 'Our group has planted trees in the neighborhood'.",
            tablas: [
              {
                titulo: "Experiencias Compartidas",
                encabezados: ["Entorno", "Experiencia en Presente Perfecto", "Traducción"],
                filas: [
                  ["Amigos", "We have shared fun afternoons.", "Hemos compartido tardes divertidas."],
                  ["Familia", "My family has cooked traditional food.", "Mi familia ha cocinado comida tradicional."],
                  ["Comunidad", "They have helped in the park.", "Ellos han ayudado en el parque."]
                ]
              }
            ],
            ejemplos: [
              { en: "My friends and I have played soccer in the local park.", es: "Mis amigos y yo hemos jugado fútbol en el parque local." },
              { en: "Our family has cooked traditional food together.", es: "Nuestra familia ha cocinado comida tradicional juntos." },
              { en: "Neighbors have planted trees along the avenue.", es: "Los vecinos han plantado árboles a lo largo de la avenida." },
              { en: "We have visited our grandparents on weekends.", es: "Hemos visitado a nuestros abuelos los fines de semana." },
              { en: "She has volunteered at the community food pantry.", es: "Ella ha sido voluntaria en la despensa comunitaria." },
              { en: "They have shared stories about their hometowns.", es: "Ellos han compartido historias sobre sus lugares de origen." },
              { en: "I have spent time with my cousins recently.", es: "He pasado tiempo con mis primos recientemente." },
              { en: "We have supported our classmates in group tasks.", es: "Hemos apoyado a nuestros compañeros en tareas en equipo." }
            ],
            ejerciciosBase: [
              { pregunta: "My friends and I ___ visited the new skate park.", opciones: ["have", "has", "is"], correcta: 0, porqueError: "'My friends and I' equivale a 'we' y lleva 'have visited'." },
              { pregunta: "Our family ___ celebrated traditions together.", opciones: ["has", "have", "are"], correcta: 0, porqueError: "'Our family' en singular lleva 'has'." },
              { pregunta: "Neighbors have ___ trees in the community garden.", opciones: ["planted", "plant", "plants"], correcta: 0, porqueError: "Con 'have' usamos el participio pasado 'planted'." },
              { pregunta: "She has ___ her classmates with their notes.", opciones: ["helped", "help", "helps"], correcta: 0, porqueError: "El participio regular de 'help' es 'helped'." },
              { pregunta: "They have ___ many photos of the trip.", opciones: ["taken", "take", "took"], correcta: 0, porqueError: "El participio pasado de 'take' es 'taken'." }
            ],
            resumenUnidad: "Compartiste experiencias con amigos, familia y comunidad aplicando presente perfecto.",
            puntosClave: [
              "Usa 'have/has + participio' para destacar experiencias vividas en grupo o en familia."
            ]
          }),
          crearContenido({
            id: "s3_p2_c3",
            titulo: "Contenido 3: Eventos Escolares o Culturales",
            resumenCorto: "Hablar de participaciones en ferias, exposiciones, festivales y actividades del CETIs 37.",
            subcontenidos: [
              "Eventos escolares: science fair, sports tournament, civic ceremony, book exhibition",
              "Eventos culturales: music festival, dance showcase, art exhibition, local celebration",
              "Expresar lo que has vivido o hecho en esos eventos"
            ],
            explicacion:
              "Los eventos escolares y culturales son experiencias significativas que puedes relatar en inglés usando 'have/has + participio pasado'.\n\n" +
              "• Ejemplo escolar: 'I have presented a poster at the school science fair'.\n" +
              "• Ejemplo cultural: 'We have watched traditional dances at the cultural festival'.",
            tablas: [
              {
                titulo: "Eventos Escolares y Culturales",
                encabezados: ["Tipo de Evento", "Expresión en Inglés", "Español"],
                filas: [
                  ["Escolar", "science fair / sports day", "feria de ciencias / jornada deportiva"],
                  ["Cultural", "cultural festival / art exhibition", "festival cultural / exposición de arte"]
                ]
              }
            ],
            ejemplos: [
              { en: "I have presented a project at the school science fair.", es: "He presentado un proyecto en la feria de ciencias escolar." },
              { en: "We have attended the cultural festival in town.", es: "Hemos asistido al festival cultural en el pueblo/ciudad." },
              { en: "She has sung at the student talent show.", es: "Ella ha cantado en el espectáculo de talentos estudiantil." },
              { en: "He has visited the local art exhibition.", es: "Él ha visitado la exposición de arte local." },
              { en: "They have participated in the civic ceremony.", es: "Ellos han participado en la ceremonia cívica." },
              { en: "We have enjoyed traditional music at the fair.", es: "Hemos disfrutado música tradicional en la feria." },
              { en: "She has taken part in the school reading day.", es: "Ella ha participado en la jornada escolar de lectura." },
              { en: "I have learned about local history at the event.", es: "He aprendido sobre historia local en el evento." }
            ],
            ejerciciosBase: [
              { pregunta: "I have ___ a poster at the science fair.", opciones: ["presented", "present", "presents"], correcta: 0, porqueError: "Con 'I have' se usa el participio pasado 'presented'." },
              { pregunta: "Event celebrating music, art, or local heritage:", opciones: ["cultural festival", "math test", "bus stop"], correcta: 0, porqueError: "'cultural festival' es un festival cultural." },
              { pregunta: "We have ___ the art exhibition together.", opciones: ["visited", "visit", "visits"], correcta: 0, porqueError: "'We have visited' es la forma correcta en presente perfecto." },
              { pregunta: "She ___ participated in the school cultural day.", opciones: ["has", "have", "are"], correcta: 0, porqueError: "Con 'She' usamos 'has participated'." },
              { pregunta: "They have ___ traditional dances at the event.", opciones: ["watched", "watch", "watches"], correcta: 0, porqueError: "El participio regular de 'watch' es 'watched'." }
            ],
            resumenUnidad: "Relataste experiencias en eventos escolares y culturales con presente perfecto.",
            puntosClave: [
              "Combina 'have/has + participio' con nombres de eventos escolares o culturales."
            ]
          })
        ]
      },
      {
        id: "s3_p3",
        num: 3,
        icono: "🌲",
        titulo: "Propósito 3: Describe lugares conocidos y actividades que se pueden realizar ahí",
        descripcion: "There is/are (revisión), can para expresar posibilidad (afirmativa y negativa), preposiciones de lugar (between, next to, in front of, behind), lugares públicos y naturales, y actividades recreativas.",
        contenidos: [
          crearContenido({
            id: "s3_p3_c1",
            titulo: "Contenido 1: There Is / There Are (Revisión)",
            resumenCorto: "Describir qué lugares o elementos existen en espacios conocidos en singular y plural.",
            subcontenidos: [
              "There is ('s) + sustantivo singular",
              "There are + sustantivo plural",
              "Formas negativas e interrogativas para describir un lugar"
            ],
            explicacion:
              "En este propósito revisamos 'there is' y 'there are' para describir qué hay en un lugar público o natural conocido.\n\n" +
              "• 'There is a peaceful river near the forest' (singular).\n" +
              "• 'There are shaded benches and trails in the park' (plural).",
            tablas: [
              {
                titulo: "There Is / There Are en Lugares",
                encabezados: ["Forma", "Número", "Ejemplo"],
                filas: [
                  ["There is / isn't", "Singular", "There is a small bridge over the river."],
                  ["There are / aren't", "Plural", "There are tall trees in the forest."]
                ]
              }
            ],
            ejemplos: [
              { en: "There is a peaceful river near the edge of the forest.", es: "Hay un río tranquilo cerca del borde del bosque." },
              { en: "There are shaded benches and walking paths in the park.", es: "Hay bancas con sombra y senderos para caminar en el parque." },
              { en: "There is a town square in front of city hall.", es: "Hay una plaza municipal frente al ayuntamiento." },
              { en: "There are many birds near the river in the morning.", es: "Hay muchas aves cerca del río por la mañana." },
              { en: "Is there a picnic area near the lake?", es: "¿Hay un área de picnic cerca del lago?" },
              { en: "There aren't big shopping malls inside the forest.", es: "No hay grandes centros comerciales dentro del bosque." },
              { en: "There is a public fountain in the plaza.", es: "Hay una fuente pública en la plaza." },
              { en: "There are clean trails for hiking.", es: "Hay senderos limpios para caminar." }
            ],
            ejerciciosBase: [
              { pregunta: "___ a small bridge over the river.", opciones: ["There is", "There are", "Are there"], correcta: 0, porqueError: "'a small bridge' es singular y lleva 'There is'." },
              { pregunta: "___ tall trees and green trails in the forest.", opciones: ["There are", "There is", "Is there"], correcta: 0, porqueError: "'tall trees and green trails' es plural: 'There are'." },
              { pregunta: "___ a public garden near city hall?", opciones: ["Is there", "Are there", "There is"], correcta: 0, porqueError: "La pregunta singular con 'a public garden' empieza con 'Is there'." },
              { pregunta: "There ___ any factories inside the nature reserve.", opciones: ["aren't", "isn't", "is"], correcta: 0, porqueError: "'any factories' es plural en negativo: 'aren't'." },
              { pregunta: "There ___ a nice viewpoint at the top of the hill.", opciones: ["is", "are", "aren't"], correcta: 0, porqueError: "'a nice viewpoint' es singular y lleva 'is'." }
            ],
            resumenUnidad: "Repasaste there is y there are para describir la presencia de elementos en lugares conocidos.",
            puntosClave: [
              "'There is' para singular; 'There are' para plural."
            ]
          }),
          crearContenido({
            id: "s3_p3_c2",
            titulo: "Contenido 2: Can para Expresar Posibilidad (Afirmativa y Negativa)",
            resumenCorto: "Decir qué actividades son posibles o no son posibles de realizar en un lugar con can y can't.",
            subcontenidos: [
              "Posibilidad afirmativa: You / We / People can + verbo base",
              "Imposibilidad o restricción: You / We can't + verbo base",
              "Enfoque en lo que se puede hacer en un espacio público o natural"
            ],
            explicacion:
              "Aquí usamos 'can' y 'can't' para expresar posibilidad: qué actividades se pueden hacer en un lugar y cuáles no.\n\n" +
              "• Afirmativa: 'You can ride a bike and have a picnic in the park'.\n" +
              "• Negativa: 'You can't swim in fast river currents or light fires in dry woods'.",
            tablas: [
              {
                titulo: "Can / Can't para Posibilidad en Lugares",
                encabezados: ["Sentido", "Estructura", "Ejemplo"],
                filas: [
                  ["Es posible", "can + verbo base", "You can walk along the river trail."],
                  ["No es posible / permitido", "can't + verbo base", "You can't camp near the river bank."]
                ]
              }
            ],
            ejemplos: [
              { en: "You can ride a bike and have a picnic in the park.", es: "Puedes andar en bicicleta y hacer un picnic en el parque." },
              { en: "Visitors can walk along the river path on weekends.", es: "Los visitantes pueden caminar por el sendero del río los fines de semana." },
              { en: "You can't light campfires in the dry forest.", es: "No puedes encender fogatas en el bosque seco." },
              { en: "People can take photos of the landscape.", es: "Las personas pueden tomar fotos del paisaje." },
              { en: "You can't drive cars on the pedestrian trail.", es: "No puedes conducir autos en el sendero peatonal." },
              { en: "We can sit under the trees and read.", es: "Podemos sentarnos bajo los árboles y leer." },
              { en: "You can't leave trash in natural areas.", es: "No puedes dejar basura en áreas naturales." },
              { en: "Students can gather in the civic plaza for events.", es: "Los estudiantes pueden reunirse en la plaza cívica para eventos." }
            ],
            ejerciciosBase: [
              { pregunta: "In the park, people ___ walk, jog, and relax.", opciones: ["can", "can't to", "are can"], correcta: 0, porqueError: "'can' expresa posibilidad: 'people can walk...'." },
              { pregunta: "In dry woods, visitors ___ light fires.", opciones: ["can't", "can't to", "aren't"], correcta: 0, porqueError: "'can't' indica que no es posible o está prohibido encender fuego." },
              { pregunta: "You ___ take nice photos by the river.", opciones: ["can", "cans", "can to"], correcta: 0, porqueError: "'can' va seguido del verbo base 'take'." },
              { pregunta: "You ___ ride bicycles on the designated bike path.", opciones: ["can", "can't to", "are"], correcta: 0, porqueError: "Indica posibilidad en el sendero designado: 'can ride'." },
              { pregunta: "You ___ swim where the water is too deep or unsafe.", opciones: ["can't", "can't to", "don't can"], correcta: 0, porqueError: "'can't' expresa imposibilidad o precaución." }
            ],
            resumenUnidad: "Expresaste lo que es posible y no es posible hacer en lugares públicos y naturales con can y can't.",
            puntosClave: [
              "'can + verbo base' indica posibilidad; 'can't + verbo base' indica imposibilidad o restricción."
            ]
          }),
          crearContenido({
            id: "s3_p3_c3",
            titulo: "Contenido 3: Preposiciones de Lugar (between, next to, in front of, behind)",
            resumenCorto: "Situar un lugar con precisión respecto a otros con between, next to, in front of y behind.",
            subcontenidos: [
              "between: en medio de dos lugares (between A and B)",
              "next to: junto a / al lado de",
              "in front of: frente a / delante de",
              "behind: detrás de / atrás de"
            ],
            explicacion:
              "Las preposiciones de lugar describen dónde se ubica un sitio en relación con otros puntos de referencia.\n\n" +
              "• 'between': 'The park is between the school and the river'.\n" +
              "• 'next to': 'The library is next to city hall'.\n" +
              "• 'in front of': 'The garden is in front of the civic building'.\n" +
              "• 'behind': 'There are trees behind the park'.",
            tablas: [
              {
                titulo: "Preposiciones de Lugar Clave",
                encabezados: ["Preposición", "Significado", "Ejemplo"],
                filas: [
                  ["between", "entre (dos)", "The café is between the bank and the park."],
                  ["next to", "junto a", "The museum is next to city hall."],
                  ["in front of", "frente a", "There is a plaza in front of the hall."],
                  ["behind", "detrás de", "The forest trail is behind the school."]
                ]
              }
            ],
            ejemplos: [
              { en: "The park is between the school and the river.", es: "El parque está entre la escuela y el río." },
              { en: "There are tall trees behind the civic center.", es: "Hay árboles altos detrás del centro cívico." },
              { en: "The museum is next to city hall.", es: "El museo está junto al ayuntamiento." },
              { en: "A small plaza is in front of the cultural house.", es: "Una pequeña plaza está frente a la casa de cultura." },
              { en: "The bike path is behind the sports field.", es: "El sendero para bicicletas está detrás de la cancha deportiva." },
              { en: "The fountain is between the two walkways.", es: "La fuente está entre los dos andadores." },
              { en: "The picnic tables are next to the river.", es: "Las mesas de picnic están junto al río." },
              { en: "The bus stop is right in front of the park gate.", es: "La parada de autobús está justo frente a la entrada del parque." }
            ],
            ejerciciosBase: [
              { pregunta: "The park is ___ the school and the river.", opciones: ["between", "behind", "next"], correcta: 0, porqueError: "'between' se usa cuando algo está entre dos lugares ('the school and the river')." },
              { pregunta: "The forest trail is ___ the old building (at the back).", opciones: ["behind", "between", "in front"], correcta: 0, porqueError: "'behind' significa detrás de." },
              { pregunta: "The garden is ___ city hall (facing its front).", opciones: ["in front of", "behind", "between"], correcta: 0, porqueError: "'in front of' significa frente a." },
              { pregunta: "The café is ___ the library (right beside it).", opciones: ["next to", "between", "behind"], correcta: 0, porqueError: "'next to' significa junto a / al lado de." },
              { pregunta: "The bench is ___ the tree and the flowerbed.", opciones: ["between", "behind", "next to"], correcta: 0, porqueError: "Al estar entre dos elementos se usa 'between'." }
            ],
            resumenUnidad: "Ubicaste lugares conocidos usando between, next to, in front of y behind.",
            puntosClave: [
              "'between' para dos elementos; 'next to' para junto a; 'in front of' para frente a; 'behind' para detrás de."
            ]
          }),
          crearContenido({
            id: "s3_p3_c4",
            titulo: "Contenido 4: Lugares Públicos y Naturales (city hall, forest, river, etc.)",
            resumenCorto: "Vocabulario de espacios cívicos, públicos y entornos naturales de la comunidad.",
            subcontenidos: [
              "Lugares públicos y cívicos: city hall, public park, plaza, library, museum, sports field",
              "Lugares naturales: forest, river, lake, hill, mountain, trail",
              "Describir la identidad y el entorno del lugar"
            ],
            explicacion:
              "Conocer los nombres de lugares públicos y naturales te ayuda a describir tu municipio o comunidad y las experiencias que ofrecen.\n\n" +
              "• Públicos/cívicos: 'city hall' (ayuntamiento / presidencia municipal), 'plaza', 'park', 'library'.\n" +
              "• Naturales: 'forest' (bosque), 'river' (río), 'lake' (lago), 'hill' (cerro / colina).",
            tablas: [
              {
                titulo: "Lugares Públicos y Naturales",
                encabezados: ["Categoría", "Inglés", "Español"],
                filas: [
                  ["Público / Cívico", "city hall, park, plaza, library", "ayuntamiento, parque, plaza, biblioteca"],
                  ["Natural", "forest, river, lake, hill", "bosque, río, lago, cerro / colina"]
                ]
              }
            ],
            ejemplos: [
              { en: "City hall is in the center of our community.", es: "El ayuntamiento está en el centro de nuestra comunidad." },
              { en: "We walk along the river in the late afternoon.", es: "Caminamos a lo largo del río al final de la tarde." },
              { en: "The pine forest is cool and quiet on Sundays.", es: "El bosque de pinos es fresco y tranquilo los domingos." },
              { en: "Families gather in the main plaza for cultural events.", es: "Las familias se reúnen en la plaza principal para eventos culturales." },
              { en: "There is a scenic view from the top of the hill.", es: "Hay una vista panorámica desde la cima del cerro." },
              { en: "Children play near the calm lake.", es: "Los niños juegan cerca del lago tranquilo." },
              { en: "The public library is open to everyone in the neighborhood.", es: "La biblioteca pública está abierta a todos en el vecindario." },
              { en: "The nature trail connects the park with the forest.", es: "El sendero natural conecta el parque con el bosque." }
            ],
            ejerciciosBase: [
              { pregunta: "Local government building in a city or town:", opciones: ["city hall", "forest", "river"], correcta: 0, porqueError: "'city hall' es el ayuntamiento o edificio de gobierno municipal." },
              { pregunta: "Natural area with many trees:", opciones: ["forest", "city hall", "plaza"], correcta: 0, porqueError: "'forest' significa bosque." },
              { pregunta: "Natural flowing body of water:", opciones: ["river", "library", "city hall"], correcta: 0, porqueError: "'river' significa río." },
              { pregunta: "Elevated natural land smaller than a high mountain:", opciones: ["hill", "river", "library"], correcta: 0, porqueError: "'hill' es cerro o colina." },
              { pregunta: "Open public square in a town or city:", opciones: ["plaza", "forest", "river"], correcta: 0, porqueError: "'plaza' es la plaza pública." }
            ],
            resumenUnidad: "Identificaste lugares públicos y naturales como city hall, forest y river.",
            puntosClave: [
              "Distingue espacios cívicos/públicos ('city hall, plaza, park') de espacios naturales ('forest, river, lake, hill')."
            ]
          }),
          crearContenido({
            id: "s3_p3_c5",
            titulo: "Contenido 5: Actividades Recreativas",
            resumenCorto: "Expresar pasatiempos y actividades al aire libre o en espacios públicos.",
            subcontenidos: [
              "Aire libre y naturaleza: go hiking, have a picnic, take photos, birdwatching, ride a bike",
              "Espacios públicos y recreativos: play basketball, walk with friends, sit in the shade, read outdoors",
              "Conectar lugar + posibilidad ('can') + actividad recreativa"
            ],
            explicacion:
              "Las actividades recreativas son las acciones de descanso, convivencia y deporte que puedes realizar en parques, plazas, ríos o bosques.\n\n" +
              "• Ejemplos: 'go hiking' (hacer senderismo/caminata), 'have a picnic' (hacer un picnic), 'take photos', 'ride a bike', 'play sports'.",
            tablas: [
              {
                titulo: "Actividades Recreativas Comunes",
                encabezados: ["Expresión", "Traducción", "Lugar Ideal"],
                filas: [
                  ["have a picnic", "hacer un picnic", "park / green area"],
                  ["go hiking", "hacer caminata / senderismo", "forest / hill trail"],
                  ["take photos", "tomar fotos", "river / plaza / viewpoint"]
                ]
              }
            ],
            ejemplos: [
              { en: "You can have a picnic under the trees in the park.", es: "Puedes hacer un picnic bajo los árboles en el parque." },
              { en: "We can go hiking on the forest trail on Saturday.", es: "Podemos ir a caminar por el sendero del bosque el sábado." },
              { en: "Visitors can take photos of the river view.", es: "Los visitantes pueden tomar fotos de la vista del río." },
              { en: "Friends can play basketball at the public court.", es: "Los amigos pueden jugar baloncesto en la cancha pública." },
              { en: "You can read a book on a bench in the plaza.", es: "Puedes leer un libro en una banca en la plaza." },
              { en: "People can ride bicycles along the river path.", es: "Las personas pueden andar en bicicleta por el sendero del río." },
              { en: "You can't leave trash after having a picnic.", es: "No puedes dejar basura después de hacer un picnic." },
              { en: "We can relax and enjoy fresh air in the park.", es: "Podemos relajarnos y disfrutar del aire fresco en el parque." }
            ],
            ejerciciosBase: [
              { pregunta: "Outdoor meal on a blanket in a park:", opciones: ["have a picnic", "take a quiz", "pay a bill"], correcta: 0, porqueError: "'have a picnic' es hacer un picnic." },
              { pregunta: "Walking on trails in nature or hills:", opciones: ["go hiking", "go shopping", "go to bed"], correcta: 0, porqueError: "'go hiking' es hacer caminata o senderismo." },
              { pregunta: "Capturing images with a camera or phone:", opciones: ["take photos", "wash dishes", "sweep floors"], correcta: 0, porqueError: "'take photos' significa tomar fotos." },
              { pregunta: "You can ___ a bike along the park path.", opciones: ["ride", "cook", "spell"], correcta: 0, porqueError: "'ride a bike' es andar en bicicleta." },
              { pregunta: "Activity of playing a team sport outdoors:", opciones: ["play basketball", "read a map", "buy a ticket"], correcta: 0, porqueError: "'play basketball' es una actividad recreativa deportiva." }
            ],
            resumenUnidad: "Describiste actividades recreativas en lugares públicos y naturales usando can y can't.",
            puntosClave: [
              "Combina 'can + actividad recreativa' para mostrar lo que ofrece un lugar de tu comunidad."
            ]
          })
        ]
      },
      {
        id: "s3_p4",
        num: 4,
        icono: "⭐",
        titulo: "Propósito 4: Habla sobre hábitos, frecuencia y preferencias en la vida cotidiana",
        descripcion: "Adverbios de frecuencia (revisión y expansión: often, sometimes, rarely), comparativos y superlativos, uso de like + noun / verb-ing, y comida, música, deportes y uso del tiempo libre.",
        contenidos: [
          crearContenido({
            id: "s3_p4_c1",
            titulo: "Contenido 1: Adverbios de Frecuencia (Revisión y Expansión: often, sometimes, rarely)",
            resumenCorto: "Ampliar los adverbios de frecuencia (always, usually, often, sometimes, rarely, never) en hábitos diarios.",
            subcontenidos: [
              "Escala ampliada: always -> usually -> often -> sometimes -> rarely -> never",
              "Posicionamiento antes del verbo principal o después de 'to be'",
              "Expresar hábitos de comida, música, deportes y tiempo libre"
            ],
            explicacion:
              "Ampliamos el repertorio de adverbios de frecuencia para matizar tus hábitos con mayor precisión.\n\n" +
              "• 'often' significa a menudo / frecuentemente.\n" +
              "• 'sometimes' significa a veces.\n" +
              "• 'rarely' significa rara vez / casi nunca.\n" +
              "• Recuerda: van antes del verbo principal ('I rarely eat fast food') y después de 'am, is, are' ('He is often at the gym').",
            tablas: [
              {
                titulo: "Escala de Frecuencia Ampliada",
                encabezados: ["Adverbio", "Significado", "Ejemplo"],
                filas: [
                  ["often", "a menudo / frecuentemente", "I often listen to music while studying."],
                  ["sometimes", "a veces", "She sometimes plays volleyball after class."],
                  ["rarely", "rara vez / casi nunca", "We rarely watch TV on weekdays."]
                ]
              }
            ],
            ejemplos: [
              { en: "I often listen to music while doing my homework.", es: "A menudo escucho música mientras hago mi tarea." },
              { en: "She sometimes plays volleyball after school.", es: "Ella a veces juega voleibol después de la escuela." },
              { en: "We rarely eat fast food on school days.", es: "Rara vez comemos comida rápida en días de escuela." },
              { en: "He is often at the community sports court.", es: "Él está a menudo en la cancha deportiva comunitaria." },
              { en: "They rarely miss their Saturday music practice.", es: "Ellos rara vez faltan a su práctica de música del sábado." },
              { en: "I sometimes go for a run in the morning.", es: "A veces salgo a correr por la mañana." },
              { en: "She is rarely late for her morning classes.", es: "Ella rara vez llega tarde a sus clases de la mañana." },
              { en: "We often share snacks with our teammates.", es: "A menudo compartimos botanas con nuestros compañeros de equipo." }
            ],
            ejerciciosBase: [
              { pregunta: "I ___ listen to music while studying (frequently).", opciones: ["often", "rarely", "never"], correcta: 0, porqueError: "'often' expresa alta frecuencia ('a menudo')." },
              { pregunta: "We ___ eat fast food (almost never).", opciones: ["rarely", "often", "always"], correcta: 0, porqueError: "'rarely' significa rara vez / casi nunca." },
              { pregunta: "He is ___ at the sports field in the afternoon.", opciones: ["often", "often is", "is often"], correcta: 2, porqueError: "Con el verbo 'to be' ('is'), el adverbio va después: 'is often'." },
              { pregunta: "She ___ plays board games on rainy days.", opciones: ["sometimes", "rarely is", "often are"], correcta: 0, porqueError: "'sometimes' se coloca antes del verbo principal 'plays'." },
              { pregunta: "They ___ go to concerts because tickets are expensive.", opciones: ["rarely", "always", "usually"], correcta: 0, porqueError: "'rarely' encaja cuando algo ocurre pocas veces." }
            ],
            resumenUnidad: "Ampliaste tu manejo de adverbios de frecuencia con often, sometimes y rarely.",
            puntosClave: [
              "'often' = a menudo; 'sometimes' = a veces; 'rarely' = rara vez."
            ]
          }),
          crearContenido({
            id: "s3_p4_c2",
            titulo: "Contenido 2: Comparativos y Superlativos",
            resumenCorto: "Comparar dos elementos (comparativo + than) o destacar uno entre un grupo (el/la más + superlativo).",
            subcontenidos: [
              "Comparativo: adjetivo + -er / more + adjetivo + than",
              "Superlativo: the + adjetivo + -est / the most + adjetivo",
              "Irregulares: good -> better / the best; bad -> worse / the worst"
            ],
            explicacion:
              "Mientras el comparativo contrasta dos opciones ('A is faster than B'), el superlativo señala el grado máximo dentro de un grupo ('A is the fastest').\n\n" +
              "• Cortos: 'fast -> faster than -> the fastest'; 'big -> bigger than -> the biggest'; 'easy -> easier than -> the easiest'.\n" +
              "• Largos: 'popular -> more popular than -> the most popular'.\n" +
              "• Irregulares: 'good -> better than -> the best'; 'bad -> worse than -> the worst'.",
            tablas: [
              {
                titulo: "Comparativo vs. Superlativo",
                encabezados: ["Adjetivo Base", "Comparativo", "Superlativo"],
                filas: [
                  ["fast / big", "faster than / bigger than", "the fastest / the biggest"],
                  ["easy", "easier than", "the easiest"],
                  ["popular / interesting", "more popular than", "the most popular / the most interesting"],
                  ["good / bad", "better than / worse than", "the best / the worst"]
                ]
              }
            ],
            ejemplos: [
              { en: "Rock is louder than acoustic music in small rooms.", es: "El rock es más fuerte/ruidoso que la música acústica en salas pequeñas." },
              { en: "Soccer is the most popular sport in our school.", es: "El fútbol es el deporte más popular en nuestra escuela." },
              { en: "Fruit is healthier than candy for daily snacks.", es: "La fruta es más sana que los dulces para colaciones diarias." },
              { en: "That song is the best track on the album.", es: "Esa canción es la mejor pista del álbum." },
              { en: "Running is easier than swimming for me.", es: "Correr es más fácil que nadar para mí." },
              { en: "Saturday is the busiest day at the park.", es: "El sábado es el día más concurrido en el parque." },
              { en: "Homemade soup is better than canned soup.", es: "La sopa casera es mejor que la sopa enlatada." },
              { en: "This is the most exciting match of the tournament.", es: "Este es el partido más emocionante del torneo." }
            ],
            ejerciciosBase: [
              { pregunta: "Soccer is ___ sport in our school.", opciones: ["the most popular", "more popular than", "most popular"], correcta: 0, porqueError: "Para destacar el más popular de todo el grupo usamos 'the most popular'." },
              { pregunta: "Running is ___ than swimming for me.", opciones: ["easier", "easiest", "the easiest"], correcta: 0, porqueError: "Al comparar dos actividades ('Running' vs 'swimming') usamos comparativo 'easier than'." },
              { pregunta: "This is ___ song on the playlist.", opciones: ["the best", "better than", "best"], correcta: 0, porqueError: "El superlativo irregular de 'good' es 'the best'." },
              { pregunta: "Saturday is ___ day at the sports center.", opciones: ["the busiest", "busier than", "busy"], correcta: 0, porqueError: "Para el día de mayor actividad dentro de la semana usamos 'the busiest'." },
              { pregunta: "Fruit is ___ than soda.", opciones: ["healthier", "the healthiest", "more healthy"], correcta: 0, porqueError: "'healthy' compara dos opciones con 'healthier than'." }
            ],
            resumenUnidad: "Diferenciaste y aplicaste comparativos y superlativos para hablar de gustos y preferencias.",
            puntosClave: [
              "Comparativo: dos elementos ('-er / more ... than').",
              "Superlativo: uno sobre el grupo ('the ...-est / the most ...')."
            ]
          }),
          crearContenido({
            id: "s3_p4_c3",
            titulo: "Contenido 3: Uso de Like + Noun / Verb-ing",
            resumenCorto: "Expresar gustos y preferencias con 'like + sustantivo' o 'like + verbo-ing'.",
            subcontenidos: [
              "Like + sustantivo: I like music / She likes fruit",
              "Like + verbo-ing: He likes playing football / We like listening to podcasts",
              "Negativa y pregunta: don't/doesn't like + sustantivo o verb-ing"
            ],
            explicacion:
              "Cuando expresas gustos con el verbo 'like', puedes acompañarlo de un sustantivo o de un verbo terminado en '-ing' para nombrar la actividad.\n\n" +
              "• Sustantivo: 'I like music', 'She likes tacos'.\n" +
              "• Verbo-ing: 'He likes playing football', 'We like listening to music'.\n" +
              "• Negativa: 'They don't like studying at night', 'He doesn't like running in the rain'.",
            tablas: [
              {
                titulo: "Patrones con Like",
                encabezados: ["Estructura", "Afirmativa", "Negativa"],
                filas: [
                  ["like + sustantivo", "I like music.", "She doesn't like spicy food."],
                  ["like + verb-ing", "He likes playing football.", "They don't like studying at night."]
                ]
              }
            ],
            ejemplos: [
              { en: "I like music and I often listen to it after class.", es: "Me gusta la música y a menudo la escucho después de clase." },
              { en: "He likes playing football with his friends on Saturdays.", es: "A él le gusta jugar fútbol con sus amigos los sábados." },
              { en: "They don't like studying at night.", es: "A ellos no les gusta estudiar por la noche." },
              { en: "She likes drawing and painting in her free time.", es: "A ella le gusta dibujar y pintar en su tiempo libre." },
              { en: "We like eating fresh fruit after exercise.", es: "Nos gusta comer fruta fresca después del ejercicio." },
              { en: "He doesn't like waking up early on Sundays.", es: "A él no le gusta despertarse temprano los domingos." },
              { en: "Do you like playing board games with your family?", es: "¿Te gusta jugar juegos de mesa con tu familia?" },
              { en: "I like indie and pop songs.", es: "Me gustan las canciones indie y pop." }
            ],
            ejerciciosBase: [
              { pregunta: "He likes ___ football in the afternoon.", opciones: ["playing", "play", "plays"], correcta: 0, porqueError: "Después de 'likes' para expresar la actividad usamos la forma '-ing': 'playing'." },
              { pregunta: "They don't like ___ at night.", opciones: ["studying", "study", "studies"], correcta: 0, porqueError: "Tras 'like' en 'don't like' usamos 'studying'." },
              { pregunta: "I like ___ music when I walk.", opciones: ["listening to", "listen to", "listens to"], correcta: 0, porqueError: "Con 'like' usamos 'listening to music'." },
              { pregunta: "She ___ like waking up early on weekends.", opciones: ["doesn't", "don't", "isn't"], correcta: 0, porqueError: "Con 'She' en negativo usamos 'doesn't like'." },
              { pregunta: "We like ___ new healthy recipes.", opciones: ["trying", "try", "tries"], correcta: 0, porqueError: "Tras 'like' usamos 'trying'." }
            ],
            resumenUnidad: "Expresaste gustos y preferencias con 'like + sustantivo' y 'like + verb-ing' en afirmativo y negativo.",
            puntosClave: [
              "'like + sustantivo' ('I like music') o 'like + verb-ing' ('He likes playing football')."
            ]
          }),
          crearContenido({
            id: "s3_p4_c4",
            titulo: "Contenido 4: Comida, Música, Deportes y Uso del Tiempo Libre",
            resumenCorto: "Integrar vocabulario de comida, música, deportes y tiempo libre al hablar de hábitos y preferencias.",
            subcontenidos: [
              "Comida: balanced meals, snacks, fruit, pasta, tacos, soup",
              "Música: pop, rock, folk music, acoustic songs, playlists",
              "Deportes y tiempo libre: football/soccer, basketball, volleyball, running, reading, gaming"
            ],
            explicacion:
              "Hablar de tus hábitos diarios implica combinar lo que comes, la música que escuchas, los deportes que practicas y cómo aprovechas tu tiempo libre.\n\n" +
              "• Ejemplo: 'I often listen to acoustic music, play basketball on Fridays, and eat fruit after practice'.",
            tablas: [
              {
                titulo: "Ámbitos de Hábitos y Preferencias",
                encabezados: ["Ámbito", "Vocabulario Clave", "Ejemplo"],
                filas: [
                  ["Comida", "fruit, snacks, soup, pasta", "I rarely eat snacks before dinner."],
                  ["Música", "pop, rock, acoustic music", "She often listens to acoustic music."],
                  ["Deportes / Ocio", "football, basketball, running", "He likes playing football on weekends."]
                ]
              }
            ],
            ejemplos: [
              { en: "She often listens to acoustic music while relaxing.", es: "Ella a menudo escucha música acústica mientras se relaja." },
              { en: "He likes playing football with his neighbors.", es: "A él le gusta jugar fútbol con sus vecinos." },
              { en: "We sometimes play basketball after school.", es: "A veces jugamos baloncesto después de la escuela." },
              { en: "I rarely drink sweet soda during the week.", es: "Rara vez tomo refresco dulce entre semana." },
              { en: "They like listening to rock and pop music.", es: "A ellos les gusta escuchar música rock y pop." },
              { en: "Fresh fruit is my favorite snack after running.", es: "La fruta fresca es mi colación favorita después de correr." },
              { en: "In my free time, I like reading and riding my bike.", es: "En mi tiempo libre me gusta leer y andar en bicicleta." },
              { en: "We enjoy healthy meals and team sports.", es: "Disfrutamos comidas saludables y deportes en equipo." }
            ],
            ejerciciosBase: [
              { pregunta: "Category that includes football, basketball, and running:", opciones: ["sports", "recipes", "schedules"], correcta: 0, porqueError: "Fútbol, baloncesto y correr pertenecen a 'sports' (deportes)." },
              { pregunta: "Category that includes pop, rock, and acoustic songs:", opciones: ["music", "groceries", "directions"], correcta: 0, porqueError: "Pop, rock y canciones acústicas pertenecen a 'music' (música)." },
              { pregunta: "Small amount of food eaten between meals:", opciones: ["snack", "playlist", "stadium"], correcta: 0, porqueError: "'snack' es una colación o botana." },
              { pregunta: "Time you have available after school or work:", opciones: ["free time", "homework", "exam time"], correcta: 0, porqueError: "'free time' es el tiempo libre." },
              { pregunta: "Healthy food group with apples, bananas, and oranges:", opciones: ["fruit", "music", "sports"], correcta: 0, porqueError: "Manzanas, plátanos y naranjas forman parte de 'fruit' (fruta)." }
            ],
            resumenUnidad: "Articulaste hábitos y preferencias sobre comida, música, deportes y tiempo libre.",
            puntosClave: [
              "Combina adverbios de frecuencia ('often, sometimes, rarely') con 'like + sustantivo/verb-ing'."
            ]
          })
        ]
      },
      {
        id: "s3_p5",
        num: 5,
        icono: "⚖️",
        titulo: "Propósito 5: Habla sobre responsabilidades y normas en la casa, la escuela o la comunidad",
        descripcion: "Must / mustn't, have to / don't have to, reglas del aula (más complejas), tareas del hogar, y convivencia comunitaria.",
        contenidos: [
          crearContenido({
            id: "s3_p5_c1",
            titulo: "Contenido 1: Must / Mustn't",
            resumenCorto: "Expresar obligaciones firmes o reglas de seguridad y prohibición con must y mustn't.",
            subcontenidos: [
              "Obligación o regla fuerte: must + verbo base",
              "Prohibición estricta: mustn't (must not) + verbo base",
              "Invariable para todos los sujetos y sin 'to' antes del verbo"
            ],
            explicacion:
              "Usamos 'must' para expresar obligaciones importantes, reglas formales o medidas necesarias, y 'mustn't' para prohibiciones estrictas.\n\n" +
              "• 'Students must follow safety rules in the lab'.\n" +
              "• 'You mustn't throw trash in the river or streets'.\n" +
              "• No lleva '-s' en tercera persona ni 'to' antes del verbo ('must follow', no 'must to follow').",
            tablas: [
              {
                titulo: "Must y Mustn't",
                encabezados: ["Forma", "Sentido", "Ejemplo"],
                filas: [
                  ["must + verbo base", "Regla / Obligación firme", "We must respect everyone in class."],
                  ["mustn't + verbo base", "Prohibición / No hacer", "You mustn't litter in the park."]
                ]
              }
            ],
            ejemplos: [
              { en: "We must respect everyone's opinion during class debates.", es: "Debemos respetar la opinión de todos durante los debates en clase." },
              { en: "You mustn't throw trash in the community park.", es: "No debes tirar basura en el parque comunitario." },
              { en: "Students must wear safety goggles in the lab.", es: "Los estudiantes deben usar lentes de seguridad en el laboratorio." },
              { en: "You mustn't copy other students' work.", es: "No debes copiar el trabajo de otros compañeros." },
              { en: "We must keep our shared spaces clean.", es: "Debemos mantener limpios nuestros espacios compartidos." },
              { en: "People mustn't waste water during droughts.", es: "Las personas no deben desperdiciar agua durante sequías." },
              { en: "You must listen carefully to safety instructions.", es: "Debes escuchar con atención las instrucciones de seguridad." },
              { en: "You mustn't leave food near lab equipment.", es: "No debes dejar comida cerca del equipo de laboratorio." }
            ],
            ejerciciosBase: [
              { pregunta: "Strict rule in the park: 'You ___ throw trash on the grass.'", opciones: ["mustn't", "must", "don't have to"], correcta: 0, porqueError: "'mustn't' indica prohibición de tirar basura." },
              { pregunta: "Lab safety obligation: 'Students ___ follow safety rules.'", opciones: ["must", "mustn't", "must to"], correcta: 0, porqueError: "'must' expresa obligación o regla y va sin 'to'." },
              { pregunta: "Respect rule in class: 'We ___ listen respectfully.'", opciones: ["must", "mustn't", "musts"], correcta: 0, porqueError: "'must' no lleva '-s' y expresa deber o regla." },
              { pregunta: "Environmental rule: 'We ___ waste clean water.'", opciones: ["mustn't", "must", "can"], correcta: 0, porqueError: "No desperdiciar agua es una prohibición/regla: 'mustn't'." },
              { pregunta: "Exam rule: 'You ___ use unauthorized notes.'", opciones: ["mustn't", "must", "have to"], correcta: 0, porqueError: "'mustn't' expresa lo que está estrictamente prohibido." }
            ],
            resumenUnidad: "Expresaste obligaciones y prohibiciones claras usando must y mustn't.",
            puntosClave: [
              "'must' = obligación / regla; 'mustn't' = prohibición.",
              "Nunca uses 'to' después de 'must' o 'mustn't'."
            ]
          }),
          crearContenido({
            id: "s3_p5_c2",
            titulo: "Contenido 2: Have to / Don't Have to",
            resumenCorto: "Diferenciar entre tener la obligación/necesidad ('have to / has to') y no tener necesidad ('don't / doesn't have to').",
            subcontenidos: [
              "Obligación / requisito: I/you/we/they have to + verbo; he/she has to + verbo",
              "No es necesario: I/you/we/they don't have to + verbo; he/she doesn't have to + verbo",
              "Contraste clave: 'mustn't' (prohibido) vs. 'don't have to' (no es necesario)"
            ],
            explicacion:
              "'Have to' ('has to' para he/she/it) expresa una obligación o requisito cotidiano, mientras que 'don't have to' ('doesn't have to') significa que NO es necesario hacerlo.\n\n" +
              "• Ejemplo de obligación: 'I have to finish my chores before going out'.\n" +
              "• Ejemplo de no necesidad: 'We don't have to bring a heavy dictionary today' (no prohibido, solo innecesario).",
            tablas: [
              {
                titulo: "Have To vs. Don't Have To",
                encabezados: ["Forma", "Significado", "Ejemplo"],
                filas: [
                  ["have to / has to", "Tener que / Necesitar hacer", "She has to submit the report."],
                  ["don't / doesn't have to", "No tener que (no es necesario)", "We don't have to buy new books."]
                ]
              }
            ],
            ejemplos: [
              { en: "I have to tidy my room before going out on Saturday.", es: "Tengo que ordenar mi cuarto antes de salir el sábado." },
              { en: "We don't have to bring a textbook tomorrow; the teacher will share copies.", es: "No tenemos que traer libro de texto mañana; el maestro compartirá copias." },
              { en: "She has to help prepare dinner on Tuesdays.", es: "Ella tiene que ayudar a preparar la cena los martes." },
              { en: "He doesn't have to wash dishes today because it's his sister's turn.", es: "Él no tiene que lavar los platos hoy porque es el turno de su hermana." },
              { en: "We have to arrive on time for the group presentation.", es: "Tenemos que llegar a tiempo para la presentación en equipo." },
              { en: "You don't have to pay to enter the public park.", es: "No tienes que pagar para entrar al parque público." },
              { en: "They have to clean the recycling corner every Friday.", es: "Ellos tienen que limpiar el rincón de reciclaje cada viernes." },
              { en: "I don't have to wake up at 6:00 a.m. on Sunday.", es: "No tengo que despertarme a las 6:00 a.m. el domingo." }
            ],
            ejerciciosBase: [
              { pregunta: "Park entry is free: 'You ___ pay a ticket.'", opciones: ["don't have to", "mustn't", "has to"], correcta: 0, porqueError: "Si no hace falta pagar, no es necesario: 'don't have to'." },
              { pregunta: "She ___ finish her homework before dinner.", opciones: ["has to", "have to", "don't have to"], correcta: 0, porqueError: "Con 'She' (tercera persona singular) usamos 'has to'." },
              { pregunta: "We ___ bring laptops today; we only need notebooks.", opciones: ["don't have to", "has to", "mustn't"], correcta: 0, porqueError: "Con 'We' para indicar que no es necesario usamos 'don't have to'." },
              { pregunta: "He ___ sweep the patio on Saturdays.", opciones: ["has to", "have to", "don't has to"], correcta: 0, porqueError: "'He' lleva 'has to'." },
              { pregunta: "I ___ take the bus today because my dad is driving me.", opciones: ["don't have to", "has to", "mustn't"], correcta: 0, porqueError: "Si ya te llevan, no tienes que tomar el autobús ('don't have to')." }
            ],
            resumenUnidad: "Distinguieste have to / has to y don't / doesn't have to en responsabilidades cotidianas.",
            puntosClave: [
              "'don't have to' = no es necesario (muy distinto de 'mustn't' = prohibido).",
              "Usa 'has to' y 'doesn't have to' con 'he, she, it'."
            ]
          }),
          crearContenido({
            id: "s3_p5_c3",
            titulo: "Contenido 3: Reglas del Aula (Más Complejas)",
            resumenCorto: "Expresar acuerdos y normas del salón que involucran colaboración, respeto y responsabilidad.",
            subcontenidos: [
              "Trabajo colaborativo: must contribute fairly, must listen without interrupting",
              "Responsabilidad académica: have to meet deadlines, mustn't plagiar",
              "Cuidado del entorno escolar: must keep shared areas tidy"
            ],
            explicacion:
              "En el aula de nivel medio superior las reglas van más allá de simples órdenes: implican corresponsabilidad, ética académica y trabajo en equipo.\n\n" +
              "• Ejemplo: 'Team members must share tasks fairly and meet deadlines'.\n" +
              "• Prohibición ética: 'Students mustn't copy answers without learning'.",
            tablas: [
              {
                titulo: "Normas Complejas del Aula",
                encabezados: ["Aspecto", "Norma / Acuerdo", "Ejemplo"],
                filas: [
                  ["Colaboración", "must listen / share tasks", "We must listen when others speak."],
                  ["Ética y entrega", "have to / mustn't", "Students mustn't copy homework."]
                ]
              }
            ],
            ejemplos: [
              { en: "Team members must divide tasks fairly before the presentation.", es: "Los integrantes del equipo deben dividir las tareas de forma justa antes de la presentación." },
              { en: "We mustn't interrupt classmates while they are speaking.", es: "No debemos interrumpir a los compañeros mientras están hablando." },
              { en: "Students have to submit their projects before the deadline.", es: "Los estudiantes tienen que entregar sus proyectos antes de la fecha límite." },
              { en: "You mustn't use AI or copy classmates' work as your own.", es: "No debes usar IA ni copiar el trabajo de compañeros como si fuera tuyo." },
              { en: "We must leave our desks clean for the next group.", es: "Debemos dejar nuestros pupitres limpios para el siguiente grupo." },
              { en: "Everyone has to participate in the group discussion.", es: "Todos tienen que participar en la discusión grupal." },
              { en: "We must respect diverse viewpoints in class.", es: "Debemos respetar los distintos puntos de vista en clase." },
              { en: "You don't have to speak perfectly to participate in English.", es: "No tienes que hablar perfectamente para participar en inglés." }
            ],
            ejerciciosBase: [
              { pregunta: "Respect rule in group work: 'We ___ interrupt others.'", opciones: ["mustn't", "must", "have to"], correcta: 0, porqueError: "Interrumpir a quienes hablan no debe hacerse: 'mustn't'." },
              { pregunta: "Deadline rule: 'Students ___ turn in projects on time.'", opciones: ["have to", "mustn't", "doesn't have to"], correcta: 0, porqueError: "Entregar a tiempo es una obligación/requisito: 'have to'." },
              { pregunta: "Academic honesty rule: 'You ___ copy someone else's work.'", opciones: ["mustn't", "must", "don't have to"], correcta: 0, porqueError: "Copiar trabajo ajeno es una prohibición: 'mustn't'." },
              { pregunta: "Encouraging rule in English class: 'You ___ speak perfectly to try.'", opciones: ["don't have to", "mustn't", "has to"], correcta: 0, porqueError: "No es necesario hablar perfecto para intentar participar: 'don't have to'." },
              { pregunta: "Shared classroom rule: 'We ___ keep the room tidy.'", opciones: ["must", "mustn't", "don't have to"], correcta: 0, porqueError: "Mantener el salón ordenado es un deber: 'must'." }
            ],
            resumenUnidad: "Expresaste normas del aula orientadas a la colaboración, el respeto y la responsabilidad.",
            puntosClave: [
              "Distingue deberes y entregas ('must / have to') de prohibiciones ('mustn't') y opcionalidad ('don't have to')."
            ]
          }),
          crearContenido({
            id: "s3_p5_c4",
            titulo: "Contenido 4: Tareas del Hogar",
            resumenCorto: "Repartir y describir responsabilidades domésticas con must, mustn't y have to / don't have to.",
            subcontenidos: [
              "Obligaciones del hogar: have to do laundry, has to wash dishes, must take out the trash",
              "Acuerdos y turnos: don't have to cook every day",
              "Seguridad en casa: mustn't leave the stove on"
            ],
            explicacion:
              "En casa, las tareas domésticas se organizan entre quienes viven ahí. Combinar 'have to / has to', 'don't have to' y 'mustn't' permite explicar turnos y cuidados del hogar.\n\n" +
              "• Ejemplo: 'I have to take out the trash in the evening, and I mustn't leave lights on in empty rooms'.",
            tablas: [
              {
                titulo: "Responsabilidades y Seguridad en el Hogar",
                encabezados: ["Situación en Casa", "Expresión", "Ejemplo"],
                filas: [
                  ["Turno asignado", "have to / has to", "I have to take out the trash."],
                  ["No toca hoy", "don't / doesn't have to", "She doesn't have to mop today."],
                  ["Seguridad", "mustn't", "You mustn't leave the stove on."]
                ]
              }
            ],
            ejemplos: [
              { en: "I have to take out the trash before 8:00 p.m.", es: "Tengo que sacar la basura antes de las 8:00 p.m." },
              { en: "You mustn't leave the stove on when nobody is in the kitchen.", es: "No debes dejar la estufa encendida cuando nadie está en la cocina." },
              { en: "She doesn't have to wash the dishes on Wednesdays.", es: "Ella no tiene que lavar los platos los miércoles." },
              { en: "We have to help clean the patio on Saturdays.", es: "Tenemos que ayudar a limpiar el patio los sábados." },
              { en: "He has to feed the pet every morning.", es: "Él tiene que alimentar a la mascota cada mañana." },
              { en: "We must turn off lights when we leave a room.", es: "Debemos apagar las luces al salir de una habitación." },
              { en: "I don't have to cook dinner tonight; my parents are cooking.", es: "No tengo que preparar la cena hoy; mis papás están cocinando." },
              { en: "You mustn't leave sharp knives near the edge of the counter.", es: "No debes dejar cuchillos filosos cerca de la orilla de la encimera." }
            ],
            ejerciciosBase: [
              { pregunta: "Home safety rule: 'You ___ leave the stove unattended.'", opciones: ["mustn't", "must", "don't have to"], correcta: 0, porqueError: "Dejar la estufa desatendida es un riesgo prohibido: 'mustn't'." },
              { pregunta: "Shared chore: 'I ___ take out the trash in the evening.'", opciones: ["have to", "has to", "mustn't"], correcta: 0, porqueError: "Con 'I' para una obligación doméstica usamos 'have to'." },
              { pregunta: "He ___ feed the dog at 7:00 a.m.", opciones: ["has to", "have to", "don't have to"], correcta: 0, porqueError: "Con 'He' usamos 'has to'." },
              { pregunta: "Today is my brother's turn to sweep, so I ___ do it.", opciones: ["don't have to", "has to", "mustn't"], correcta: 0, porqueError: "Si le toca a tu hermano, no es necesario que lo hagas tú: 'don't have to'." },
              { pregunta: "Energy care rule: 'We ___ waste electricity.'", opciones: ["mustn't", "must", "have to"], correcta: 0, porqueError: "No desperdiciar electricidad es una regla: 'mustn't'." }
            ],
            resumenUnidad: "Expresaste tareas, turnos y medidas de seguridad en el hogar con precisión.",
            puntosClave: [
              "Usa 'have to / has to' para tareas asignadas y 'mustn't' para riesgos o prohibiciones."
            ]
          }),
          crearContenido({
            id: "s3_p5_c5",
            titulo: "Contenido 5: Convivencia Comunitaria",
            resumenCorto: "Hablar de normas y responsabilidades para cuidar el barrio, espacios públicos y medio ambiente.",
            subcontenidos: [
              "Cuidado ambiental: must recycle, mustn't litter, must protect green areas",
              "Respeto vecinal: mustn't block sidewalks, must respect quiet hours",
              "Participación cívica: have to follow local safety rules"
            ],
            explicacion:
              "La convivencia comunitaria requiere normas compartidas para cuidar los espacios públicos, respetar a los vecinos y proteger el entorno.\n\n" +
              "• Ejemplo: 'Neighbors mustn't block sidewalks with cars or trash'.\n" +
              "• Ejemplo: 'We must recycle plastic and paper to protect our community'.",
            tablas: [
              {
                titulo: "Normas de Convivencia Comunitaria",
                encabezados: ["Área Comunitaria", "Responsabilidad / Regla", "Ejemplo"],
                filas: [
                  ["Medio ambiente", "must / mustn't", "We mustn't litter in the park."],
                  ["Calles y banquetas", "mustn't block / have to", "Drivers mustn't block the crosswalk."]
                ]
              }
            ],
            ejemplos: [
              { en: "We mustn't block sidewalks or crosswalks in our neighborhood.", es: "No debemos bloquear banquetas ni pasos peatonales en nuestro vecindario." },
              { en: "Residents must separate plastic, glass, and paper for recycling.", es: "Los residentes deben separar plástico, vidrio y papel para reciclar." },
              { en: "People mustn't play loud music late at night.", es: "Las personas no deben poner música ruidosa tarde por la noche." },
              { en: "We have to care for public benches and trees.", es: "Tenemos que cuidar las bancas públicas y los árboles." },
              { en: "Visitors mustn't damage walls or community murals.", es: "Los visitantes no deben dañar paredes ni murales comunitarios." },
              { en: "We must pick up after our pets in the park.", es: "Debemos recoger después de nuestras mascotas en el parque." },
              { en: "Everyone must respect traffic signals for safety.", es: "Todos deben respetar las señales de tránsito por seguridad." },
              { en: "We don't have to spend money to help keep the street clean.", es: "No tenemos que gastar dinero para ayudar a mantener limpia la calle." }
            ],
            ejerciciosBase: [
              { pregunta: "Sidewalk rule: 'Drivers ___ block the crosswalk.'", opciones: ["mustn't", "must", "don't have to"], correcta: 0, porqueError: "Bloquear el paso peatonal está prohibido: 'mustn't'." },
              { pregunta: "Community care: 'We ___ protect public parks and trees.'", opciones: ["must", "mustn't", "mustn't to"], correcta: 0, porqueError: "Proteger parques y árboles es un deber: 'must'." },
              { pregunta: "Nighttime respect: 'Neighbors ___ make excessive noise at midnight.'", opciones: ["mustn't", "must", "have to"], correcta: 0, porqueError: "Hacer ruido excesivo de madrugada no es correcto: 'mustn't'." },
              { pregunta: "Recycling habit: 'We ___ sort recyclable waste.'", opciones: ["must", "mustn't", "doesn't have to"], correcta: 0, porqueError: "Separar residuos reciclables es una acción positiva/deber: 'must'." },
              { pregunta: "Volunteering: 'You ___ be an expert to help clean the plaza.'", opciones: ["don't have to", "mustn't", "has to"], correcta: 0, porqueError: "No hace falta ser experto para ayudar a limpiar: 'don't have to'." }
            ],
            resumenUnidad: "Aplicaste modales de obligación y prohibición en situaciones de convivencia comunitaria.",
            puntosClave: [
              "Las normas comunitarias combinan respeto mutuo, cuidado ambiental y seguridad."
            ]
          })
        ]
      },
      {
        id: "s3_p6",
        num: 6,
        icono: "📋",
        titulo: "Propósito 6: Pide, da y entiende instrucciones más completas",
        descripcion: "Imperativos para dar indicaciones, conectores secuenciales (first, then, after that, finally), indicaciones y procesos simples, y rutinas o procedimientos escolares/comunitarios.",
        contenidos: [
          crearContenido({
            id: "s3_p6_c1",
            titulo: "Contenido 1: Imperativos para Dar Indicaciones",
            resumenCorto: "Formular instrucciones claras, completas y precisas con verbos imperativos.",
            subcontenidos: [
              "Indicaciones de ruta: Walk straight until you see the park",
              "Recordatorios y advertencias: Don't forget to bring your ID / Speak clearly",
              "Verbo en forma base al inicio, afirmativo o con 'Don't'"
            ],
            explicacion:
              "Los imperativos son ideales para dar instrucciones paso a paso en direcciones, procesos o actividades prácticas.\n\n" +
              "• Afirmativos: 'Walk straight until you see the park', 'Speak clearly and slowly'.\n" +
              "• Negativos: 'Don't forget to bring your ID', 'Don't skip step two'.",
            tablas: [
              {
                titulo: "Imperativos Completos en Instrucciones",
                encabezados: ["Tipo", "Ejemplo en Inglés", "Traducción"],
                filas: [
                  ["Ruta / Movimiento", "Walk straight until you see the park.", "Camina derecho hasta que veas el parque."],
                  ["Recordatorio negativo", "Don't forget to bring your ID.", "No olvides traer tu identificación."],
                  ["Modo de actuar", "Speak clearly during your presentation.", "Habla con claridad durante tu presentación."]
                ]
              }
            ],
            ejemplos: [
              { en: "Walk straight until you see the park on your left.", es: "Camina derecho hasta que veas el parque a tu izquierda." },
              { en: "Don't forget to bring your student ID to the library.", es: "No olvides traer tu credencial estudiantil a la biblioteca." },
              { en: "Speak clearly when you give your instructions.", es: "Habla con claridad cuando des tus instrucciones." },
              { en: "Wash your hands before starting the recipe.", es: "Lávate las manos antes de empezar la receta." },
              { en: "Check your email before submitting the online form.", es: "Revisa tu correo antes de enviar el formulario en línea." },
              { en: "Don't close the app while the file is uploading.", es: "No cierres la aplicación mientras se sube el archivo." },
              { en: "Read the instructions carefully before you begin.", es: "Lee las instrucciones con cuidado antes de empezar." },
              { en: "Save your document before logging out.", es: "Guarda tu documento antes de cerrar sesión." }
            ],
            ejerciciosBase: [
              { pregunta: "Reminder before a library visit: '___ forget to bring your ID.'", opciones: ["Don't", "Doesn't", "Not"], correcta: 0, porqueError: "La instrucción negativa empieza con 'Don't forget...'." },
              { pregunta: "Instruction for clear delivery: '___ clearly and calmly.'", opciones: ["Speak", "Speaking", "Speaks"], correcta: 0, porqueError: "El imperativo usa el verbo en forma base: 'Speak'." },
              { pregunta: "Direction until a landmark: 'Walk straight ___ you see the park.'", opciones: ["until", "mustn't", "rarely"], correcta: 0, porqueError: "'until' indica hasta el momento o punto en que ves el parque." },
              { pregunta: "Before starting a cooking task: '___ your hands first.'", opciones: ["Wash", "Washing", "Washes"], correcta: 0, porqueError: "El imperativo lleva forma base: 'Wash'." },
              { pregunta: "Digital instruction: '___ the Save button before closing.'", opciones: ["Click", "Clicking", "Clicks"], correcta: 0, porqueError: "El imperativo comienza con el verbo base 'Click'." }
            ],
            resumenUnidad: "Redactaste y comprendiste instrucciones completas usando imperativos afirmativos y negativos.",
            puntosClave: [
              "Usa verbos en forma base para dar órdenes o pasos claros.",
              "Usa 'Don't + verbo base' para prevenir errores u olvidos."
            ]
          }),
          crearContenido({
            id: "s3_p6_c2",
            titulo: "Contenido 2: Conectores Secuenciales (first, then, after that, finally)",
            resumenCorto: "Ordenar los pasos de un proceso o instrucción de principio a fin.",
            subcontenidos: [
              "Inicio: First (Primero)",
              "Continuación: Then (Luego / Entonces), After that (Después de eso)",
              "Cierre: Finally (Por último / Finalmente)"
            ],
            explicacion:
              "Los conectores secuenciales organizan las instrucciones en un orden lógico para que quien las sigue no pierda ningún paso.\n\n" +
              "• 'First' marca el primer paso.\n" +
              "• 'Then' y 'After that' encadenan los pasos intermedios.\n" +
              "• 'Finally' cierra el procedimiento con el último paso.",
            tablas: [
              {
                titulo: "Conectores Secuenciales",
                encabezados: ["Conector", "Función en la Secuencia", "Ejemplo"],
                filas: [
                  ["First", "Paso inicial", "First, open the school portal."],
                  ["Then", "Paso siguiente", "Then, type your student ID."],
                  ["After that", "Paso posterior", "After that, select your group."],
                  ["Finally", "Último paso", "Finally, click submit."]
                ]
              }
            ],
            ejemplos: [
              { en: "First, wash the fruit; then, cut it into small pieces.", es: "Primero, lava la fruta; luego, córtala en trozos pequeños." },
              { en: "After that, add a little lemon juice and mix gently.", es: "Después de eso, agrega un poco de jugo de limón y mezcla suavemente." },
              { en: "Finally, serve it cold and clean the counter.", es: "Por último, sírvelo frío y limpia la encimera." },
              { en: "First, open the app; then, enter your username.", es: "Primero, abre la aplicación; luego, ingresa tu nombre de usuario." },
              { en: "After that, attach your file to the assignment.", es: "Después de eso, adjunta tu archivo a la tarea." },
              { en: "Finally, double-check your answers before sending.", es: "Finalmente, revisa dos veces tus respuestas antes de enviar." },
              { en: "First, separate plastic from paper.", es: "Primero, separa el plástico del papel." },
              { en: "Then, rinse the containers and place them in the bin.", es: "Luego, enjuaga los envases y colócalos en el contenedor." }
            ],
            ejerciciosBase: [
              { pregunta: "Connector for the very first step of a process:", opciones: ["First", "Finally", "After that"], correcta: 0, porqueError: "'First' introduce el primer paso." },
              { pregunta: "Connector for the last step of an instruction list:", opciones: ["Finally", "First", "After that"], correcta: 0, porqueError: "'Finally' marca el paso final." },
              { pregunta: "Connector after 'First' to continue the sequence:", opciones: ["Then", "Finally", "Never"], correcta: 0, porqueError: "'Then' enlaza el siguiente paso ('luego')." },
              { pregunta: "Phrase meaning 'después de eso' in a sequence:", opciones: ["After that", "First of all", "At first"], correcta: 0, porqueError: "'After that' significa después de eso." },
              { pregunta: "Order for beginning, middle, and end:", opciones: ["First, then, finally", "Finally, first, then", "Then, finally, first"], correcta: 0, porqueError: "La secuencia lógica es 'First' (inicio), 'then' (después), 'finally' (final)." }
            ],
            resumenUnidad: "Ordenaste pasos e instrucciones con first, then, after that y finally.",
            puntosClave: [
              "'First' abre la secuencia, 'then / after that' continúan y 'finally' cierra."
            ]
          }),
          crearContenido({
            id: "s3_p6_c3",
            titulo: "Contenido 3: Indicaciones y Procesos Simples (Recetas, Instrucciones Digitales, Tareas Prácticas)",
            resumenCorto: "Seguir y redactar pasos breves en recetas sencillas, apps/plataformas y prácticas escolares.",
            subcontenidos: [
              "Recetas simples: wash, chop, mix, pour, boil, serve",
              "Instrucciones digitales: log in, open, select, upload, save, submit",
              "Tareas prácticas: measure, connect, test, label, clean up"
            ],
            explicacion:
              "Aplicar imperativos y conectores secuenciales en recetas, herramientas digitales o prácticas de taller/laboratorio te permite dar indicaciones útiles en la vida real.\n\n" +
              "• Ejemplo digital: 'First, log in to the platform. Then, open the task and upload your document'.\n" +
              "• Ejemplo práctico: 'Measure the ingredients first, then mix them carefully'.",
            tablas: [
              {
                titulo: "Verbos de Procesos Simples",
                encabezados: ["Contexto", "Verbos Comunes", "Ejemplo de Paso"],
                filas: [
                  ["Receta", "wash, chop, mix, pour", "Chop the fruit and mix it in a bowl."],
                  ["Digital", "log in, select, upload, save", "Upload the file before the deadline."],
                  ["Práctica", "measure, label, clean up", "Label the container and clean up."]
                ]
              }
            ],
            ejemplos: [
              { en: "First, log in to the school portal; then, open your assignment.", es: "Primero, inicia sesión en el portal escolar; luego, abre tu tarea." },
              { en: "Wash the vegetables, chop them, and mix them in a bowl.", es: "Lava las verduras, pícalas y mézclalas en un tazón." },
              { en: "After that, save your file with a clear name.", es: "Después de eso, guarda tu archivo con un nombre claro." },
              { en: "Finally, upload the document and check the confirmation.", es: "Por último, sube el documento y revisa la confirmación." },
              { en: "Measure the water first and pour it into the pot.", es: "Mide el agua primero y viértela en la olla." },
              { en: "Don't forget to turn off the computer when you finish.", es: "No olvides apagar la computadora cuando termines." },
              { en: "Label each recycling box clearly.", es: "Etiqueta cada caja de reciclaje con claridad." },
              { en: "Clean your workspace after finishing the activity.", es: "Limpia tu espacio de trabajo después de terminar la actividad." }
            ],
            ejerciciosBase: [
              { pregunta: "Digital action to enter an account with username and password:", opciones: ["log in", "chop", "boil"], correcta: 0, porqueError: "'log in' significa iniciar sesión." },
              { pregunta: "Cooking action of cutting food into pieces:", opciones: ["chop", "upload", "log out"], correcta: 0, porqueError: "'chop' significa picar o cortar en trozos." },
              { pregunta: "Digital action of sending a file from your device to a platform:", opciones: ["upload", "pour", "stir"], correcta: 0, porqueError: "'upload' significa subir un archivo." },
              { pregunta: "Kitchen action of transferring liquid into a cup or bowl:", opciones: ["pour", "save", "click"], correcta: 0, porqueError: "'pour' significa verter." },
              { pregunta: "End-of-task action to leave the area neat:", opciones: ["clean up", "log in", "chop"], correcta: 0, porqueError: "'clean up' significa limpiar o recoger al terminar." }
            ],
            resumenUnidad: "Redactaste y seguiste procesos simples en recetas, entornos digitales y tareas prácticas.",
            puntosClave: [
              "Adapta el verbo de acción al contexto: cocina ('chop, pour'), digital ('log in, upload') o taller ('measure, label')."
            ]
          }),
          crearContenido({
            id: "s3_p6_c4",
            titulo: "Contenido 4: Rutinas Cotidianas o Procedimientos Escolares / Comunitarios",
            resumenCorto: "Explicar procedimientos de registro, reciclaje o uso de herramientas escolares y comunitarias.",
            subcontenidos: [
              "Cómo registrarse: fill out the form, check data, confirm registration",
              "Cómo reciclar: separate materials, clean containers, place in designated bins",
              "Cómo usar una aplicación digital escolar: open the app, check notifications, submit tasks"
            ],
            explicacion:
              "Explicar un procedimiento escolar o comunitario consiste en presentar los pasos ordenados para que otros puedan realizarlo con éxito.\n\n" +
              "• Ejemplo de reciclaje: 'First, rinse plastic bottles. Then, crush them gently. After that, put them in the recycling bin. Finally, wash your hands'.",
            tablas: [
              {
                titulo: "Procedimientos Escolares y Comunitarios",
                encabezados: ["Procedimiento", "Pasos Típicos"],
                filas: [
                  ["Registrarse en una actividad", "Fill out the form -> check details -> confirm."],
                  ["Reciclar residuos", "Separate -> rinse/clean -> place in bin -> wash hands."],
                  ["Usar una app escolar", "Open app -> check schedule/tasks -> upload work."]
                ]
              }
            ],
            ejemplos: [
              { en: "First, fill out the registration form with your full name.", es: "Primero, llena el formulario de registro con tu nombre completo." },
              { en: "Then, rinse the plastic bottles before recycling them.", es: "Luego, enjuaga las botellas de plástico antes de reciclarlas." },
              { en: "After that, check your notifications in the school app.", es: "Después de eso, revisa tus notificaciones en la aplicación escolar." },
              { en: "Finally, keep the recycling station clean for everyone.", es: "Por último, mantén limpia la estación de reciclaje para todos." },
              { en: "Don't leave wet paper in the paper recycling bin.", es: "No dejes papel mojado en el contenedor de reciclaje de papel." },
              { en: "First, open the digital classroom app on your device.", es: "Primero, abre la aplicación del aula digital en tu dispositivo." },
              { en: "Then, read the instructions before uploading your photo.", es: "Luego, lee las instrucciones antes de subir tu foto." },
              { en: "We can explain the recycling steps clearly to new students.", es: "Podemos explicar los pasos de reciclaje con claridad a los estudiantes de nuevo ingreso." }
            ],
            ejerciciosBase: [
              { pregunta: "First step when registering for an event or workshop:", opciones: ["fill out the form", "throw it away", "turn off the light"], correcta: 0, porqueError: "Para registrarse se empieza llenando el formulario ('fill out the form')." },
              { pregunta: "Good recycling step for a used plastic bottle:", opciones: ["rinse it and put it in the recycling bin", "burn it", "hide it under a desk"], correcta: 0, porqueError: "Enjuagar y colocar en el contenedor correcto es un paso adecuado de reciclaje." },
              { pregunta: "Step in a school app to see announcements:", opciones: ["check notifications", "chop vegetables", "turn left"], correcta: 0, porqueError: "En una aplicación escolar revisas 'notifications' (notificaciones)." },
              { pregunta: "Final check before submitting an online form:", opciones: ["review your information carefully", "close the browser without saving", "skip required fields"], correcta: 0, porqueError: "Revisar la información antes de enviar evita errores." },
              { pregunta: "Sequence for recycling paper: '___, separate paper; then, place it in the bin.'", opciones: ["First", "Finally", "Never"], correcta: 0, porqueError: "'First' marca el inicio del procedimiento." }
            ],
            resumenUnidad: "Explicaste procedimientos escolares y comunitarios con claridad y orden secuencial.",
            puntosClave: [
              "Usa conectores secuenciales e imperativos para que cualquier persona entienda el procedimiento."
            ]
          })
        ]
      },
      {
        id: "s3_p7",
        num: 7,
        icono: "📖",
        titulo: "Propósito 7: Relata eventos cotidianos y su secuencia",
        descripcion: "Pasado simple (verbos irregulares básicos), conectores narrativos (then, after, later, suddenly), anécdotas personales, y experiencias escolares.",
        contenidos: [
          crearContenido({
            id: "s3_p7_c1",
            titulo: "Contenido 1: Pasado Simple (Verbos Irregulares Básicos)",
            resumenCorto: "Usar verbos irregulares frecuentes en pasado simple (went, saw, had, took, made, came, got).",
            subcontenidos: [
              "No siguen la regla de -ed: go -> went, see -> saw, have -> had",
              "Otros básicos: take -> took, make -> made, come -> came, get -> got, say -> said",
              "Forma única en pasado afirmativo para todos los pronombres"
            ],
            explicacion:
              "Muchos verbos de uso diario en inglés son irregulares en pasado simple: cambian su forma o su vocal interna en lugar de agregar '-ed'.\n\n" +
              "• Ejemplos esenciales: 'go -> went', 'see -> saw', 'have -> had', 'take -> took', 'make -> made', 'come -> came', 'get -> got'.\n" +
              "• No digas 'goed', 'seed' o 'haved': aprende su forma irregular de pasado.",
            tablas: [
              {
                titulo: "Verbos Irregulares Básicos en Pasado Simple",
                encabezados: ["Presente Base", "Pasado Simple", "Traducción del Pasado"],
                filas: [
                  ["go / see / have", "went / saw / had", "fue / vio / tuvo"],
                  ["take / make / come", "took / made / came", "tomó / hizo / vino"],
                  ["get / say / write", "got / said / wrote", "consiguió-llegó / dijo / escribió"]
                ]
              }
            ],
            ejemplos: [
              { en: "We went to the school library after class yesterday.", es: "Fuimos a la biblioteca escolar después de clase ayer." },
              { en: "I saw my old classmate at the bus stop.", es: "Vi a mi antiguo compañero en la parada de autobús." },
              { en: "She had a quick breakfast before leaving home.", es: "Ella desayunó rápido antes de salir de casa." },
              { en: "He took many photos during the field trip.", es: "Él tomó muchas fotos durante la salida/visita escolar." },
              { en: "They made a poster for the cultural board.", es: "Ellos hicieron un cartel para el mural cultural." },
              { en: "My friend came over to study in the afternoon.", es: "Mi amigo/a vino a estudiar por la tarde." },
              { en: "We got to school ten minutes early.", es: "Llegamos a la escuela diez minutos temprano." },
              { en: "The teacher said good job on our teamwork.", es: "El maestro dijo buen trabajo por nuestro trabajo en equipo." }
            ],
            ejerciciosBase: [
              { pregunta: "Past simple of 'go': 'Yesterday we ___ to the park.'", opciones: ["went", "goed", "gone"], correcta: 0, porqueError: "El pasado simple de 'go' es 'went'." },
              { pregunta: "Past simple of 'see': 'I ___ a rainbow after the rain.'", opciones: ["saw", "seed", "seen"], correcta: 0, porqueError: "El pasado simple de 'see' es 'saw'." },
              { pregunta: "Past simple of 'have': 'She ___ lunch at 2:00 p.m.'", opciones: ["had", "haved", "has"], correcta: 0, porqueError: "El pasado simple de 'have' es 'had'." },
              { pregunta: "Past simple of 'take': 'He ___ his notebook to the lab.'", opciones: ["took", "taked", "taken"], correcta: 0, porqueError: "El pasado simple de 'take' es 'took'." },
              { pregunta: "Past simple of 'make': 'They ___ a model for science class.'", opciones: ["made", "maked", "make"], correcta: 0, porqueError: "El pasado simple de 'make' es 'made'." }
            ],
            resumenUnidad: "Empleaste verbos irregulares básicos en pasado simple para narrar eventos cotidianos.",
            puntosClave: [
              "Memoriza las formas irregulares clave: 'went, saw, had, took, made, came, got'."
            ]
          }),
          crearContenido({
            id: "s3_p7_c2",
            titulo: "Contenido 2: Conectores Narrativos (then, after, later, suddenly)",
            resumenCorto: "Dar continuidad, tiempo posterior o giro inesperado a una historia con then, after, later y suddenly.",
            subcontenidos: [
              "then: luego / entonces (continuidad inmediata)",
              "after: después (después de un evento o con sustantivo/frase)",
              "later: más tarde (un tiempo después)",
              "suddenly: de repente / súbitamente (cambio o sorpresa)"
            ],
            explicacion:
              "Los conectores narrativos permiten hilar una anécdota o experiencia en el tiempo y mostrar cuándo ocurre un giro inesperado.\n\n" +
              "• 'then' y 'later' muestran avance en el tiempo ('luego', 'más tarde').\n" +
              "• 'after' indica posterioridad ('después', 'después de class').\n" +
              "• 'suddenly' introduce algo inesperado ('Suddenly, it started to rain').",
            tablas: [
              {
                titulo: "Conectores Narrativos en Relatos",
                encabezados: ["Conector", "Matiz Narrativo", "Ejemplo"],
                filas: [
                  ["then", "Paso siguiente", "We had lunch; then, we went to the library."],
                  ["after", "Posterioridad", "After class, we walked home together."],
                  ["later", "Un rato / tiempo después", "Later that afternoon, it got cooler."],
                  ["suddenly", "Evento repentino", "Suddenly, a light rain started."]
                ]
              }
            ],
            ejemplos: [
              { en: "We were walking in the park; suddenly, it started to rain.", es: "Estábamos caminando en el parque; de repente, empezó a llover." },
              { en: "After the meeting, we went for ice cream.", es: "Después de la reunión, fuimos por un helado." },
              { en: "Later that afternoon, my friend called with good news.", es: "Más tarde esa tarde, mi amigo llamó con buenas noticias." },
              { en: "We finished our notes; then, we practiced the dialogue.", es: "Terminamos nuestros apuntes; luego, practicamos el diálogo." },
              { en: "Suddenly, the power went out for two minutes.", es: "De repente, se fue la luz durante dos minutos." },
              { en: "After school, I took the bus home.", es: "Después de la escuela, tomé el autobús a casa." },
              { en: "Later, we reviewed our presentation slides together.", es: "Más tarde, revisamos juntos las diapositivas de nuestra presentación." },
              { en: "We saw a stray dog; then, we gave it some water.", es: "Vimos un perro callejero; luego, le dimos un poco de agua." }
            ],
            ejerciciosBase: [
              { pregunta: "Connector for an unexpected event: '___, the wind blew hard.'", opciones: ["Suddenly", "Later", "First"], correcta: 0, porqueError: "'Suddenly' significa de repente o súbitamente." },
              { pregunta: "Connector meaning 'más tarde': '___ that evening, we talked.'", opciones: ["Later", "Suddenly", "Before"], correcta: 0, porqueError: "'Later' significa más tarde." },
              { pregunta: "Connector meaning 'después de': '___ lunch, we went back to class.'", opciones: ["After", "Suddenly", "Never"], correcta: 0, porqueError: "'After' indica que ocurrió después de la comida." },
              { pregunta: "Connector for the next event: 'We got there; ___, we met the team.'", opciones: ["then", "suddenly", "before"], correcta: 0, porqueError: "'then' conecta el siguiente suceso ('luego')." },
              { pregunta: "Best word for a surprise change in a story:", opciones: ["suddenly", "usually", "always"], correcta: 0, porqueError: "'suddenly' resalta un suceso repentino." }
            ],
            resumenUnidad: "Conectaste eventos narrativos con then, after, later y suddenly para dar ritmo a tus relatos.",
            puntosClave: [
              "'suddenly' marca un giro repentino; 'later' indica un momento posterior."
            ]
          }),
          crearContenido({
            id: "s3_p7_c3",
            titulo: "Contenido 3: Anécdotas Personales",
            resumenCorto: "Contar historias breves de la vida cotidiana combinando pasado irregular y conectores.",
            subcontenidos: [
              "Inicio de la anécdota: contexto y lugar",
              "Desarrollo y secuencia: what happened next",
              "Cierre: reacción o aprendizaje de la experiencia"
            ],
            explicacion:
              "Una anécdota personal cobra vida cuando cuentas dónde estabas, qué pasó primero, qué ocurrió después y cómo terminó.\n\n" +
              "• Ejemplo: 'Last Saturday I went to the market. Suddenly, I met my cousin. Later, we had lunch together'.",
            tablas: [
              {
                titulo: "Estructura de una Anécdota Breve",
                encabezados: ["Momento", "Qué Incluye", "Ejemplo"],
                filas: [
                  ["Inicio", "Cuándo y dónde", "Last Saturday I went to the park."],
                  ["Nudo / Giro", "Qué pasó / conectores", "Suddenly, we saw a street musician."],
                  ["Cierre", "Cómo terminó", "Later, we went home smiling."]
                ]
              }
            ],
            ejemplos: [
              { en: "Last Saturday I went to the market; suddenly, I saw my old friend.", es: "El sábado pasado fui al mercado; de repente, vi a mi viejo amigo." },
              { en: "We took a wrong turn at first, and then we found the right street.", es: "Tomamos un desvío equivocado al principio, y luego encontramos la calle correcta." },
              { en: "I forgot my umbrella in the morning; later, it rained lightly.", es: "Olvidé mi paraguas por la mañana; más tarde, llovió ligeramente." },
              { en: "After the walk, we had hot chocolate at home.", es: "Después de la caminata, tomamos chocolate caliente en casa." },
              { en: "She made a small mistake in her notes, then fixed it calmly.", es: "Ella cometió un pequeño error en sus notas y luego lo corrigió con calma." },
              { en: "We got caught in light rain, and suddenly the sun came out.", es: "Nos agarró una lluvia ligera y de repente salió el sol." },
              { en: "He came by with a snack after soccer practice.", es: "Él pasó con una botana después de la práctica de fútbol." },
              { en: "It was a funny and memorable afternoon.", es: "Fue una tarde divertida y memorable." }
            ],
            ejerciciosBase: [
              { pregunta: "Last Saturday I ___ to the market.", opciones: ["went", "go", "goes"], correcta: 0, porqueError: "'went' es el pasado simple de 'go'." },
              { pregunta: "___, I saw my cousin unexpectedly.", opciones: ["Suddenly", "Always", "Every day"], correcta: 0, porqueError: "'Suddenly' introduce el encuentro inesperado." },
              { pregunta: "After the walk, we ___ cold water.", opciones: ["had", "have", "has"], correcta: 0, porqueError: "'had' es el pasado simple de 'have'." },
              { pregunta: "___ that afternoon, we shared photos.", opciones: ["Later", "Suddenly", "Before"], correcta: 0, porqueError: "'Later that afternoon' ubica un momento posterior de esa tarde." },
              { pregunta: "We ___ a great time together.", opciones: ["had", "haved", "has"], correcta: 0, porqueError: "'had' es la forma irregular de 'have' en pasado." }
            ],
            resumenUnidad: "Narraste anécdotas personales con inicio, secuencia y cierre en pasado simple.",
            puntosClave: [
              "Combina verbos irregulares ('went, saw, had, took, made') con conectores narrativos."
            ]
          }),
          crearContenido({
            id: "s3_p7_c4",
            titulo: "Contenido 4: Experiencias Escolares",
            resumenCorto: "Relatar sucesos en el aula, prácticas, proyectos o salidas escolares en orden cronológico.",
            subcontenidos: [
              "Actividades en clase: project presentations, group work, lab sessions, quizzes",
              "Salidas o eventos: field trips, school fairs, assemblies",
              "Secuencia cronológica con pasado simple y conectores"
            ],
            explicacion:
              "Relatar una experiencia escolar permite compartir cómo se desarrolló una clase, una práctica o un proyecto en CETIs 37.\n\n" +
              "• Ejemplo: 'We went to the lab in the morning. Then, we made our observations. After that, we wrote our report'.",
            tablas: [
              {
                titulo: "Experiencias Escolares en Secuencia",
                encabezados: ["Fase de la Experiencia", "Ejemplo en Pasado Simple"],
                filas: [
                  ["Inicio de la jornada", "We got to school early and went to the lab."],
                  ["Desarrollo", "Then, we worked in teams and took notes."],
                  ["Cierre", "Later, the teacher gave feedback and we went home."]
                ]
              }
            ],
            ejemplos: [
              { en: "We went to the science lab in the morning.", es: "Fuimos al laboratorio de ciencias por la mañana." },
              { en: "Then, our team made a model and tested it.", es: "Luego, nuestro equipo hizo un modelo y lo probó." },
              { en: "After class, we took notes together in the library.", es: "Después de clase, tomamos apuntes juntos en la biblioteca." },
              { en: "Suddenly, the teacher asked us to share our results.", es: "De repente, el maestro nos pidió compartir nuestros resultados." },
              { en: "Later that day, we presented our English poster.", es: "Más tarde ese día, presentamos nuestro cartel de inglés." },
              { en: "I got a good grade on the reading activity.", es: "Obtuve una buena calificación en la actividad de lectura." },
              { en: "They came to school early to prepare the stand.", es: "Ellos llegaron temprano a la escuela para preparar el puesto." },
              { en: "We had a productive day with our classmates.", es: "Tuvimos un día productivo con nuestros compañeros." }
            ],
            ejerciciosBase: [
              { pregunta: "In the morning, we ___ to the computer room.", opciones: ["went", "go", "goed"], correcta: 0, porqueError: "Pasado simple de 'go' es 'went'." },
              { pregunta: "Then, our group ___ a short summary.", opciones: ["made", "maked", "make"], correcta: 0, porqueError: "Pasado simple de 'make' es 'made'." },
              { pregunta: "___ class, we went to the library.", opciones: ["After", "Suddenly", "Never"], correcta: 0, porqueError: "'After class' significa después de clase." },
              { pregunta: "___, the bell rang to change periods.", opciones: ["Suddenly", "Always", "Usually"], correcta: 0, porqueError: "'Suddenly' describe el toque repentino del timbre." },
              { pregunta: "Later, we ___ our ideas with the group.", opciones: ["shared", "share", "shares"], correcta: 0, porqueError: "'shared' es el pasado regular de 'share'." }
            ],
            resumenUnidad: "Relataste experiencias escolares en orden cronológico usando pasado simple y conectores.",
            puntosClave: [
              "Ordena los sucesos escolares en el tiempo para que el relato sea claro y coherente."
            ]
          })
        ]
      },
      {
        id: "s3_p8",
        num: 8,
        icono: "🏆",
        titulo: "Propósito 8: Consolida lo aprendido mediante actividades significativas y producción guiada",
        descripcion: "Revisión de presente perfecto y pasado simple, uso integrado de conectores, verbos modales y descripciones, textos breves orales y escritos, y tareas integradoras (diálogos, cartas, historias cortas).",
        contenidos: [
          crearContenido({
            id: "s3_p8_c1",
            titulo: "Contenido 1: Revisión de Presente Perfecto y Pasado Simple",
            resumenCorto: "Distinguir cuándo usar presente perfecto ('have/has + participio') y cuándo pasado simple ('verb-ed / irregular').",
            subcontenidos: [
              "Presente perfecto: experiencia o conexión presente sin tiempo pasado cerrado ('I have visited...')",
              "Pasado simple: acción terminada en un tiempo pasado específico ('I visited... yesterday / last week')",
              "Comparación práctica en relatos y experiencias"
            ],
            explicacion:
              "Consolidar estos dos tiempos te permite elegir con precisión según el enfoque de tu mensaje.\n\n" +
              "• Usa 'Present Perfect' ('have/has + participio') para compartir una experiencia de vida o reciente ('I have visited the museum').\n" +
              "• Usa 'Simple Past' cuando mencionas o enfocas un momento cerrado del pasado ('I went there last Saturday').",
            tablas: [
              {
                titulo: "Presente Perfecto vs. Pasado Simple",
                encabezados: ["Tiempo Verbal", "Enfoque", "Ejemplo"],
                filas: [
                  ["Present Perfect", "Experiencia / sin fecha pasada", "She has visited the art fair."],
                  ["Simple Past", "Evento pasado / tiempo definido", "She visited it last Sunday."]
                ]
              }
            ],
            ejemplos: [
              { en: "I have visited the botanical garden, and I went there last month.", es: "He visitado el jardín botánico, y fui allá el mes pasado." },
              { en: "She has joined the school band, and she practiced yesterday.", es: "Ella se ha unido a la banda escolar y practicó ayer." },
              { en: "We have participated in clean-up days before.", es: "Hemos participado en jornadas de limpieza antes." },
              { en: "Yesterday we cleaned the park behind the school.", es: "Ayer limpiamos el parque que está detrás de la escuela." },
              { en: "He has seen traditional dances at the festival.", es: "Él ha visto danzas tradicionales en el festival." },
              { en: "Last week we took photos near the river.", es: "La semana pasada tomamos fotos cerca del río." },
              { en: "Have you ever tried that local snack?", es: "¿Has probado alguna vez esa botana local?" },
              { en: "We had a great time at the cultural event last Friday.", es: "La pasamos muy bien en el evento cultural el viernes pasado." }
            ],
            ejerciciosBase: [
              { pregunta: "Experience without a specific past date: 'I ___ visited that museum.'", opciones: ["have", "did", "was"], correcta: 0, porqueError: "La experiencia sin fecha pasada cerrada usa presente perfecto: 'I have visited'." },
              { pregunta: "Specific past time ('last Saturday'): 'We ___ to the park last Saturday.'", opciones: ["went", "have gone", "go"], correcta: 0, porqueError: "Con 'last Saturday' (tiempo pasado específico) usamos pasado simple 'went'." },
              { pregunta: "She has ___ in the school choir this term.", opciones: ["sung", "sang", "sing"], correcta: 0, porqueError: "Con 'has' en presente perfecto se usa el participio pasado 'sung'." },
              { pregunta: "Yesterday afternoon he ___ his room.", opciones: ["cleaned", "has cleaned", "clean"], correcta: 0, porqueError: "Con 'Yesterday afternoon' usamos pasado simple 'cleaned'." },
              { pregunta: "They have ___ many community projects.", opciones: ["done", "did", "do"], correcta: 0, porqueError: "Con 'have' en presente perfecto usamos el participio 'done'." }
            ],
            resumenUnidad: "Diferenciaste el presente perfecto y el pasado simple según la presencia o ausencia de un tiempo pasado definido.",
            puntosClave: [
              "Presente perfecto ('have/has + participio') para experiencias; pasado simple para momentos pasados concretos."
            ]
          }),
          crearContenido({
            id: "s3_p8_c2",
            titulo: "Contenido 2: Uso Integrado de Conectores, Verbos Modales y Descripciones",
            resumenCorto: "Combinar can/can't, must/mustn't, have to, conectores y descripciones en textos claros.",
            subcontenidos: [
              "Modales: can/can't (posibilidad/habilidad), must/mustn't y have to/don't have to (reglas/necesidad)",
              "Conectores: first, then, after that, finally, later, suddenly",
              "Descripciones: there is/are, preposiciones de lugar, comparativos/superlativos, like + verb-ing"
            ],
            explicacion:
              "En la producción integrada combinas las herramientas del semestre para expresar ideas completas y conectadas.\n\n" +
              "• Ejemplo: 'There is a nice park next to the river. You can walk there, but you mustn't leave trash. First, follow the path; then, find a shaded bench'.",
            tablas: [
              {
                titulo: "Recursos Integrados para Producir Textos",
                encabezados: ["Recurso", "Para Qué Sirve", "Ejemplo"],
                filas: [
                  ["Modales (can, must, have to)", "Posibilidad, normas, deberes", "You can walk here, but you mustn't litter."],
                  ["Conectores", "Secuencia y narración", "First, walk straight; then, turn left."],
                  ["Descripciones", "Lugares, gustos y comparaciones", "The park is quieter than the main street."]
                ]
              }
            ],
            ejemplos: [
              { en: "There is a park next to the river; you can walk there, but you mustn't litter.", es: "Hay un parque junto al río; puedes caminar ahí, pero no debes tirar basura." },
              { en: "First, check the schedule; then, get ready for class.", es: "Primero, revisa el horario; luego, prepárate para la clase." },
              { en: "The library is quieter than the cafeteria, and I like reading there.", es: "La biblioteca es más tranquila que la cafetería y me gusta leer ahí." },
              { en: "We have to finish our notes; later, we can play basketball.", es: "Tenemos que terminar nuestros apuntes; más tarde, podemos jugar baloncesto." },
              { en: "Suddenly, it started to rain, so we walked into the building.", es: "De repente, empezó a llover, así que entramos al edificio." },
              { en: "You don't have to buy lunch; we brought sandwiches.", es: "No tienes que comprar comida; trajimos sándwiches." },
              { en: "Soccer is the most popular sport here, and many students like playing it.", es: "El fútbol es el deporte más popular aquí y a muchos estudiantes les gusta jugarlo." },
              { en: "Finally, thank your team for their cooperation.", es: "Por último, agradece a tu equipo por su cooperación." }
            ],
            ejerciciosBase: [
              { pregunta: "Combine place + possibility + rule: 'You ___ walk in the park, but you ___ leave trash.'", opciones: ["can / mustn't", "mustn't / can", "don't have to / can"], correcta: 0, porqueError: "Puedes caminar ('can') y no debes tirar basura ('mustn't')." },
              { pregunta: "Combine sequence: '___, wash your hands; then, prepare the snack.'", opciones: ["First", "Finally", "Rarely"], correcta: 0, porqueError: "'First' abre la secuencia antes de 'then'." },
              { pregunta: "Combine preference + comparison: 'I like the library because it is ___ than the hall.'", opciones: ["quieter", "quietest", "quiet"], correcta: 0, porqueError: "Comparativo de dos lugares: 'quieter than'." },
              { pregunta: "Combine narrative + past: 'Later that day, we ___ to the park.'", opciones: ["went", "go", "going"], correcta: 0, porqueError: "En relato pasado usamos 'went'." },
              { pregunta: "Combine lack of obligation: 'You ___ bring extra money today.'", opciones: ["don't have to", "mustn't", "has to"], correcta: 0, porqueError: "'don't have to' indica que no es necesario traer dinero extra." }
            ],
            resumenUnidad: "Integraste modales, conectores y descripciones para construir mensajes completos.",
            puntosClave: [
              "Combina distintos recursos gramaticales y de vocabulario para que tus textos sean ricos y claros."
            ]
          }),
          crearContenido({
            id: "s3_p8_c3",
            titulo: "Contenido 3: Textos Breves Orales y Escritos (Experiencias, Descripciones, Recomendaciones)",
            resumenCorto: "Producir párrafos breves para contar experiencias, describir lugares/hábitos y dar recomendaciones.",
            subcontenidos: [
              "Experiencias: qué viviste y cómo te sentiste",
              "Descripciones: cómo es un lugar o rutina y qué hay ahí",
              "Recomendaciones: qué conviene hacer ('You can...', 'You must...', 'I recommend...')"
            ],
            explicacion:
              "Al redactar o hablar en párrafos cortos, organiza tus ideas en 3 a 5 oraciones conectadas con un propósito claro: contar una experiencia, describir un lugar/hábito o dar una recomendación.\n\n" +
              "• Recomendación: 'Visit the park in the morning. There are cool breezes and you can take great photos'.",
            tablas: [
              {
                titulo: "Tipos de Textos Breves",
                encabezados: ["Propósito del Texto", "Foco Principal", "Ejemplo Breve"],
                filas: [
                  ["Experiencia", "Qué hiciste / has vivido", "I have joined the music club and practiced yesterday."],
                  ["Descripción", "Cómo es y qué hay", "There is a quiet trail behind the school."],
                  ["Recomendación", "Qué sugiere hacer", "You can go early because it is cooler."]
                ]
              }
            ],
            ejemplos: [
              { en: "I have visited the local museum. Yesterday I saw traditional art and took notes.", es: "He visitado el museo local. Ayer vi arte tradicional y tomé apuntes." },
              { en: "There is a nice park next to the river. It is quieter than the main road.", es: "Hay un parque bonito junto al río. Es más tranquilo que la carretera principal." },
              { en: "For a good study routine, first turn off distractions and then review your notes.", es: "Para una buena rutina de estudio, primero apaga distracciones y luego repasa tus apuntes." },
              { en: "We like playing volleyball on Fridays. It helps us stay active and connect.", es: "Nos gusta jugar voleibol los viernes. Nos ayuda a mantenernos activos y convivir." },
              { en: "If you visit the forest, bring water and don't leave trash behind.", es: "Si visitas el bosque, lleva agua y no dejes basura atrás." },
              { en: "She has learned to cook simple meals with her family.", es: "Ella ha aprendido a cocinar comidas sencillas con su familia." },
              { en: "Our group organized a book exchange last week, and everyone participated.", es: "Nuestro grupo organizó un intercambio de libros la semana pasada y todos participaron." },
              { en: "Reading before bed is better than using screens late at night.", es: "Leer antes de dormir es mejor que usar pantallas tarde por la noche." }
            ],
            ejerciciosBase: [
              { pregunta: "Sentence that gives a helpful recommendation for a park walk:", opciones: ["Bring water and wear comfortable shoes.", "You mustn't breathe fresh air.", "Yesterday I went to bed."], correcta: 0, porqueError: "Llevar agua y calzado cómodo es una recomendación práctica." },
              { pregunta: "Sentence that describes a place:", opciones: ["There is a small bridge over the river.", "I like playing soccer.", "First, open the file."], correcta: 0, porqueError: "Describe lo que hay en un lugar ('There is...')." },
              { pregunta: "Sentence that shares an experience:", opciones: ["We have visited the science fair this month.", "Turn left at the corner.", "You mustn't run here."], correcta: 0, porqueError: "Comparte una experiencia realizada ('have visited')." },
              { pregunta: "Sentence that compares two habits:", opciones: ["Walking is healthier than taking a car for short trips.", "First, click submit.", "There are two benches."], correcta: 0, porqueError: "Compara dos hábitos usando el comparativo 'healthier than'." },
              { pregunta: "Sentence that gives a clear step in instructions:", opciones: ["First, read the prompt carefully.", "She has seen the movie.", "The park is behind the school."], correcta: 0, porqueError: "Es el primer paso de una instrucción ('First, read...')." }
            ],
            resumenUnidad: "Redactaste y estructuraste textos breves para compartir experiencias, describir y recomendar.",
            puntosClave: [
              "Mantén una idea central por párrafo breve y enlaza oraciones con conectores."
            ]
          }),
          crearContenido({
            id: "s3_p8_c4",
            titulo: "Contenido 4: Tareas Integradoras (Diálogos, Cartas, Historias Cortas)",
            resumenCorto: "Aplicar todo lo aprendido en diálogos cotidianos, mensajes/cartas breves e historias cortas.",
            subcontenidos: [
              "Diálogos: preguntar/responder sobre experiencias, lugares, hábitos o instrucciones",
              "Cartas o mensajes breves: saludar, compartir novedades o invitar a alguien",
              "Historias cortas: inicio, secuencia con conectores y cierre significativo"
            ],
            explicacion:
              "Las tareas integradoras reúnen en un producto final todo lo trabajado en el semestre: diálogos, cartas o mensajes breves e historias cortas.\n\n" +
              "• En un diálogo: combinas preguntas, respuestas, sugerencias ('can/would like') y descripciones.\n" +
              "• En una carta o historia corta: organizas tus ideas con conectores, tiempos verbales adecuados y tono respetuoso.",
            tablas: [
              {
                titulo: "Formatos de Tareas Integradoras",
                encabezados: ["Formato", "Estructura Básica", "Ejemplo de Inicio"],
                filas: [
                  ["Diálogo", "Turno A / Turno B con preguntas y respuestas", "A: Have you visited the park? B: Yes, I went yesterday."],
                  ["Carta / Mensaje", "Saludo, cuerpo con experiencias/planes, despedida", "Hi! I've had a busy and great week at school."],
                  ["Historia corta", "Escenario, secuencia de eventos, desenlace", "Last Friday we planned a picnic. Suddenly..."]
                ]
              }
            ],
            ejemplos: [
              { en: "Hi! I have had a great week at school, and yesterday we finished our group project.", es: "¡Hola! He tenido una gran semana en la escuela y ayer terminamos nuestro proyecto en equipo." },
              { en: "A: How do we get to the park? B: Walk straight for two blocks and turn left.", es: "A: ¿Cómo llegamos al parque? B: Camina derecho dos cuadras y gira a la izquierda." },
              { en: "Last Sunday we went to the river. Suddenly, we saw a group of birds near the trees.", es: "El domingo pasado fuimos al río. De repente, vimos un grupo de aves cerca de los árboles." },
              { en: "We must keep our community clean, and everyone can help with small actions.", es: "Debemos mantener limpia nuestra comunidad y todos pueden ayudar con pequeñas acciones." },
              { en: "I like listening to music in the afternoon, and I often practice with my friends.", es: "Me gusta escuchar música por la tarde y a menudo practico con mis amigos." },
              { en: "First, we gathered materials; then, we created our poster; finally, we shared it.", es: "Primero, reunimos materiales; luego, creamos nuestro cartel; por último, lo compartimos." },
              { en: "Take care and write back soon! Best wishes from our group.", es: "¡Cuídate y escríbeme pronto! Saludos de parte de nuestro grupo." },
              { en: "It feels great to share what we learn and experience together.", es: "Se siente muy bien compartir lo que aprendemos y vivimos juntos." }
            ],
            ejerciciosBase: [
              { pregunta: "Friendly opening line for a short letter or message to a friend:", opciones: ["Hi! I hope you're doing well.", "Turn left at the bank.", "Don't throw trash here."], correcta: 0, porqueError: "'Hi! I hope you're doing well.' es un saludo adecuado para una carta o mensaje." },
              { pregunta: "Good closing line for a friendly letter:", opciones: ["Take care and write back soon!", "First, wash the apples.", "There is a bridge."], correcta: 0, porqueError: "'Take care and write back soon!' cierra de forma natural un mensaje amistoso." },
              { pregunta: "In a short story, 'Suddenly...' helps introduce:", opciones: ["an unexpected event", "a closing signature", "a price tag"], correcta: 0, porqueError: "'Suddenly' aporta un giro o suceso inesperado en la historia." },
              { pregunta: "In a dialogue asking for directions, you can ask:", opciones: ["How do I get to the library?", "What is your favorite song?", "How many apples do you have?"], correcta: 0, porqueError: "'How do I get to the library?' pregunta cómo llegar a ese lugar." },
              { pregunta: "Integrating habits and preferences: 'I like ___ and I often practice on Saturdays.'", opciones: ["playing basketball", "play basketball", "played"], correcta: 0, porqueError: "Con 'I like' usamos la forma '-ing': 'playing basketball'." }
            ],
            resumenUnidad: "Integraste los aprendizajes de Tercer Semestre en diálogos, cartas breves e historias cortas.",
            puntosClave: [
              "Adapta el formato (diálogo, carta o historia corta) al propósito comunicativo de tu tarea integradora."
            ]
          })
        ]
      }
    ],

    renderHtml() {
      return window.KluandMotor.renderModulo("s3", {
        gradiente: "linear-gradient(135deg,#0ea5e9 0%,#2563eb 100%)",
        sombra: "#1d4ed8",
        acento: "#2563eb",
        borde: "#bfdbfe",
        badgeBg: "#dbeafe",
        badgeText: "#1e40af"
      });
    }
  };
})();


