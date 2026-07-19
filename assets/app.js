/* SysAdmin Course — Hebrew RTL course viewer (vanilla JS, marked + mermaid) */
(function () {
  "use strict";

  var MODULES = [
    { n: 1,  title: "יסודות Windows Server ו-Active Directory", file: "course/module-01-windows-server-fundamentals.md", ready: true },
    { n: 2,  title: "ניהול Active Directory לעומק (Users, Groups, LDAP Attributes)" },
    { n: 3,  title: "DNS — הכול" },
    { n: 4,  title: "DHCP" },
    { n: 5,  title: "Group Policy" },
    { n: 6,  title: "PowerShell מאפס" },
    { n: 7,  title: "Networking — OSI, TCP/IP, VLAN, Subnetting" },
    { n: 8,  title: "Windows Troubleshooting" },
    { n: 9,  title: "File Server — NTFS, DFS, Quotas" },
    { n: 10, title: "Microsoft 365 / Entra ID / Hybrid" },
    { n: 11, title: "VMware" },
    { n: 12, title: "Hyper-V" },
    { n: 13, title: "Backup & Disaster Recovery" },
    { n: 14, title: "PKI ותעודות" },
    { n: 15, title: "Windows Security — LAPS, BitLocker, Hardening" },
    { n: 16, title: "Linux ל-SysAdmins" },
    { n: 17, title: "FortiGate Firewall — מפורט" },
    { n: 18, title: "Terminal Server / RDS / FSLogix" },
    { n: 19, title: "Email — SMTP, SPF, DKIM, DMARC" },
    { n: 20, title: "הכנה לראיון — 300+ שאלות" },
    { n: 21, title: "תרחישים אמיתיים צעד-אחר-צעד" },
    { n: 22, title: "תוכנית תרגול 30 יום" }
  ];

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

  /* ---------- sidebar ---------- */
  function renderSidebar(activeN) {
    var html = '<h3>📚 מודולים (' + MODULES.filter(function (m) { return m.ready; }).length + '/' + MODULES.length + ' זמינים)</h3>';
    MODULES.forEach(function (m) {
      var cls = "mod-link" + (m.ready ? "" : " locked") + (m.n === activeN ? " active" : "");
      var inner = '<span class="mod-num">' + m.n + "</span><span>" + m.title + "</span>" +
        (isDone(m.n) ? '<span class="done-mark">✅</span>' : "");
      html += m.ready
        ? '<a class="' + cls + '" href="#m/' + m.n + '">' + inner + "</a>"
        : '<span class="' + cls + '" title="בקרוב">' + inner + "</span>";
    });
    sidebar.innerHTML = html;
  }

  /* ---------- home ---------- */
  function renderHome() {
    document.title = "SysAdmin Course 🎓 — הקורס המלא להכנה לראיון System Administrator";
    var cards = MODULES.map(function (m) {
      var badge = m.ready ? '<span class="badge ready">✅ זמין</span>' : '<span class="badge soon">🔜 בקרוב</span>';
      var done = isDone(m.n) ? " · הושלם ✅" : "";
      var body = '<span class="badge-row">' + badge + "</span><h4>מודול " + m.n + " — " + m.title + "</h4>" +
        '<span style="color:var(--muted);font-size:.8rem">' + (m.ready ? "תיאוריה · מעבדה · שאלות ראיון · חידון" + done : "ייפתח בהמשך הקורס") + "</span>";
      return m.ready
        ? '<a class="mod-card" href="#m/' + m.n + '">' + body + "</a>"
        : '<div class="mod-card locked">' + body + "</div>";
    }).join("");

    content.innerHTML =
      '<section class="hero">' +
      "<h1>🎓 הקורס המלא להכנה לראיון System Administrator</h1>" +
      "<p>מ-0 ועד מוכנות מלאה לראיון: ‏Windows Server, ‏Active Directory, ‏DNS, ‏רשתות, ‏PowerShell, ‏FortiGate ועוד — בעברית, עם מעבדות אמיתיות, שאלות ראיון עם תשובות, תרחישי Troubleshooting וחידונים.</p>" +
      '<a class="cta" href="#m/1">▶ התחל במודול 1</a>' +
      "</section>" +
      '<div class="mod-grid">' + cards + "</div>";
    renderSidebar(0);
    window.scrollTo(0, 0);
  }

  /* ---------- module ---------- */
  function renderModule(n) {
    var m = MODULES.filter(function (x) { return x.n === n && x.ready; })[0];
    if (!m) { location.hash = "#home"; return; }
    document.title = "מודול " + m.n + " — " + m.title;
    content.innerHTML = '<div class="loading">📖 טוען את מודול ' + n + "…</div>";
    renderSidebar(n);

    fetch(m.file)
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then(function (md) {
        var html = marked.parse(md, { gfm: true, breaks: false });
        content.innerHTML = '<article class="md">' + html + "</article>" + modNav(n);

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

  /* ---------- router ---------- */
  function route() {
    var h = location.hash || "#home";
    var mm = h.match(/^#m\/(\d+)$/);
    if (mm) renderModule(parseInt(mm[1], 10)); else renderHome();
  }
  window.addEventListener("hashchange", route);
  route();
})();
