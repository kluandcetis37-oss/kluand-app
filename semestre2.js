<!DOCTYPE html>
<html lang="es">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover, maximum-scale=1.0, user-scalable=no" />
  <meta name="theme-color" content="#9333ea" />
  <title>Kluand - Inglés Bachillerato | CETIs 37</title>
  <link rel="manifest" href="./manifest.json" />
  <link rel="icon" href="./logo-kluand.jpg" />
  <style>
    :root {
      --bg-main: #fdf4ff;
      --bg-card: #ffffff;
      --text-main: #1f2937;
      --text-muted: #6b7280;
      --primary: #9333ea;
      --primary-light: #f3e8ff;
      --accent: #ec4899;
      --border: #e5e7eb;
      --shadow: 0 8px 24px rgba(147, 51, 234, 0.12);
    }

    @media (prefers-color-scheme: dark) {
      :root {
        --bg-main: #111827;
        --bg-card: #1f2937;
        --text-main: #f9fafb;
        --text-muted: #9ca3af;
        --primary: #c084fc;
        --primary-light: #3b0764;
        --accent: #f472b6;
        --border: #374151;
        --shadow: 0 8px 24px rgba(0, 0, 0, 0.45);
      }
    }

    *, *::before, *::after {
      box-sizing: border-box;
      -webkit-tap-highlight-color: transparent;
    }

    html, body {
      margin: 0;
      padding: 0;
      font-family: 'Segoe UI', system-ui, -apple-system, sans-serif;
      background-color: var(--bg-main);
      color: var(--text-main);
      overscroll-behavior-y: contain;
      user-select: none;
      min-height: 100vh;
    }

    input, textarea, .selectable {
      user-select: text;
    }

    .girls-float-badge {
      position: fixed;
      top: max(12px, env(safe-area-inset-top));
      right: max(12px, env(safe-area-inset-right));
      width: 64px;
      height: 64px;
      object-fit: cover;
      object-position: center 74%;
      transform: scale(1.25);
      border-radius: 50%;
      background: #ffffff;
      border: 2px solid #f472b6;
      z-index: 60;
      pointer-events: none;
      box-shadow: 0 4px 12px rgba(15, 23, 42, 0.2);
    }

    @media (max-width: 520px) {
      .girls-float-badge {
        width: 52px;
        height: 52px;
        top: auto;
        bottom: calc(82px + env(safe-area-inset-bottom));
      }
    }

    .app-shell {
      max-width: 780px;
      margin: 0 auto;
      min-height: 100vh;
      padding-top: max(14px, env(safe-area-inset-top));
      padding-bottom: calc(78px + env(safe-area-inset-bottom));
      padding-left: max(16px, env(safe-area-inset-left));
      padding-right: max(16px, env(safe-area-inset-right));
      display: flex;
      flex-direction: column;
    }

    .ptr-indicator {
      text-align: center;
      font-size: 0.85rem;
      color: var(--primary);
      height: 0;
      overflow: hidden;
      transition: height 0.2s ease;
    }
    .ptr-indicator.active {
      height: 32px;
      line-height: 32px;
    }

    .study-topbar {
      display: flex;
      justify-content: space-between;
      gap: 8px;
      margin-bottom: 14px;
      background: var(--bg-card);
      padding: 10px;
      border-radius: 16px;
      box-shadow: var(--shadow);
      border: 1px solid var(--border);
    }

    .study-topbar button {
      flex: 1;
      padding: 10px 8px;
      border: none;
      border-radius: 12px;
      font-weight: 700;
      cursor: pointer;
      background: var(--primary-light);
      color: var(--primary);
      font-size: 0.9rem;
    }

    .home-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 18px;
    }

    .home-header img {
      height: 62px;
      width: auto;
      object-fit: contain;
      background: #fff;
      padding: 4px 8px;
      border-radius: 12px;
    }

    .cetis-badge {
      font-size: 1.35rem;
      font-weight: 800;
      color: #991b1b;
      background: #fee2e2;
      padding: 12px 18px;
      border-radius: 14px;
      letter-spacing: 0.5px;
    }

    .card {
      background: var(--bg-card);
      border-radius: 22px;
      padding: 22px;
      box-shadow: var(--shadow);
      border: 1px solid var(--border);
      margin-bottom: 16px;
    }

    .hero-center {
      text-align: center;
    }

    .kluand-logo {
      width: 170px;
      height: 170px;
      border-radius: 50%;
      object-fit: cover;
      border: 5px solid #f472b6;
      box-shadow: 0 10px 25px rgba(236, 72, 153, 0.25);
      margin-bottom: 10px;
    }

    .app-title {
      font-size: 2.6rem;
      font-weight: 900;
      margin: 4px 0;
      background: linear-gradient(135deg, #9333ea, #ec4899);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }

    .authors {
      font-size: 1rem;
      font-weight: 600;
      color: var(--text-muted);
      margin-bottom: 22px;
    }

    .btn {
      width: 100%;
      padding: 14px 18px;
      border: none;
      border-radius: 14px;
      font-size: 1rem;
      font-weight: 700;
      cursor: pointer;
      transition: transform 0.1s ease, opacity 0.2s ease;
      margin-bottom: 10px;
    }

    .btn:active {
      transform: scale(0.98);
    }

    .btn-primary {
      background: linear-gradient(135deg, #9333ea, #ec4899);
      color: #ffffff;
    }

    .btn-secondary {
      background: var(--primary-light);
      color: var(--primary);
    }

    .btn-danger {
      background: #ef4444;
      color: #ffffff;
    }

    .btn:disabled {
      opacity: 0.45;
      cursor: not-allowed;
    }

    .form-group {
      margin-bottom: 14px;
      text-align: left;
    }

    .form-group label {
      display: block;
      font-weight: 600;
      margin-bottom: 6px;
      font-size: 0.92rem;
    }

    .form-group input[type="text"],
    .form-group input[type="email"],
    .form-group input[type="password"] {
      width: 100%;
      padding: 12px 14px;
      border-radius: 12px;
      border: 1.5px solid var(--border);
      background: var(--bg-main);
      color: var(--text-main);
      font-size: 1rem;
    }

    .legal-box {
      background: var(--bg-main);
      padding: 12px;
      border-radius: 12px;
      border: 1px solid var(--border);
      margin-bottom: 14px;
      font-size: 0.9rem;
    }

    .legal-row {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
    }

    .legal-link {
      color: var(--primary);
      text-decoration: underline;
      font-weight: 700;
      cursor: pointer;
    }

    .progress-card {
      background: linear-gradient(135deg, #7e22ce, #db2777);
      color: #ffffff;
      border-radius: 22px;
      padding: 20px;
      margin-bottom: 18px;
    }

    .progress-flex {
      display: flex;
      align-items: center;
      gap: 18px;
      flex-wrap: wrap;
    }

    .pie-chart {
      width: 96px;
      height: 96px;
      border-radius: 50%;
      display: grid;
      place-items: center;
      flex-shrink: 0;
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.22);
      transition: background 0.4s ease;
    }

    .pie-center {
      width: 66px;
      height: 66px;
      border-radius: 50%;
      background: #6b21a8;
      display: flex;
      align-items: center;
      justify-content: center;
      font-weight: 900;
      font-size: 1.05rem;
      color: #fde047;
    }

    .pie-legend {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-top: 8px;
    }

    .pie-chip {
      font-size: 0.75rem;
      font-weight: 700;
      padding: 3px 8px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.2);
    }

    .progress-bar-bg {
      background: rgba(255, 255, 255, 0.28);
      border-radius: 999px;
      height: 18px;
      overflow: hidden;
      margin: 10px 0;
    }

    .progress-bar-fill {
      background: #fde047;
      height: 100%;
      border-radius: 999px;
      transition: width 0.4s ease;
    }

    .topics-grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 14px;
    }

    @media (min-width: 600px) {
      .topics-grid {
        grid-template-columns: 1fr 1fr;
      }
    }

    .topic-tile {
      padding: 20px;
      border-radius: 20px;
      font-weight: 800;
      font-size: 1.05rem;
      color: #1f2937;
      cursor: pointer;
      box-shadow: 0 6px 16px rgba(0, 0, 0, 0.08);
      transition: transform 0.15s ease;
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      min-height: 112px;
    }

    .topic-tile:active {
      transform: scale(0.98);
    }

    .tile-header {
      display: flex;
      align-items: center;
      gap: 12px;
    }

    .tile-thumb {
      width: 50px;
      height: 50px;
      border-radius: 14px;
      object-fit: cover;
      background: rgba(255, 255, 255, 0.92);
      padding: 4px;
      flex-shrink: 0;
      box-shadow: 0 4px 10px rgba(15, 23, 42, 0.18);
    }

    .tile-s1 { background: #fce7f3; border: 2px solid #f9a8d4; }
    .tile-s2 { background: #e0f2fe; border: 2px solid #7dd3fc; }
    .tile-s3 { background: #dcfce7; border: 2px solid #86efac; }
    .tile-s4 { background: #fef3c7; border: 2px solid #fcd34d; }
    .tile-s5 { background: #f3e8ff; border: 2px solid #d8b4fe; }
    .tile-verbs { background: #ffedd5; border: 2px solid #fdba74; }

    .bottom-nav {
      position: fixed;
      bottom: 0;
      left: 0;
      right: 0;
      background: var(--bg-card);
      border-top: 1px solid var(--border);
      padding: 8px 16px calc(8px + env(safe-area-inset-bottom));
      display: flex;
      justify-content: space-around;
      z-index: 50;
    }

    .bottom-nav button {
      background: none;
      border: none;
      color: var(--text-muted);
      font-weight: 700;
      font-size: 0.92rem;
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: 4px;
      cursor: pointer;
      padding: 6px 18px;
      border-radius: 12px;
    }

    .bottom-nav button.active {
      color: var(--primary);
      background: var(--primary-light);
    }

    .alert {
      padding: 12px;
      border-radius: 12px;
      margin-bottom: 12px;
      font-size: 0.9rem;
      font-weight: 600;
    }
    .alert-error { background: #fee2e2; color: #991b1b; }
    .alert-success { background: #dcfce7; color: #166534; }

    :root {
      --kl-green: #58cc02;
      --kl-green-dark: #46a302;
      --kl-blue: #1cb0f6;
      --kl-blue-dark: #0284c7;
      --kl-orange: #ff9600;
      --kl-orange-dark: #c2410c;
      --kl-purple: #a855f7;
      --kl-purple-dark: #7e22ce;
      --kl-pink: #ec4899;
      --kl-pink-dark: #be185d;
      --kl-teal: #14b8a6;
      --kl-teal-dark: #0f766e;
      --kl-surface: #ffffff;
      --kl-bg: #f1f5f9;
      --kl-text: #0f172a;
      --kl-muted: #475569;
    }

    body {
      background: linear-gradient(180deg, #eff6ff 0%, #f8fafc 45%, #f0fdf4 100%);
      color: var(--kl-text);
      font-family: system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    }

    .card {
      background: var(--kl-surface);
      border-radius: 22px;
      border: 2px solid #e2e8f0;
      border-bottom: 6px solid #cbd5e1;
      box-shadow: 0 10px 24px -10px rgba(15, 23, 42, 0.12);
      transition: transform 0.15s ease, box-shadow 0.15s ease;
    }

    .btn, button {
      border-radius: 14px;
      font-weight: 700;
      transition: transform 0.12s ease, filter 0.15s ease;
      cursor: pointer;
    }

    .btn:active, button:active {
      transform: translateY(2px);
    }

    .btn-primary {
      background: linear-gradient(135deg, var(--kl-green), #7be01c);
      color: #ffffff;
      border: none;
      border-bottom: 4px solid var(--kl-green-dark);
    }

    .btn-primary:hover {
      filter: brightness(1.04);
    }

    .topics-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
      gap: 16px;
      margin-top: 14px;
    }

    .topic-tile {
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      gap: 8px;
      padding: 18px;
      border-radius: 20px;
      color: #ffffff;
      font-weight: 700;
      cursor: pointer;
      box-shadow: 0 8px 18px -8px rgba(15, 23, 42, 0.25);
      transition: transform 0.15s ease, filter 0.15s ease;
    }

    .topic-tile:hover {
      transform: translateY(-3px);
      filter: brightness(1.04);
    }

    .topic-tile:active {
      transform: translateY(1px);
    }

    .tile-s1 {
      background: linear-gradient(135deg, #1cb0f6, #2563eb);
      border-bottom: 5px solid #1d4ed8;
    }

    .tile-s2 {
      background: linear-gradient(135deg, #ff9600, #f97316);
      border-bottom: 5px solid #c2410c;
    }

    .tile-s3 {
      background: linear-gradient(135deg, #a855f7, #7c3aed);
      border-bottom: 5px solid #5b21b6;
    }

    .tile-s4 {
      background: linear-gradient(135deg, #ec4899, #db2777);
      border-bottom: 5px solid #9d174d;
    }

    .tile-s5 {
      background: linear-gradient(135deg, #10b981, #059669);
      border-bottom: 5px solid #047857;
    }

    .tile-verbs {
      background: linear-gradient(135deg, #06b6d4, #0891b2);
      border-bottom: 5px solid #0e7490;
    }

    .topic-tile small {
      display: inline-block;
      width: fit-content;
      background: rgba(255, 255, 255, 0.24);
      padding: 4px 10px;
      border-radius: 999px;
      font-weight: 800;
      font-size: 0.82em;
    }

    input, select, textarea {
      border-radius: 12px;
      border: 2px solid #cbd5e1;
      padding: 10px 12px;
      transition: border-color 0.15s ease, box-shadow 0.15s ease;
    }

    input:focus, select:focus, textarea:focus {
      outline: none;
      border-color: var(--kl-blue);
      box-shadow: 0 0 0 3px rgba(28, 176, 246, 0.2);
    }
  </style>
</head>
<body>
  <div id="ptr" class="ptr-indicator">Actualizando vista local...</div>
  <img class="girls-float-badge" src="./ninas-kluand.jpg" alt="Kluand" />
  <div id="app" class="app-shell"></div>
  <nav id="bottomNav" class="bottom-nav" style="display:none;"></nav>

  <script type="module" src="./firebase-sync.js"></script>
  <script src="./verbs.js"></script>
  <script src="./motor-semestre.js"></script>
  <script src="./semestre1.js"></script>
  <script src="./semestre2.js"></script>
  <script src="./semestre3.js"></script>
  <script src="./semestre4.js"></script>
  <script src="./semestre5.js"></script>
  <script>
    if ('serviceWorker' in navigator) {
      window.addEventListener('load', async () => {
        try {
          const regs = await navigator.serviceWorker.getRegistrations();
          for (const reg of regs) {
            await reg.unregister();
          }
          if ('caches' in window) {
            const keys = await caches.keys();
            await Promise.all(keys.map((k) => caches.delete(k)));
          }
        } catch (_) {}
      });
    }

    const STORAGE_KEY = 'kluand_state_v1';
    const defaultState = {
      users: [],
      currentUserEmail: null,
      route: 'inicio',
      tabHistory: ['inicio'],
      studyStack: ['temas'],
      studyIndex: 0,
      scrollPositions: {},
      progress: {
        s1: {}, s2: {}, s3: {}, s4: {}, s5: {}
      },
      legalReturnRoute: 'registro'
    };

    const parsedSaved = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    let state = Object.assign({}, defaultState, parsedSaved);
    state.progress = Object.assign({ s1: {}, s2: {}, s3: {}, s4: {}, s5: {} }, parsedSaved.progress || {});
    state.scrollPositions = Object.assign({}, parsedSaved.scrollPositions || {});
    if (!Array.isArray(state.studyStack) || state.studyStack.length === 0) {
      state.studyStack = ['temas'];
      state.studyIndex = 0;
    }

    const NON_STUDY_ROUTES = ['inicio', 'login', 'registro', 'recuperar', 'terminos', 'privacidad', 'temas', 'perfil'];
    const SEMESTER_ROUTES = ['semestre-1', 'semestre-2', 'semestre-3', 'semestre-4', 'semestre-5'];

    function ensureStudyStack() {
      if (!Array.isArray(state.studyStack) || state.studyStack.length === 0) {
        state.studyStack = ['temas'];
        state.studyIndex = 0;
      }
      if (typeof state.studyIndex !== 'number' || state.studyIndex < 0 || state.studyIndex >= state.studyStack.length) {
        state.studyIndex = state.studyStack.length - 1;
      }
    }

    function recordStudyRoute(route, pushNew = false) {
      if (NON_STUDY_ROUTES.includes(route)) return;
      ensureStudyStack();

      const currentEntry = state.studyStack[state.studyIndex];
      if (currentEntry === route && !pushNew) return;

      if (pushNew) {
        state.studyStack = state.studyStack.slice(0, state.studyIndex + 1);
        state.studyStack.push(route);
        state.studyIndex = state.studyStack.length - 1;
        return;
      }

      const existingIdx = state.studyStack.indexOf(route);
      if (existingIdx !== -1) {
        state.studyIndex = existingIdx;
      } else {
        state.studyStack = state.studyStack.slice(0, state.studyIndex + 1);
        state.studyStack.push(route);
        state.studyIndex = state.studyStack.length - 1;
      }
    }

    function saveState() {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      if (window.KluandCloud && window.KluandCloud.user) {
        window.KluandCloud.syncProgressToCloud(state.progress);
      }
    }

    function getCurrentUser() {
      if (window.KluandCloud && window.KluandCloud.user) return window.KluandCloud.user;
      return state.users.find(u => u.email === state.currentUserEmail) || null;
    }

    function navigate(route, isStudy = false) {
      if (!route) return;
      state.scrollPositions[state.route] = window.scrollY;
      state.route = route;

      if (route === 'temas') {
        ensureStudyStack();
        if (!state.studyStack.includes('temas')) {
          state.studyStack.unshift('temas');
        }
        state.studyIndex = state.studyStack.indexOf('temas');
      } else if (!NON_STUDY_ROUTES.includes(route)) {
        recordStudyRoute(route, Boolean(isStudy));
      }

      if (window.location.hash !== '#/' + route) {
        window.location.hash = '#/' + route;
      }
      saveState();
      render();
      window.scrollTo(0, state.scrollPositions[route] || 0);
    }

    window.addEventListener('hashchange', () => {
      const h = window.location.hash.replace('#/', '') || 'inicio';
      if (h !== state.route) {
        state.route = h;
        if (h === 'temas') {
          ensureStudyStack();
          const temasIdx = state.studyStack.indexOf('temas');
          if (temasIdx !== -1) state.studyIndex = temasIdx;
        } else if (!NON_STUDY_ROUTES.includes(h)) {
          recordStudyRoute(h, false);
        }
        saveState();
        render();
      }
    });

    let touchStartY = 0;
    window.addEventListener('touchstart', (e) => {
      if (window.scrollY === 0) touchStartY = e.touches[0].clientY;
    }, { passive: true });

    window.addEventListener('touchmove', (e) => {
      if (touchStartY && e.touches[0].clientY - touchStartY > 75 && window.scrollY === 0) {
        document.getElementById('ptr').classList.add('active');
      }
    }, { passive: true });

    window.addEventListener('touchend', () => {
      const ptr = document.getElementById('ptr');
      if (ptr.classList.contains('active')) {
        setTimeout(() => {
          ptr.classList.remove('active');
          render();
        }, 350);
      }
      touchStartY = 0;
    });

    function calculateProgress() {
      const semesters = ['s1', 's2', 's3', 's4', 's5'];
      let total = 0;
      const perSemester = {};
      semesters.forEach(s => {
        const completedPurposes = Object.values(state.progress[s] || {}).filter(Boolean).length;
        const pct = (completedPurposes / 8) * 20;
        perSemester[s] = pct;
        total += pct;
      });
      return { total: Math.round(total * 10) / 10, perSemester };
    }

    function speakEnglish(text) {
      if (!('speechSynthesis' in window)) return;
      window.speechSynthesis.cancel();
      const utter = new SpeechSynthesisUtterance(text);
      utter.lang = 'en-US';
      utter.rate = 0.92;
      window.speechSynthesis.speak(utter);
    }

    function render() {
      const app = document.getElementById('app');
      const bottomNav = document.getElementById('bottomNav');
      const user = getCurrentUser();

      const publicRoutes = ['inicio', 'login', 'registro', 'recuperar', 'terminos', 'privacidad'];
      if (!user && !publicRoutes.includes(state.route)) {
        state.route = 'inicio';
      }

      if (user && !publicRoutes.includes(state.route)) {
        bottomNav.style.display = 'flex';
        bottomNav.innerHTML = `
          <button type="button" class="${state.route === 'temas' ? 'active' : ''}" onclick="navigate('temas')">📚 Temas</button>
          <button type="button" class="${state.route === 'perfil' ? 'active' : ''}" onclick="navigate('perfil')">👤 Perfil</button>
        `;
      } else {
        bottomNav.style.display = 'none';
      }

      const isStudyView = !NON_STUDY_ROUTES.includes(state.route);

      let topBarHtml = '';
      if (isStudyView) {
        recordStudyRoute(state.route, false);
        ensureStudyStack();
        const inSemester = SEMESTER_ROUTES.includes(state.route);
        const canBack = state.studyIndex > 0 || inSemester;
        topBarHtml = `
          <div class="study-topbar">
            <button type="button" ${!canBack ? 'disabled' : ''} onclick="studyBack()">⬅️ Atrás</button>
            <button type="button" onclick="navigate('temas')">📚 Temas</button>
          </div>
        `;
      }

      if (state.route === 'inicio') {
        app.innerHTML = `
          <div class="home-header">
            <img src="./logo-dgeti.png" alt="Logo DGETI" />
            <div class="cetis-badge">CETIs 37</div>
          </div>
          <div class="card hero-center">
            <img class="kluand-logo" src="./logo-kluand.jpg" alt="Logo Kluand" />
            <h1 class="app-title">Kluand</h1>
            <p class="authors">by Andrea Herrera and Claudia López</p>
            ${user ? `
              <button type="button" class="btn btn-primary" onclick="navigate('temas')">Continuar estudiando (${user.name})</button>
            ` : `
              <button type="button" class="btn btn-primary" onclick="navigate('login')">Iniciar sesión</button>
              <button type="button" class="btn btn-secondary" onclick="navigate('registro')">Registrarse</button>
            `}
          </div>
        `;
      } else if (state.route === 'login') {
        app.innerHTML = `
          <div class="card">
            <h2>Iniciar sesión en Kluand</h2>
            <div id="msg"></div>
            <div class="form-group">
              <label>Correo electrónico</label>
              <input type="email" id="loginEmail" placeholder="estudiante@cetis37.edu.mx" />
            </div>
            <div class="form-group">
              <label>Contraseña</label>
              <input type="password" id="loginPass" placeholder="••••••••" />
            </div>
            <button type="button" class="btn btn-primary" onclick="handleLogin()">Entrar</button>
            <button type="button" class="btn btn-secondary" onclick="navigate('recuperar')">¿Olvidaste tu contraseña?</button>
            <button type="button" class="btn btn-secondary" onclick="navigate('inicio')">Volver al inicio</button>
          </div>
        `;
      } else if (state.route === 'recuperar') {
        app.innerHTML = `
          <div class="card">
            <h2>Recuperar contraseña</h2>
            <p style="color:var(--text-muted);font-size:0.92rem;">Ingresa tu correo registrado para generar una contraseña aleatoria de acceso inmediato.</p>
            <div id="msg"></div>
            <div class="form-group">
              <label>Correo registrado</label>
              <input type="email" id="recEmail" placeholder="tu-correo@ejemplo.com" />
            </div>
            <button type="button" class="btn btn-primary" onclick="handleRecover()">Generar nueva contraseña</button>
            <button type="button" class="btn btn-secondary" onclick="navigate('login')">⬅️ Regresar a Iniciar sesión</button>
          </div>
        `;
      } else if (state.route === 'registro') {
        app.innerHTML = `
          <div class="card">
            <h2>Crear cuenta</h2>
            <div id="msg"></div>
            <div class="form-group">
              <label>Nombre completo</label>
              <input type="text" id="regName" placeholder="Ej. Sofía Ramírez" />
            </div>
            <div class="form-group">
              <label>Correo electrónico</label>
              <input type="email" id="regEmail" placeholder="correo@ejemplo.com" />
            </div>
            <div class="form-group">
              <label>Contraseña</label>
              <input type="password" id="regPass" placeholder="Mínimo 4 caracteres" />
            </div>
            <div class="legal-box">
              <div class="legal-row">
                <input type="checkbox" id="chkTerms" onchange="toggleRegBtn()" />
                <span>Acepto los <span class="legal-link" onclick="openLegal('terminos')">Términos y condiciones</span></span>
              </div>
              <div class="legal-row" style="margin-bottom:0;">
                <input type="checkbox" id="chkPrivacy" onchange="toggleRegBtn()" />
                <span>Acepto las <span class="legal-link" onclick="openLegal('privacidad')">Políticas de privacidad</span></span>
              </div>
            </div>
            <button type="button" id="btnRegSubmit" class="btn btn-primary" disabled onclick="handleRegister()">Aceptar y crear cuenta</button>
            <button type="button" class="btn btn-secondary" onclick="navigate('inicio')">Cancelar</button>
          </div>
        `;
      } else if (state.route === 'terminos') {
        app.innerHTML = `
          <div class="card selectable">
            <h2>Términos y Condiciones de Uso (México)</h2>
            <p><strong>1. Objeto:</strong> La aplicación educativa <em>Kluand</em>, desarrollada por Andrea Herrera y Claudia López para estudiantes de bachillerato (DGETI - CETIs 37), tiene fines estrictamente académicos y de apoyo al aprendizaje del idioma inglés.</p>
            <p><strong>2. Propiedad Intelectual:</strong> Los contenidos didácticos, diseños, logotipos e identidad gráfica están protegidos conforme a la Ley Federal del Derecho de Autor en México. Queda prohibida su reproducción comercial sin autorización.</p>
            <p><strong>3. Uso Responsable y Sincronización:</strong> El estudiante se compromete a utilizar la herramienta de manera honesta para su formación académica. La aplicación funciona con sincronización en la nube para conservar el progreso entre dispositivos y almacenamiento local para estudio sin conexión.</p>
            <button type="button" class="btn btn-primary" onclick="navigate('registro')">Entendido, volver al registro</button>
          </div>
        `;
      } else if (state.route === 'privacidad') {
        app.innerHTML = `
          <div class="card selectable">
            <h2>Aviso y Políticas de Privacidad (México - LFPDPPP)</h2>
            <p><strong>1. Responsable y Finalidad:</strong> En cumplimiento con la <em>Ley Federal de Protección de Datos Personales en Posesión de los Particulares (LFPDPPP)</em> de los Estados Unidos Mexicanos, se informa que los datos recabados (nombre completo, correo electrónico y avance académico) se utilizan únicamente para autenticar tu cuenta, sincronizar tu progreso de aprendizaje y gestionar la recuperación de acceso.</p>
            <p><strong>2. Resguardo en la Nube y Seguridad de Contraseñas:</strong> Tu perfil y avance se almacenan con cifrado en tránsito y en reposo mediante los servicios de <strong>Google Firebase (Authentication y Cloud Firestore)</strong>, complementados con memoria local temporal en tu dispositivo para permitir el estudio sin internet. Las contraseñas se procesan mediante protocolos criptográficos de Firebase Authentication; ninguna persona administradora ni tercero tiene acceso a visualizarlas. Los datos no se comercializan ni transfieren con fines lucrativos.</p>
            <p><strong>3. Derechos ARCO y Eliminación Definitiva:</strong> Puedes consultar o eliminar de forma permanente tu cuenta y todo tu historial tanto de la nube como de tu dispositivo en cualquier momento desde el apartado <em>Perfil</em> mediante la opción de eliminación de cuenta.</p>
            <button type="button" class="btn btn-primary" onclick="navigate('registro')">Entendido, volver al registro</button>
          </div>
        `;
      } else if (state.route === 'temas') {
        const prog = calculateProgress();
        const a1 = prog.perSemester.s1;
        const a2 = a1 + prog.perSemester.s2;
        const a3 = a2 + prog.perSemester.s3;
        const a4 = a3 + prog.perSemester.s4;
        const a5 = a4 + prog.perSemester.s5;

        const pieGradient = `conic-gradient(
          #38bdf8 0% ${a1}%,
          #fb923c ${a1}% ${a2}%,
          #c084fc ${a2}% ${a3}%,
          #f472b6 ${a3}% ${a4}%,
          #34d399 ${a4}% ${a5}%,
          rgba(255,255,255,0.25) ${a5}% 100%
        )`;

        app.innerHTML = `
          <div class="progress-card">
            <div class="progress-flex">
              <div class="pie-chart" style="background: ${pieGradient};">
                <div class="pie-center">${prog.total}%</div>
              </div>
              <div style="flex:1;min-width:200px;">
                <strong style="font-size:1.1rem;">Progreso General (5 Semestres)</strong>
                <div class="progress-bar-bg">
                  <div class="progress-bar-fill" style="width:${prog.total}%"></div>
                </div>
                <small>Cada semestre completado equivale al 20% del avance total (2.5% por propósito formativo).</small>
                <div class="pie-legend">
                  <span class="pie-chip">🔵 S1: ${prog.perSemester.s1}%</span>
                  <span class="pie-chip">🟠 S2: ${prog.perSemester.s2}%</span>
                  <span class="pie-chip">🟣 S3: ${prog.perSemester.s3}%</span>
                  <span class="pie-chip">🩷 S4: ${prog.perSemester.s4}%</span>
                  <span class="pie-chip">🟢 S5: ${prog.perSemester.s5}%</span>
                </div>
              </div>
            </div>
          </div>

          <div class="topics-grid">
            <div class="topic-tile tile-s1" onclick="navigate('semestre-1', true)">
              <div class="tile-header">
                <img class="tile-thumb" src="./semestre-1.png" alt="Semestre 1" onerror="this.style.display='none'" />
                <span>Semestre 1 (Inglés I - To Be, or Not to Be, That Is the Question)</span>
              </div>
              <small>Avance: ${prog.perSemester.s1}% / 20%</small>
            </div>
            <div class="topic-tile tile-s2" onclick="navigate('semestre-2', true)">
              <div class="tile-header">
                <img class="tile-thumb" src="./semestre-2.png" alt="Semestre 2" onerror="this.style.display='none'" />
                <span>Semestre 2 (Inglés II - These Are a Few of My Favorite Things)</span>
              </div>
              <small>Avance: ${prog.perSemester.s2}% / 20%</small>
            </div>
            <div class="topic-tile tile-s3" onclick="navigate('semestre-3', true)">
              <div class="tile-header">
                <img class="tile-thumb" src="./semestre-3.png" alt="Semestre 3" onerror="this.style.display='none'" />
                <span>Semestre 3 (Inglés III - What We Were, We Share)</span>
              </div>
              <small>Avance: ${prog.perSemester.s3}% / 20%</small>
            </div>
            <div class="topic-tile tile-s4" onclick="navigate('semestre-4', true)">
              <div class="tile-header">
                <img class="tile-thumb" src="./semestre-4.png" alt="Semestre 4" onerror="this.style.display='none'" />
                <span>Semestre 4 (Inglés IV - Growing Through Experience)</span>
              </div>
              <small>Avance: ${prog.perSemester.s4}% / 20%</small>
            </div>
            <div class="topic-tile tile-s5" onclick="navigate('semestre-5', true)">
              <div class="tile-header">
                <img class="tile-thumb" src="./semestre-5.png" alt="Semestre 5" onerror="this.style.display='none'" />
                <span>Semestre 5 (Inglés V - Connecting Ideas and Perspectives)</span>
              </div>
              <small>Avance: ${prog.perSemester.s5}% / 20%</small>
            </div>
            <div class="topic-tile tile-verbs" onclick="navigate('verbs', true)">
              <div class="tile-header">
                <img class="tile-thumb" src="./verbs.png" alt="Verbs" onerror="this.style.display='none'" />
                <span>Verbs</span>
              </div>
              <small>Tabla de consulta (100 verbos comunes)</small>
            </div>
          </div>
        `;
      } else if (state.route === 'perfil') {
        app.innerHTML = `
          <div class="card">
            <h2>Mi Perfil</h2>
            <p><strong>Nombre:</strong> ${user.name}</p>
            <p><strong>Correo:</strong> ${user.email}</p>
            <button type="button" class="btn btn-secondary" onclick="navigate('temas')">Volver al temario</button>
            <button type="button" class="btn btn-secondary" onclick="logout()">Cerrar sesión</button>
            <hr style="border:none;border-top:1px solid var(--border);margin:18px 0;" />
            <button type="button" class="btn btn-danger" onclick="showDeleteConfirm()">Eliminar cuenta</button>
            <div id="deleteBox" style="display:none;margin-top:12px;">
              <div class="alert alert-error">Para evitar una eliminación por error, escribe exactamente la palabra <strong>ACEPTO</strong>:</div>
              <div class="form-group">
                <input type="text" id="confirmDeleteInput" placeholder="Escribe ACEPTO" />
              </div>
              <button type="button" class="btn btn-danger" onclick="confirmDeleteAccount()">Confirmar eliminación definitiva</button>
            </div>
          </div>
        `;
      } else {
        if (state.route === 'verbs' && typeof renderVerbsModule === 'function') {
          app.innerHTML = `${topBarHtml}${renderVerbsModule(state.verbFilter || '')}`;
        } else if (state.route === 'semestre-1' && window.KluandSemestre1) {
          app.innerHTML = `${topBarHtml}${window.KluandSemestre1.renderHtml()}`;
        } else if (state.route === 'semestre-2' && window.KluandSemestre2) {
          app.innerHTML = `${topBarHtml}${window.KluandSemestre2.renderHtml()}`;
        } else if (state.route === 'semestre-3' && window.KluandSemestre3) {
          app.innerHTML = `${topBarHtml}${window.KluandSemestre3.renderHtml()}`;
        } else if (state.route === 'semestre-4' && window.KluandSemestre4) {
          app.innerHTML = `${topBarHtml}${window.KluandSemestre4.renderHtml()}`;
        } else if (state.route === 'semestre-5' && window.KluandSemestre5) {
          app.innerHTML = `${topBarHtml}${window.KluandSemestre5.renderHtml()}`;
        } else {
          app.innerHTML = `${topBarHtml}<div class="card"><h2>${state.route.toUpperCase()}</h2><p>Módulo listo para cargar contenido.</p></div>`;
        }
      }
    }

    function studyBack() {
      if (
        SEMESTER_ROUTES.includes(state.route) &&
        typeof window.kluandMotorRetrocederSiAplica === 'function' &&
        window.kluandMotorRetrocederSiAplica()
      ) {
        return;
      }

      ensureStudyStack();
      if (state.studyIndex > 0) {
        state.scrollPositions[state.route] = window.scrollY;
        state.studyIndex--;
        state.route = state.studyStack[state.studyIndex];
      } else if (SEMESTER_ROUTES.includes(state.route)) {
        state.scrollPositions[state.route] = window.scrollY;
        state.route = 'temas';
      } else {
        return;
      }

      if (window.location.hash !== '#/' + state.route) {
        window.location.hash = '#/' + state.route;
      }
      saveState();
      render();
      window.scrollTo(0, state.scrollPositions[state.route] || 0);
    }

    function toggleRegBtn() {
      const ok = document.getElementById('chkTerms').checked && document.getElementById('chkPrivacy').checked;
      document.getElementById('btnRegSubmit').disabled = !ok;
    }

    function openLegal(page) {
      navigate(page);
    }

    async function handleRegister() {
      const name = document.getElementById('regName').value.trim();
      const email = document.getElementById('regEmail').value.trim().toLowerCase();
      const pass = document.getElementById('regPass').value;
      const msg = document.getElementById('msg');

      if (!name || !email || pass.length < 6) {
        msg.innerHTML = '<div class="alert alert-error">Completa todos los campos (contraseña mínimo 6 caracteres).</div>';
        return;
      }
      msg.innerHTML = '<div class="alert alert-success">Creando cuenta en la nube...</div>';
      try {
        const res = await window.KluandCloud.register(name, email, pass);
        state.currentUserEmail = res.user.email;
        state.progress = res.progress;
        saveState();
        navigate('temas');
      } catch (err) {
        msg.innerHTML = `<div class="alert alert-error">Error al registrar: ${err.message}</div>`;
      }
    }

    async function handleLogin() {
      const email = document.getElementById('loginEmail').value.trim().toLowerCase();
      const pass = document.getElementById('loginPass').value;
      const msg = document.getElementById('msg');
      msg.innerHTML = '<div class="alert alert-success">Iniciando sesión...</div>';
      try {
        const res = await window.KluandCloud.login(email, pass);
        state.currentUserEmail = res.user.email;
        state.progress = res.progress;
        saveState();
        navigate('temas');
      } catch (err) {
        msg.innerHTML = '<div class="alert alert-error">Correo o contraseña incorrectos.</div>';
      }
    }

    async function handleRecover() {
      const email = document.getElementById('recEmail').value.trim().toLowerCase();
      const msg = document.getElementById('msg');
      if (!email) {
        msg.innerHTML = '<div class="alert alert-error">Escribe tu correo.</div>';
        return;
      }
      try {
        await window.KluandCloud.recover(email);
        msg.innerHTML = '<div class="alert alert-success">Listo. Te enviamos un enlace a tu correo (revisa también Spam) para crear una contraseña nueva.</div>';
      } catch (err) {
        msg.innerHTML = `<div class="alert alert-error">No se pudo enviar el correo: ${err.message}</div>`;
      }
    }

    async function logout() {
      if (window.KluandCloud) await window.KluandCloud.logout();
      state.currentUserEmail = null;
      saveState();
      navigate('inicio');
    }

    function showDeleteConfirm() {
      document.getElementById('deleteBox').style.display = 'block';
    }

    async function confirmDeleteAccount() {
      const val = document.getElementById('confirmDeleteInput').value.trim();
      if (val !== 'ACEPTO') {
        alert('Debes escribir exactamente ACEPTO en mayúsculas para eliminar la cuenta.');
        return;
      }
      try {
        if (window.KluandCloud) await window.KluandCloud.deleteAccount();
        state.users = state.users.filter(u => u.email !== state.currentUserEmail);
        state.currentUserEmail = null;
        state.progress = { s1: {}, s2: {}, s3: {}, s4: {}, s5: {} };
        saveState();
        navigate('inicio');
      } catch (err) {
        alert('Por seguridad, cierra sesión, vuelve a entrar e intenta eliminar tu cuenta de nuevo.');
      }
    }

    window.onCloudSessionReady = function(cloudUser, cloudProgress) {
      state.currentUserEmail = cloudUser.email;
      if (cloudProgress) state.progress = Object.assign(state.progress, cloudProgress);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      render();
    };

    function onVerbSearch(val) {
      state.verbFilter = val;
      render();
      const inp = document.getElementById('verbSearchInput');
      if (inp) { inp.focus(); inp.setSelectionRange(val.length, val.length); }
    }

    render();
  </script>
</body>
</html>


