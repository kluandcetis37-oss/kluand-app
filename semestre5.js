(function () {
  window.KluandSemestre5 = {
    titulo: "Semestre 5 · Inglés V",
    enConstruccion: true,

    renderHtml() {
      return `
        <div class="card" style="text-align:center; padding:28px 20px;">
          <div style="font-size:2.4rem; margin-bottom:10px;">🚧</div>
          <span style="display:inline-block; background:#d1fae5; color:#065f46; font-weight:800; font-size:0.85rem; padding:5px 12px; border-radius:999px; margin-bottom:12px;">
            EN CONSTRUCCIÓN · PRÓXIMAMENTE
          </span>
          <h2 style="margin:6px 0 8px;">Semestre 5 · Inglés V</h2>
          <p style="color:var(--text-muted); font-size:0.95rem; max-width:520px; margin:0 auto 18px;">
            Los propósitos y contenidos de quinto semestre estarán disponibles próximamente en Kluand.
          </p>
          <button type="button" class="btn btn-primary" onclick="navigate('temas')">
            📚 Volver a Temas
          </button>
        </div>
      `;
    }
  };
})();
