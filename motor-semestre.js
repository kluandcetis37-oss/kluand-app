window.KluandMotor = {
  vistas: {},
  _progresoRespaldo: { s1: {}, s2: {}, s3: {}, s4: {}, s5: {} },

  getProgresoSemestre(semKey) {
    if (typeof state !== 'undefined' && state && state.progress) {
      if (!state.progress[semKey]) state.progress[semKey] = {};
      return state.progress[semKey];
    }
    if (!this._progresoRespaldo[semKey]) {
      this._progresoRespaldo[semKey] = {};
    }
    return this._progresoRespaldo[semKey];
  },

  marcarPropositoCompletado(semKey, propositoId) {
    const prog = this.getProgresoSemestre(semKey);
    prog[propositoId] = true;
    if (typeof saveState === 'function') {
      saveState();
    }
  },

  getVista(semKey) {
    if (!this.vistas[semKey]) {
      this.vistas[semKey] = {
        propositoId: null,
        temaId: null,
        paso: 'leccion',
        resp: {}
      };
    }
    return this.vistas[semKey];
  },

  hablar(texto) {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(texto);
      u.lang = 'en-US';
      u.rate = 0.92;
      window.speechSynthesis.speak(u);
    }
  },

  irAProposito(semKey, propositoId) {
    const v = this.getVista(semKey);
    v.propositoId = propositoId;
    v.temaId = null;
    v.paso = 'leccion';
    v.resp = {};
    if (typeof render === 'function') render();
    window.scrollTo(0, 0);
  },

  irATema(semKey, temaId) {
    const v = this.getVista(semKey);
    v.temaId = temaId;
    v.paso = 'leccion';
    v.resp = {};
    if (typeof render === 'function') render();
    window.scrollTo(0, 0);
  },

  cambiarPaso(semKey, paso) {
    const v = this.getVista(semKey);
    v.paso = paso;
    if (typeof render === 'function') render();
    window.scrollTo(0, 0);
  },

  volverMenuSemestre(semKey) {
    const v = this.getVista(semKey);
    v.propositoId = null;
    v.temaId = null;
    v.paso = 'leccion';
    v.resp = {};
    if (typeof render === 'function') render();
    window.scrollTo(0, 0);
  },

  buscarTema(semKey, propositoId, temaId) {
    const mod = this.obtenerModulo(semKey);
    if (!mod) return null;
    const prop = mod.propositos.find(p => p.id === propositoId);
    if (!prop) return null;
    return prop.contenidos.find(c => c.id === temaId) || null;
  },

  responderEjercicio(semKey, ejIdx, opIdx, correctaIdx, totalEjercicios, propositoId, temaId) {
    const v = this.getVista(semKey);
    v.resp[ejIdx] = opIdx;

    let correctos = 0;
    const temaObj = this.buscarTema(semKey, propositoId, temaId);
    if (temaObj && Array.isArray(temaObj.ejercicios)) {
      for (let i = 0; i < totalEjercicios; i++) {
        if (temaObj.ejercicios[i] && v.resp[i] === temaObj.ejercicios[i].correcta) {
          correctos++;
        }
      }
    }

    if (correctos >= 12) {
      this.marcarPropositoCompletado(semKey, propositoId);
    }

    if (typeof render === 'function') render();
  },

  obtenerModulo(semKey) {
    const mapa = {
      s1: window.KluandSemestre1,
      s2: window.KluandSemestre2,
      s3: window.KluandSemestre3,
      s4: window.KluandSemestre4,
      s5: window.KluandSemestre5
    };
    return mapa[semKey] || null;
  },

  renderTablas(tablas, paleta) {
    if (!Array.isArray(tablas) || tablas.length === 0) return '';
    return tablas.map(t => {
      const ths = (t.encabezados || []).map(h =>
        `<th style="padding:10px 12px; background:${paleta.badgeBg}; color:${paleta.badgeText}; border:1px solid #cbd5e1; text-align:left; font-size:0.88em;">${h}</th>`
      ).join('');
      const trs = (t.filas || []).map(fila => {
        const tds = fila.map(celda =>
          `<td style="padding:9px 12px; border:1px solid #e2e8f0; color:#1e293b; font-size:0.9em;">${celda}</td>`
        ).join('');
        return `<tr>${tds}</tr>`;
      }).join('');

      return `
        <div style="margin:14px 0; overflow-x:auto;">
          ${t.titulo ? `<div style="font-weight:800; color:#0f172a; font-size:0.95em; margin-bottom:6px;">${t.titulo}</div>` : ''}
          <table style="width:100%; border-collapse:collapse; background:#ffffff; border-radius:12px; overflow:hidden;">
            <thead><tr>${ths}</tr></thead>
            <tbody>${trs}</tbody>
          </table>
        </div>
      `;
    }).join('');
  },

  renderModulo(semKey, paleta) {
    const mod = this.obtenerModulo(semKey);
    if (!mod) {
      return `<div class="card"><h2>Módulo en preparación</h2><p>Pronto estará disponible este semestre.</p></div>`;
    }

    const v = this.getVista(semKey);
    const progSem = this.getProgresoSemestre(semKey);

    if (v.propositoId && v.temaId) {
      const prop = mod.propositos.find(p => p.id === v.propositoId);
      const tema = prop ? prop.contenidos.find(c => c.id === v.temaId) : null;
      if (prop && tema) {
        return this.renderVistaTema(semKey, mod, prop, tema, paleta);
      }
    }

    if (v.propositoId) {
      const prop = mod.propositos.find(p => p.id === v.propositoId);
      if (prop) {
        return this.renderSubmenuProposito(semKey, mod, prop, paleta);
      }
    }

    const completados = mod.propositos.filter(p => Boolean(progSem[p.id])).length;
    const pct = Math.round((completados / mod.propositos.length) * 200) / 10;
    const barraPct = Math.round((completados / mod.propositos.length) * 100);

    const listaPropositos = mod.propositos.map(p => {
      const hecho = Boolean(progSem[p.id]);
      return `
        <div class="card" onclick="window.KluandMotor.irAProposito('${semKey}', '${p.id}')" style="cursor:pointer; margin-bottom:14px; padding:18px; border-radius:20px; border:2px solid ${hecho ? '#22c55e' : paleta.borde}; border-bottom:5px solid ${hecho ? '#16a34a' : paleta.acento}; background:${hecho ? '#f0fdf4' : '#ffffff'};">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:8px; margin-bottom:6px;">
            <span style="background:${hecho ? '#16a34a' : paleta.badgeBg}; color:${hecho ? '#ffffff' : paleta.badgeText}; font-weight:800; font-size:12px; padding:4px 12px; border-radius:999px;">
              ${hecho ? '★ ACREDITADO (+2.5%)' : 'PROPÓSITO ' + p.num + ' · +2.5%'}
            </span>
            <span style="font-size:1.3em;">${p.icono || '📘'}</span>
          </div>
          <h3 style="margin:4px 0; font-size:1.12em; color:#0f172a;">${p.num}. ${p.titulo}</h3>
          <p style="margin:0 0 10px; color:#475569; font-size:0.9em;">${p.descripcion}</p>
          <div style="display:flex; justify-content:space-between; font-size:0.86em; font-weight:700; color:${paleta.acento};">
            <span>${p.contenidos.length} contenido(s) formativo(s)</span>
            <span>Abrir propósito →</span>
          </div>
        </div>
      `;
    }).join('');

    return `
      <div class="card" style="margin-bottom:20px; border-radius:24px; background:${paleta.gradiente}; color:#ffffff; border:none; border-bottom:6px solid ${paleta.sombra}; padding:22px;">
        <button type="button" style="background:rgba(255,255,255,0.22); color:#ffffff; border:2px solid rgba(255,255,255,0.45); border-radius:12px; padding:7px 14px; font-weight:700; cursor:pointer;" onclick="navigate('temas')">← Menú principal</button>
        <h2 style="margin:14px 0 6px; font-size:1.38em; color:#ffffff;">${mod.titulo}</h2>
        <p style="margin:0 0 14px; opacity:0.95; font-size:0.94em;">Selecciona uno de los 8 propósitos formativos para ver sus contenidos y subcontenidos.</p>
        <div style="background:rgba(255,255,255,0.28); border-radius:999px; height:15px; overflow:hidden; padding:2px;">
          <div style="width:${barraPct}%; height:100%; background:#fde047; border-radius:999px; transition:width 0.35s ease;"></div>
        </div>
        <div style="display:flex; justify-content:space-between; font-weight:800; font-size:0.88em; margin-top:8px;">
          <span>${completados} / ${mod.propositos.length} propósitos</span>
          <span>${pct}% / 20%</span>
        </div>
      </div>
      ${listaPropositos}
    `;
  },

  renderSubmenuProposito(semKey, mod, prop, paleta) {
    const tarjetasContenidos = prop.contenidos.map((c, idx) => {
      const subItems = (c.subcontenidos || []).map(s => `<li style="margin:4px 0; color:#334155; font-size:0.92em;">${s}</li>`).join('');
      return `
        <div class="card" style="margin-bottom:16px; padding:20px; border-radius:20px; border:2px solid ${paleta.borde}; border-bottom:5px solid ${paleta.acento};">
          <div style="font-size:12px; font-weight:800; color:${paleta.acento}; margin-bottom:4px;">CONTENIDO FORMATIVO ${idx + 1}</div>
          <h3 style="margin:0 0 8px; font-size:1.15em; color:#0f172a;">${c.titulo}</h3>
          <p style="margin:0 0 10px; color:#475569; font-size:0.94em;">${c.resumenCorto || ''}</p>
          <div style="background:#f8fafc; border-radius:14px; padding:12px 14px; margin-bottom:14px; border:1px solid #e2e8f0;">
            <div style="font-weight:800; font-size:0.88em; color:#0f172a; margin-bottom:6px;">Subcontenidos:</div>
            <ul style="margin:0; padding-left:18px;">${subItems}</ul>
          </div>
          <button type="button" class="btn btn-primary" onclick="window.KluandMotor.irATema('${semKey}', '${c.id}')">
            Abrir tema →
          </button>
        </div>
      `;
    }).join('');

    return `
      <div class="card" style="margin-bottom:18px; border-radius:24px; background:${paleta.gradiente}; color:#ffffff; border:none; border-bottom:6px solid ${paleta.sombra}; padding:22px;">
        <div style="display:flex; gap:8px; flex-wrap:wrap;">
          <button type="button" style="background:rgba(255,255,255,0.22); color:#ffffff; border:2px solid rgba(255,255,255,0.45); border-radius:12px; padding:7px 14px; font-weight:700; cursor:pointer;" onclick="window.KluandMotor.volverMenuSemestre('${semKey}')">← Propósitos</button>
          <button type="button" style="background:rgba(255,255,255,0.16); color:#ffffff; border:2px solid rgba(255,255,255,0.35); border-radius:12px; padding:7px 14px; font-weight:700; cursor:pointer;" onclick="navigate('temas')">🏠 Menú principal</button>
        </div>
        <h2 style="margin:14px 0 6px; font-size:1.35em; color:#ffffff;">${prop.icono || '📘'} ${prop.num}. ${prop.titulo}</h2>
        <p style="margin:0; opacity:0.95; font-size:0.94em;">${prop.descripcion}</p>
      </div>
      ${tarjetasContenidos}
    `;
  },

  renderVistaTema(semKey, mod, prop, tema, paleta) {
    const v = this.getVista(semKey);
    const paso = v.paso || 'leccion';

    const barraPasos = `
      <div class="card" style="padding:14px 18px; margin-bottom:16px; border-radius:18px;">
        <div style="display:flex; gap:8px; flex-wrap:wrap; margin-bottom:10px;">
          <button type="button" style="background:#f1f5f9; color:#0f172a; border:1.5px solid #cbd5e1; border-radius:10px; padding:6px 12px; font-size:0.85em; font-weight:700; cursor:pointer;" onclick="window.KluandMotor.irAProposito('${semKey}', '${prop.id}')">← Propósito formativo</button>
          <button type="button" style="background:#f1f5f9; color:#0f172a; border:1.5px solid #cbd5e1; border-radius:10px; padding:6px 12px; font-size:0.85em; font-weight:700; cursor:pointer;" onclick="navigate('temas')">🏠 Menú principal</button>
        </div>
        <div style="display:flex; justify-content:space-between; gap:6px; font-size:0.84em; font-weight:800; flex-wrap:wrap;">
          <span style="padding:6px 10px; border-radius:10px; background:${paso === 'leccion' ? paleta.badgeBg : '#f1f5f9'}; color:${paso === 'leccion' ? paleta.badgeText : '#64748b'};">Lesson & Examples</span>
          <span style="padding:6px 10px; border-radius:10px; background:${paso === 'ejercicios' ? paleta.badgeBg : '#f1f5f9'}; color:${paso === 'ejercicios' ? paleta.badgeText : '#64748b'};">Exercises</span>
          <span style="padding:6px 10px; border-radius:10px; background:${paso === 'resumen' ? paleta.badgeBg : '#f1f5f9'}; color:${paso === 'resumen' ? paleta.badgeText : '#64748b'};">Summary & Key Points</span>
        </div>
      </div>
    `;

    if (paso === 'leccion') {
      const tablasHtml = this.renderTablas(tema.tablas, paleta);
      const ejemplosHtml = (tema.ejemplos || []).map((ej, i) => `
        <div style="margin:12px 0; padding:14px 16px; background:#f8fafc; border:1.5px solid #e2e8f0; border-left:5px solid ${paleta.acento}; border-radius:14px;">
          <div style="display:flex; justify-content:space-between; align-items:center; gap:10px; flex-wrap:wrap;">
            <strong style="color:#0f172a; font-size:1em;">${i + 1}. ${ej.en}</strong>
            <button type="button" style="background:#58cc02; color:#fff; border:none; border-bottom:3px solid #46a302; border-radius:10px; padding:6px 12px; font-size:13px; font-weight:700; cursor:pointer;" onclick="window.KluandMotor.hablar('${ej.en.replace(/'/g, "\\'")}')">🔊 Listen</button>
          </div>
          <div style="color:#475569; font-size:0.93em; margin-top:6px;">${ej.es}</div>
        </div>
      `).join('');

      return `
        ${barraPasos}
        <div class="card" style="padding:22px; margin-bottom:18px;">
          <h2 style="margin:0 0 12px; color:#0f172a;">${tema.tituloEn || tema.titulo}</h2>
          <p style="color:#334155; line-height:1.65; white-space:pre-line; margin:0 0 14px;">${tema.explicacion}</p>

          ${tablasHtml}

          <h3 style="margin:18px 0 8px; color:#0f172a; font-size:1.1em;">Examples</h3>
          ${ejemplosHtml}

          <button type="button" class="btn btn-primary" style="margin-top:18px;" onclick="window.KluandMotor.cambiarPaso('${semKey}', 'ejercicios')">
            Exercises →
          </button>
        </div>
      `;
    }

    if (paso === 'ejercicios') {
      const letras = ['A', 'B', 'C'];
      const ejercicios = tema.ejercicios || [];
      let respondidos = 0;
      let correctos = 0;

      const itemsHtml = ejercicios.map((ej, idx) => {
        const elegida = v.resp[idx];
        const yaRespondio = elegida !== undefined;
        if (yaRespondio) {
          respondidos++;
          if (elegida === ej.correcta) correctos++;
        }

        const esError = yaRespondio && elegida !== ej.correcta;
        const esAcierto = yaRespondio && elegida === ej.correcta;

        const opcionesHtml = ej.opciones.map((op, opIdx) => {
          let bg = '#ffffff';
          let border = '#cbd5e1';
          if (yaRespondio && opIdx === ej.correcta) {
            bg = '#dcfce7';
            border = '#22c55e';
          } else if (yaRespondio && opIdx === elegida && elegida !== ej.correcta) {
            bg = '#fee2e2';
            border = '#ef4444';
          }

          return `
            <button type="button" style="display:flex; align-items:center; gap:10px; width:100%; margin:6px 0; padding:10px 12px; background:${bg}; color:#0f172a; border:2px solid ${border}; border-radius:12px; font-weight:600; text-align:left; cursor:pointer;" onclick="window.KluandMotor.responderEjercicio('${semKey}', ${idx}, ${opIdx}, ${ej.correcta}, ${ejercicios.length}, '${prop.id}', '${tema.id}')">
              <strong style="color:${paleta.acento};">${letras[opIdx]}.</strong>
              <span>${op}</span>
            </button>
          `;
        }).join('');

        let retroHtml = '';
        if (esError) {
          retroHtml = `
            <div style="margin-top:10px; padding:12px; background:#fef2f2; border:1.5px solid #fca5a5; border-left:5px solid #ef4444; border-radius:12px; color:#7f1d1d; font-size:0.9em;">
              <div><strong>Incorrect.</strong> Correct answer: <strong>${letras[ej.correcta]}. ${ej.opciones[ej.correcta]}</strong></div>
              <div style="margin-top:4px;"><strong>¿Por qué?</strong> ${ej.porqueError}</div>
            </div>
          `;
        } else if (esAcierto) {
          retroHtml = `
            <div style="margin-top:10px; padding:10px 12px; background:#f0fdf4; border:1.5px solid #86efac; border-left:5px solid #22c55e; border-radius:12px; color:#14532d; font-size:0.9em;">
              <strong>Correct!</strong> ${ej.porqueError || ''}
            </div>
          `;
        }

        return `
          <div style="margin:14px 0; padding:16px; background:#f8fafc; border-radius:16px; border:1.5px solid #e2e8f0;">
            <div style="font-weight:800; color:#0f172a; margin-bottom:8px;">${idx + 1}. ${ej.pregunta}</div>
            ${opcionesHtml}
            ${retroHtml}
          </div>
        `;
      }).join('');

      return `
        ${barraPasos}
        <div class="card" style="padding:22px; margin-bottom:18px;">
          <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:8px;">
            <h2 style="margin:0; color:#0f172a; font-size:1.25em;">Exercises</h2>
            <span style="background:${paleta.badgeBg}; color:${paleta.badgeText}; padding:6px 12px; border-radius:999px; font-weight:800; font-size:0.85em;">
              Score: ${correctos}/${ejercicios.length} (${respondidos}/${ejercicios.length})
            </span>
          </div>
          <p style="color:#475569; font-size:0.92em; margin:0 0 12px;">Choose the best option for each item.</p>

          ${itemsHtml}

          <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:18px;">
            <button type="button" class="btn btn-secondary" style="flex:1;" onclick="window.KluandMotor.cambiarPaso('${semKey}', 'leccion')">← Lesson</button>
            <button type="button" class="btn btn-primary" style="flex:1;" onclick="window.KluandMotor.cambiarPaso('${semKey}', 'resumen')">Summary & Key Points →</button>
          </div>
        </div>
      `;
    }

    const puntosHtml = (tema.puntosClave || []).map(pt => `<li style="margin:6px 0; color:#1e293b; font-size:0.95em;">${pt}</li>`).join('');

    return `
      ${barraPasos}
      <div class="card" style="padding:22px; margin-bottom:18px;">
        <h2 style="margin:0 0 12px; color:#0f172a;">Summary & Key Points</h2>
        <p style="color:#334155; line-height:1.65; margin:0 0 16px;">${tema.resumenUnidad}</p>

        <div style="background:#f8fafc; border:1.5px solid #cbd5e1; border-radius:16px; padding:16px; margin-bottom:18px;">
          <div style="font-weight:800; color:#0f172a; margin-bottom:8px;">Key points:</div>
          <ul style="margin:0; padding-left:20px;">${puntosHtml}</ul>
        </div>

        <button type="button" class="btn btn-primary" onclick="window.KluandMotor.irAProposito('${semKey}', '${prop.id}')">
          Regresar al propósito formativo
        </button>
        <button type="button" class="btn btn-secondary" onclick="navigate('temas')">
          Regresar al menú principal
        </button>
      </div>
    `;
  }
};
