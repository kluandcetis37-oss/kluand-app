// motor-semestre.js
(function () {
  const motorState = {
    semestreId: 's1',
    propositoIdx: 0,
    contenidoIdx: 0,
    respuestas: {} // clave: `${contenidoId}-${ejIdx}` -> opcionElegida
  };

  function getClaveEjercicio(contenidoId, ejIdx) {
    return `${contenidoId}__${ejIdx}`;
  }

  window.kluandSelectProposito = function (pIdx) {
    motorState.propositoIdx = Number(pIdx) || 0;
    motorState.contenidoIdx = 0;
    if (typeof window.render === 'function') window.render();
  };

  window.kluandSelectContenido = function (cIdx) {
    motorState.contenidoIdx = Number(cIdx) || 0;
    if (typeof window.render === 'function') window.render();
  };

  window.kluandResponderEjercicio = function (contenidoId, ejIdx, opcionElegida) {
    const clave = getClaveEjercicio(contenidoId, ejIdx);
    motorState.respuestas[clave] = opcionElegida;
    if (typeof window.render === 'function') window.render();
  };

  window.kluandReiniciarEjercicios = function (contenidoId, totalEjercicios) {
    for (let i = 0; i < totalEjercicios; i++) {
      delete motorState.respuestas[getClaveEjercicio(contenidoId, i)];
    }
    if (typeof window.render === 'function') window.render();
  };

  function escapeAttr(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function renderTablaHtml(tabla) {
    if (!Array.isArray(tabla) || tabla.length === 0) return '';
    const filas = tabla
      .map(
        (fila) => `
          <tr>
            <td style="padding:8px 10px;border-bottom:1px solid var(--border);font-weight:700;">${escapeAttr(fila.col1)}</td>
            <td style="padding:8px 10px;border-bottom:1px solid var(--border);color:var(--text-muted);">${escapeAttr(fila.col2)}</td>
            <td style="padding:8px 10px;border-bottom:1px solid var(--border);">${escapeAttr(fila.col3)}</td>
          </tr>
        `
      )
      .join('');

    return `
      <div style="overflow-x:auto;margin:12px 0;">
        <table style="width:100%;border-collapse:collapse;font-size:0.92rem;">
          <thead>
            <tr style="background:var(--primary-light);color:var(--primary);text-align:left;">
              <th style="padding:8px 10px;">Inglés</th>
              <th style="padding:8px 10px;">Guía / Regla</th>
              <th style="padding:8px 10px;">Español / Uso</th>
            </tr>
          </thead>
          <tbody>${filas}</tbody>
        </table>
      </div>
    `;
  }

  function renderEjemplosHtml(ejemplos) {
    if (!Array.isArray(ejemplos) || ejemplos.length === 0) return '';
    const items = ejemplos
      .map(
        (ej, idx) => `
          <div style="padding:10px 12px;border-radius:12px;background:var(--bg-main);border:1px solid var(--border);margin-bottom:8px;display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
            <div>
              <div style="font-weight:700;">${idx + 1}. ${escapeAttr(ej.en)}</div>
              <div style="font-size:0.88rem;color:var(--text-muted);">${escapeAttr(ej.es)}</div>
            </div>
            <button type="button" class="btn-secondary" style="padding:8px 12px;font-size:0.85rem;" onclick="speakEnglish('${escapeAttr(ej.en)}')">🔊 Escuchar</button>
          </div>
        `
      )
      .join('');

    return `
      <div style="margin-top:16px;">
        <h3 style="margin:0 0 10px 0;font-size:1.05rem;">Ejemplos con audio</h3>
        ${items}
      </div>
    `;
  }

  function renderEjerciciosHtml(contenido) {
    const ejercicios = Array.isArray(contenido.ejercicios) ? contenido.ejercicios : [];
    if (ejercicios.length === 0) return '';

    let aciertos = 0;
    let respondidos = 0;

    const listaHtml = ejercicios
      .map((ej, idx) => {
        const clave = getClaveEjercicio(contenido.id, idx);
        const elegida = motorState.respuestas[clave];
        const yaRespondio = typeof elegida !== 'undefined';
        const esCorrecta = yaRespondio && elegida === ej.correcta;

        if (yaRespondio) {
          respondidos++;
          if (esCorrecta) aciertos++;
        }

        const botonesOpciones = (ej.opciones || [])
          .map((op) => {
            let estiloExtra = 'background:var(--bg-main);color:var(--text-main);border:1.5px solid var(--border);';
            if (yaRespondio) {
              if (op === ej.correcta) {
                estiloExtra = 'background:#dcfce7;color:#166534;border:1.5px solid #22c55e;';
              } else if (op === elegida) {
                estiloExtra = 'background:#fee2e2;color:#991b1b;border:1.5px solid #ef4444;';
              }
            }
            return `
              <button type="button" style="padding:8px 12px;font-size:0.88rem;${estiloExtra}" onclick="kluandResponderEjercicio('${escapeAttr(contenido.id)}', ${idx}, '${escapeAttr(op)}')">
                ${escapeAttr(op)}
              </button>
            `;
          })
          .join('');

        let feedbackHtml = '';
        if (yaRespondio) {
          if (esCorrecta) {
            feedbackHtml = `
              <div class="alert alert-success" style="margin-top:8px;margin-bottom:0;">
                ¡Correcto! Respuesta: <strong>${escapeAttr(ej.correcta)}</strong>.
              </div>
            `;
          } else {
            feedbackHtml = `
              <div class="alert alert-error" style="margin-top:8px;margin-bottom:0;">
                ${escapeAttr(ej.retroalimentacion || 'Revisa la regla del tema.')}
                <div style="margin-top:4px;">Respuesta correcta: <strong>${escapeAttr(ej.correcta)}</strong></div>
              </div>
            `;
          }
        }

        return `
          <div style="padding:12px;border-radius:14px;background:var(--bg-main);border:1px solid var(--border);margin-bottom:10px;">
            <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:8px;margin-bottom:8px;">
              <div style="font-weight:700;font-size:0.95rem;">${idx + 1}. ${escapeAttr(ej.pregunta)}</div>
              <button type="button" class="btn-secondary" style="padding:6px 10px;font-size:0.82rem;flex-shrink:0;" onclick="speakEnglish('${escapeAttr(ej.audio || ej.pregunta)}')">🔊 Audio</button>
            </div>
            <div style="display:flex;gap:8px;flex-wrap:wrap;">
              ${botonesOpciones}
            </div>
            ${feedbackHtml}
          </div>
        `;
      })
      .join('');

    return `
      <div style="margin-top:18px;">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
          <h3 style="margin:0;font-size:1.05rem;">Ejercicios de práctica (${ejercicios.length})</h3>
          <div style="display:flex;align-items:center;gap:8px;">
            <span style="font-size:0.88rem;font-weight:700;color:var(--primary);">Aciertos: ${aciertos} / ${ejercicios.length} (${respondidos} respondidos)</span>
            <button type="button" class="btn-secondary" style="padding:6px 10px;font-size:0.8rem;" onclick="kluandReiniciarEjercicios('${escapeAttr(contenido.id)}', ${ejercicios.length})">Reiniciar</button>
          </div>
        </div>
        ${listaHtml}
      </div>
    `;
  }

  function renderResumenHtml(resumen) {
    if (!Array.isArray(resumen) || resumen.length === 0) return '';
    const puntos = resumen.map((p) => `<li style="margin-bottom:6px;">${escapeAttr(p)}</li>`).join('');
    return `
      <div style="margin-top:18px;padding:14px;border-radius:14px;background:var(--primary-light);color:var(--text-main);">
        <h3 style="margin:0 0 8px 0;font-size:1.02rem;color:var(--primary);">Resumen y puntos clave</h3>
        <ul style="margin:0;padding-left:18px;font-size:0.92rem;">${puntos}</ul>
      </div>
    `;
  }

  window.KluandMotor = {
    renderSemestre(semestreData) {
      if (!semestreData || !Array.isArray(semestreData.propositos) || semestreData.propositos.length === 0) {
        return `<div class="card"><h2>Semestre en preparación</h2><p>Aún no hay contenidos cargados.</p></div>`;
      }

      if (motorState.semestreId !== semestreData.id) {
        motorState.semestreId = semestreData.id;
        motorState.propositoIdx = 0;
        motorState.contenidoIdx = 0;
      }

      const pIdx = Math.min(motorState.propositoIdx, semestreData.propositos.length - 1);
      const proposito = semestreData.propositos[pIdx];
      const contenidos = Array.isArray(proposito.contenidos) ? proposito.contenidos : [];
      const cIdx = Math.min(motorState.contenidoIdx, Math.max(0, contenidos.length - 1));
      const contenido = contenidos[cIdx];

      const selectPropositos = semestreData.propositos
        .map(
          (p, i) =>
            `<option value="${i}" ${i === pIdx ? 'selected' : ''}>${escapeAttr(p.titulo)}</option>`
        )
        .join('');

      const botonesContenidos = contenidos
        .map((c, i) => {
          const activa = i === cIdx;
          return `
            <button type="button"
              style="padding:8px 12px;font-size:0.84rem;text-align:left;${
                activa
                  ? 'background:var(--primary);color:#ffffff;border:none;'
                  : 'background:var(--bg-main);color:var(--text-main);border:1px solid var(--border);'
              }"
              onclick="kluandSelectContenido(${i})">
              ${escapeAttr(c.tituloCorto || c.titulo)}
            </button>
          `;
        })
        .join('');

      return `
        <div class="card selectable">
          <div style="font-size:0.85rem;font-weight:700;color:var(--primary);margin-bottom:4px;">${escapeAttr(semestreData.titulo)}</div>
          <div class="form-group" style="margin-bottom:12px;">
            <label for="selProposito">Propósito formativo</label>
            <select id="selProposito" style="width:100%;" onchange="kluandSelectProposito(this.value)">
              ${selectPropositos}
            </select>
          </div>
          <div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:16px;">
            ${botonesContenidos}
          </div>
          <hr style="border:none;border-top:1px solid var(--border);margin:12px 0;" />
          ${
            contenido
              ? `
                <h2 style="margin-top:0;font-size:1.25rem;">${escapeAttr(contenido.titulo)}</h2>
                <p style="line-height:1.55;font-size:0.95rem;">${escapeAttr(contenido.explicacion)}</p>
                ${renderTablaHtml(contenido.tabla)}
                ${renderEjemplosHtml(contenido.ejemplos)}
                ${renderEjerciciosHtml(contenido)}
                ${renderResumenHtml(contenido.resumen)}
              `
              : `<p>Selecciona un contenido formativo.</p>`
          }
        </div>
      `;
    }
  };
})();
