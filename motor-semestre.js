(function () {
  const estadoMotor = {
    moduloKey: null,
    propositoIdx: 0,
    contenidoIdx: 0,
    respuestas: {} // clave: `${contenidoId}__${ejIdx}` -> indiceElegido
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
  }

  window.kluandMotorCambiarProposito = function (idx) {
    estadoMotor.propositoIdx = Number(idx) || 0;
    estadoMotor.contenidoIdx = 0;
    refrescarVista();
  };

  window.kluandMotorCambiarContenido = function (idx) {
    estadoMotor.contenidoIdx = Number(idx) || 0;
    refrescarVista();
  };

  window.kluandMotorResponder = function (contenidoId, ejIdx, opcionIdx) {
    estadoMotor.respuestas[`${contenidoId}__${ejIdx}`] = Number(opcionIdx);
    refrescarVista();
  };

  window.kluandMotorReiniciar = function (contenidoId, total) {
    for (let i = 0; i < total; i++) {
      delete estadoMotor.respuestas[`${contenidoId}__${i}`];
    }
    refrescarVista();
  };

  function resolverIndiceCorrecto(ej) {
    if (typeof ej.correcta === "number") return ej.correcta;
    if (Array.isArray(ej.opciones)) {
      const idx = ej.opciones.indexOf(ej.correcta);
      if (idx !== -1) return idx;
    }
    return 0;
  }

  function renderTablas(tablas, estilo) {
    if (!Array.isArray(tablas) || tablas.length === 0) return "";
    return tablas
      .map((t) => {
        const ths = (t.encabezados || [])
          .map(
            (h) =>
              `<th style="padding:8px 10px;text-align:left;background:${estilo.badgeBg};color:${estilo.badgeText};border-bottom:1px solid ${estilo.borde};font-size:0.86rem;">${escapeHtml(h)}</th>`
          )
          .join("");
        const trs = (t.filas || [])
          .map(
            (fila) => `
              <tr>
                ${fila
                  .map(
                    (celda, cIdx) =>
                      `<td style="padding:8px 10px;border-bottom:1px solid var(--border);font-size:0.88rem;${
                        cIdx === 0 ? "font-weight:700;" : ""
                      }">${escapeHtml(celda)}</td>`
                  )
                  .join("")}
              </tr>
            `
          )
          .join("");

        return `
          <div style="margin:14px 0;">
            ${
              t.titulo
                ? `<div style="font-weight:700;font-size:0.95rem;margin-bottom:6px;color:${estilo.acento};">${escapeHtml(t.titulo)}</div>`
                : ""
            }
            <div style="overflow-x:auto;border:1px solid var(--border);border-radius:12px;">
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
          <div style="padding:10px 12px;border-radius:12px;background:var(--bg-main);border:1px solid var(--border);margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <div>
              <div style="font-weight:700;font-size:0.94rem;">${idx + 1}. ${escapeHtml(ej.en)}</div>
              <div style="font-size:0.86rem;color:var(--text-muted);">${escapeHtml(ej.es)}</div>
            </div>
            <button type="button" class="btn-secondary" style="padding:7px 11px;font-size:0.82rem;border-color:${estilo.borde};" onclick="kluandHablarIngles('${b64}')">🔊 Escuchar</button>
          </div>
        `;
      })
      .join("");

    return `
      <div style="margin-top:16px;">
        <h3 style="margin:0 0 10px 0;font-size:1.05rem;">Ejemplos con audio</h3>
        ${cards}
      </div>
    `;
  }

  function renderEjercicios(contenido, estilo) {
    const ejercicios = Array.isArray(contenido.ejercicios) ? contenido.ejercicios : [];
    if (ejercicios.length === 0) return "";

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
              "background:var(--bg-main);color:var(--text-main);border:1.5px solid var(--border);";
            if (yaRespondio) {
              if (opIdx === correctaIdx) {
                estiloBtn =
                  "background:#dcfce7;color:#166534;border:1.5px solid #22c55e;font-weight:700;";
              } else if (opIdx === elegidaIdx) {
                estiloBtn =
                  "background:#fee2e2;color:#991b1b;border:1.5px solid #ef4444;font-weight:700;";
              }
            }
            return `
              <button type="button" style="padding:8px 12px;font-size:0.88rem;border-radius:10px;cursor:pointer;${estiloBtn}" onclick="kluandMotorResponder('${escapeHtml(contenido.id)}', ${idx}, ${opIdx})">
                ${escapeHtml(op)}
              </button>
            `;
          })
          .join("");

        let feedback = "";
        if (yaRespondio) {
          if (esCorrecta) {
            feedback = `
              <div class="alert alert-success" style="margin-top:8px;margin-bottom:0;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                <span>¡Correcto! La respuesta es <strong>${escapeHtml(respuestaCorrectaTexto)}</strong>.</span>
                <button type="button" class="btn-secondary" style="padding:5px 9px;font-size:0.78rem;" onclick="kluandHablarIngles('${audioRespuestaB64}')">🔊 Escuchar respuesta</button>
              </div>
            `;
          } else {
            const explicacionError =
              ej.porqueError || ej.retroalimentacion || "Revisa la regla de este contenido.";
            feedback = `
              <div class="alert alert-error" style="margin-top:8px;margin-bottom:0;">
                <div>${escapeHtml(explicacionError)}</div>
                <div style="margin-top:6px;display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
                  <span>Respuesta correcta: <strong>${escapeHtml(respuestaCorrectaTexto)}</strong></span>
                  <button type="button" class="btn-secondary" style="padding:5px 9px;font-size:0.78rem;" onclick="kluandHablarIngles('${audioRespuestaB64}')">🔊 Escuchar respuesta</button>
                </div>
              </div>
            `;
          }
        }

        return `
          <div style="padding:12px;border-radius:14px;background:var(--bg-main);border:1px solid var(--border);margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:8px;">
              <div style="font-weight:700;font-size:0.94rem;">${idx + 1}. ${escapeHtml(ej.pregunta)}</div>
              <button type="button" class="btn-secondary" style="padding:6px 10px;font-size:0.8rem;flex-shrink:0;border-color:${estilo.borde};" onclick="kluandHablarIngles('${audioPreguntaB64}')">🔊 Escuchar</button>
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
      <div style="margin-top:18px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
          <h3 style="margin:0;font-size:1.05rem;">Práctica interactiva (${ejercicios.length} ejercicios)</h3>
          <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
            <span style="font-size:0.86rem;font-weight:700;padding:4px 10px;border-radius:999px;background:${estilo.badgeBg};color:${estilo.badgeText};">
              Aciertos: ${aciertos} / ${ejercicios.length} (${respondidos} respondidos)
            </span>
            <button type="button" class="btn-secondary" style="padding:5px 10px;font-size:0.8rem;" onclick="kluandMotorReiniciar('${escapeHtml(contenido.id)}', ${ejercicios.length})">Reiniciar</button>
          </div>
        </div>
        ${itemsHtml}
      </div>
    `;
  }

  function renderCierre(contenido, estilo) {
    const puntos = Array.isArray(contenido.puntosClave) ? contenido.puntosClave : [];
    if (!contenido.resumenUnidad && puntos.length === 0) return "";

    const lis = puntos
      .map((p) => `<li style="margin-bottom:5px;">${escapeHtml(p)}</li>`)
      .join("");

    return `
      <div style="margin-top:18px;padding:14px;border-radius:14px;background:${estilo.badgeBg};border:1px solid ${estilo.borde};">
        <div style="font-weight:700;font-size:1rem;color:${estilo.badgeText};margin-bottom:6px;">Resumen y puntos clave</div>
        ${
          contenido.resumenUnidad
            ? `<p style="margin:0 0 8px 0;font-size:0.92rem;">${escapeHtml(contenido.resumenUnidad)}</p>`
            : ""
        }
        ${
          lis
            ? `<ul style="margin:0;padding-left:18px;font-size:0.9rem;">${lis}</ul>`
            : ""
        }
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
        return `<div class="card"><h2>Módulo en preparación</h2><p>Aún no hay datos cargados para este semestre.</p></div>`;
      }

      if (estadoMotor.moduloKey !== moduloKey) {
        estadoMotor.moduloKey = moduloKey;
        estadoMotor.propositoIdx = 0;
        estadoMotor.contenidoIdx = 0;
      }

      const pIdx = Math.min(estadoMotor.propositoIdx, data.propositos.length - 1);
      const proposito = data.propositos[pIdx];
      const contenidos = Array.isArray(proposito.contenidos) ? proposito.contenidos : [];
      const cIdx = Math.min(estadoMotor.contenidoIdx, Math.max(0, contenidos.length - 1));
      const contenido = contenidos[cIdx];

      const opcionesPropositos = data.propositos
        .map(
          (p, i) =>
            `<option value="${i}" ${i === pIdx ? "selected" : ""}>${escapeHtml(p.icono || "📘")} ${escapeHtml(p.titulo)}</option>`
        )
        .join("");

      const pestanasContenidos = contenidos
        .map((c, i) => {
          const activa = i === cIdx;
          return `
            <button type="button"
              style="padding:8px 12px;border-radius:10px;font-size:0.84rem;cursor:pointer;text-align:left;${
                activa
                  ? `background:${cfg.gradiente};color:#ffffff;border:none;font-weight:700;box-shadow:0 3px 0 ${cfg.sombra};`
                  : `background:var(--bg-main);color:var(--text-main);border:1px solid var(--border);`
              }"
              onclick="kluandMotorCambiarContenido(${i})">
              ${escapeHtml(c.titulo)}
            </button>
          `;
        })
        .join("");

      const subcontenidosHtml =
        contenido && Array.isArray(contenido.subcontenidos) && contenido.subcontenidos.length > 0
          ? `<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px;">${contenido.subcontenidos
              .map(
                (s) =>
                  `<span style="font-size:0.78rem;padding:4px 9px;border-radius:999px;background:var(--bg-main);border:1px solid ${cfg.borde};color:var(--text-muted);">${escapeHtml(s)}</span>`
              )
              .join("")}</div>`
          : "";

      const explicacionHtml = contenido?.explicacion
        ? escapeHtml(contenido.explicacion).replace(/\n/g, "<br>")
        : "";

      return `
        <div class="card" style="border:1.5px solid ${cfg.borde};">
          <div style="padding:14px 16px;border-radius:14px;background:${cfg.gradiente};color:#ffffff;margin-bottom:14px;">
            <div style="font-size:1.12rem;font-weight:800;">${escapeHtml(data.titulo)}</div>
            <div style="font-size:0.88rem;opacity:0.95;margin-top:4px;">${escapeHtml(proposito.descripcion || "")}</div>
          </div>

          <div class="form-group" style="margin-bottom:12px;">
            <label for="motorSelProposito">Propósito formativo</label>
            <select id="motorSelProposito" style="width:100%;" onchange="kluandMotorCambiarProposito(this.value)">
              ${opcionesPropositos}
            </select>
          </div>

          <div style="margin-bottom:16px;">
            <div style="font-size:0.84rem;font-weight:700;color:var(--text-muted);margin-bottom:8px;">Contenidos formativos de este propósito:</div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${pestanasContenidos}
            </div>
          </div>

          <hr style="border:none;border-top:1px solid var(--border);margin:14px 0;" />

          ${
            contenido
              ? `
                <h2 style="margin:0 0 6px 0;font-size:1.22rem;color:${cfg.acento};">${escapeHtml(contenido.titulo)}</h2>
                ${
                  contenido.resumenCorto
                    ? `<p style="margin:0 0 10px 0;font-size:0.9rem;color:var(--text-muted);">${escapeHtml(contenido.resumenCorto)}</p>`
                    : ""
                }
                ${subcontenidosHtml}
                <div style="line-height:1.6;font-size:0.95rem;margin-top:8px;">${explicacionHtml}</div>
                ${renderTablas(contenido.tablas, cfg)}
                ${renderEjemplos(contenido.ejemplos, cfg)}
                ${renderEjercicios(contenido, cfg)}
                ${renderCierre(contenido, cfg)}
              `
              : `<p>Selecciona un contenido formativo para comenzar.</p>`
          }
        </div>
      `;
    }
  };
})();
