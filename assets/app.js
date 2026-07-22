/* SysAdmin Course — Hebrew RTL course viewer (vanilla JS, marked + mermaid) */
(function () {
  "use strict";

  var MODULES = [
    { n: 1,  title: "יסודות Windows Server ו-Active Directory", file: "course/module-01-windows-server-fundamentals.md", ready: true },
    { n: 2,  title: "ניהול Active Directory", file: "course/module-02-active-directory-admin.md", ready: true },
    { n: 3,  title: "DNS", file: "course/module-03-dns.md", ready: true },
    { n: 4,  title: "DHCP", file: "course/module-04-dhcp.md", ready: true },
    { n: 5,  title: "Group Policy", file: "course/module-05-group-policy.md", ready: true },
    { n: 6,  title: "PowerShell", file: "course/module-06-powershell.md", ready: true },
    { n: 7,  title: "רשתות — OSI, TCP/IP, Subnetting", file: "course/module-07-networking.md", ready: true },
    { n: 8,  title: "פתרון תקלות Windows", file: "course/module-08-windows-troubleshooting.md", ready: true },
    { n: 9,  title: "שרת קבצים — NTFS, DFS", file: "course/module-09-file-server.md", ready: true },
    { n: 10, title: "Microsoft 365 ו-Entra ID", file: "course/module-10-m365-entra.md", ready: true },
    { n: 11, title: "VMware", file: "course/module-11-vmware.md", ready: true },
    { n: 12, title: "Hyper-V", file: "course/module-12-hyperv.md", ready: true },
    { n: 13, title: "גיבויים ו-DR", file: "course/module-13-backup.md", ready: true },
    { n: 14, title: "PKI ותעודות", file: "course/module-14-pki.md", ready: true },
    { n: 15, title: "אבטחת Windows", file: "course/module-15-security.md", ready: true },
    { n: 16, title: "Linux ל-SysAdmin", file: "course/module-16-linux.md", ready: true },
    { n: 17, title: "FortiGate Firewall", file: "course/module-17-fortigate.md", ready: true },
    { n: 18, title: "Remote Desktop Services", file: "course/module-18-rds.md", ready: true },
    { n: 19, title: "מייל — SMTP, SPF, DKIM, DMARC", file: "course/module-19-email.md", ready: true },
    { n: 20, title: "שאלות הראיון החשובות", file: "course/module-20-interview-questions.md", ready: true },
    { n: 21, title: "תרחישים מהחיים — צעד-אחר-צעד", file: "course/module-21-real-scenarios.md", ready: true },
    { n: 22, title: "תוכנית 30 יום לראיון", file: "course/module-22-30day-plan.md", ready: true }
  ];

  /* דפי עזר — טבלאות שינון */
  var REFS = [
    { id: "ports", icon: "🔌", title: "הפורטים שחייבים לזכור", file: "course/ref-ports.md" }
  ];

  var QUIZ = window.QUIZ_DATA || {};
  var sidebar = document.getElementById("sidebar");
  var content = document.getElementById("content");

  /* ---------- theme ---------- */
  function currentTheme() {
    return localStorage.getItem("theme") ||
      (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  }
  function applyTheme(t) {
    document.documentElement.setAttribute("data-theme", t);
    localStorage.setItem("theme", t);
  }
  applyTheme(currentTheme());
  document.getElementById("themeBtn").addEventListener("click", function () {
    applyTheme(currentTheme() === "dark" ? "light" : "dark");
    location.reload(); // re-render mermaid with the right theme
  });

  mermaid.initialize({ startOnLoad: false, theme: currentTheme() === "dark" ? "dark" : "default", securityLevel: "loose" });

  /* ---------- progress ---------- */
  function doneSet() { try { return JSON.parse(localStorage.getItem("done") || "[]"); } catch (e) { return []; } }
  function isDone(n) { return doneSet().indexOf(n) !== -1; }
  function toggleDone(n) {
    var d = doneSet(), i = d.indexOf(n);
    if (i === -1) d.push(n); else d.splice(i, 1);
    localStorage.setItem("done", JSON.stringify(d));
  }
  function bestScore(n) { return localStorage.getItem("best-" + n); }
  function saveBest(n, pct) {
    var b = bestScore(n);
    if (b === null || pct > parseInt(b, 10)) localStorage.setItem("best-" + n, String(pct));
  }

  function esc(s) {
    return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  }
  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* ---------- sidebar ---------- */
  function renderSidebar(activeN) {
    var html = '<h3>📚 מודולים (' + MODULES.filter(function (m) { return m.ready; }).length + '/' + MODULES.length + ' זמינים)</h3>';
    MODULES.forEach(function (m) {
      var cls = "mod-link" + (m.ready ? "" : " locked") + (m.n === activeN ? " active" : "");
      var inner = '<span class="mod-num">' + (m.ready ? m.n : "🔒") + "</span><span>" + m.title + "</span>" +
        (isDone(m.n) ? '<span class="done-mark">✅</span>' : "");
      html += '<a class="' + cls + '" href="#m/' + m.n + '"' + (m.ready ? "" : ' title="בבנייה — לחצו לפרטים"') + ">" + inner + "</a>";
    });
    html += "<h3>📌 עזר מהיר</h3>";
    REFS.forEach(function (r) {
      var cls = "mod-link" + (r.id === activeN ? " active" : "");
      html += '<a class="' + cls + '" href="#r/' + r.id + '"><span class="mod-num">' + r.icon + "</span><span>" + r.title + "</span></a>";
    });
    sidebar.innerHTML = html;
  }

  /* ---------- home ---------- */
  function renderHome() {
    document.title = "SysAdmin Course 🎓 — הקורס המלא להכנה לראיון System Administrator";
    var cards = MODULES.map(function (m) {
      var badge = m.ready ? '<span class="badge ready">✅ זמין</span>' : '<span class="badge soon">🔒 בבנייה</span>';
      var done = isDone(m.n) ? " · הושלם ✅" : "";
      var best = bestScore(m.n) !== null ? " · שיא חידון: " + bestScore(m.n) + "%" : "";
      var quizLink = (m.ready && QUIZ[m.n]) ? '<span class="card-quiz">🎯 חידון · 💬 פתוחות · 🃏 כרטיסיות</span>' : "";
      var body = '<span class="badge-row">' + badge + "</span><h4>מודול " + m.n + " — " + m.title + "</h4>" +
        '<span style="color:var(--muted);font-size:.8rem">' + (m.ready ? "תיאוריה · מעבדה · תרגול" + done + best : "לחצו לפרטים — ייפתח בהמשך") + "</span>" + quizLink;
      return '<a class="mod-card' + (m.ready ? "" : " locked") + '" href="#m/' + m.n + '">' + body + "</a>";
    }).join("");

    content.innerHTML =
      '<section class="hero">' +
      "<h1>🎓 הקורס המלא להכנה לראיון System Administrator</h1>" +
      "<p>מ-0 ועד מוכנות מלאה לראיון: ‏Windows Server, ‏Active Directory, ‏DNS, ‏רשתות, ‏PowerShell, ‏FortiGate ועוד — בעברית, עם מעבדות אמיתיות, שאלות ראיון עם תשובות, תרחישי Troubleshooting וחידונים אינטראקטיביים.</p>" +
      '<a class="cta" href="#m/1">▶ התחל במודול 1</a> ' +
      '<a class="cta cta-alt" href="#q/1">🎯 ישר לתרגול</a>' +
      "</section>" +
      '<div class="ref-strip">' + REFS.map(function (r) {
        var best = bestScore(r.id) !== null ? " · שיא: " + bestScore(r.id) + "%" : "";
        return '<a class="ref-card" href="#r/' + r.id + '"><span class="mode-icon">' + r.icon + "</span><b>" + r.title + "</b><span>טבלת שינון + כרטיסיות וחידון" + best + "</span></a>";
      }).join("") + "</div>" +
      '<div class="mod-grid">' + cards + "</div>";
    renderSidebar(0);
    window.scrollTo(0, 0);
  }

  /* כפתור "פתח את כל התשובות" — מוצמד לכל דף עם שאלות מוסתרות */
  function attachAnswersToggle() {
    var det = content.querySelectorAll(".md details");
    if (!det.length) return;
    var bar = document.createElement("div");
    bar.className = "answers-bar";
    bar.innerHTML = '<button class="toggle-ans" id="toggleAns"></button>';
    var article = content.querySelector("article.md");
    article.parentNode.insertBefore(bar, article);
    var btn = bar.querySelector("#toggleAns");
    function sync() {
      var anyClosed = Array.prototype.some.call(det, function (d) { return !d.open; });
      btn.textContent = anyClosed ? "👁️ פתח את כל התשובות (" + det.length + ")" : "🙈 סגור את כל התשובות";
      btn.setAttribute("data-open", anyClosed ? "0" : "1");
    }
    btn.addEventListener("click", function () {
      var openAll = btn.getAttribute("data-open") === "0";
      Array.prototype.forEach.call(det, function (d) { d.open = openAll; });
      sync();
    });
    Array.prototype.forEach.call(det, function (d) { d.addEventListener("toggle", sync); });
    sync();
  }

  /* ---------- module ---------- */
  function renderModule(n) {
    var m = MODULES.filter(function (x) { return x.n === n; })[0];
    if (!m) { location.hash = "#home"; return; }
    if (!m.ready) {
      document.title = "מודול " + m.n + " — בבנייה";
      renderSidebar(n);
      content.innerHTML =
        '<div class="quiz-box result">' +
        "<h2>🔒 מודול " + m.n + "</h2>" +
        "<p><b>" + esc(m.title) + "</b></p>" +
        '<p>המודול הזה עוד בבנייה — הקורס נכתב מודול-אחר-מודול כדי שתספיקו לתרגל.</p>' +
        '<p>רוצים שהוא ייפתח? כתבו <b>"המשך"</b> בצ׳אט — והוא ייכתב ויעלה לכאן.</p>' +
        '<a class="next-btn" href="#m/1" style="text-decoration:none">📖 בינתיים — למודול 1</a> ' +
        '<a class="next-btn" href="#home" style="text-decoration:none">🏠 לעמוד הראשי</a>' +
        "</div>";
      window.scrollTo(0, 0);
      return;
    }
    document.title = "מודול " + m.n + " — " + m.title;
    content.innerHTML = '<div class="loading">📖 טוען את מודול ' + n + "…</div>";
    renderSidebar(n);

    fetch(m.file)
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (md) {
        var html = marked.parse(md, { gfm: true, breaks: false });
        var practiceBanner = QUIZ[n] ?
          '<div class="practice-banner">🎯 סיימתם לקרוא? <a href="#q/' + n + '">עברו לאזור התרגול של המודול</a> — חידון אמריקאי, שאלות פתוחות וכרטיסיות!</div>' : "";
        content.innerHTML = practiceBanner + '<article class="md">' + html + "</article>" + modNav(n);

        /* mermaid: turn fenced blocks into rendered diagrams */
        var blocks = content.querySelectorAll("code.language-mermaid");
        Array.prototype.forEach.call(blocks, function (code, i) {
          var pre = code.parentElement;
          var holder = document.createElement("pre");
          holder.className = "mermaid";
          holder.id = "mmd-" + i;
          holder.textContent = code.textContent;
          pre.replaceWith(holder);
        });
        if (blocks.length) mermaid.run({ querySelector: ".mermaid" });
        attachAnswersToggle();

        var btn = document.getElementById("doneBtn");
        if (btn) btn.addEventListener("click", function () {
          toggleDone(n); renderSidebar(n); syncDoneBtn(n);
        });
        syncDoneBtn(n);
        window.scrollTo(0, 0);
      })
      .catch(function (e) {
        content.innerHTML = '<div class="loading">⚠️ שגיאה בטעינת המודול (' + e.message + "). נסו לרענן.</div>";
      });
  }

  function modNav(n) {
    var next = MODULES.filter(function (m) { return m.n === n + 1 && m.ready; })[0];
    return '<nav class="mod-nav">' +
      '<a href="#home">🏠 לעמוד הראשי</a>' +
      (QUIZ[n] ? '<a href="#q/' + n + '">🎯 לתרגול</a>' : "") +
      '<button class="done-btn" id="doneBtn"></button>' +
      (next ? '<a href="#m/' + next.n + '">מודול ' + next.n + " ◀</a>" : "<span></span>") +
      "</nav>";
  }
  function syncDoneBtn(n) {
    var btn = document.getElementById("doneBtn");
    if (!btn) return;
    btn.textContent = isDone(n) ? "✅ הושלם — לחצו לביטול" : "סמן מודול כהושלם";
    btn.classList.toggle("is-done", isDone(n));
  }

  /* ---------- דפי עזר ---------- */
  function renderRef(id) {
    var r = REFS.filter(function (x) { return x.id === id; })[0];
    if (!r) { location.hash = "#home"; return; }
    document.title = r.title;
    content.innerHTML = '<div class="loading">📖 טוען…</div>';
    renderSidebar(id);
    fetch(r.file)
      .then(function (res) { if (!res.ok) throw new Error(res.status); return res.text(); })
      .then(function (md) {
        var banner = QUIZ[id] ?
          '<div class="practice-banner">🃏 רוצים שזה ייכנס לראש? <a href="#q/' + id + '">תרגלו כרטיסיות וחידון על ' + esc(r.title) + "</a></div>" : "";
        content.innerHTML = banner + '<article class="md">' + marked.parse(md, { gfm: true }) + "</article>" +
          '<nav class="mod-nav"><a href="#home">🏠 לעמוד הראשי</a>' +
          (QUIZ[id] ? '<a href="#q/' + id + '">🎯 לתרגול</a>' : "") + "</nav>";
        attachAnswersToggle();
        window.scrollTo(0, 0);
      })
      .catch(function (e) {
        content.innerHTML = '<div class="loading">⚠️ שגיאה בטעינה (' + e.message + ").</div>";
      });
  }

  /* ======================================================================
     אזור התרגול — חידון אמריקאי · שאלות פתוחות · כרטיסיות
     ====================================================================== */
  function quizMeta(key) {
    var m = MODULES.filter(function (x) { return String(x.n) === String(key) && x.ready; })[0];
    if (m) return { title: "מודול " + m.n + " — " + m.title, back: "#m/" + m.n, heading: "🎯 אזור התרגול — מודול " + m.n };
    var r = REFS.filter(function (x) { return x.id === key; })[0];
    if (r) return { title: r.title, back: "#r/" + r.id, heading: "🎯 תרגול — " + r.title };
    return null;
  }

  function renderQuizHub(key) {
    var meta = quizMeta(key), bank = QUIZ[key];
    if (!meta || !bank) { location.hash = "#home"; return; }
    document.title = "תרגול — " + meta.title;
    renderSidebar(key);
    var best = bestScore(key);
    content.innerHTML =
      '<section class="hero quiz-hero">' +
      "<h1>" + meta.heading + "</h1>" +
      "<p>" + esc(meta.title) + (best !== null ? ' · <b>שיא אישי בחידון: ' + best + "%</b>" : "") + "</p>" +
      "</section>" +
      '<div class="mode-grid">' +
      '<button class="mode-card" data-mode="mcq"><span class="mode-icon">🎯</span><h4>חידון אמריקאי</h4><p>' + bank.mcq.length + " שאלות · משוב מיידי + הסבר · ציון בסוף</p></button>" +
      '<button class="mode-card" data-mode="open"><span class="mode-icon">💬</span><h4>שאלות פתוחות</h4><p>' + bank.open.length + " שאלות · ענו בקול רם, חשפו תשובת מודל ודרגו את עצמכם</p></button>" +
      '<button class="mode-card" data-mode="cards"><span class="mode-icon">🃏</span><h4>כרטיסיות זיכרון</h4><p>' + bank.cards.length + " מושגים · הפכו את הכרטיס · ידעתי / לא ידעתי</p></button>" +
      "</div>" +
      '<nav class="mod-nav"><a href="' + meta.back + '">📖 חזרה לחומר</a><a href="#home">🏠 לעמוד הראשי</a></nav>';
    Array.prototype.forEach.call(content.querySelectorAll(".mode-card"), function (b) {
      b.addEventListener("click", function () { startMode(key, b.getAttribute("data-mode")); });
    });
    window.scrollTo(0, 0);
  }

  function startMode(n, mode) {
    if (mode === "mcq") runMcq(n);
    else if (mode === "open") runOpen(n);
    else runCards(n);
  }
  function hubNav(n) {
    var meta = quizMeta(n);
    return '<nav class="mod-nav"><a href="#q/' + n + '">🎯 לתפריט התרגול</a><a href="' + (meta ? meta.back : "#home") + '">📖 לחומר</a></nav>';
  }

  /* ---------- חידון אמריקאי ---------- */
  function runMcq(n) {
    var qs = shuffle(QUIZ[n].mcq);
    var i = 0, score = 0;

    function ask() {
      if (i >= qs.length) return finish();
      var item = qs[i];
      var order = shuffle(item.opts.map(function (_, idx) { return idx; }));
      content.innerHTML =
        '<div class="quiz-box">' +
        '<div class="quiz-progress">שאלה ' + (i + 1) + " מתוך " + qs.length + ' · ניקוד: ' + score + "</div>" +
        '<h2 class="quiz-q">' + esc(item.q) + "</h2>" +
        '<div class="opts">' + order.map(function (oi) {
          return '<button class="opt" data-i="' + oi + '">' + esc(item.opts[oi]) + "</button>";
        }).join("") + "</div>" +
        '<div class="quiz-why" id="quizWhy"></div>' +
        "</div>" + hubNav(n);

      var answered = false;
      Array.prototype.forEach.call(content.querySelectorAll(".opt"), function (btn) {
        btn.addEventListener("click", function () {
          if (answered) return;
          answered = true;
          var pick = parseInt(btn.getAttribute("data-i"), 10);
          var right = pick === item.a;
          if (right) score++;
          Array.prototype.forEach.call(content.querySelectorAll(".opt"), function (b2) {
            var bi = parseInt(b2.getAttribute("data-i"), 10);
            if (bi === item.a) b2.classList.add("correct");
            else if (bi === pick) b2.classList.add("wrong");
            b2.disabled = true;
          });
          document.getElementById("quizWhy").innerHTML =
            (right ? '<div class="why ok">✅ נכון! ' : '<div class="why bad">❌ לא מדויק. ') + esc(item.why) + "</div>" +
            '<button class="next-btn" id="nextBtn">' + (i + 1 < qs.length ? "לשאלה הבאה ◀" : "לתוצאה 🏁") + "</button>";
          document.getElementById("nextBtn").addEventListener("click", function () { i++; ask(); });
          document.getElementById("nextBtn").focus();
        });
      });
      window.scrollTo(0, 0);
    }

    function finish() {
      var pct = Math.round((score / qs.length) * 100);
      saveBest(n, pct);
      var msg = pct >= 80 ? "🏆 מעולה! אתם מוכנים להמשיך." :
                pct >= 60 ? "👍 לא רע — שווה לחזור על הנושאים שפספסתם." :
                            "📚 חזרו על המודול ונסו שוב — זה חלק מהלמידה!";
      content.innerHTML =
        '<div class="quiz-box result">' +
        "<h2>תוצאת החידון</h2>" +
        '<div class="score-ring">' + pct + "%</div>" +
        "<p>" + score + " נכונות מתוך " + qs.length + " · שיא אישי: " + bestScore(n) + "%</p>" +
        "<p><b>" + msg + "</b></p>" +
        '<button class="next-btn" id="againBtn">🔄 עוד סיבוב (סדר חדש)</button>' +
        "</div>" + hubNav(n);
      document.getElementById("againBtn").addEventListener("click", function () { runMcq(n); });
      window.scrollTo(0, 0);
    }
    ask();
  }

  /* ---------- שאלות פתוחות ---------- */
  function runOpen(n) {
    var qs = shuffle(QUIZ[n].open);
    var i = 0, knew = 0, again = [];

    function ask() {
      if (i >= qs.length) return finish();
      var item = qs[i];
      content.innerHTML =
        '<div class="quiz-box">' +
        '<div class="quiz-progress">שאלה פתוחה ' + (i + 1) + " מתוך " + qs.length + "</div>" +
        '<h2 class="quiz-q">' + esc(item.q) + "</h2>" +
        '<p class="hint">💡 ענו בקול רם (או בכתב), כאילו אתם מול מראיין — ורק אז חשפו.</p>' +
        '<textarea class="open-answer" id="openTa" rows="4" placeholder="לא חובה — אפשר לרשום כאן את התשובה שלכם לפני החשיפה"></textarea>' +
        '<button class="next-btn" id="revealBtn">👁️ חשוף תשובת מודל</button>' +
        '<div id="modelWrap"></div>' +
        "</div>" + hubNav(n);

      document.getElementById("revealBtn").addEventListener("click", function () {
        this.style.display = "none";
        document.getElementById("modelWrap").innerHTML =
          '<div class="model-answer"><b>תשובת מודל:</b><br>' + esc(item.a) + "</div>" +
          '<div class="self-grade"><span>איך הייתם?</span>' +
          '<button class="grade-btn ok" id="gKnew">✅ ידעתי</button>' +
          '<button class="grade-btn bad" id="gNope">❌ צריך חיזוק</button></div>';
        document.getElementById("gKnew").addEventListener("click", function () { knew++; i++; ask(); });
        document.getElementById("gNope").addEventListener("click", function () { again.push(item); i++; ask(); });
      });
      window.scrollTo(0, 0);
    }

    function finish() {
      var total = qs.length;
      content.innerHTML =
        '<div class="quiz-box result">' +
        "<h2>סיכום שאלות פתוחות</h2>" +
        '<div class="score-ring">' + knew + "/" + total + "</div>" +
        "<p>ידעתם " + knew + " מתוך " + total +
        (again.length ? " · " + again.length + " מחכות לסיבוב חיזוק" : " · כל הכבוד! 🏆") + "</p>" +
        (again.length ? '<button class="next-btn" id="weakBtn">🔁 תרגול רק מה שסימנתם "צריך חיזוק"</button>' : "") +
        '<button class="next-btn" id="againBtn">🔄 כל השאלות מחדש</button>' +
        "</div>" + hubNav(n);
      if (again.length) document.getElementById("weakBtn").addEventListener("click", function () {
        qs = shuffle(again); i = 0; knew = 0; again = []; ask();
      });
      document.getElementById("againBtn").addEventListener("click", function () { runOpen(n); });
      window.scrollTo(0, 0);
    }
    ask();
  }

  /* ---------- כרטיסיות ---------- */
  function runCards(n) {
    var cards = shuffle(QUIZ[n].cards);
    var i = 0, knew = 0, again = [];

    function show() {
      if (i >= cards.length) return finish();
      var c = cards[i];
      content.innerHTML =
        '<div class="quiz-box">' +
        '<div class="quiz-progress">כרטיסייה ' + (i + 1) + " מתוך " + cards.length + " · ✅ " + knew + "</div>" +
        '<div class="flashcard" id="fc" tabindex="0" title="לחצו להפיכה">' +
        '<div class="fc-face">' + esc(c.f) + '<span class="fc-hint">לחצו להפיכה 🔄</span></div>' +
        "</div>" +
        '<div class="self-grade" id="fcGrade" style="visibility:hidden"><span>ידעתם?</span>' +
        '<button class="grade-btn ok" id="cKnew">✅ ידעתי</button>' +
        '<button class="grade-btn bad" id="cNope">❌ לא ידעתי</button></div>' +
        "</div>" + hubNav(n);

      var fc = document.getElementById("fc"), flipped = false;
      function flip() {
        flipped = !flipped;
        fc.querySelector(".fc-face").innerHTML = flipped
          ? esc(c.b) + '<span class="fc-hint">לחצו לחזרה 🔄</span>'
          : esc(c.f) + '<span class="fc-hint">לחצו להפיכה 🔄</span>';
        fc.classList.toggle("flipped", flipped);
        document.getElementById("fcGrade").style.visibility = "visible";
      }
      fc.addEventListener("click", flip);
      fc.addEventListener("keydown", function (e) { if (e.key === " " || e.key === "Enter") { e.preventDefault(); flip(); } });
      document.getElementById("cKnew").addEventListener("click", function () { knew++; i++; show(); });
      document.getElementById("cNope").addEventListener("click", function () { again.push(c); i++; show(); });
      window.scrollTo(0, 0);
    }

    function finish() {
      content.innerHTML =
        '<div class="quiz-box result">' +
        "<h2>סיכום כרטיסיות</h2>" +
        '<div class="score-ring">' + knew + "/" + cards.length + "</div>" +
        (again.length ? "<p>" + again.length + ' כרטיסיות סומנו "לא ידעתי" — שווה סיבוב ממוקד.</p>' +
          '<button class="next-btn" id="weakBtn">🔁 רק מה שלא ידעתי</button>' : "<p>שליטה מלאה! 🏆</p>") +
        '<button class="next-btn" id="againBtn">🔄 כל הכרטיסיות מחדש</button>' +
        "</div>" + hubNav(n);
      if (again.length) document.getElementById("weakBtn").addEventListener("click", function () {
        cards = shuffle(again); i = 0; knew = 0; again = []; show();
      });
      document.getElementById("againBtn").addEventListener("click", function () { runCards(n); });
      window.scrollTo(0, 0);
    }
    show();
  }

  /* ---------- router ---------- */
  function route() {
    var h = location.hash || "#home";
    var mm = h.match(/^#m\/(\d+)$/);
    var qq = h.match(/^#q\/(\w+)$/);
    var rr = h.match(/^#r\/(\w+)$/);
    if (mm) renderModule(parseInt(mm[1], 10));
    else if (qq) renderQuizHub(/^\d+$/.test(qq[1]) ? parseInt(qq[1], 10) : qq[1]);
    else if (rr) renderRef(rr[1]);
    else renderHome();
  }
  window.addEventListener("hashchange", route);
  /* קישור שמצביע על ה-hash הנוכחי לא מפעיל hashchange — מרנדרים ידנית */
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest('a[href^="#"]') : null;
    if (a && a.getAttribute("href") === location.hash) { e.preventDefault(); route(); }
  });
  route();
})();
