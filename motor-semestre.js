(function () {
  const estadoMotor = {
    moduloKey: null,
    vista: "propositos", // "propositos" | "contenidos" | "explicacion" | "ejercicios" | "resumen"
    propositoIdx: 0,
    contenidoIdx: 0,
    respuestas: {},
    seleccionTemario: null
  };

  const TEMARIO_OFICIAL_S1_S3 = [
    {
      key: "s1",
      ruta: "semestre-1",
      titulo: "Primer Semestre: To Be, or Not to Be, That Is the Question",
      propositos: [
        {
          icono: "1️⃣",
          titulo: "Propósito formativo 1: Se presenta y presenta a otras personas en distintos contextos sociales y culturales",
          contenidos: [
            "Contenido formativo 1 - Verbo to be (afirmativa)",
            "Contenido formativo 2 - Pronombres personales",
            "Contenido formativo 3 - Sustantivos: comunes y propios; singulares y plurales",
            "Contenido formativo 4 - Información personal (name, age, nationality)",
            "Contenido formativo 5 - Números cardinales y ordinales",
            "Contenido formativo 6 - Países, nacionalidades",
            "Contenido formativo 7 - Saludos formales e informales"
          ]
        },
        {
          icono: "2️⃣",
          titulo: "Propósito formativo 2: Sigue indicaciones y participa en interacciones básicas dentro del aula.",
          contenidos: [
            "Contenido formativo 1 - Imperativos (formas afirmativa y negativa)",
            "Contenido formativo 2 - Instrucciones y materiales comunes del aula",
            "Contenido formativo 3 - Verbos frecuentes para actividades escolares (open, close, read, listen)",
            "Contenido formativo 4 - Expresiones útiles para la interacción en clase (How do you say... in English?; May I go to the bathroom? Can you repeat that, please?)"
          ]
        },
        {
          icono: "3️⃣",
          titulo: "Propósito formativo 3: Identifica y describe objetos y espacios cotidianos del hogar o la escuela",
          contenidos: [
            "Contenido formativo 1 - Adjetivos comunes",
            "Contenido formativo 2 - Demostrativos (this, that, these, those)",
            "Contenido formativo 3 - Artículos definidos e indefinidos (the, a, an)",
            "Contenido formativo 4 - Objetos del aula y del hogar",
            "Contenido formativo 5 - Muebles",
            "Contenido formativo 6 - Colores y tamaños"
          ]
        },
        {
          icono: "4️⃣",
          titulo: "Propósito formativo 4: Solicita y proporciona información personal básica en contextos escolares y comunitarios",
          contenidos: [
            "Contenido formativo 1 - Verbo to be (formas interrogativa y negativa)",
            "Contenido formativo 2 - Preguntas cerradas (yes/no)",
            "Contenido formativo 3 - Adjetivos posesivos (my, your, his, etc.)",
            "Contenido formativo 4 - Números de teléfono y direcciones",
            "Contenido formativo 5 - Alfabeto y deletreo básico (para aclarar su nombre y apellido y dar correo electrónico)",
            "Contenido formativo 6 - Profesiones comunes en contexto (teacher, doctor, cook, driver, etc.) y vocabulario escolar"
          ]
        },
        {
          icono: "5️⃣",
          titulo: "Propósito formativo 5: Hace preguntas sencillas para obtener información general",
          contenidos: [
            "Contenido formativo 1 - Preguntas abiertas con wh- (what, where, when, who, how)",
            "Contenido formativo 2 - Verbo to be (revisión de la forma interrogativa)",
            "Contenido formativo 3 - Orden de las palabras en preguntas",
            "Contenido formativo 4 - Preposiciones de tiempo (in, on, at)",
            "Contenido formativo 5 - Años, días y meses",
            "Contenido formativo 6 - Horas y momentos del día",
            "Contenido formativo 7 - Lugares en la comunidad",
            "Contenido formativo 8 - Materias escolares"
          ]
        },
        {
          icono: "6️⃣",
          titulo: "Propósito formativo 6: Describe personas, vestimenta y clima en contextos cotidianos, respetando la diversidad",
          contenidos: [
            "Contenido formativo 1 - There is/are",
            "Contenido formativo 2 - Preposiciones de lugar (in, on, under)",
            "Contenido formativo 3 - Características físicas (tall, short, etc.)",
            "Contenido formativo 4 - Lugares de la localidad (park, school, hospital, etc.)",
            "Contenido formativo 5 - Habitaciones de la casa",
            "Contenido formativo 6 - Objetos cotidianos"
          ]
        },
        {
          icono: "7️⃣",
          titulo: "Propósito formativo 7: Expresa gustos y opiniones simples en situaciones cotidianas",
          contenidos: [
            "Contenido formativo 1 - Revisión de preguntas abiertas con wh- (what, where, when, who, how, why)",
            "Contenido formativo 2 - Uso de favorite en frases simples y uso de prefer (My favorite color is blue; I prefer coffee.)",
            "Contenido formativo 3 - Verbo-ing (gerundio)",
            "Contenido formativo 4 - Intensificadores básicos (very)",
            "Contenido formativo 5 - Adjetivos (big/small, hot/cold)",
            "Contenido formativo 6 - Actividades y eventos comunes (party, study, etc.) y pasatiempos",
            "Contenido formativo 7 - Conjunciones: because, and, so (para responder y dar razones)"
          ]
        },
        {
          icono: "8️⃣",
          titulo: "Propósito formativo 8: Expresar pertenencia de forma clara y respetuosa",
          contenidos: [
            "Contenido formativo 1 - Pronombres posesivos (mine, yours, his, hers)",
            "Contenido formativo 2 - Genitivo sajón (‘s) con nombres propios en singular (It’s María’s)",
            "Contenido formativo 3 - Preguntas con whose (Whose pencil is this?)",
            "Contenido formativo 4 - Objetos personales y escolares",
            "Contenido formativo 5 - Colores y materiales",
            "Contenido formativo 6 - Frases simples para indicar pertenencia (It’s Ana’s; It’s mine)"
          ]
        }
      ]
    },
    {
      key: "s2",
      ruta: "semestre-2",
      titulo: "Segundo Semestre: These Are a Few of My Favorite Things",
      propositos: [
        {
          icono: "1️⃣",
          titulo: "Propósito formativo 1: Describe rutinas diarias y actividades cotidianas en casa, la escuela o la comunidad",
          contenidos: [
            "Presente simple (forma afirmativa)",
            "Adverbios de frecuencia (always, usually, sometimes, never)",
            "Verbos comunes en tercera persona (he/she)",
            "Rutinas diarias",
            "Actividades escolares y del hogar",
            "Expresiones de tiempo y horarios"
          ]
        },
        {
          icono: "2️⃣",
          titulo: "Propósito formativo 2: Habla sobre lo que hacen otras personas en su tiempo libre y cuándo lo hacen.",
          contenidos: [
            "Presente simple (forma negativa)",
            "Preguntas con do/does",
            "Respuestas cortas",
            "Pasatiempos y actividades de ocio",
            "Revisión de días de la semana",
            "Momentos del día (in the morning, at night)"
          ]
        },
        {
          icono: "3️⃣",
          titulo: "Propósito formativo 3: Expresa habilidades y pide o da permiso en situaciones cotidianas",
          contenidos: [
            "Can / Can’t (habilidad y permiso)",
            "Preguntas y respuestas con can",
            "Habilidades comunes (play the guitar, swim, cook)",
            "Normas del aula y del hogar",
            "Actividades escolares y reglas"
          ]
        },
        {
          icono: "4️⃣",
          titulo: "Propósito formativo 4: Describe personas, vestimenta y clima respetando la diversidad y el contexto cultural",
          contenidos: [
            "Verbo to be (revisión)",
            "Have/has",
            "Adjetivos posesivos (his, her, their)",
            "Present continuous para descripciones",
            "Características físicas y vestimenta",
            "Clima y estaciones",
            "Adjetivos relacionados con el clima y la ropa"
          ]
        },
        {
          icono: "5️⃣",
          titulo: "Propósito formativo 5: Compara personas, lugares y objetos en contextos cercanos",
          contenidos: [
            "Comparativos (bigger than, more interesting than)",
            "Adjetivos de una y dos sílabas",
            "Personas, lugares y objetos",
            "Preferencias y elecciones"
          ]
        },
        {
          icono: "6️⃣",
          titulo: "Propósito formativo 6: Pregunta cómo llegar a un lugar y orienta a otras personas en su comunidad",
          contenidos: [
            "Imperativos (go straight, turn left)",
            "There is/are (revisión)",
            "Preposiciones de movimiento (into, across, next to)",
            "Lugares en la ciudad",
            "Medios de transporte",
            "Indicaciones de ubicación"
          ]
        },
        {
          icono: "7️⃣",
          titulo: "Propósito formativo 7: Participa en intercambios cotidianos sobre necesidades personales o comunitarias",
          contenidos: [
            "Would like + sustantivo/infinitivo (I’d like a coffee; I’d like to go to the park.)",
            "How much / How many",
            "Sustantivos contables e incontables",
            "Alimentos y bebidas",
            "Precios y cantidades"
          ]
        },
        {
          icono: "8️⃣",
          titulo: "Propósito formativo 8: Consolida aprendizajes clave en contextos escolares y comunitarios",
          contenidos: [
            "Presente simple (revisión general: singular vs. plural, primera y tercera persona)",
            "Vocabulario complementario",
            "Números cardinales (hasta centenas o millares)",
            "Números ordinales (1st, 2nd, 3rd...)",
            "Deletreo de nombres y palabras comunes"
          ]
        }
      ]
    },
    {
      key: "s3",
      ruta: "semestre-3",
      titulo: "Tercer Semestre: What We Were, We Share",
      propositos: [
        {
          icono: "1️⃣",
          titulo: "Propósito formativo 1: Habla sobre rutinas pasadas y recientes en la vida cotidiana.",
          contenidos: [
            "Pasado simple (verbos regulares)",
            "Expresiones de tiempo pasado (yesterday, last week)",
            "Actividades diarias",
            "Rutinas escolares y del hogar"
          ]
        },
        {
          icono: "2️⃣",
          titulo: "Propósito formativo 2: Comparte experiencias personales recientes.",
          contenidos: [
            "Presente perfecto (Have/has + past participle) (introducción) para experiencias personales",
            "Actividades con amigos, familia o comunidad",
            "Eventos escolares o culturales"
          ]
        },
        {
          icono: "3️⃣",
          titulo: "Propósito formativo 3: Describe lugares conocidos y actividades que se pueden realizar ahí",
          contenidos: [
            "There is/are (revisión)",
            "Can para expresar posibilidad (formas afirmativa y negativa)",
            "Preposiciones de lugar (between, next to, in front of, behind)",
            "Lugares públicos y naturales (city hall, forest, river, etc.)",
            "Actividades recreativas"
          ]
        },
        {
          icono: "4️⃣",
          titulo: "Propósito formativo 4: Habla sobre hábitos, frecuencia y preferencias en la vida cotidiana",
          contenidos: [
            "Adverbios de frecuencia (revisión y expansión: often, sometimes, rarely)",
            "Comparativos y superlativos",
            "Uso de like + noun / verb-ing (I like music; He likes playing football; They don’t like studying at night.)",
            "Comida, música, deportes, uso del tiempo libre"
          ]
        },
        {
          icono: "5️⃣",
          titulo: "Propósito formativo 5: Habla sobre responsabilidades y normas en la casa, la escuela o la comunidad",
          contenidos: [
            "Must / mustn’t",
            "Have to / don’t have to",
            "Reglas del aula (más complejas)",
            "Tareas del hogar",
            "Convivencia comunitaria"
          ]
        },
        {
          icono: "6️⃣",
          titulo: "Propósito formativo 6: Pide, da y entiende instrucciones más completas",
          contenidos: [
            "Imperativos para dar indicaciones (Walk straight until you see the park; Don’t forget to bring your ID; Speak clearly.)",
            "Conectores secuenciales (first, then, after that, finally)",
            "Indicaciones y procesos simples (recetas, instrucciones digitales, tareas prácticas)",
            "Rutinas cotidianas o procedimientos escolares/comunitarios (cómo registrarse, cómo reciclar, cómo usar una aplicación digital escolar)"
          ]
        },
        {
          icono: "7️⃣",
          titulo: "Propósito formativo 7: Relata eventos cotidianos y su secuencia",
          contenidos: [
            "Pasado simple (verbos irregulares básicos)",
            "Conectores narrativos (then, after, later, suddenly)",
            "Anécdotas personales",
            "Experiencias escolares"
          ]
        },
        {
          icono: "8️⃣",
          titulo: "Propósito formativo 8: Consolida lo aprendido mediante actividades significativas y producción guiada",
          contenidos: [
            "Revisión de presente perfecto y pasado simple",
            "Uso integrado de conectores, verbos modales y descripciones",
            "Textos breves orales y escritos (experiencias, descripciones, recomendaciones)",
            "Tareas integradoras (diálogos, cartas, historias cortas)"
          ]
        }
      ]
    }
  ];

  function obtenerSemestrePorKey(moduloKey) {
    let mod = null;
    if (moduloKey === "s1" && window.KluandSemestre1) mod = window.KluandSemestre1;
    else if (moduloKey === "s2" && window.KluandSemestre2) mod = window.KluandSemestre2;
    else if (moduloKey === "s3" && window.KluandSemestre3) mod = window.KluandSemestre3;
    else if (moduloKey === "s4" && window.KluandSemestre4) mod = window.KluandSemestre4;
    else if (moduloKey === "s5" && window.KluandSemestre5) mod = window.KluandSemestre5;
    if (!mod) return null;
    return mod.data && Array.isArray(mod.data.propositos) ? mod.data : mod;
  }

  function escapeHtml(texto) {
    return String(texto ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function hablarIngles(texto) {
    const limpio = String(texto || "").replace(/___+/g, "blank");
    if (typeof window.speakEnglish === "function") {
      window.speakEnglish(limpio);
    } else if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(limpio);
      utter.lang = "en-US";
      utter.rate = 0.92;
      window.speechSynthesis.speak(utter);
    }
  }

  function toB64(texto) {
    const bytes = new TextEncoder().encode(String(texto || ""));
    let bin = "";
    bytes.forEach((b) => {
      bin += String.fromCharCode(b);
    });
    return btoa(bin);
  }

  window.kluandHablarIngles = function (textoBase64) {
    try {
      const bytes = Uint8Array.from(atob(textoBase64), (c) => c.charCodeAt(0));
      const texto = new TextDecoder().decode(bytes);
      hablarIngles(texto);
    } catch (_) {
      hablarIngles(textoBase64);
    }
  };

  function refrescarVista() {
    if (typeof window.render === "function") {
      window.render();
    } else if (typeof window.renderApp === "function") {
      window.renderApp();
    }
    window.scrollTo(0, 0);
  }

  window.kluandAbrirProposito = function (idx) {
    estadoMotor.propositoIdx = Number(idx) || 0;
    estadoMotor.contenidoIdx = 0;
    estadoMotor.vista = "contenidos";
    estadoMotor.seleccionTemario = null;
    refrescarVista();
  };

  window.kluandAbrirContenido = function (idx) {
    estadoMotor.contenidoIdx = Number(idx) || 0;
    estadoMotor.vista = "explicacion";
    estadoMotor.seleccionTemario = null;
    refrescarVista();
  };

  window.kluandIrVistaTema = function (vistaDestino) {
    if (["propositos", "contenidos", "explicacion", "ejercicios", "resumen"].includes(vistaDestino)) {
      estadoMotor.vista = vistaDestino;
      refrescarVista();
    }
  };

  window.kluandMotorResponder = function (contenidoId, ejIdx, opcionIdx) {
    estadoMotor.respuestas[`${contenidoId}__${ejIdx}`] = Number(opcionIdx);
    if (typeof window.render === "function") {
      window.render();
    } else if (typeof window.renderApp === "function") {
      window.renderApp();
    }
  };

  window.kluandMotorReiniciar = function (contenidoId, total) {
    for (let i = 0; i < total; i++) {
      delete estadoMotor.respuestas[`${contenidoId}__${i}`];
    }
    if (typeof window.render === "function") {
      window.render();
    } else if (typeof window.renderApp === "function") {
      window.renderApp();
    }
  };

  window.kluandMotorRetrocederSiAplica = function () {
    if (estadoMotor.vista === "resumen") {
      estadoMotor.vista = "ejercicios";
      refrescarVista();
      return true;
    }
    if (estadoMotor.vista === "ejercicios") {
      estadoMotor.vista = "explicacion";
      refrescarVista();
      return true;
    }
    if (estadoMotor.vista === "explicacion") {
      estadoMotor.vista = "contenidos";
      refrescarVista();
      return true;
    }
    if (estadoMotor.vista === "contenidos") {
      estadoMotor.vista = "propositos";
      refrescarVista();
      return true;
    }
    return false;
  };

  function resolverIndiceCorrecto(ej) {
    if (typeof ej.correcta === "number") return ej.correcta;
    if (Array.isArray(ej.opciones)) {
      const idx = ej.opciones.indexOf(ej.correcta);
      if (idx !== -1) return idx;
    }
    return 0;
  }

  function estiloBotonPrimario(cfg) {
    return `background:${cfg.gradiente};color:#ffffff;border:none;border-bottom:4px solid ${cfg.sombra};border-radius:16px;font-weight:800;letter-spacing:0.2px;box-shadow:0 8px 16px -8px rgba(15,23,42,0.35);`;
  }

  function estiloBotonSecundario(cfg) {
    return `background:#ffffff;color:${cfg.acento};border:2px solid ${cfg.borde};border-bottom:4px solid ${cfg.sombra};border-radius:16px;font-weight:800;box-shadow:0 4px 10px -6px rgba(15,23,42,0.14);`;
  }

  function renderBarraEtapasTema(vistaActual, cfg) {
    const etapas = [
      { key: "explicacion", num: "1", label: "Explanation & Examples" },
      { key: "ejercicios", num: "2", label: "Exercises" },
      { key: "resumen", num: "3", label: "Summary & Key Points" }
    ];

    return `
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:18px;padding:8px;border-radius:18px;background:#f1f5f9;border:2px solid #e2e8f0;">
        ${etapas
          .map((et) => {
            const activa = vistaActual === et.key;
            return `
              <button type="button"
                style="flex:1;min-width:140px;padding:10px 12px;border-radius:14px;font-size:0.84rem;display:flex;align-items:center;justify-content:center;gap:7px;${
                  activa
                    ? `${estiloBotonPrimario(cfg)}`
                    : `background:#ffffff;color:#475569;border:2px solid #e2e8f0;border-bottom:4px solid #cbd5e1;font-weight:800;`
                }"
                onclick="kluandIrVistaTema('${et.key}')">
                <span style="display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:999px;font-size:0.76rem;font-weight:900;${
                  activa ? "background:rgba(255,255,255,0.28);color:#fff;" : `background:${cfg.badgeBg};color:${cfg.badgeText};`
                }">${et.num}</span>
                <span>${escapeHtml(et.label)}</span>
              </button>
            `;
          })
          .join("")}
      </div>
    `;
  }

  function renderTablas(tablas, estilo) {
    if (!Array.isArray(tablas) || tablas.length === 0) return "";
    return tablas
      .map((t) => {
        const ths = (t.encabezados || [])
          .map(
            (h) =>
              `<th style="padding:11px 13px;text-align:left;background:${estilo.badgeBg};color:${estilo.badgeText};border-bottom:2px solid ${estilo.borde};font-size:0.85rem;font-weight:900;">${escapeHtml(h)}</th>`
          )
          .join("");
        const trs = (t.filas || [])
          .map(
            (fila, rIdx) => `
              <tr style="background:${rIdx % 2 === 0 ? "#ffffff" : "#f8fafc"};">
                ${fila
                  .map(
                    (celda, cIdx) =>
                      `<td style="padding:11px 13px;border-bottom:1px solid #e2e8f0;font-size:0.88rem;color:#0f172a;${
                        cIdx === 0 ? "font-weight:800;" : ""
                      }">${escapeHtml(celda)}</td>`
                  )
                  .join("")}
              </tr>
            `
          )
          .join("");

        return `
          <div style="margin:16px 0;">
            ${
              t.titulo
                ? `<div style="font-weight:900;font-size:0.92rem;margin-bottom:8px;color:${estilo.acento};">${escapeHtml(t.titulo)}</div>`
                : ""
            }
            <div style="overflow-x:auto;border:2px solid ${estilo.borde};border-bottom:5px solid ${estilo.borde};border-radius:18px;">
              <table style="width:100%;border-collapse:collapse;">
                <thead><tr>${ths}</tr></thead>
                <tbody>${trs}</tbody>
              </table>
            </div>
          </div>
        `;
      })
      .join("");
  }

  function renderEjemplos(ejemplos, estilo) {
    if (!Array.isArray(ejemplos) || ejemplos.length === 0) return "";
    const cards = ejemplos
      .map((ej, idx) => {
        const b64 = toB64(ej.en);
        return `
          <div style="padding:14px 16px;border-radius:18px;background:#ffffff;border:2px solid #e2e8f0;border-bottom:5px solid #cbd5e1;margin-bottom:11px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;box-shadow:0 8px 16px -12px rgba(15,23,42,0.18);">
            <div style="flex:1;min-width:200px;">
              <div style="font-weight:800;font-size:0.99rem;color:#0f172a;">
                <span style="display:inline-flex;align-items:center;justify-content:center;width:24px;height:24px;border-radius:8px;background:${estilo.badgeBg};color:${estilo.badgeText};font-size:0.82rem;font-weight:900;margin-right:8px;">${idx + 1}</span>${escapeHtml(ej.en)}
              </div>
              <div style="font-size:0.86rem;color:#475569;margin-top:5px;padding-left:32px;">${escapeHtml(ej.es)}</div>
            </div>
            <button type="button" style="padding:8px 14px;font-size:0.84rem;${estiloBotonSecundario(estilo)}" onclick="kluandHablarIngles('${b64}')">🔊 Listen</button>
          </div>
        `;
      })
      .join("");

    return `<div style="margin-top:16px;">${cards}</div>`;
  }

  function renderVistaExplicacion(contenido, cfg) {
    const explicacionHtml = contenido.explicacion
      ? escapeHtml(contenido.explicacion).replace(/\n/g, "<br>")
      : "";

    return `
      <div>
        <div style="padding:18px;border-radius:20px;background:#ffffff;border:2px solid ${cfg.borde};border-bottom:5px solid ${cfg.borde};line-height:1.68;font-size:0.96rem;color:#0f172a;box-shadow:0 8px 16px -12px rgba(15,23,42,0.14);">
          ${explicacionHtml}
        </div>
        ${renderTablas(contenido.tablas, cfg)}
        ${renderEjemplos(contenido.ejemplos, cfg)}

        <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:22px;">
          <button type="button" style="padding:12px 18px;font-size:0.9rem;${estiloBotonSecundario(cfg)}" onclick="kluandIrVistaTema('contenidos')">⬅️ Contents</button>
          <button type="button" style="padding:12px 22px;font-size:0.94rem;${estiloBotonPrimario(cfg)}" onclick="kluandIrVistaTema('ejercicios')">Next: Exercises ➡️</button>
        </div>
      </div>
    `;
  }

  function renderVistaEjercicios(contenido, cfg) {
    const ejercicios = Array.isArray(contenido.ejercicios) ? contenido.ejercicios : [];
    let aciertos = 0;
    let respondidos = 0;

    const itemsHtml = ejercicios
      .map((ej, idx) => {
        const clave = `${contenido.id}__${idx}`;
        const elegidaIdx = estadoMotor.respuestas[clave];
        const yaRespondio = typeof elegidaIdx === "number";
        const correctaIdx = resolverIndiceCorrecto(ej);
        const esCorrecta = yaRespondio && elegidaIdx === correctaIdx;
        const respuestaCorrectaTexto = (ej.opciones || [])[correctaIdx] ?? "";

        if (yaRespondio) {
          respondidos++;
          if (esCorrecta) aciertos++;
        }

        const audioPreguntaB64 = toB64(ej.audio || ej.pregunta);
        const audioRespuestaB64 = toB64(respuestaCorrectaTexto);

        const botones = (ej.opciones || [])
          .map((op, opIdx) => {
            let estiloBtn =
              "background:#f8fafc;color:#0f172a;border:2px solid #cbd5e1;border-bottom:4px solid #94a3b8;";
            if (yaRespondio) {
              if (opIdx === correctaIdx) {
                estiloBtn =
                  "background:#dcfce7;color:#14532d;border:2px solid #22c55e;border-bottom:4px solid #16a34a;font-weight:900;";
              } else if (opIdx === elegidaIdx) {
                estiloBtn =
                  "background:#fee2e2;color:#7f1d1d;border:2px solid #ef4444;border-bottom:4px solid #dc2626;font-weight:900;";
              }
            }
            return `
              <button type="button" style="padding:10px 15px;font-size:0.9rem;border-radius:14px;${estiloBtn}" onclick="kluandMotorResponder('${escapeHtml(contenido.id)}', ${idx}, ${opIdx})">
                ${escapeHtml(op)}
              </button>
            `;
          })
          .join("");

        let feedback = "";
        if (yaRespondio) {
          if (esCorrecta) {
            feedback = `
              <div class="alert alert-success" style="margin-top:12px;margin-bottom:0;border-radius:14px;border-bottom:4px solid #4ade80;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <span>✅ <strong>${escapeHtml(respuestaCorrectaTexto)}</strong></span>
                <button type="button" style="padding:6px 12px;font-size:0.8rem;${estiloBotonSecundario(cfg)}" onclick="kluandHablarIngles('${audioRespuestaB64}')">🔊 Listen</button>
              </div>
            `;
          } else {
            const explicacionError = ej.porqueError || ej.retroalimentacion || "";
            feedback = `
              <div class="alert alert-error" style="margin-top:12px;margin-bottom:0;border-radius:14px;border-bottom:4px solid #f87171;">
                ${explicacionError ? `<div style="margin-bottom:6px;">${escapeHtml(explicacionError)}</div>` : ""}
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <span>Answer: <strong>${escapeHtml(respuestaCorrectaTexto)}</strong></span>
                  <button type="button" style="padding:6px 12px;font-size:0.8rem;${estiloBotonSecundario(cfg)}" onclick="kluandHablarIngles('${audioRespuestaB64}')">🔊 Listen</button>
                </div>
              </div>
            `;
          }
        }

        return `
          <div style="padding:16px 18px;border-radius:20px;background:#ffffff;border:2px solid #e2e8f0;border-bottom:5px solid #cbd5e1;margin-bottom:13px;box-shadow:0 8px 16px -12px rgba(15,23,42,0.16);">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:12px;">
              <div style="font-weight:800;font-size:0.98rem;color:#0f172a;"><span style="color:${cfg.acento};font-weight:900;margin-right:6px;">${idx + 1}.</span>${escapeHtml(ej.pregunta)}</div>
              <button type="button" style="padding:7px 12px;font-size:0.82rem;flex-shrink:0;${estiloBotonSecundario(cfg)}" onclick="kluandHablarIngles('${audioPreguntaB64}')">🔊 Listen</button>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${botones}
            </div>
            ${feedback}
          </div>
        `;
      })
      .join("");

    const pctScore = ejercicios.length > 0 ? Math.round((aciertos / ejercicios.length) * 100) : 0;

    return `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:14px;padding:12px 16px;border-radius:18px;background:#ffffff;border:2px solid ${cfg.borde};border-bottom:4px solid ${cfg.borde};">
          <div style="flex:1;min-width:180px;">
            <span style="display:inline-block;font-size:0.88rem;font-weight:900;padding:5px 13px;border-radius:999px;background:${cfg.badgeBg};color:${cfg.badgeText};">
              Score: ${aciertos} / ${ejercicios.length} (${respondidos}/${ejercicios.length})
            </span>
            <div style="height:8px;background:#e2e8f0;border-radius:999px;overflow:hidden;margin-top:8px;">
              <div style="width:${pctScore}%;height:100%;background:${cfg.gradiente};transition:width 0.3s ease;"></div>
            </div>
          </div>
          <button type="button" style="padding:8px 14px;font-size:0.82rem;${estiloBotonSecundario(cfg)}" onclick="kluandMotorReiniciar('${escapeHtml(contenido.id)}', ${ejercicios.length})">Reset</button>
        </div>

        ${itemsHtml}

        <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:22px;">
          <button type="button" style="padding:12px 18px;font-size:0.9rem;${estiloBotonSecundario(cfg)}" onclick="kluandIrVistaTema('explicacion')">⬅️ Explanation</button>
          <button type="button" style="padding:12px 22px;font-size:0.94rem;${estiloBotonPrimario(cfg)}" onclick="kluandIrVistaTema('resumen')">Next: Summary ➡️</button>
        </div>
      </div>
    `;
  }

  function renderVistaResumen(contenido, cfg) {
    const puntos = Array.isArray(contenido.puntosClave) ? contenido.puntosClave : [];
    const lis = puntos
      .map(
        (p) =>
          `<li style="margin-bottom:9px;padding:10px 14px;border-radius:14px;background:#ffffff;border:2px solid ${cfg.borde};border-bottom:4px solid ${cfg.borde};font-weight:700;color:#0f172a;">✨ ${escapeHtml(p)}</li>`
      )
      .join("");

    return `
      <div>
        <div style="padding:20px;border-radius:20px;background:${cfg.badgeBg};border:2px solid ${cfg.borde};border-bottom:6px solid ${cfg.borde};box-shadow:0 8px 18px -12px rgba(15,23,42,0.18);">
          ${
            contenido.resumenUnidad
              ? `<p style="margin:0 0 14px 0;font-size:1rem;font-weight:900;color:${cfg.badgeText};">${escapeHtml(contenido.resumenUnidad)}</p>`
              : ""
          }
          ${
            lis
              ? `<ul style="list-style:none;margin:0;padding:0;font-size:0.94rem;line-height:1.5;">${lis}</ul>`
              : ""
          }
        </div>

        <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:22px;">
          <button type="button" style="padding:12px 18px;font-size:0.9rem;${estiloBotonSecundario(cfg)}" onclick="kluandIrVistaTema('ejercicios')">⬅️ Exercises</button>
          <button type="button" style="padding:12px 22px;font-size:0.94rem;${estiloBotonPrimario(cfg)}" onclick="kluandIrVistaTema('contenidos')">Contents ➡️</button>
        </div>
      </div>
    `;
  }

  window.KluandMotor = {
    irAElemento(moduloKey, propositoIdx, contenidoIdx = null) {
      const bloqueTemario = TEMARIO_OFICIAL_S1_S3.find((b) => b.key === moduloKey);
      if (!bloqueTemario) return;

      const pIdx = Math.max(0, Math.min(Number(propositoIdx) || 0, bloqueTemario.propositos.length - 1));
      const propTemario = bloqueTemario.propositos[pIdx];
      const listaContTemario = propTemario.contenidos || [];
      const cIdx =
        contenidoIdx !== null && contenidoIdx !== undefined
          ? Math.max(0, Math.min(Number(contenidoIdx) || 0, Math.max(0, listaContTemario.length - 1)))
          : null;

      estadoMotor.moduloKey = moduloKey;
      estadoMotor.propositoIdx = pIdx;
      estadoMotor.contenidoIdx = cIdx !== null ? cIdx : 0;
      estadoMotor.vista = cIdx !== null ? "explicacion" : "contenidos";
      estadoMotor.seleccionTemario = {
        propositoTitulo: propTemario.titulo,
        contenidoTitulo: cIdx !== null ? listaContTemario[cIdx] : null
      };

      const dataCargada = obtenerSemestrePorKey(moduloKey);
      if (dataCargada && Array.isArray(dataCargada.propositos) && dataCargada.propositos[pIdx]) {
        const contCargados = dataCargada.propositos[pIdx].contenidos || [];
        if (cIdx !== null && contCargados[cIdx]) {
          estadoMotor.seleccionTemario = null;
        }
      }

      if (typeof window.navigate === "function") {
        window.navigate(bloqueTemario.ruta, true);
      } else {
        refrescarVista();
      }
    },

    renderTemarioGeneral(filtroSemestre = "todos") {
      const pestanas = [
        { id: "todos", label: "Todos (1.º a 3.º)" },
        { id: "s1", label: "Semestre 1" },
        { id: "s2", label: "Semestre 2" },
        { id: "s3", label: "Semestre 3" }
      ];

      const botonesFiltro = pestanas
        .map((p) => {
          const activa = filtroSemestre === p.id;
          return `
            <button type="button"
              onclick="onTemarioFiltro('${p.id}')"
              style="padding:8px 14px;font-size:0.85rem;border-radius:12px;${
                activa
                  ? "background:linear-gradient(135deg,#9333ea,#ec4899);color:#fff;border:none;border-bottom:3px solid #6b21a8;"
                  : "background:#f1f5f9;color:#0f172a;border:2px solid #cbd5e1;border-bottom:3px solid #94a3b8;"
              }">
              ${escapeHtml(p.label)}
            </button>
          `;
        })
        .join("");

      const filtrados = TEMARIO_OFICIAL_S1_S3.filter(
        (b) => filtroSemestre === "todos" || b.key === filtroSemestre
      );

      const bloquesHtml = filtrados
        .map((bloque) => {
          const propositosHtml = bloque.propositos
            .map((prop, pIdx) => {
              const contenidosHtml = (prop.contenidos || [])
                .map(
                  (cont, cIdx) => `
                    <button type="button"
                      onclick="window.KluandMotor.irAElemento('${bloque.key}', ${pIdx}, ${cIdx})"
                      style="display:block;width:100%;text-align:left;padding:9px 12px;margin-top:6px;background:#f8fafc;color:#0f172a;border:1px solid #cbd5e1;border-left:4px solid #9333ea;border-radius:10px;font-size:0.86rem;font-weight:700;">
                      📄 ${escapeHtml(cont)}
                    </button>
                  `
                )
                .join("");

              return `
                <div style="padding:14px;border-radius:16px;background:#ffffff;border:2px solid #e2e8f0;margin-bottom:12px;">
                  <button type="button"
                    onclick="window.KluandMotor.irAElemento('${bloque.key}', ${pIdx}, null)"
                    style="display:block;width:100%;text-align:left;padding:9px 12px;background:#f3e8ff;color:#6b21a8;border:1px solid #d8b4fe;border-radius:12px;font-size:0.93rem;font-weight:900;">
                    ${escapeHtml(prop.icono || "📘")} ${escapeHtml(prop.titulo)}
                  </button>
                  ${contenidosHtml}
                </div>
              `;
            })
            .join("");

          return `
            <div style="margin-bottom:22px;">
              <div style="padding:12px 16px;border-radius:14px;background:linear-gradient(135deg,#7e22ce,#2563eb);color:#fff;font-weight:900;font-size:1rem;margin-bottom:10px;">
                ${escapeHtml(bloque.titulo)}
              </div>
              ${propositosHtml}
            </div>
          `;
        })
        .join("");

      return `
        <div class="card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
            <h2 style="margin:0;">🗂️ Temario General (1.º a 3.º Semestre)</h2>
            <button type="button" class="btn btn-secondary" style="width:auto;margin-bottom:0;padding:8px 14px;" onclick="navigate('temas')">⬅️ Volver</button>
          </div>
          <p style="color:var(--text-muted);font-size:0.9rem;margin-top:0;">
            Índice del temario vigente (Semestres 1, 2 y 3; Semestres 4 y 5 en construcción). Haz clic en un <strong>Propósito formativo</strong> o en un <strong>Contenido</strong> para ir directo.
          </p>
          <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px;">
            ${botonesFiltro}
          </div>
          ${bloquesHtml}
        </div>
      `;
    },

    renderModulo(moduloKey, estilo = {}) {
      const cfg = {
        gradiente: estilo.gradiente || "linear-gradient(135deg,#1cb0f6 0%,#2563eb 100%)",
        sombra: estilo.sombra || "#1d4ed8",
        acento: estilo.acento || "#0284c7",
        borde: estilo.borde || "#bae6fd",
        badgeBg: estilo.badgeBg || "#e0f2fe",
        badgeText: estilo.badgeText || "#0369a1"
      };

      const data = obtenerSemestrePorKey(moduloKey);
      const bloqueTemario = TEMARIO_OFICIAL_S1_S3.find((b) => b.key === moduloKey);

      if (!data || !Array.isArray(data.propositos) || data.propositos.length === 0) {
        const sel = estadoMotor.seleccionTemario;
        const propFallback = bloqueTemario && bloqueTemario.propositos[estadoMotor.propositoIdx];
        const contsFallback = propFallback ? propFallback.contenidos || [] : [];

        return `
          <div class="card" style="border:2px solid ${cfg.borde};border-bottom:6px solid ${cfg.sombra};">
            <div style="padding:18px 20px;border-radius:20px;background:${cfg.gradiente};color:#ffffff;margin-bottom:16px;border-bottom:5px solid ${cfg.sombra};">
              <div style="font-size:1.12rem;font-weight:900;">${escapeHtml((bloqueTemario && bloqueTemario.titulo) || moduloKey.toUpperCase())}</div>
            </div>
            ${
              sel && sel.propositoTitulo
                ? `<div style="padding:14px 16px;border-radius:16px;background:${cfg.badgeBg};color:${cfg.badgeText};font-weight:800;margin-bottom:14px;">
                    <div>${escapeHtml(sel.propositoTitulo)}</div>
                    ${sel.contenidoTitulo ? `<div style="margin-top:6px;font-size:0.92rem;">Tema seleccionado: ${escapeHtml(sel.contenidoTitulo)}</div>` : ""}
                  </div>`
                : ""
            }
            ${
              contsFallback.length > 0
                ? `<div style="margin-bottom:14px;">
                    <div style="font-weight:800;margin-bottom:8px;">Contenidos del propósito:</div>
                    ${contsFallback.map((c) => `<div style="padding:9px 12px;border-radius:10px;background:#f8fafc;border:1px solid #cbd5e1;margin-bottom:6px;font-weight:700;">• ${escapeHtml(c)}</div>`).join("")}
                  </div>`
                : `<p style="color:var(--text-muted);">Este semestre se encuentra en construcción.</p>`
            }
            <button type="button" style="padding:10px 16px;${estiloBotonSecundario(cfg)}" onclick="navigate('temario')">⬅️ Volver al Temario</button>
          </div>
        `;
      }

      if (estadoMotor.moduloKey !== moduloKey) {
        estadoMotor.moduloKey = moduloKey;
        estadoMotor.propositoIdx = 0;
        estadoMotor.contenidoIdx = 0;
        estadoMotor.vista = "propositos";
        estadoMotor.seleccionTemario = null;
      }

      const pIdx = Math.min(estadoMotor.propositoIdx, data.propositos.length - 1);
      const proposito = data.propositos[pIdx];
      const contenidos = Array.isArray(proposito.contenidos) ? proposito.contenidos : [];
      const cIdx = Math.min(estadoMotor.contenidoIdx, Math.max(0, contenidos.length - 1));
      const contenido = contenidos[cIdx];

      const bannerStyle = `padding:18px 20px;border-radius:20px;background:${cfg.gradiente};color:#ffffff;margin-bottom:18px;border-bottom:5px solid ${cfg.sombra};box-shadow:0 10px 20px -10px rgba(15,23,42,0.35);`;

      // PANTALLA 1: Menú de Propósitos Formativos
      if (estadoMotor.vista === "propositos") {
        const listaPropositos = data.propositos
          .map(
            (p, i) => `
              <div onclick="kluandAbrirProposito(${i})"
                style="padding:16px 18px;border-radius:20px;background:#ffffff;border:2px solid ${cfg.borde};border-bottom:5px solid ${cfg.sombra};margin-bottom:12px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:12px;box-shadow:0 8px 16px -12px rgba(15,23,42,0.2);">
                <div>
                  <div style="font-weight:900;font-size:1rem;color:${cfg.acento};">${escapeHtml(p.icono || "📘")} ${escapeHtml(p.titulo)}</div>
                  ${p.descripcion ? `<div style="font-size:0.87rem;color:#475569;margin-top:5px;line-height:1.45;">${escapeHtml(p.descripcion)}</div>` : ""}
                </div>
                <span style="display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:14px;background:${cfg.badgeBg};color:${cfg.badgeText};font-weight:900;flex-shrink:0;border-bottom:3px solid ${cfg.borde};">➡️</span>
              </div>
            `
          )
          .join("");

        return `
          <div class="card" style="border:2px solid ${cfg.borde};border-bottom:6px solid ${cfg.sombra};">
            <div style="${bannerStyle}">
              <div style="font-size:1.18rem;font-weight:900;">${escapeHtml(data.titulo)}</div>
            </div>
            ${listaPropositos}
          </div>
        `;
      }

      // PANTALLA 2: Menú de Contenidos del Propósito
      if (estadoMotor.vista === "contenidos") {
        const listaContenidos = contenidos
          .map(
            (c, i) => `
              <div onclick="kluandAbrirContenido(${i})"
                style="padding:16px 18px;border-radius:20px;background:#ffffff;border:2px solid ${cfg.borde};border-bottom:5px solid ${cfg.sombra};margin-bottom:12px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:12px;box-shadow:0 8px 16px -12px rgba(15,23,42,0.2);">
                <div>
                  <div style="font-weight:900;font-size:1rem;color:${cfg.acento};">${escapeHtml(c.titulo)}</div>
                  ${c.resumenCorto ? `<div style="font-size:0.87rem;color:#475569;margin-top:5px;line-height:1.45;">${escapeHtml(c.resumenCorto)}</div>` : ""}
                </div>
                <span style="display:inline-flex;align-items:center;justify-content:center;width:40px;height:40px;border-radius:14px;background:${cfg.badgeBg};color:${cfg.badgeText};font-weight:900;flex-shrink:0;border-bottom:3px solid ${cfg.borde};">➡️</span>
              </div>
            `
          )
          .join("");

        const avisoTemario =
          estadoMotor.seleccionTemario && estadoMotor.seleccionTemario.propositoTitulo
            ? `<div style="padding:10px 14px;border-radius:12px;background:${cfg.badgeBg};color:${cfg.badgeText};font-size:0.86rem;font-weight:800;margin-bottom:12px;">
                Desde Temario: ${escapeHtml(estadoMotor.seleccionTemario.propositoTitulo)}
              </div>`
            : "";

        return `
          <div class="card" style="border:2px solid ${cfg.borde};border-bottom:6px solid ${cfg.sombra};">
            <div style="${bannerStyle}">
              <div style="font-size:1.1rem;font-weight:900;">${escapeHtml(proposito.titulo)}</div>
            </div>
            ${avisoTemario}
            ${listaContenidos}
          </div>
        `;
      }

      // PANTALLAS 3, 4 y 5: Explanation & Examples -> Exercises -> Summary & Key Points
      if (!contenido) {
        return `<div class="card"></div>`;
      }

      let cuerpoEtapa = "";
      if (estadoMotor.vista === "ejercicios") {
        cuerpoEtapa = renderVistaEjercicios(contenido, cfg);
      } else if (estadoMotor.vista === "resumen") {
        cuerpoEtapa = renderVistaResumen(contenido, cfg);
      } else {
        cuerpoEtapa = renderVistaExplicacion(contenido, cfg);
      }

      const etiquetaTemario =
        estadoMotor.seleccionTemario && estadoMotor.seleccionTemario.contenidoTitulo
          ? `<div style="padding:9px 14px;border-radius:12px;background:${cfg.badgeBg};color:${cfg.badgeText};font-size:0.85rem;font-weight:800;margin-bottom:12px;">
              Temario: ${escapeHtml(estadoMotor.seleccionTemario.contenidoTitulo)}
            </div>`
          : "";

      return `
        <div class="card" style="border:2px solid ${cfg.borde};border-bottom:6px solid ${cfg.sombra};">
          <div style="${bannerStyle}">
            <div style="font-size:1.12rem;font-weight:900;">${escapeHtml(contenido.titulo)}</div>
          </div>
          ${etiquetaTemario}
          ${renderBarraEtapasTema(estadoMotor.vista, cfg)}
          ${cuerpoEtapa}
        </div>
      `;
    }
  };
})();

