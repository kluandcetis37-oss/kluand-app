window.KluandSemestre1 = {
  titulo: "Semestre 1 · Inglés I — To Be, or Not to Be, That Is the Question",
  subtitulo: "8 propósitos formativos (2.5% cada uno · 20% del avance total)",
  propositos: [
    {
      id: "p1",
      num: 1,
      titulo: "Saludos, presentaciones y datos personales",
      tema: "Greetings, introductions & personal info",
      explicacion: "En inglés usamos frases cotidianas para saludar según la hora del día y dar información básica como nombre, edad y lugar de origen.",
      ejemplos: [
        { en: "Hello! My name is Sofía and I am fifteen years old.", es: "¡Hola! Me llamo Sofía y tengo quince años." },
        { en: "Nice to meet you. I am from Mexico.", es: "Gusto en conocerte. Soy de México." }
      ],
      pregunta: "Elige la respuesta correcta para: 'Nice to meet you!'",
      opciones: [
        "Nice to meet you too!",
        "I am fifteen years old.",
        "See you tomorrow."
      ],
      correcta: 0
    },
    {
      id: "p2",
      num: 2,
      titulo: "El verbo To Be en presente (afirmativo)",
      tema: "Verb To Be — Affirmative (am, is, are)",
      explicacion: "El verbo 'to be' (ser o estar) cambia según el pronombre: 'I am', 'he/she/it is' y 'we/you/they are'. En español solemos decir 'tengo 16 años', pero en inglés decimos 'I am 16'.",
      ejemplos: [
        { en: "She is a student at CETIs 37.", es: "Ella es estudiante en el CETIs 37." },
        { en: "We are ready for English class.", es: "Nosotros estamos listos para la clase de inglés." }
      ],
      pregunta: "¿Cuál forma del verbo 'to be' completa correctamente: 'They ___ my classmates.'?",
      opciones: ["am", "is", "are"],
      correcta: 2
    },
    {
      id: "p3",
      num: 3,
      titulo: "El verbo To Be en negativo y preguntas",
      tema: "Verb To Be — Negative & Questions",
      explicacion: "Para negar agregamos 'not' después del verbo ('am not', 'is not / isn't', 'are not / aren't'). Para hacer preguntas simples, colocamos 'Am', 'Is' o 'Are' al principio.",
      ejemplos: [
        { en: "He isn't tired today.", es: "Él no está cansado hoy." },
        { en: "Are you from Ecatepec?", es: "¿Eres de Ecatepec?" }
      ],
      pregunta: "Elige la forma negativa correcta para: 'I ___ busy right now.'",
      opciones: ["aren't", "am not", "isn't"],
      correcta: 1
    },
    {
      id: "p4",
      num: 4,
      titulo: "Artículos indefinidos (a / an) y objetos del aula",
      tema: "Indefinite articles (a / an) & classroom objects",
      explicacion: "Usamos 'a' antes de un sonido de consonante (a book, a pen) y 'an' antes de un sonido de vocal (an apple, an eraser).",
      ejemplos: [
        { en: "I have a notebook and a ruler.", es: "Tengo una libreta y una regla." },
        { en: "She needs an eraser for her pencil.", es: "Ella necesita una goma para su lápiz." }
      ],
      pregunta: "Completa la oración: 'Please pass me ___ orange marker.'",
      opciones: ["a", "an", "are"],
      correcta: 1
    },
    {
      id: "p5",
      num: 5,
      titulo: "Adjetivos posesivos y la familia",
      tema: "Possessive adjectives & family members",
      explicacion: "Los adjetivos posesivos indican a quién pertenece algo y van antes del sustantivo: my (mi), your (tu/su), his (su de él), her (su de ella), our (nuestro), their (su de ellos).",
      ejemplos: [
        { en: "Her mother is a teacher.", es: "Su mamá (de ella) es maestra." },
        { en: "Our parents support us every day.", es: "Nuestros padres nos apoyan todos los días." }
      ],
      pregunta: "Completa: 'Carlos loves ___ little brother.'",
      opciones: ["her", "his", "their"],
      correcta: 1
    },
    {
      id: "p6",
      num: 6,
      titulo: "Demostrativos (this, that, these, those)",
      tema: "Demonstratives — Singular & Plural",
      explicacion: "'This' y 'these' señalan lo que está cerca (singular y plural, respectivamente). 'That' y 'those' señalan lo que está lejos (singular y plural).",
      ejemplos: [
        { en: "This is my phone right here.", es: "Este es mi teléfono aquí mismo." },
        { en: "Those are my friends over there.", es: "Aquellos son mis amigos allá." }
      ],
      pregunta: "¿Qué palabra usarías para señalar varios libros lejos de ti?",
      opciones: ["This", "That", "Those"],
      correcta: 2
    },
    {
      id: "p7",
      num: 7,
      titulo: "Números, días de la semana, meses y la hora",
      tema: "Numbers, days, months & telling time",
      explicacion: "Para días y meses siempre usamos mayúscula inicial en inglés (Monday, November). Para decir la hora exacta decimos 'It is...' seguido de la hora.",
      ejemplos: [
        { en: "Our English exam is on Friday at nine o'clock.", es: "Nuestro examen de inglés es el viernes a las nueve en punto." },
        { en: "My birthday is in October.", es: "Mi cumpleaños es en octubre." }
      ],
      pregunta: "¿Cómo se escribe correctamente el día miércoles en inglés?",
      opciones: ["wednesday", "Wednesday", "Wensday"],
      correcta: 1
    },
    {
      id: "p8",
      num: 8,
      titulo: "Presentación personal integral (integrador del semestre)",
      tema: "Complete personal profile & self-introduction",
      explicacion: "Integra saludos, verbo 'to be', edad, ocupación y gustos básicos para presentarte con confianza en inglés.",
      ejemplos: [
        { en: "Hi everyone! My name is Mateo, I am sixteen, and I am a high school student.", es: "¡Hola a todos! Me llamo Mateo, tengo dieciséis años y soy estudiante de bachillerato." },
        { en: "This is my favorite subject and I am excited to learn.", es: "Esta es mi materia favorita y estoy emocionado por aprender." }
      ],
      pregunta: "Si te presentas diciendo tu nombre y edad, ¿qué frase es correcta?",
      opciones: [
        "My name is Ana and I have sixteen years.",
        "My name is Ana and I am sixteen years old.",
        "My name are Ana and I am sixteen."
      ],
      correcta: 1
    }
  ],

  hablar(texto) {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
      const voz = new SpeechSynthesisUtterance(texto);
      voz.lang = "en-US";
      voz.rate = 0.92;
      window.speechSynthesis.speak(voz);
    }
  },

  responder(idxProp, idxOp) {
    const p = this.propositos[idxProp];
    const fb = document.getElementById(`fb-s1-${p.id}`);
    if (!fb) return;

    if (idxOp === p.correcta) {
      if (!state.progress.s1) state.progress.s1 = {};
      state.progress.s1[p.id] = true;
      saveState();
      fb.innerHTML = `<div class="alert alert-success">¡Muy bien! Propósito ${p.num} completado (+2.5% de avance).</div>`;
      setTimeout(() => render(), 650);
    } else {
      fb.innerHTML = `<div class="alert alert-error">Casi lo tienes. Revisa la explicación del propósito ${p.num} e inténtalo de nuevo.</div>`;
    }
  },

  renderHtml() {
    const progS1 = state.progress.s1 || {};
    const completados = this.propositos.filter(p => Boolean(progS1[p.id])).length;
    const pct = completados * 2.5;

    const tarjetas = this.propositos.map((p, i) => {
      const hecho = Boolean(progS1[p.id]);
      const ejemplosHtml = p.ejemplos.map(ej => `
        <div style="margin:8px 0; padding:8px 10px; background:rgba(0,0,0,0.03); border-radius:8px;">
          <div><strong>EN:</strong> ${ej.en}
            <button type="button" class="btn" style="padding:2px 8px; margin-left:6px; font-size:12px;" onclick="window.KluandSemestre1.hablar('${ej.en.replace(/'/g, "\\'")}')">🔊 Escuchar</button>
          </div>
          <div style="opacity:0.85; font-size:0.95em;"><strong>ES:</strong> ${ej.es}</div>
        </div>
      `).join("");

      const opcionesHtml = p.opciones.map((op, opIdx) => `
        <button type="button" class="btn" style="margin:4px 6px 4px 0; text-align:left;" onclick="window.KluandSemestre1.responder(${i}, ${opIdx})">
          ${op}
        </button>
      `).join("");

      return `
        <div class="card" style="margin-bottom:16px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; flex-wrap:wrap;">
            <h3 style="margin:0;">Propósito ${p.num}: ${p.titulo}</h3>
            <span>${hecho ? "✅ Completado (+2.5%)" : "⏳ Pendiente"}</span>
          </div>
          <p style="opacity:0.8; margin:4px 0 10px;"><em>${p.tema}</em></p>
          <p>${p.explicacion}</p>
          ${ejemplosHtml}
          <div style="margin-top:12px;">
            <strong>Mini-práctica:</strong> ${p.pregunta}
            <div style="margin-top:6px;">${opcionesHtml}</div>
            <div id="fb-s1-${p.id}" style="margin-top:8px;"></div>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="card" style="margin-bottom:16px;">
        <button type="button" class="btn" onclick="navigate('temas')">← Volver a Temas</button>
        <h2 style="margin-top:12px;">${this.titulo}</h2>
        <p>${this.subtitulo}</p>
        <p><strong>Progreso del Semestre 1:</strong> ${completados} de 8 propósitos (${pct}% / 20%)</p>
      </div>
      ${tarjetas}
    `;
  }
};
