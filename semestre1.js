window.KluandSemestre1 = {
  titulo: "Semestre 1 · Inglés I — To Be, or Not to Be, That Is the Question",
  subtitulo: "8 misiones formativas · Cada misión suma +2.5% a tu avance general",
  propositos: [
    {
      id: "p1",
      num: 1,
      titulo: "Saludos, presentaciones y datos personales",
      tema: "Greetings, introductions & personal info",
      explicacion: "En inglés usamos frases cotidianas para saludar según el momento del día y dar información básica como nombre, edad y lugar de origen.",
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
      explicacion: "El verbo 'to be' (ser o estar) cambia según el pronombre: 'I am', 'he/she/it is' y 'we/you/they are'. En español decimos 'tengo 16 años', pero en inglés decimos 'I am 16'.",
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
      fb.innerHTML = `<div class="alert alert-success" style="border-radius:14px; font-weight:600;">¡Excelente! Misión ${p.num} superada (+2.5% de avance).</div>`;
      setTimeout(() => render(), 600);
    } else {
      fb.innerHTML = `<div class="alert alert-error" style="border-radius:14px; font-weight:600;">¡Casi! Revisa la pista del propósito ${p.num} y vuelve a intentarlo.</div>`;
    }
  },

  renderHtml() {
    const progS1 = state.progress.s1 || {};
    const completados = this.propositos.filter(p => Boolean(progS1[p.id])).length;
    const pct = completados * 2.5;
    const barraPct = Math.round((completados / 8) * 100);
    const letras = ["A", "B", "C", "D"];

    const tarjetas = this.propositos.map((p, i) => {
      const hecho = Boolean(progS1[p.id]);
      const ejemplosHtml = p.ejemplos.map(ej => `
        <div style="margin:10px 0; padding:12px 14px; background:linear-gradient(135deg,#f8fafc,#eef2ff); border:1.5px solid #e0e7ff; border-left:5px solid #6366f1; border-radius:14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
            <span style="font-weight:700; color:#1e1b4b; font-size:1.02em;">🇺🇸 ${ej.en}</span>
            <button type="button" style="background:#58cc02; color:#fff; border:none; border-bottom:4px solid #46a302; border-radius:12px; padding:6px 12px; font-weight:700; font-size:13px; cursor:pointer;" onclick="window.KluandSemestre1.hablar('${ej.en.replace(/'/g, "\\'")}')">🔊 Escuchar</button>
          </div>
          <div style="color:#475569; font-size:0.93em; margin-top:4px;">🇲🇽 ${ej.es}</div>
        </div>
      `).join("");

      const opcionesHtml = p.opciones.map((op, opIdx) => `
        <button type="button" style="display:flex; align-items:center; gap:10px; width:100%; margin:8px 0; padding:12px 14px; background:#ffffff; color:#0f172a; border:2px solid #cbd5e1; border-bottom:4px solid #94a3b8; border-radius:14px; font-weight:600; font-size:0.96em; text-align:left; cursor:pointer; transition:transform 0.1s ease;" onmouseover="this.style.borderColor='#1cb0f6'; this.style.background='#f0f9ff';" onmouseout="this.style.borderColor='#cbd5e1'; this.style.background='#ffffff';" onclick="window.KluandSemestre1.responder(${i}, ${opIdx})">
          <span style="display:inline-flex; align-items:center; justify-content:center; width:28px; height:28px; border-radius:8px; background:#e0f2fe; color:#0369a1; font-weight:800; font-size:13px; flex-shrink:0;">${letras[opIdx] || opIdx + 1}</span>
          <span>${op}</span>
        </button>
      `).join("");

      return `
        <div class="card" style="margin-bottom:20px; border-radius:22px; border:2px solid ${hecho ? '#58cc02' : '#e2e8f0'}; border-bottom:6px solid ${hecho ? '#46a302' : '#cbd5e1'}; padding:20px; background:#ffffff;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap; margin-bottom:6px;">
            <span style="background:${hecho ? '#dcfce7' : '#fef3c7'}; color:${hecho ? '#166534' : '#92400e'}; font-weight:800; font-size:12px; padding:5px 12px; border-radius:999px; letter-spacing:0.3px;">
              ${hecho ? "★ COMPLETADO (+2.5%)" : "⚡ RETO +2.5%"}
            </span>
            <span style="font-size:12px; font-weight:700; color:#64748b;">Misión ${p.num} de 8</span>
          </div>
          <h3 style="margin:6px 0 4px; font-size:1.22em; color:#0f172a;">${p.num}. ${p.titulo}</h3>
          <p style="color:#6366f1; font-weight:700; font-size:0.88em; margin:0 0 12px;">${p.tema}</p>
          <p style="color:#334155; line-height:1.55; margin:0 0 12px;">${p.explicacion}</p>
          ${ejemplosHtml}
          <div style="margin-top:16px; padding-top:14px; border-top:2px dashed #e2e8f0;">
            <div style="font-weight:700; color:#0f172a; margin-bottom:6px;">🎯 Práctica rápida: ${p.pregunta}</div>
            <div>${opcionesHtml}</div>
            <div id="fb-s1-${p.id}" style="margin-top:10px;"></div>
          </div>
        </div>
      `;
    }).join("");

    return `
      <div class="card" style="margin-bottom:20px; border-radius:24px; background:linear-gradient(135deg,#1cb0f6 0%,#58cc02 100%); color:#ffffff; border:none; border-bottom:6px solid #15803d; padding:22px;">
        <button type="button" style="background:rgba(255,255,255,0.22); color:#ffffff; border:2px solid rgba(255,255,255,0.45); border-radius:12px; padding:7px 14px; font-weight:700; cursor:pointer;" onclick="navigate('temas')">← Volver a Temas</button>
        <h2 style="margin:14px 0 6px; font-size:1.45em; color:#ffffff;">${this.titulo}</h2>
        <p style="margin:0 0 14px; opacity:0.95; font-size:0.95em;">${this.subtitulo}</p>
        <div style="background:rgba(255,255,255,0.28); border-radius:999px; height:16px; overflow:hidden; padding:2px;">
          <div style="width:${barraPct}%; height:100%; background:#ffffff; border-radius:999px; transition:width 0.35s ease;"></div>
        </div>
        <div style="display:flex; justify-content:space-between; font-weight:800; font-size:0.9em; margin-top:8px;">
          <span>${completados} / 8 misiones listas</span>
          <span>${pct}% / 20% del semestre</span>
        </div>
      </div>
      ${tarjetas}
    `;
  }
};
