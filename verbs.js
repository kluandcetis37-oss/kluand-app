const KLUAND_VERBS = [
  { base: "be", past: "was / were", participle: "been", es: "ser / estar" },
  { base: "have", past: "had", participle: "had", es: "tener / haber" },
  { base: "do", past: "did", participle: "done", es: "hacer" },
  { base: "say", past: "said", participle: "said", es: "decir" },
  { base: "go", past: "went", participle: "gone", es: "ir" },
  { base: "get", past: "got", participle: "gotten / got", es: "obtener / conseguir" },
  { base: "make", past: "made", participle: "made", es: "hacer / crear" },
  { base: "know", past: "knew", participle: "known", es: "saber / conocer" },
  { base: "think", past: "thought", participle: "thought", es: "pensar / creer" },
  { base: "take", past: "took", participle: "taken", es: "tomar / llevar" },
  { base: "see", past: "saw", participle: "seen", es: "ver" },
  { base: "come", past: "came", participle: "come", es: "venir" },
  { base: "want", past: "wanted", participle: "wanted", es: "querer" },
  { base: "look", past: "looked", participle: "looked", es: "mirar / parecer" },
  { base: "use", past: "used", participle: "used", es: "usar / utilizar" },
  { base: "find", past: "found", participle: "found", es: "encontrar" },
  { base: "give", past: "gave", participle: "given", es: "dar" },
  { base: "tell", past: "told", participle: "told", es: "decir / contar" },
  { base: "work", past: "worked", participle: "worked", es: "trabajar / funcionar" },
  { base: "call", past: "called", participle: "called", es: "llamar" },
  { base: "try", past: "tried", participle: "tried", es: "intentar / probar" },
  { base: "ask", past: "asked", participle: "asked", es: "preguntar / pedir" },
  { base: "need", past: "needed", participle: "needed", es: "necesitar" },
  { base: "feel", past: "felt", participle: "felt", es: "sentir" },
  { base: "become", past: "became", participle: "become", es: "convertirse / llegar a ser" },
  { base: "leave", past: "left", participle: "left", es: "salir / dejar" },
  { base: "put", past: "put", participle: "put", es: "poner / colocar" },
  { base: "mean", past: "meant", participle: "meant", es: "significar / querer decir" },
  { base: "keep", past: "kept", participle: "kept", es: "mantener / guardar" },
  { base: "let", past: "let", participle: "let", es: "dejar / permitir" },
  { base: "begin", past: "began", participle: "begun", es: "empezar / comenzar" },
  { base: "seem", past: "seemed", participle: "seemed", es: "parecer" },
  { base: "help", past: "helped", participle: "helped", es: "ayudar" },
  { base: "talk", past: "talked", participle: "talked", es: "hablar / conversar" },
  { base: "turn", past: "turned", participle: "turned", es: "girar / voltear" },
  { base: "start", past: "started", participle: "started", es: "comenzar / iniciar" },
  { base: "show", past: "showed", participle: "shown", es: "mostrar" },
  { base: "hear", past: "heard", participle: "heard", es: "oír / escuchar" },
  { base: "play", past: "played", participle: "played", es: "jugar / tocar" },
  { base: "run", past: "ran", participle: "run", es: "correr" },
  { base: "move", past: "moved", participle: "moved", es: "mover / mudarse" },
  { base: "like", past: "liked", participle: "liked", es: "gustar" },
  { base: "live", past: "lived", participle: "lived", es: "vivir" },
  { base: "believe", past: "believed", participle: "believed", es: "creer" },
  { base: "hold", past: "held", participle: "held", es: "sostener / celebrar" },
  { base: "bring", past: "brought", participle: "brought", es: "traer" },
  { base: "happen", past: "happened", participle: "happened", es: "suceder / pasar" },
  { base: "write", past: "wrote", participle: "written", es: "escribir" },
  { base: "provide", past: "provided", participle: "provided", es: "proveer / proporcionar" },
  { base: "sit", past: "sat", participle: "sat", es: "sentarse" },
  { base: "stand", past: "stood", participle: "stood", es: "ponerse de pie / estar de pie" },
  { base: "lose", past: "lost", participle: "lost", es: "perder" },
  { base: "pay", past: "paid", participle: "paid", es: "pagar" },
  { base: "meet", past: "met", participle: "met", es: "conocer / reunirse" },
  { base: "include", past: "included", participle: "included", es: "incluir" },
  { base: "continue", past: "continued", participle: "continued", es: "continuar" },
  { base: "set", past: "set", participle: "set", es: "establecer / colocar" },
  { base: "learn", past: "learned / learnt", participle: "learned / learnt", es: "aprender" },
  { base: "change", past: "changed", participle: "changed", es: "cambiar" },
  { base: "lead", past: "led", participle: "led", es: "guiar / liderar" },
  { base: "understand", past: "understood", participle: "understood", es: "entender / comprender" },
  { base: "watch", past: "watched", participle: "watched", es: "observar / ver (tele)" },
  { base: "follow", past: "followed", participle: "followed", es: "seguir" },
  { base: "stop", past: "stopped", participle: "stopped", es: "detener / parar" },
  { base: "create", past: "created", participle: "created", es: "crear" },
  { base: "speak", past: "spoke", participle: "spoken", es: "hablar (un idioma)" },
  { base: "read", past: "read", participle: "read", es: "leer" },
  { base: "allow", past: "allowed", participle: "allowed", es: "permitir" },
  { base: "add", past: "added", participle: "added", es: "agregar / sumar" },
  { base: "spend", past: "spent", participle: "spent", es: "gastar / pasar (tiempo)" },
  { base: "grow", past: "grew", participle: "grown", es: "crecer" },
  { base: "open", past: "opened", participle: "opened", es: "abrir" },
  { base: "walk", past: "walked", participle: "walked", es: "caminar" },
  { base: "win", past: "won", participle: "won", es: "ganar" },
  { base: "offer", past: "offered", participle: "offered", es: "ofrecer" },
  { base: "remember", past: "remembered", participle: "remembered", es: "recordar" },
  { base: "love", past: "loved", participle: "loved", es: "amar / encantar" },
  { base: "consider", past: "considered", participle: "considered", es: "considerar" },
  { base: "appear", past: "appeared", participle: "appeared", es: "aparecer" },
  { base: "buy", past: "bought", participle: "bought", es: "comprar" },
  { base: "wait", past: "waited", participle: "waited", es: "esperar" },
  { base: "serve", past: "served", participle: "served", es: "servir" },
  { base: "die", past: "died", participle: "died", es: "morir" },
  { base: "send", past: "sent", participle: "sent", es: "enviar" },
  { base: "expect", past: "expected", participle: "expected", es: "esperar / anticipar" },
  { base: "build", past: "built", participle: "built", es: "construir" },
  { base: "stay", past: "stayed", participle: "stayed", es: "quedarse / permanecer" },
  { base: "fall", past: "fell", participle: "fallen", es: "caer" },
  { base: "cut", past: "cut", participle: "cut", es: "cortar" },
  { base: "reach", past: "reached", participle: "reached", es: "alcanzar / llegar" },
  { base: "kill", past: "killed", participle: "killed", es: "matar" },
  { base: "remain", past: "remained", participle: "remained", es: "permanecer" },
  { base: "suggest", past: "suggested", participle: "suggested", es: "sugerir" },
  { base: "raise", past: "raised", participle: "raised", es: "levantar / subir" },
  { base: "pass", past: "passed", participle: "passed", es: "pasar / aprobar" },
  { base: "sell", past: "sold", participle: "sold", es: "vender" },
  { base: "require", past: "required", participle: "required", es: "requerir" },
  { base: "report", past: "reported", participle: "reported", es: "reportar / informar" },
  { base: "decide", past: "decided", participle: "decided", es: "decidir" },
  { base: "pull", past: "pulled", participle: "pulled", es: "jalar / tirar" }
];

function speakVerbEnglish(text, rate = 0.92) {
  if (!("speechSynthesis" in window)) return;
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "en-US";
  utter.rate = rate;
  window.speechSynthesis.speak(utter);
}

function renderVerbsModule(filterText = "") {
  const q = filterText.trim().toLowerCase();
  const filtered = KLUAND_VERBS.filter(v =>
    v.base.toLowerCase().includes(q) ||
    v.past.toLowerCase().includes(q) ||
    v.participle.toLowerCase().includes(q) ||
    v.es.toLowerCase().includes(q)
  );

  const rowsHtml = filtered.map((v, idx) => `
    <tr>
      <td><strong>${idx + 1}. ${v.base}</strong></td>
      <td>${v.past}</td>
      <td>${v.participle}</td>
      <td>${v.es}</td>
      <td>
        <button class="btn btn-secondary" style="margin:0;padding:8px 10px;font-size:0.85rem;" onclick="speakVerbEnglish('${v.base}', 0.92)">🔊</button>
      </td>
    </tr>
  `).join("");

  return `
    <div class="card selectable">
      <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;">
        <div>
          <h2 style="margin:0;">Verbs (${KLUAND_VERBS.length} verbos comunes)</h2>
          <small style="color:var(--text-muted);">Consulta de conjugaciones, español y audio en inglés (no suma al % de avance).</small>
        </div>
        <button class="btn btn-secondary" style="width:auto;margin:0;padding:10px 14px;" onclick="speakVerbEnglish('be, have, do, say, go', 0.85)">🔊 Escuchar muestra</button>
      </div>
      <div class="form-group" style="margin-top:14px;">
        <label>Buscar verbo en inglés o español</label>
        <input type="text" id="verbSearchInput" value="${filterText.replace(/"/g, "&quot;")}" placeholder="Ej. go, ir, study, make..." oninput="onVerbSearch(this.value)" />
      </div>
      <div style="overflow-x:auto;">
        <table style="width:100%;border-collapse:collapse;font-size:0.9rem;">
          <thead>
            <tr style="border-bottom:2px solid var(--border);text-align:left;">
              <th style="padding:8px;">Base</th>
              <th style="padding:8px;">Pasado</th>
              <th style="padding:8px;">Participio</th>
              <th style="padding:8px;">Español</th>
              <th style="padding:8px;">Audio</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml || `<tr><td colspan="5" style="padding:12px;text-align:center;">Sin resultados para "${filterText}".</td></tr>`}
          </tbody>
        </table>
      </div>
    </div>
  `;
}
