(function () {
  const estadoMotor = {
    moduloKey: null,
    vista: "propositos", // "propositos" | "contenidos" | "explicacion" | "ejercicios" | "resumen"
    propositoIdx: 0,
    contenidoIdx: 0,
    respuestas: {}
  };

  function obtenerSemestrePorKey(moduloKey) {
    if (moduloKey === "s1" && window.KluandSemestre1) return window.KluandSemestre1;
    if (moduloKey === "s2" && window.KluandSemestre2) return window.KluandSemestre2;
    if (moduloKey === "s3" && window.KluandSemestre3) return window.KluandSemestre3;
    if (moduloKey === "s4" && window.KluandSemestre4) return window.KluandSemestre4;
    if (moduloKey === "s5" && window.KluandSemestre5) return window.KluandSemestre5;
    return null;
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
    refrescarVista();
  };

  window.kluandAbrirContenido = function (idx) {
    estadoMotor.contenidoIdx = Number(idx) || 0;
    estadoMotor.vista = "explicacion";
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
    return `background:${cfg.gradiente};color:#ffffff;border:none;border-bottom:4px solid ${cfg.sombra};border-radius:14px;font-weight:800;box-shadow:0 6px 14px -6px rgba(15,23,42,0.25);`;
  }

  function estiloBotonSecundario(cfg) {
    return `background:#ffffff;color:${cfg.acento};border:2px solid ${cfg.borde};border-bottom:4px solid ${cfg.borde};border-radius:14px;font-weight:800;`;
  }

  function renderBarraEtapasTema(vistaActual, cfg) {
    const etapas = [
      { key: "explicacion", num: "1", label: "Explanation & Examples" },
      { key: "ejercicios", num: "2", label: "Exercises" },
      { key: "resumen", num: "3", label: "Summary & Key Points" }
    ];

    return `
      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:16px;">
        ${etapas
          .map((et) => {
            const activa = vistaActual === et.key;
            return `
              <button type="button"
                style="flex:1;min-width:140px;padding:10px 12px;border-radius:14px;font-size:0.84rem;display:flex;align-items:center;justify-content:center;gap:6px;${
                  activa
                    ? `${estiloBotonPrimario(cfg)}`
                    : `background:#f8fafc;color:#475569;border:2px solid #e2e8f0;border-bottom:4px solid #cbd5e1;font-weight:700;`
                }"
                onclick="kluandIrVistaTema('${et.key}')">
                <span style="display:inline-flex;align-items:center;justify-content:center;width:20px;height:20px;border-radius:999px;font-size:0.75rem;font-weight:900;${
                  activa ? "background:rgba(255,255,255,0.28);color:#fff;" : "background:#e2e8f0;color:#334155;"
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
              `<th style="padding:10px 12px;text-align:left;background:${estilo.badgeBg};color:${estilo.badgeText};border-bottom:2px solid ${estilo.borde};font-size:0.85rem;font-weight:800;">${escapeHtml(h)}</th>`
          )
          .join("");
        const trs = (t.filas || [])
          .map(
            (fila, rIdx) => `
              <tr style="background:${rIdx % 2 === 0 ? "#ffffff" : "#f8fafc"};">
                ${fila
                  .map(
                    (celda, cIdx) =>
                      `<td style="padding:10px 12px;border-bottom:1px solid #e2e8f0;font-size:0.88rem;color:#0f172a;${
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
                ? `<div style="font-weight:800;font-size:0.92rem;margin-bottom:8px;color:${estilo.acento};">${escapeHtml(t.titulo)}</div>`
                : ""
            }
            <div style="overflow-x:auto;border:2px solid #e2e8f0;border-bottom:4px solid #cbd5e1;border-radius:16px;">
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
          <div style="padding:13px 15px;border-radius:16px;background:#ffffff;border:2px solid #e2e8f0;border-bottom:4px solid #cbd5e1;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap;box-shadow:0 6px 14px -10px rgba(15,23,42,0.15);">
            <div style="flex:1;min-width:200px;">
              <div style="font-weight:800;font-size:0.98rem;color:#0f172a;"><span style="color:${estilo.acento};margin-right:4px;">${idx + 1}.</span>${escapeHtml(ej.en)}</div>
              <div style="font-size:0.86rem;color:#475569;margin-top:3px;">${escapeHtml(ej.es)}</div>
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
        <div style="padding:16px 18px;border-radius:18px;background:#f8fafc;border:2px solid #e2e8f0;border-bottom:4px solid #cbd5e1;line-height:1.65;font-size:0.96rem;color:#0f172a;">
          ${explicacionHtml}
        </div>
        ${renderTablas(contenido.tablas, cfg)}
        ${renderEjemplos(contenido.ejemplos, cfg)}

        <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:20px;">
          <button type="button" style="padding:11px 16px;font-size:0.9rem;${estiloBotonSecundario(cfg)}" onclick="kluandIrVistaTema('contenidos')">⬅️ Contents</button>
          <button type="button" style="padding:11px 20px;font-size:0.92rem;${estiloBotonPrimario(cfg)}" onclick="kluandIrVistaTema('ejercicios')">Next: Exercises ➡️</button>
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
                  "background:#dcfce7;color:#14532d;border:2px solid #22c55e;border-bottom:4px solid #16a34a;font-weight:800;";
              } else if (opIdx === elegidaIdx) {
                estiloBtn =
                  "background:#fee2e2;color:#7f1d1d;border:2px solid #ef4444;border-bottom:4px solid #dc2626;font-weight:800;";
              }
            }
            return `
              <button type="button" style="padding:9px 14px;font-size:0.9rem;border-radius:12px;${estiloBtn}" onclick="kluandMotorResponder('${escapeHtml(contenido.id)}', ${idx}, ${opIdx})">
                ${escapeHtml(op)}
              </button>
            `;
          })
          .join("");

        let feedback = "";
        if (yaRespondio) {
          if (esCorrecta) {
            feedback = `
              <div class="alert alert-success" style="margin-top:10px;margin-bottom:0;border-radius:12px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <span><strong>${escapeHtml(respuestaCorrectaTexto)}</strong></span>
                <button type="button" style="padding:6px 11px;font-size:0.8rem;${estiloBotonSecundario(cfg)}" onclick="kluandHablarIngles('${audioRespuestaB64}')">🔊 Listen</button>
              </div>
            `;
          } else {
            const explicacionError = ej.porqueError || ej.retroalimentacion || "";
            feedback = `
              <div class="alert alert-error" style="margin-top:10px;margin-bottom:0;border-radius:12px;">
                ${explicacionError ? `<div style="margin-bottom:4px;">${escapeHtml(explicacionError)}</div>` : ""}
                <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <span>Answer: <strong>${escapeHtml(respuestaCorrectaTexto)}</strong></span>
                  <button type="button" style="padding:6px 11px;font-size:0.8rem;${estiloBotonSecundario(cfg)}" onclick="kluandHablarIngles('${audioRespuestaB64}')">🔊 Listen</button>
                </div>
              </div>
            `;
          }
        }

        return `
          <div style="padding:14px 16px;border-radius:18px;background:#ffffff;border:2px solid #e2e8f0;border-bottom:4px solid #cbd5e1;margin-bottom:12px;box-shadow:0 6px 14px -10px rgba(15,23,42,0.14);">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;margin-bottom:10px;">
              <div style="font-weight:800;font-size:0.96rem;color:#0f172a;"><span style="color:${cfg.acento};margin-right:4px;">${idx + 1}.</span>${escapeHtml(ej.pregunta)}</div>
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

    return `
      <div>
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:14px;padding:10px 14px;border-radius:14px;background:#f8fafc;border:2px solid #e2e8f0;">
          <span style="font-size:0.88rem;font-weight:800;padding:5px 12px;border-radius:999px;background:${cfg.badgeBg};color:${cfg.badgeText};">
            Score: ${aciertos} / ${ejercicios.length} (${respondidos}/${ejercicios.length})
          </span>
          <button type="button" style="padding:7px 13px;font-size:0.82rem;${estiloBotonSecundario(cfg)}" onclick="kluandMotorReiniciar('${escapeHtml(contenido.id)}', ${ejercicios.length})">Reset</button>
        </div>

        ${itemsHtml}

        <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:20px;">
          <button type="button" style="padding:11px 16px;font-size:0.9rem;${estiloBotonSecundario(cfg)}" onclick="kluandIrVistaTema('explicacion')">⬅️ Explanation</button>
          <button type="button" style="padding:11px 20px;font-size:0.92rem;${estiloBotonPrimario(cfg)}" onclick="kluandIrVistaTema('resumen')">Next: Summary ➡️</button>
        </div>
      </div>
    `;
  }

  function renderVistaResumen(contenido, cfg) {
    const puntos = Array.isArray(contenido.puntosClave) ? contenido.puntosClave : [];
    const lis = puntos
      .map(
        (p) =>
          `<li style="margin-bottom:8px;padding:8px 12px;border-radius:12px;background:#ffffff;border:1px solid ${cfg.borde};font-weight:600;color:#0f172a;">${escapeHtml(p)}</li>`
      )
      .join("");

    return `
      <div>
        <div style="padding:18px;border-radius:18px;background:${cfg.badgeBg};border:2px solid ${cfg.borde};border-bottom:5px solid ${cfg.borde};">
          ${
            contenido.resumenUnidad
              ? `<p style="margin:0 0 14px 0;font-size:0.98rem;font-weight:800;color:${cfg.badgeText};">${escapeHtml(contenido.resumenUnidad)}</p>`
              : ""
          }
          ${
            lis
              ? `<ul style="list-style:none;margin:0;padding:0;font-size:0.94rem;line-height:1.5;">${lis}</ul>`
              : ""
          }
        </div>

        <div style="display:flex;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-top:20px;">
          <button type="button" style="padding:11px 16px;font-size:0.9rem;${estiloBotonSecundario(cfg)}" onclick="kluandIrVistaTema('ejercicios')">⬅️ Exercises</button>
          <button type="button" style="padding:11px 20px;font-size:0.92rem;${estiloBotonPrimario(cfg)}" onclick="kluandIrVistaTema('contenidos')">Contents ➡️</button>
        </div>
      </div>
    `;
  }

  window.KluandMotor = {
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
      if (!data || !Array.isArray(data.propositos) || data.propositos.length === 0) {
        return `<div class="card"><h2>${escapeHtml(moduloKey.toUpperCase())}</h2></div>`;
      }

      if (estadoMotor.moduloKey !== moduloKey) {
        estadoMotor.moduloKey = moduloKey;
        estadoMotor.propositoIdx = 0;
        estadoMotor.contenidoIdx = 0;
        estadoMotor.vista = "propositos";
      }

      const pIdx = Math.min(estadoMotor.propositoIdx, data.propositos.length - 1);
      const proposito = data.propositos[pIdx];
      const contenidos = Array.isArray(proposito.contenidos) ? proposito.contenidos : [];
      const cIdx = Math.min(estadoMotor.contenidoIdx, Math.max(0, contenidos.length - 1));
      const contenido = contenidos[cIdx];

      const bannerStyle = `padding:16px 18px;border-radius:18px;background:${cfg.gradiente};color:#ffffff;margin-bottom:16px;border-bottom:5px solid ${cfg.sombra};box-shadow:0 8px 18px -8px rgba(15,23,42,0.28);`;

      // PANTALLA 1: Menú de Propósitos Formativos
      if (estadoMotor.vista === "propositos") {
        const listaPropositos = data.propositos
          .map(
            (p, i) => `
              <div onclick="kluandAbrirProposito(${i})"
                style="padding:15px 18px;border-radius:18px;background:#ffffff;border:2px solid ${cfg.borde};border-bottom:5px solid ${cfg.borde};margin-bottom:12px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:12px;box-shadow:0 6px 14px -10px rgba(15,23,42,0.18);">
                <div>
                  <div style="font-weight:800;font-size:0.98rem;color:${cfg.acento};">${escapeHtml(p.icono || "📘")} ${escapeHtml(p.titulo)}</div>
                  ${p.descripcion ? `<div style="font-size:0.86rem;color:#475569;margin-top:4px;line-height:1.4;">${escapeHtml(p.descripcion)}</div>` : ""}
                </div>
                <span style="display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:12px;background:${cfg.badgeBg};color:${cfg.badgeText};font-weight:900;flex-shrink:0;">➡️</span>
              </div>
            `
          )
          .join("");

        return `
          <div class="card" style="border:2px solid ${cfg.borde};border-bottom:6px solid ${cfg.borde};">
            <div style="${bannerStyle}">
              <div style="font-size:1.15rem;font-weight:900;">${escapeHtml(data.titulo)}</div>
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
                style="padding:15px 18px;border-radius:18px;background:#ffffff;border:2px solid ${cfg.borde};border-bottom:5px solid ${cfg.borde};margin-bottom:12px;cursor:pointer;display:flex;justify-content:space-between;align-items:center;gap:12px;box-shadow:0 6px 14px -10px rgba(15,23,42,0.18);">
                <div>
                  <div style="font-weight:800;font-size:0.98rem;color:${cfg.acento};">${escapeHtml(c.titulo)}</div>
                  ${c.resumenCorto ? `<div style="font-size:0.86rem;color:#475569;margin-top:4px;line-height:1.4;">${escapeHtml(c.resumenCorto)}</div>` : ""}
                </div>
                <span style="display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:12px;background:${cfg.badgeBg};color:${cfg.badgeText};font-weight:900;flex-shrink:0;">➡️</span>
              </div>
            `
          )
          .join("");

        return `
          <div class="card" style="border:2px solid ${cfg.borde};border-bottom:6px solid ${cfg.borde};">
            <div style="${bannerStyle}">
              <div style="font-size:1.08rem;font-weight:900;">${escapeHtml(proposito.titulo)}</div>
            </div>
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

      return `
        <div class="card" style="border:2px solid ${cfg.borde};border-bottom:6px solid ${cfg.borde};">
          <div style="${bannerStyle}">
            <div style="font-size:1.1rem;font-weight:900;">${escapeHtml(contenido.titulo)}</div>
          </div>
          ${renderBarraEtapasTema(estadoMotor.vista, cfg)}
          ${cuerpoEtapa}
        </div>
      `;
    }
  };
})();

