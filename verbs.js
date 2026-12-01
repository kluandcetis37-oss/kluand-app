const KLUAND_VERBS = [
  { base: "be", third: "is", past: "was / were", participle: "been", ing: "being", tipo: "irregular", es: "ser / estar" },
  { base: "have", third: "has", past: "had", participle: "had", ing: "having", tipo: "irregular", es: "tener / haber" },
  { base: "do", third: "does", past: "did", participle: "done", ing: "doing", tipo: "irregular", es: "hacer" },
  { base: "say", third: "says", past: "said", participle: "said", ing: "saying", tipo: "irregular", es: "decir" },
  { base: "go", third: "goes", past: "went", participle: "gone", ing: "going", tipo: "irregular", es: "ir" },
  { base: "get", third: "gets", past: "got", participle: "gotten / got", ing: "getting", tipo: "irregular", es: "obtener / conseguir" },
  { base: "make", third: "makes", past: "made", participle: "made", ing: "making", tipo: "irregular", es: "hacer / crear" },
  { base: "know", third: "knows", past: "knew", participle: "known", ing: "knowing", tipo: "irregular", es: "saber / conocer" },
  { base: "think", third: "thinks", past: "thought", participle: "thought", ing: "thinking", tipo: "irregular", es: "pensar / creer" },
  { base: "take", third: "takes", past: "took", participle: "taken", ing: "taking", tipo: "irregular", es: "tomar / llevar" },
  { base: "see", third: "sees", past: "saw", participle: "seen", ing: "seeing", tipo: "irregular", es: "ver" },
  { base: "come", third: "comes", past: "came", participle: "come", ing: "coming", tipo: "irregular", es: "venir" },
  { base: "want", third: "wants", past: "wanted", participle: "wanted", ing: "wanting", tipo: "regular", es: "querer" },
  { base: "look", third: "looks", past: "looked", participle: "looked", ing: "looking", tipo: "regular", es: "mirar / parecer" },
  { base: "use", third: "uses", past: "used", participle: "used", ing: "using", tipo: "regular", es: "usar / utilizar" },
  { base: "find", third: "finds", past: "found", participle: "found", ing: "finding", tipo: "irregular", es: "encontrar" },
  { base: "give", third: "gives", past: "gave", participle: "given", ing: "giving", tipo: "irregular", es: "dar" },
  { base: "tell", third: "tells", past: "told", participle: "told", ing: "telling", tipo: "irregular", es: "decir / contar" },
  { base: "work", third: "works", past: "worked", participle: "worked", ing: "working", tipo: "regular", es: "trabajar / funcionar" },
  { base: "call", third: "calls", past: "called", participle: "called", ing: "calling", tipo: "regular", es: "llamar" },
  { base: "try", third: "tries", past: "tried", participle: "tried", ing: "trying", tipo: "regular", es: "intentar / probar" },
  { base: "ask", third: "asks", past: "asked", participle: "asked", ing: "asking", tipo: "regular", es: "preguntar / pedir" },
  { base: "need", third: "needs", past: "needed", participle: "needed", ing: "needing", tipo: "regular", es: "necesitar" },
  { base: "feel", third: "feels", past: "felt", participle: "felt", ing: "feeling", tipo: "irregular", es: "sentir" },
  { base: "become", third: "becomes", past: "became", participle: "become", ing: "becoming", tipo: "irregular", es: "convertirse / llegar a ser" },
  { base: "leave", third: "leaves", past: "left", participle: "left", ing: "leaving", tipo: "irregular", es: "salir / dejar" },
  { base: "put", third: "puts", past: "put", participle: "put", ing: "putting", tipo: "irregular", es: "poner / colocar" },
  { base: "mean", third: "means", past: "meant", participle: "meant", ing: "meaning", tipo: "irregular", es: "significar / querer decir" },
  { base: "keep", third: "keeps", past: "kept", participle: "kept", ing: "keeping", tipo: "irregular", es: "mantener / guardar" },
  { base: "let", third: "lets", past: "let", participle: "let", ing: "letting", tipo: "irregular", es: "dejar / permitir" },
  { base: "begin", third: "begins", past: "began", participle: "begun", ing: "beginning", tipo: "irregular", es: "empezar / comenzar" },
  { base: "seem", third: "seems", past: "seemed", participle: "seemed", ing: "seeming", tipo: "regular", es: "parecer" },
  { base: "help", third: "helps", past: "helped", participle: "helped", ing: "helping", tipo: "regular", es: "ayudar" },
  { base: "talk", third: "talks", past: "talked", participle: "talked", ing: "talking", tipo: "regular", es: "hablar / conversar" },
  { base: "turn", third: "turns", past: "turned", participle: "turned", ing: "turning", tipo: "regular", es: "girar / voltear" },
  { base: "start", third: "starts", past: "started", participle: "started", ing: "starting", tipo: "regular", es: "comenzar / iniciar" },
  { base: "show", third: "shows", past: "showed", participle: "shown", ing: "showing", tipo: "irregular", es: "mostrar" },
  { base: "hear", third: "hears", past: "heard", participle: "heard", ing: "hearing", tipo: "irregular", es: "oír / escuchar" },
  { base: "play", third: "plays", past: "played", participle: "played", ing: "playing", tipo: "regular", es: "jugar / tocar" },
  { base: "run", third: "runs", past: "ran", participle: "run", ing: "running", tipo: "irregular", es: "correr" },
  { base: "move", third: "moves", past: "moved", participle: "moved", ing: "moving", tipo: "regular", es: "mover / mudarse" },
  { base: "like", third: "likes", past: "liked", participle: "liked", ing: "liking", tipo: "regular", es: "gustar" },
  { base: "live", third: "lives", past: "lived", participle: "lived", ing: "living", tipo: "regular", es: "vivir" },
  { base: "believe", third: "believes", past: "believed", participle: "believed", ing: "believing", tipo: "regular", es: "creer" },
  { base: "hold", third: "holds", past: "held", participle: "held", ing: "holding", tipo: "irregular", es: "sostener / celebrar" },
  { base: "bring", third: "brings", past: "brought", participle: "brought", ing: "bringing", tipo: "irregular", es: "traer" },
  { base: "happen", third: "happens", past: "happened", participle: "happened", ing: "happening", tipo: "regular", es: "suceder / pasar" },
  { base: "write", third: "writes", past: "wrote", participle: "written", ing: "writing", tipo: "irregular", es: "escribir" },
  { base: "provide", third: "provides", past: "provided", participle: "provided", ing: "providing", tipo: "regular", es: "proveer / proporcionar" },
  { base: "sit", third: "sits", past: "sat", participle: "sat", ing: "sitting", tipo: "irregular", es: "sentarse" },
  { base: "stand", third: "stands", past: "stood", participle: "stood", ing: "standing", tipo: "irregular", es: "ponerse de pie / estar de pie" },
  { base: "lose", third: "loses", past: "lost", participle: "lost", ing: "losing", tipo: "irregular", es: "perder" },
  { base: "pay", third: "pays", past: "paid", participle: "paid", ing: "paying", tipo: "irregular", es: "pagar" },
  { base: "meet", third: "meets", past: "met", participle: "met", ing: "meeting", tipo: "irregular", es: "conocer / reunirse" },
  { base: "include", third: "includes", past: "included", participle: "included", ing: "including", tipo: "regular", es: "incluir" },
  { base: "continue", third: "continues", past: "continued", participle: "continued", ing: "continuing", tipo: "regular", es: "continuar" },
  { base: "set", third: "sets", past: "set", participle: "set", ing: "setting", tipo: "irregular", es: "establecer / colocar" },
  { base: "learn", third: "learns", past: "learned / learnt", participle: "learned / learnt", ing: "learning", tipo: "irregular", es: "aprender" },
  { base: "change", third: "changes", past: "changed", participle: "changed", ing: "changing", tipo: "regular", es: "cambiar" },
  { base: "lead", third: "leads", past: "led", participle: "led", ing: "leading", tipo: "irregular", es: "guiar / liderar" },
  { base: "understand", third: "understands", past: "understood", participle: "understood", ing: "understanding", tipo: "irregular", es: "entender / comprender" },
  { base: "watch", third: "watches", past: "watched", participle: "watched", ing: "watching", tipo: "regular", es: "observar / ver (tele)" },
  { base: "follow", third: "follows", past: "followed", participle: "followed", ing: "following", tipo: "regular", es: "seguir" },
  { base: "stop", third: "stops", past: "stopped", participle: "stopped", ing: "stopping", tipo: "regular", es: "detener / parar" },
  { base: "create", third: "creates", past: "created", participle: "created", ing: "creating", tipo: "regular", es: "crear" },
  { base: "speak", third: "speaks", past: "spoke", participle: "spoken", ing: "speaking", tipo: "irregular", es: "hablar (un idioma)" },
  { base: "read", third: "reads", past: "read", participle: "read", ing: "reading", tipo: "irregular", es: "leer" },
  { base: "allow", third: "allows", past: "allowed", participle: "allowed", ing: "allowing", tipo: "regular", es: "permitir" },
  { base: "add", third: "adds", past: "added", participle: "added", ing: "adding", tipo: "regular", es: "agregar / sumar" },
  { base: "spend", third: "spends", past: "spent", participle: "spent", ing: "spending", tipo: "irregular", es: "gastar / pasar (tiempo)" },
  { base: "grow", third: "grows", past: "grew", participle: "grown", ing: "growing", tipo: "irregular", es: "crecer" },
  { base: "open", third: "opens", past: "opened", participle: "opened", ing: "opening", tipo: "regular", es: "abrir" },
  { base: "walk", third: "walks", past: "walked", participle: "walked", ing: "walking", tipo: "regular", es: "caminar" },
  { base: "win", third: "wins", past: "won", participle: "won", ing: "winning", tipo: "irregular", es: "ganar" },
  { base: "offer", third: "offers", past: "offered", participle: "offered", ing: "offering", tipo: "regular", es: "ofrecer" },
  { base: "remember", third: "remembers", past: "remembered", participle: "remembered", ing: "remembering", tipo: "regular", es: "recordar" },
  { base: "love", third: "loves", past: "loved", participle: "loved", ing: "loving", tipo: "regular", es: "amar / encantar" },
  { base: "consider", third: "considers", past: "considered", participle: "considered", ing: "considering", tipo: "regular", es: "considerar" },
  { base: "appear", third: "appears", past: "appeared", participle: "appeared", ing: "appearing", tipo: "regular", es: "aparecer" },
  { base: "buy", third: "buys", past: "bought", participle: "bought", ing: "buying", tipo: "irregular", es: "comprar" },
  { base: "wait", third: "waits", past: "waited", participle: "waited", ing: "waiting", tipo: "regular", es: "esperar" },
  { base: "serve", third: "serves", past: "served", participle: "served", ing: "serving", tipo: "regular", es: "servir" },
  { base: "die", third: "dies", past: "died", participle: "died", ing: "dying", tipo: "regular", es: "morir" },
  { base: "send", third: "sends", past: "sent", participle: "sent", ing: "sending", tipo: "irregular", es: "enviar" },
  { base: "expect", third: "expects", past: "expected", participle: "expected", ing: "expecting", tipo: "regular", es: "esperar / anticipar" },
  { base: "build", third: "builds", past: "built", participle: "built", ing: "building", tipo: "irregular", es: "construir" },
  { base: "stay", third: "stays", past: "stayed", participle: "stayed", ing: "staying", tipo: "regular", es: "quedarse / permanecer" },
  { base: "fall", third: "falls", past: "fell", participle: "fallen", ing: "falling", tipo: "irregular", es: "caer" },
  { base: "cut", third: "cuts", past: "cut", participle: "cut", ing: "cutting", tipo: "irregular", es: "cortar" },
  { base: "reach", third: "reaches", past: "reached", participle: "reached", ing: "reaching", tipo: "regular", es: "alcanzar / llegar" },
  { base: "kill", third: "kills", past: "killed", participle: "killed", ing: "killing", tipo: "regular", es: "matar" },
  { base: "remain", third: "remains", past: "remained", participle: "remained", ing: "remaining", tipo: "regular", es: "permanecer" },
  { base: "suggest", third: "suggests", past: "suggested", participle: "suggested", ing: "suggesting", tipo: "regular", es: "sugerir" },
  { base: "raise", third: "raises", past: "raised", participle: "raised", ing: "raising", tipo: "regular", es: "levantar / subir" },
  { base: "pass", third: "passes", past: "passed", participle: "passed", ing: "passing", tipo: "regular", es: "pasar / aprobar" },
  { base: "sell", third: "sells", past: "sold", participle: "sold", ing: "selling", tipo: "irregular", es: "vender" },
  { base: "require", third: "requires", past: "required", participle: "required", ing: "requiring", tipo: "regular", es: "requerir" },
  { base: "report", third: "reports", past: "reported", participle: "reported", ing: "reporting", tipo: "regular", es: "reportar / informar" },
  { base: "decide", third: "decides", past: "decided", participle: "decided", ing: "deciding", tipo: "regular", es: "decidir" },
  { base: "pull", third: "pulls", past: "pulled", participle: "pulled", ing: "pulling", tipo: "regular", es: "jalar / tirar" },
  { base: "eat", third: "eats", past: "ate", participle: "eaten", ing: "eating", tipo: "irregular", es: "comer" },
  { base: "drink", third: "drinks", past: "drank", participle: "drunk", ing: "drinking", tipo: "irregular", es: "beber / tomar" },
  { base: "sleep", third: "sleeps", past: "slept", participle: "slept", ing: "sleeping", tipo: "irregular", es: "dormir" },
  { base: "wake", third: "wakes", past: "woke", participle: "woken", ing: "waking", tipo: "irregular", es: "despertar" },
  { base: "study", third: "studies", past: "studied", participle: "studied", ing: "studying", tipo: "regular", es: "estudiar" },
  { base: "teach", third: "teaches", past: "taught", participle: "taught", ing: "teaching", tipo: "irregular", es: "enseñar" },
  { base: "drive", third: "drives", past: "drove", participle: "driven", ing: "driving", tipo: "irregular", es: "conducir / manejar" },
  { base: "ride", third: "rides", past: "rode", participle: "ridden", ing: "riding", tipo: "irregular", es: "montar / viajar en" },
  { base: "fly", third: "flies", past: "flew", participle: "flown", ing: "flying", tipo: "irregular", es: "volar" },
  { base: "swim", third: "swims", past: "swam", participle: "swum", ing: "swimming", tipo: "irregular", es: "nadar" },
  { base: "sing", third: "sings", past: "sang", participle: "sung", ing: "singing", tipo: "irregular", es: "cantar" },
  { base: "dance", third: "dances", past: "danced", participle: "danced", ing: "dancing", tipo: "regular", es: "bailar" },
  { base: "cook", third: "cooks", past: "cooked", participle: "cooked", ing: "cooking", tipo: "regular", es: "cocinar" },
  { base: "clean", third: "cleans", past: "cleaned", participle: "cleaned", ing: "cleaning", tipo: "regular", es: "limpiar" },
  { base: "wash", third: "washes", past: "washed", participle: "washed", ing: "washing", tipo: "regular", es: "lavar" },
  { base: "wear", third: "wears", past: "wore", participle: "worn", ing: "wearing", tipo: "irregular", es: "usar / vestir (ropa)" },
  { base: "choose", third: "chooses", past: "chose", participle: "chosen", ing: "choosing", tipo: "irregular", es: "elegir / escoger" },
  { base: "forget", third: "forgets", past: "forgot", participle: "forgotten", ing: "forgetting", tipo: "irregular", es: "olvidar" },
  { base: "forgive", third: "forgives", past: "forgave", participle: "forgiven", ing: "forgiving", tipo: "irregular", es: "perdonar" },
  { base: "break", third: "breaks", past: "broke", participle: "broken", ing: "breaking", tipo: "irregular", es: "romper / quebrar" },
  { base: "draw", third: "draws", past: "drew", participle: "drawn", ing: "drawing", tipo: "irregular", es: "dibujar" },
  { base: "paint", third: "paints", past: "painted", participle: "painted", ing: "painting", tipo: "regular", es: "pintar" },
  { base: "listen", third: "listens", past: "listened", participle: "listened", ing: "listening", tipo: "regular", es: "escuchar" },
  { base: "answer", third: "answers", past: "answered", participle: "answered", ing: "answering", tipo: "regular", es: "responder / contestar" },
  { base: "close", third: "closes", past: "closed", participle: "closed", ing: "closing", tipo: "regular", es: "cerrar" },
  { base: "finish", third: "finishes", past: "finished", participle: "finished", ing: "finishing", tipo: "regular", es: "terminar / finalizar" },
  { base: "travel", third: "travels", past: "traveled", participle: "traveled", ing: "traveling", tipo: "regular", es: "viajar" },
  { base: "visit", third: "visits", past: "visited", participle: "visited", ing: "visiting", tipo: "regular", es: "visitar" },
  { base: "arrive", third: "arrives", past: "arrived", participle: "arrived", ing: "arriving", tipo: "regular", es: "llegar" },
  { base: "return", third: "returns", past: "returned", participle: "returned", ing: "returning", tipo: "regular", es: "regresar / devolver" },
  { base: "enter", third: "enters", past: "entered", participle: "entered", ing: "entering", tipo: "regular", es: "entrar" },
  { base: "exit", third: "exits", past: "exited", participle: "exited", ing: "exiting", tipo: "regular", es: "salir" },
  { base: "carry", third: "carries", past: "carried", participle: "carried", ing: "carrying", tipo: "regular", es: "cargar / llevar" },
  { base: "push", third: "pushes", past: "pushed", participle: "pushed", ing: "pushing", tipo: "regular", es: "empujar" },
  { base: "throw", third: "throws", past: "threw", participle: "thrown", ing: "throwing", tipo: "irregular", es: "lanzar / tirar" },
  { base: "catch", third: "catches", past: "caught", participle: "caught", ing: "catching", tipo: "irregular", es: "atrapar / agarrar" },
  { base: "hit", third: "hits", past: "hit", participle: "hit", ing: "hitting", tipo: "irregular", es: "golpear" },
  { base: "kick", third: "kicks", past: "kicked", participle: "kicked", ing: "kicking", tipo: "regular", es: "patear" },
  { base: "jump", third: "jumps", past: "jumped", participle: "jumped", ing: "jumping", tipo: "regular", es: "saltar" },
  { base: "climb", third: "climbs", past: "climbed", participle: "climbed", ing: "climbing", tipo: "regular", es: "escalar / trepar" },
  { base: "fall asleep", third: "falls asleep", past: "fell asleep", participle: "fallen asleep", ing: "falling asleep", tipo: "irregular", es: "quedarse dormido" },
  { base: "laugh", third: "laughs", past: "laughed", participle: "laughed", ing: "laughing", tipo: "regular", es: "reír" },
  { base: "cry", third: "cries", past: "cried", participle: "cried", ing: "crying", tipo: "regular", es: "llorar" },
  { base: "smile", third: "smiles", past: "smiled", participle: "smiled", ing: "smiling", tipo: "regular", es: "sonreír" },
  { base: "shout", third: "shouts", past: "shouted", participle: "shouted", ing: "shouting", tipo: "regular", es: "gritar" },
  { base: "whisper", third: "whispers", past: "whispered", participle: "whispered", ing: "whispering", tipo: "regular", es: "susurrar" },
  { base: "explain", third: "explains", past: "explained", participle: "explained", ing: "explaining", tipo: "regular", es: "explicar" },
  { base: "describe", third: "describes", past: "described", participle: "described", ing: "describing", tipo: "regular", es: "describir" },
  { base: "compare", third: "compares", past: "compared", participle: "compared", ing: "comparing", tipo: "regular", es: "comparar" },
  { base: "agree", third: "agrees", past: "agreed", participle: "agreed", ing: "agreeing", tipo: "regular", es: "estar de acuerdo" },
  { base: "disagree", third: "disagrees", past: "disagreed", participle: "disagreed", ing: "disagreeing", tipo: "regular", es: "no estar de acuerdo" },
  { base: "promise", third: "promises", past: "promised", participle: "promised", ing: "promising", tipo: "regular", es: "prometer" },
  { base: "hope", third: "hopes", past: "hoped", participle: "hoped", ing: "hoping", tipo: "regular", es: "esperar (tener esperanza)" },
  { base: "wish", third: "wishes", past: "wished", participle: "wished", ing: " wishing", tipo: "regular", es: "desear" },
  { base: "enjoy", third: "enjoys", past: "enjoyed", participle: "enjoyed", ing: "enjoying", tipo: "regular", es: "disfrutar" },
  { base: "hate", third: "hates", past: "hated", participle: "hated", ing: "hating", tipo: "regular", es: "odiar / detestar" },
  { base: "prefer", third: "prefers", past: "preferred", participle: "preferred", ing: "preferring", tipo: "regular", es: "preferir" },
  { base: "share", third: "shares", past: "shared", participle: "shared", ing: "sharing", tipo: "regular", es: "compartir" },
  { base: "save", third: "saves", past: "saved", participle: "saved", ing: "saving", tipo: "regular", es: "guardar / ahorrar / salvar" },
  { base: "borrow", third: "borrows", past: "borrowed", participle: "borrowed", ing: "borrowing", tipo: "regular", es: "pedir prestado" },
  { base: "lend", third: "lends", past: "lent", participle: "lent", ing: "lending", tipo: "irregular", es: "prestar" },
  { base: "cost", third: "costs", past: "cost", participle: "cost", ing: "costing", tipo: "irregular", es: "costar" },
  { base: "count", third: "counts", past: "counted", participle: "counted", ing: "counting", tipo: "regular", es: "contar" },
  { base: "measure", third: "measures", past: "measured", participle: "measured", ing: "measuring", tipo: "regular", es: "medir" },
  { base: "check", third: "checks", past: "checked", participle: "checked", ing: "checking", tipo: "regular", es: "revisar / comprobar" },
  { base: "fix", third: "fixes", past: "fixed", participle: "fixed", ing: "fixing", tipo: "regular", es: "arreglar / reparar" },
  { base: "repair", third: "repairs", past: "repaired", participle: "repaired", ing: "repairing", tipo: "regular", es: "reparar" },
  { base: "prepare", third: "prepares", past: "prepared", participle: "prepared", ing: "preparing", tipo: "regular", es: "preparar" },
  { base: "practice", third: "practices", past: "practiced", participle: "practiced", ing: "practicing", tipo: "regular", es: "practicar" },
  { base: "improve", third: "improves", past: "improved", participle: "improved", ing: "improving", tipo: "regular", es: "mejorar" },
  { base: "protect", third: "protects", past: "protected", participle: "protected", ing: "protecting", tipo: "regular", es: "proteger" },
  { base: "recycle", third: "recycles", past: "recycled", participle: "recycled", ing: "recycling", tipo: "regular", es: "reciclar" },
  { base: "plant", third: "plants", past: "planted", participle: "planted", ing: "planting", tipo: "regular", es: "plantar / sembrar" },
  { base: "water", third: "waters", past: "watered", participle: "watered", ing: "watering", tipo: "regular", es: "regar" },
  { base: "feed", third: "feeds", past: "fed", participle: "fed", ing: "feeding", tipo: "irregular", es: "alimentar" },
  { base: "hide", third: "hides", past: "hid", participle: "hidden", ing: "hiding", tipo: "irregular", es: "esconder" },
  { base: "seek", third: "seeks", past: "sought", participle: "sought", ing: "seeking", tipo: "irregular", es: "buscar" },
  { base: "steal", third: "steals", past: "stole", participle: "stolen", ing: "stealing", tipo: "irregular", es: "robar" },
  { base: "fight", third: "fights", past: "fought", participle: "fought", ing: "fighting", tipo: "irregular", es: "pelear / luchar" },
  { base: "hurt", third: "hurts", past: "hurt", participle: "hurt", ing: "hurting", tipo: "irregular", es: "lastimar / doler" },
  { base: "burn", third: "burns", past: "burned / burnt", participle: "burned / burnt", ing: "burning", tipo: "irregular", es: "quemar" },
  { base: "freeze", third: "freezes", past: "froze", participle: "frozen", ing: "freezing", tipo: "irregular", es: "congelar" },
  { base: "shine", third: "shines", past: "shone", participle: "shone", ing: "shining", tipo: "irregular", es: "brillar" },
  { base: "blow", third: "blows", past: "blew", participle: "blown", ing: "blowing", tipo: "irregular", es: "soplar" },
  { base: "shake", third: "shakes", past: "shook", participle: "shaken", ing: "shaking", tipo: "irregular", es: "agitar / estrechar" },
  { base: "ring", third: "rings", past: "rang", participle: "rung", ing: "ringing", tipo: "irregular", es: "sonar / llamar" },
  { base: "shut", third: "shuts", past: "shut", participle: "shut", ing: "shutting", tipo: "irregular", es: "cerrar" },
  { base: "stick", third: "sticks", past: "stuck", participle: "stuck", ing: "sticking", tipo: "irregular", es: "pegar / adherir" },
  { base: "dig", third: "digs", past: "dug", participle: "dug", ing: "digging", tipo: "irregular", es: "cavar" },
  { base: "hang", third: "hangs", past: "hung", participle: "hung", ing: "hanging", tipo: "irregular", es: "colgar" },
  { base: "lie", third: "lies", past: "lay", participle: "lain", ing: "lying", tipo: "irregular", es: "acostarse / yacer" },
  { base: "rise", third: "rises", past: "rose", participle: "risen", ing: "rising", tipo: "irregular", es: "subir / elevarse" },
  { base: "sink", third: "sinks", past: "sank", participle: "sunk", ing: "sinking", tipo: "irregular", es: "hundirse" },
  { base: "bite", third: "bites", past: "bit", participle: "bitten", ing: "biting", tipo: "irregular", es: "morder" },
  { base: "blow up", third: "blows up", past: "blew up", participle: "blown up", ing: "blowing up", tipo: "irregular", es: "inflar / explotar" },
  { base: "wake up", third: "wakes up", past: "woke up", participle: "woken up", ing: "waking up", tipo: "irregular", es: "despertarse" },
  { base: "get up", third: "gets up", past: "got up", participle: "gotten up / got up", ing: "getting up", tipo: "irregular", es: "levantarse" },
  { base: "sit down", third: "sits down", past: "sat down", participle: "sat down", ing: "sitting down", tipo: "irregular", es: "sentarse" },
  { base: "stand up", third: "stands up", past: "stood up", participle: "stood up", ing: "standing up", tipo: "irregular", es: "ponerse de pie" },
  { base: "turn on", third: "turns on", past: "turned on", participle: "turned on", ing: "turning on", tipo: "regular", es: "encender / prender" }
];

window.kluandVerbTipoFiltro = window.kluandVerbTipoFiltro || "todos";

function escapeVerbHtml(texto) {
  return String(texto ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function speakVerbEnglish(text, rate = 0.92) {
  if (!("speechSynthesis" in window)) return;
  const cleanText = String(text || "").replace(/\//g, " or ");
  window.speechSynthesis.cancel();
  const utter = new SpeechSynthesisUtterance(cleanText);
  utter.lang = "en-US";
  utter.rate = rate;
  window.speechSynthesis.speak(utter);
}

window.onVerbTypeFilter = function (tipo) {
  window.kluandVerbTipoFiltro = tipo;
  if (typeof window.render === "function") {
    window.render();
  }
};

function renderVerbsModule(filterText = "") {
  const q = filterText.trim().toLowerCase();
  const tipoActivo = window.kluandVerbTipoFiltro || "todos";

  const filtered = KLUAND_VERBS.filter((v) => {
    const pasaTipo = tipoActivo === "todos" || v.tipo === tipoActivo;
    if (!pasaTipo) return false;
    if (!q) return true;
    return (
      v.base.toLowerCase().includes(q) ||
      v.third.toLowerCase().includes(q) ||
      v.past.toLowerCase().includes(q) ||
      v.participle.toLowerCase().includes(q) ||
      v.ing.toLowerCase().includes(q) ||
      v.es.toLowerCase().includes(q)
    );
  });

  const cfg = {
    gradiente: "linear-gradient(135deg,#06b6d4 0%,#0284c7 100%)",
    sombra: "#0e7490",
    acento: "#0369a1",
    borde: "#bae6fd",
    badgeBg: "#e0f2fe",
    badgeText: "#0369a1"
  };

  const pestanasTipo = [
    { id: "todos", label: `Todos (${KLUAND_VERBS.length})` },
    { id: "irregular", label: `Irregulares (${KLUAND_VERBS.filter((v) => v.tipo === "irregular").length})` },
    { id: "regular", label: `Regulares (${KLUAND_VERBS.filter((v) => v.tipo === "regular").length})` }
  ];

  const filtrosHtml = pestanasTipo
    .map((p) => {
      const activa = tipoActivo === p.id;
      return `
        <button type="button"
          onclick="onVerbTypeFilter('${p.id}')"
          style="flex:1;min-width:115px;padding:10px 12px;border-radius:14px;font-size:0.84rem;font-weight:800;${
            activa
              ? `background:${cfg.gradiente};color:#ffffff;border:none;border-bottom:4px solid ${cfg.sombra};box-shadow:0 6px 14px -8px rgba(15,23,42,0.35);`
              : "background:#ffffff;color:#475569;border:2px solid #e2e8f0;border-bottom:4px solid #cbd5e1;"
          }">
          ${escapeVerbHtml(p.label)}
        </button>
      `;
    })
    .join("");

  const cardsHtml = filtered
    .map((v, idx) => {
      const esIrregular = v.tipo === "irregular";
      const badgeTipoStyle = esIrregular
        ? "background:#fef3c7;color:#92400e;border:1px solid #fcd34d;"
        : "background:#dcfce7;color:#166534;border:1px solid #86efac;";

      const todasFormas = `${v.base}, ${v.third}, ${v.past}, ${v.participle}, ${v.ing}`;

      return `
        <div style="padding:16px 18px;border-radius:20px;background:#ffffff;border:2px solid ${cfg.borde};border-bottom:5px solid ${cfg.sombra};margin-bottom:13px;box-shadow:0 8px 16px -12px rgba(15,23,42,0.18);">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px;flex-wrap:wrap;margin-bottom:12px;">
            <div>
              <div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">
                <span style="display:inline-flex;align-items:center;justify-content:center;padding:3px 9px;border-radius:10px;background:${cfg.badgeBg};color:${cfg.badgeText};font-size:0.78rem;font-weight:900;">#${idx + 1}</span>
                <span style="font-size:1.15rem;font-weight:900;color:#0f172a;">${escapeVerbHtml(v.base)}</span>
                <span style="font-size:0.74rem;font-weight:800;padding:3px 9px;border-radius:999px;${badgeTipoStyle}">
                  ${esIrregular ? "Irregular" : "Regular"}
                </span>
              </div>
              <div style="font-size:0.9rem;font-weight:700;color:#475569;margin-top:4px;">
                🇲🇽 ${escapeVerbHtml(v.es)}
              </div>
            </div>

            <button type="button"
              onclick="speakVerbEnglish('${escapeVerbHtml(todasFormas)}', 0.86)"
              style="padding:8px 13px;font-size:0.82rem;background:${cfg.gradiente};color:#ffffff;border:none;border-bottom:4px solid ${cfg.sombra};border-radius:14px;font-weight:800;">
              🔊 Escuchar todo
            </button>
          </div>

          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px;">
            <div onclick="speakVerbEnglish('${escapeVerbHtml(v.base)}', 0.92)"
              style="cursor:pointer;padding:9px 11px;border-radius:14px;background:#f8fafc;border:1.5px solid #cbd5e1;border-bottom:3px solid #94a3b8;">
              <div style="font-size:0.72rem;font-weight:800;color:#64748b;display:flex;justify-content:space-between;">
                <span>BASE FORM</span><span>🔊</span>
              </div>
              <div style="font-size:0.94rem;font-weight:900;color:#0f172a;margin-top:2px;">${escapeVerbHtml(v.base)}</div>
            </div>

            <div onclick="speakVerbEnglish('${escapeVerbHtml(v.third)}', 0.92)"
              style="cursor:pointer;padding:9px 11px;border-radius:14px;background:#f8fafc;border:1.5px solid #cbd5e1;border-bottom:3px solid #94a3b8;">
              <div style="font-size:0.72rem;font-weight:800;color:#64748b;display:flex;justify-content:space-between;">
                <span>3RD PERSON</span><span>🔊</span>
              </div>
              <div style="font-size:0.94rem;font-weight:900;color:#0369a1;margin-top:2px;">${escapeVerbHtml(v.third)}</div>
            </div>

            <div onclick="speakVerbEnglish('${escapeVerbHtml(v.past)}', 0.92)"
              style="cursor:pointer;padding:9px 11px;border-radius:14px;background:#f8fafc;border:1.5px solid #cbd5e1;border-bottom:3px solid #94a3b8;">
              <div style="font-size:0.72rem;font-weight:800;color:#64748b;display:flex;justify-content:space-between;">
                <span>SIMPLE PAST</span><span>🔊</span>
              </div>
              <div style="font-size:0.94rem;font-weight:900;color:#7e22ce;margin-top:2px;">${escapeVerbHtml(v.past)}</div>
            </div>

            <div onclick="speakVerbEnglish('${escapeVerbHtml(v.participle)}', 0.92)"
              style="cursor:pointer;padding:9px 11px;border-radius:14px;background:#f8fafc;border:1.5px solid #cbd5e1;border-bottom:3px solid #94a3b8;">
              <div style="font-size:0.72rem;font-weight:800;color:#64748b;display:flex;justify-content:space-between;">
                <span>PARTICIPLE</span><span>🔊</span>
              </div>
              <div style="font-size:0.94rem;font-weight:900;color:#be185d;margin-top:2px;">${escapeVerbHtml(v.participle)}</div>
            </div>

            <div onclick="speakVerbEnglish('${escapeVerbHtml(v.ing.trim())}', 0.92)"
              style="cursor:pointer;padding:9px 11px;border-radius:14px;background:#f8fafc;border:1.5px solid #cbd5e1;border-bottom:3px solid #94a3b8;">
              <div style="font-size:0.72rem;font-weight:800;color:#64748b;display:flex;justify-content:space-between;">
                <span>GERUND (-ING)</span><span>🔊</span>
              </div>
              <div style="font-size:0.94rem;font-weight:900;color:#047857;margin-top:2px;">${escapeVerbHtml(v.ing.trim())}</div>
            </div>
          </div>
        </div>
      `;
    })
    .join("");

  return `
    <div class="card selectable" style="border:2px solid ${cfg.borde};border-bottom:6px solid ${cfg.sombra};">
      <div style="padding:18px 20px;border-radius:20px;background:${cfg.gradiente};color:#ffffff;margin-bottom:16px;border-bottom:5px solid ${cfg.sombra};box-shadow:0 10px 20px -10px rgba(15,23,42,0.35);">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap;">
          <div>
            <div style="font-size:1.18rem;font-weight:900;">📘 Verbs (${KLUAND_VERBS.length} verbos comunes)</div>
            <div style="font-size:0.86rem;opacity:0.95;margin-top:4px;">Toca cualquier tarjeta de conjugación para escuchar su pronunciación en inglés.</div>
          </div>
          <span style="padding:6px 12px;border-radius:999px;background:rgba(255,255,255,0.22);font-size:0.82rem;font-weight:900;">
            Mostrando: ${filtered.length}
          </span>
        </div>
      </div>

      <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:14px;padding:8px;border-radius:18px;background:#f1f5f9;border:2px solid #e2e8f0;">
        ${filtrosHtml}
      </div>

      <div class="form-group" style="margin-bottom:16px;">
        <label style="color:${cfg.acento};">🔍 Buscar verbo en inglés, conjugación o español</label>
        <input type="text" id="verbSearchInput" value="${escapeVerbHtml(filterText)}" placeholder="Ej. go, went, gone, ir, estudiar, eat..." oninput="onVerbSearch(this.value)" />
      </div>

      ${
        cardsHtml ||
        `<div style="padding:18px;border-radius:16px;background:#f8fafc;border:2px solid #e2e8f0;text-align:center;font-weight:700;color:#475569;">
          Sin resultados para "${escapeVerbHtml(filterText)}".
        </div>`
      }
    </div>
  `;
}

