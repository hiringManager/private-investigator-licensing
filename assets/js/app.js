/* ============================================================
   PI Academy · application logic (vanilla JS, no dependencies)
   ============================================================ */
(function () {
  "use strict";

  var STORAGE_KEY = "pi-academy-progress-v1";
  var THEME_KEY = "pi-academy-theme";

  var MODULES = window.PI_DATA || [];
  var GLOSSARY = (window.PI_GLOSSARY || []).slice().sort(function (a, b) {
    return a.term.localeCompare(b.term);
  });
  var RESOURCES = window.PI_RESOURCES || [];
  var LICENSING = window.PI_LICENSING || { states: [] };
  var licensingQuery = "";
  var licensingStatus = "all";

  var LESSONS = [];
  MODULES.forEach(function (m) {
    m.lessons.forEach(function (l) {
      LESSONS.push({ module: m, lesson: l });
    });
  });

  var state = {
    completed: new Set(),
    quizzes: {},
    lastLesson: null,
    exam: null
  };

  var examRun = null;

  var main = document.getElementById("main");
  var sidebar = document.getElementById("sidebar");
  var sidebarNav = document.getElementById("sidebarNav");
  var overlay = document.getElementById("overlay");
  var menuBtn = document.getElementById("menuBtn");
  var searchInput = document.getElementById("searchInput");
  var themeBtn = document.getElementById("themeBtn");
  var toast = null;

  /* ---------------- persistence ---------------- */

  function loadState() {
    try {
      var raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var data = JSON.parse(raw);
      state.completed = new Set(data.completed || []);
      state.quizzes = data.quizzes || {};
      state.lastLesson = data.lastLesson || null;
      state.exam = data.exam || null;
    } catch (e) {
      /* corrupted storage: start clean */
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({
        completed: Array.from(state.completed),
        quizzes: state.quizzes,
        lastLesson: state.lastLesson,
        exam: state.exam
      }));
    } catch (e) {
      /* storage may be unavailable */
    }
  }

  /* ---------------- helpers ---------------- */

  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function key(mid, lid) { return mid + "/" + lid; }

  function pct(done, total) {
    return total ? Math.round((done / total) * 100) : 0;
  }

  function getModule(id) {
    for (var i = 0; i < MODULES.length; i++) if (MODULES[i].id === id) return MODULES[i];
    return null;
  }

  function getLesson(mid, lid) {
    var m = getModule(mid);
    if (!m) return null;
    for (var i = 0; i < m.lessons.length; i++) if (m.lessons[i].id === lid) return m.lessons[i];
    return null;
  }

  function lessonPosition(mid, lid) {
    for (var i = 0; i < LESSONS.length; i++) {
      if (LESSONS[i].module.id === mid && LESSONS[i].lesson.id === lid) return i;
    }
    return -1;
  }

  function completedCount() { return state.completed.size; }

  function moduleCompleted(m) {
    return m.lessons.filter(function (l) { return state.completed.has(key(m.id, l.id)); }).length;
  }

  function averageQuizScore() {
    var scores = Object.keys(state.quizzes).map(function (k) { return state.quizzes[k]; });
    if (!scores.length) return null;
    var sum = 0;
    scores.forEach(function (s) { sum += (s.total ? (s.score / s.total) * 100 : 0); });
    return Math.round(sum / scores.length);
  }

  function showToast(msg) {
    if (!toast) {
      toast = document.createElement("div");
      toast.className = "toast";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(function () { toast.classList.remove("show"); }, 2200);
  }

  function copyText(text) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () {
        showToast("Copied to clipboard");
      }).catch(function () { fallbackCopy(text); });
    } else {
      fallbackCopy(text);
    }
  }

  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.left = "-9999px";
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy"); showToast("Copied to clipboard"); }
    catch (e) { showToast("Copy not available in this browser"); }
    document.body.removeChild(ta);
  }

  function downloadText(filename, text) {
    var blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  function shuffle(arr) {
    var a = arr.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }

  /* ---------------- routing ---------------- */

  function parseRoute() {
    var hash = location.hash.replace(/^#\/?/, "");
    var parts = hash.split("/").filter(Boolean).map(decodeURIComponent);
    if (!parts.length) return { view: "dashboard" };
    if (parts[0] === "lesson" && parts[1] && parts[2]) return { view: "lesson", moduleId: parts[1], lessonId: parts[2] };
    if (parts[0] === "module" && parts[1]) return { view: "module", moduleId: parts[1] };
    if (parts[0] === "resources") return { view: "resources" };
    if (parts[0] === "glossary") return { view: "glossary" };
    if (parts[0] === "licensing") return { view: "licensing" };
    if (parts[0] === "exam") return { view: "exam" };
    return { view: "dashboard" };
  }

  function navigate() {
    var route = parseRoute();
    closeSidebar();
    window.scrollTo(0, 0);

    if (route.view === "lesson") renderLesson(route.moduleId, route.lessonId);
    else if (route.view === "module") renderModule(route.moduleId);
    else if (route.view === "resources") renderResources();
    else if (route.view === "glossary") renderGlossary();
    else if (route.view === "licensing") renderLicensing();
    else if (route.view === "exam") renderExam();
    else renderDashboard();

    renderSidebar();
    refreshProgressUI();
  }

  /* ---------------- sidebar ---------------- */

  function renderSidebar() {
    var route = parseRoute();
    var filter = (searchInput.value || "").trim().toLowerCase();
    var html = "";

    html += '<a class="nav-item ' + (route.view === "dashboard" ? "active" : "") + '" href="#/"><span class="nav-ico">⌂</span> Dashboard</a>';

    MODULES.forEach(function (m) {
      var lessons = m.lessons;
      if (filter) {
        lessons = lessons.filter(function (l) {
          return (l.title + " " + m.title).toLowerCase().indexOf(filter) !== -1;
        });
        if (!lessons.length) return;
      }
      var done = moduleCompleted(m);
      var isCurrent = (route.moduleId === m.id);
      var open = filter || isCurrent || (!searchInput.value && done < m.lessons.length && m === MODULES[0] && !state.completed.size);
      html += '<details class="module-group" ' + (open ? "open" : "") + '>';
      html += '<summary><span class="mod-ico">' + (m.icon || "◆") + '</span>' +
        '<span class="mod-name">' + esc(m.title) + '</span>' +
        '<span class="mod-count">' + done + "/" + m.lessons.length + '</span>' +
        '<span class="chev">▶</span></summary>';
      html += '<div class="lesson-links">';
      lessons.forEach(function (l) {
        var isDone = state.completed.has(key(m.id, l.id));
        var active = route.view === "lesson" && route.moduleId === m.id && route.lessonId === l.id;
        html += '<a class="lesson-link ' + (isDone ? "done " : "") + (active ? "active" : "") + '" href="#/lesson/' + encodeURIComponent(m.id) + "/" + encodeURIComponent(l.id) + '">' +
          '<span class="dot">✓</span><span>' + esc(l.title) + '</span></a>';
      });
      html += "</div></details>";
    });

    if (filter && !html.match(/lesson-link/)) {
      html += '<div class="nav-empty">No lessons match “' + esc(searchInput.value) + '”.</div>';
    }

    html += '<div class="nav-section">';
    html += '<a class="nav-item ' + (route.view === "licensing" ? "active" : "") + '" href="#/licensing"><span class="nav-ico">🪪</span> Licensing by State</a>';
    html += '<a class="nav-item ' + (route.view === "resources" ? "active" : "") + '" href="#/resources"><span class="nav-ico">▤</span> Forms &amp; Templates</a>';
    html += '<a class="nav-item ' + (route.view === "glossary" ? "active" : "") + '" href="#/glossary"><span class="nav-ico">Aa</span> Glossary</a>';
    html += '<a class="nav-item ' + (route.view === "exam" ? "active" : "") + '" href="#/exam"><span class="nav-ico">◎</span> Final Assessment</a>';
    html += "</div>";

    sidebarNav.innerHTML = html;
  }

  function refreshProgressUI() {
    var total = LESSONS.length;
    var p = pct(completedCount(), total);
    document.getElementById("sidebarPct").textContent = p + "%";
    document.getElementById("sidebarBar").style.width = p + "%";
  }

  function closeSidebar() {
    sidebar.classList.remove("open");
    overlay.hidden = true;
    menuBtn.setAttribute("aria-expanded", "false");
  }

  /* ---------------- content renderer ---------------- */

  function renderSections(sections) {
    return (sections || []).map(function (s) {
      switch (s.type) {
        case "h": return "<h2>" + s.text + "</h2>";
        case "h3": return "<h3>" + s.text + "</h3>";
        case "p": return "<p>" + s.text + "</p>";
        case "ul":
          return "<ul>" + s.items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ul>";
        case "ol":
          return "<ol>" + s.items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ol>";
        case "checklist":
          return '<ul class="checklist">' + s.items.map(function (i) { return "<li>" + i + "</li>"; }).join("") + "</ul>";
        case "table":
          return '<div class="table-wrap"><table><thead><tr>' +
            s.head.map(function (h) { return "<th>" + h + "</th>"; }).join("") +
            "</tr></thead><tbody>" +
            s.rows.map(function (r) {
              return "<tr>" + r.map(function (c) { return "<td>" + c + "</td>"; }).join("") + "</tr>";
            }).join("") +
            "</tbody></table></div>";
        case "callout":
          return '<aside class="callout ' + (s.variant || "note") + '">' +
            '<span class="callout-label">' + (s.title || "Note") + "</span>" +
            (Array.isArray(s.text) ? s.text.map(function (t) { return "<p>" + t + "</p>"; }).join("") : "<p>" + s.text + "</p>") +
            "</aside>";
        case "quote":
          return "<blockquote>" + s.text + (s.cite ? "<cite>" + s.cite + "</cite>" : "") + "</blockquote>";
        case "hr": return "<hr />";
        default: return "";
      }
    }).join("");
  }

  function crumbs(items) {
    return '<div class="crumbs">' + items.map(function (it) {
      return it.href ? '<a href="' + it.href + '">' + esc(it.label) + "</a>" : "<span>" + esc(it.label) + "</span>";
    }).join('<span class="sep">/</span>') + "</div>";
  }

  /* ---------------- dashboard ---------------- */

  function renderDashboard() {
    var total = LESSONS.length;
    var done = completedCount();
    var p = pct(done, total);
    var avg = averageQuizScore();
    var next = state.lastLesson ? findLessonByKey(state.lastLesson) : LESSONS[0];

    var html = '<div class="view">';
    html += '<section class="hero">';
    html += '<p class="eyebrow">Self-paced · Evidence-led · Field-ready</p>';
    html += "<h1>The Private Investigator Academy</h1>";
    html += '<p class="lede">A complete, practical curriculum covering the law, field craft, investigative technique, and business knowledge behind professional private investigation. Work through ' + total + ' lessons across ' + MODULES.length + ' modules, then test yourself with the final assessment.</p>';
    html += '<div class="hero-actions">';
    if (next) {
      html += '<a class="btn btn-primary" href="#/lesson/' + encodeURIComponent(next.module.id) + "/" + encodeURIComponent(next.lesson.id) + '">' + (done ? "Continue" : "Start") + ': ' + esc(next.lesson.title) + '</a>';
    }
    html += '<a class="btn btn-ghost" href="#/resources">Forms &amp; templates</a>';
    html += "</div></section>";

    html += '<section class="stat-grid">';
    html += '<div class="stat"><div class="stat-label">Curriculum</div><div class="stat-value">' + MODULES.length + " <small>modules</small></div><div class=\"stat-sub\">" + total + " lessons</div></div>";
    html += '<div class="stat"><div class="stat-label">Lessons complete</div><div class="stat-value">' + done + " <small>/ " + total + '</small></div><div class="stat-sub">' + p + "% of the course</div></div>";
    html += '<div class="stat"><div class="stat-label">Average quiz score</div><div class="stat-value">' + (avg === null ? "—" : avg + "<small>%</small>") + '</div><div class="stat-sub">' + (avg === null ? "Take a quiz to see this" : "Across completed quizzes") + "</div></div>";
    html += '<div class="stat"><div class="stat-label">Final assessment</div><div class="stat-value">' + (state.exam ? state.exam.pct + "<small>%</small>" : "—") + '</div><div class="stat-sub">' + (state.exam ? "Best/last attempt" : "Not attempted yet") + "</div></div>";
    html += "</section>";

    html += '<div class="section-head"><h2>Curriculum</h2><span class="hint">' + MODULES.length + " modules · " + total + " lessons</span></div>";
    html += '<div class="module-grid">';
    MODULES.forEach(function (m) {
      var md = moduleCompleted(m);
      html += '<a class="module-card" href="#/module/' + encodeURIComponent(m.id) + '">';
      html += '<div class="mc-top"><span class="mc-ico">' + (m.icon || "◆") + '</span><h3>' + esc(m.title) + "</h3></div>";
      html += "<p>" + esc(m.blurb || "") + "</p>";
      html += '<div class="mc-meta"><div class="progress-bar"><span style="width:' + pct(md, m.lessons.length) + '%"></span></div><span>' + md + "/" + m.lessons.length + "</span></div>";
      html += "</a>";
    });
    html += "</div>";

    html += '<div class="section-head"><h2>How to use the academy</h2></div>';
    html += '<div class="panel-grid">';
    html += '<div class="panel"><h3>Work in order, or jump in</h3><p class="small muted">Modules build from foundations to field craft, but every lesson stands alone. Use the sidebar search to find a topic fast. Progress and quiz scores are saved in your browser.</p></div>';
    html += '<div class="panel"><h3>Practice, not just reading</h3><p class="small muted">Each lesson ends with a knowledge check, and the capstone module gives you applied scenarios. The Forms &amp; Templates section contains field-ready documents you can copy or download.</p></div>';
    html += '<div class="panel"><h3>Then verify locally</h3><p class="small muted">Licensing, recording, and privacy rules differ by state and country. This course teaches principles and good practice; always confirm current requirements with your licensing authority and counsel.</p></div>';
    html += "</div>";

    html += '<div class="lesson-actions" style="margin-top:34px"><span class="small faint">Your data stays on this device. </span><span class="grow"></span><button class="btn btn-ghost btn-sm" data-action="reset-progress">Reset all progress</button></div>';
    html += '<p class="footer-note">PI Academy is an educational resource. It is not legal advice, does not confer a license, and does not guarantee employment. Investigative work carries legal, ethical, and physical risks; operate under the laws and licensing rules of your jurisdiction and consult a qualified attorney for case-specific questions.</p>';
    html += "</div>";

    main.innerHTML = html;
    document.title = "PI Academy · The Complete Private Investigator Curriculum";
  }

  function findLessonByKey(k) {
    for (var i = 0; i < LESSONS.length; i++) {
      if (key(LESSONS[i].module.id, LESSONS[i].lesson.id) === k) return LESSONS[i];
    }
    return null;
  }

  /* ---------------- module view ---------------- */

  function renderModule(mid) {
    var m = getModule(mid);
    if (!m) return renderNotFound();
    var done = moduleCompleted(m);

    var html = '<div class="view">';
    html += crumbs([{ label: "Dashboard", href: "#/" }, { label: m.title }]);
    html += '<div class="module-hero"><span class="big-ico">' + (m.icon || "◆") + "</span><div>";
    html += "<h1>" + esc(m.title) + "</h1>";
    html += "<p>" + esc(m.blurb || "") + "</p>";
    html += '<div class="lesson-meta" style="margin-top:10px"><span class="chip accent">' + m.lessons.length + " lessons</span><span class=\"chip\">" + done + " complete</span><span class=\"chip\">" + pct(done, m.lessons.length) + "%</span></div>";
    html += "</div></div>";

    html += '<div class="lesson-list">';
    m.lessons.forEach(function (l, i) {
      var k = key(m.id, l.id);
      var isDone = state.completed.has(k);
      var q = state.quizzes[k];
      html += '<a class="lesson-row ' + (isDone ? "done" : "") + '" href="#/lesson/' + encodeURIComponent(m.id) + "/" + encodeURIComponent(l.id) + '">';
      html += '<span class="lr-num">' + (isDone ? "✓" : (i + 1)) + "</span>";
      html += '<span class="lr-body"><span class="lr-title">' + esc(l.title) + "</span>";
      html += '<span class="lr-meta"><span>' + (l.minutes || 15) + " min</span><span>" + esc(l.level || "Core") + "</span>" + (l.quiz && l.quiz.length ? "<span>" + l.quiz.length + " quiz questions</span>" : "") + "</span></span>";
      if (q) html += '<span class="lr-score">' + q.score + "/" + q.total + "</span>";
      html += '<span class="lr-arrow">→</span></a>';
    });
    html += "</div>";

    html += '<div class="lesson-actions"><a class="btn btn-primary" href="#/lesson/' + encodeURIComponent(m.id) + "/" + encodeURIComponent(m.lessons[0].id) + '">Start module</a><a class="btn btn-ghost" href="#/exam">Practice assessment</a></div>';
    html += "</div>";
    main.innerHTML = html;
    document.title = m.title + " · PI Academy";
  }

  /* ---------------- lesson view ---------------- */

  function renderLesson(mid, lid) {
    var m = getModule(mid);
    var l = getLesson(mid, lid);
    if (!m || !l) return renderNotFound();

    state.lastLesson = key(mid, lid);
    saveState();

    var pos = lessonPosition(mid, lid);
    var prev = pos > 0 ? LESSONS[pos - 1] : null;
    var next = pos >= 0 && pos < LESSONS.length - 1 ? LESSONS[pos + 1] : null;
    var k = key(mid, lid);
    var isDone = state.completed.has(k);

    var html = '<div class="view lesson-view">';
    html += crumbs([{ label: "Dashboard", href: "#/" }, { label: m.title, href: "#/module/" + encodeURIComponent(m.id) }, { label: l.title }]);
    html += '<header class="lesson-head"><h1>' + esc(l.title) + "</h1>";
    html += '<div class="lesson-meta"><span class="chip accent">' + esc(m.title) + '</span><span class="chip">' + (l.minutes || 15) + ' min read</span><span class="chip">' + esc(l.level || "Core") + '</span>' + (l.quiz && l.quiz.length ? '<span class="chip">' + l.quiz.length + " quiz questions</span>" : "") + "</div></header>";

    if (l.objectives && l.objectives.length) {
      html += '<div class="objectives"><h2>What you\'ll learn</h2><ul>' + l.objectives.map(function (o) { return "<li>" + o + "</li>"; }).join("") + "</ul></div>";
    }

    html += '<article class="prose">' + renderSections(l.sections) + "</article>";

    html += renderQuiz(m, l);

    html += '<div class="lesson-actions">';
    html += '<button class="btn ' + (isDone ? "btn-ghost" : "btn-primary") + '" data-action="toggle-complete" data-mid="' + esc(m.id) + '" data-lid="' + esc(l.id) + '">' + (isDone ? "✓ Completed — mark incomplete" : "Mark lesson complete") + "</button>";
    html += '<button class="btn btn-ghost btn-sm" data-action="print-lesson">Print lesson</button>';
    html += "</div>";

    html += '<nav class="lesson-nav" aria-label="Lesson navigation">';
    html += prev ? '<a href="#/lesson/' + encodeURIComponent(prev.module.id) + "/" + encodeURIComponent(prev.lesson.id) + '"><span class="ln-label">← Previous</span><span class="ln-title">' + esc(prev.lesson.title) + "</span></a>" : "<span></span>";
    html += next ? '<a class="next" href="#/lesson/' + encodeURIComponent(next.module.id) + "/" + encodeURIComponent(next.lesson.id) + '"><span class="ln-label">Next →</span><span class="ln-title">' + esc(next.lesson.title) + "</span></a>" : '<a class="next" href="#/exam"><span class="ln-label">You reached the end →</span><span class="ln-title">Take the final assessment</span></a>';
    html += "</nav>";

    html += "</div>";
    main.innerHTML = html;
    document.title = l.title + " · PI Academy";

    var saved = state.quizzes[k];
    if (saved) {
      var scoreEl = document.getElementById("quizScore");
      if (scoreEl) scoreEl.innerHTML = "Last score: <strong>" + saved.score + "/" + saved.total + "</strong>";
    }
  }

  function renderNotFound() {
    main.innerHTML = '<div class="view"><h1>Not found</h1><p class="muted">That page doesn\'t exist. <a href="#/">Return to the dashboard</a>.</p></div>';
  }

  /* ---------------- quiz ---------------- */

  function renderQuiz(m, l) {
    if (!l.quiz || !l.quiz.length) return "";
    var k = key(m.id, l.id);
    var saved = state.quizzes[k];

    var html = '<section class="quiz" id="quiz">';
    html += '<div class="quiz-head"><h2>Knowledge check</h2><span class="badge chip">' + l.quiz.length + " questions</span></div>";
    html += '<p class="quiz-intro">Answer each question, then submit to see explanations. Your score is saved on this device.</p>';
    html += '<form id="quizForm" data-key="' + esc(k) + '" novalidate>';

    l.quiz.forEach(function (q, qi) {
      html += '<fieldset class="quiz-q" data-q="' + qi + '">';
      html += '<legend><span class="q-num">Q' + (qi + 1) + "</span>" + q.q + "</legend>";
      html += '<div class="quiz-options">';
      q.options.forEach(function (opt, oi) {
        var checked = saved && saved.marks && saved.marks[qi] === oi ? "checked" : "";
        html += '<label class="quiz-option"><input type="radio" name="q' + qi + '" value="' + oi + '" ' + checked + " /><span>" + opt + "</span></label>";
      });
      html += "</div>";
      html += '<div class="quiz-feedback" hidden></div>';
      html += "</fieldset>";
    });

    html += '<div class="quiz-actions"><button class="btn btn-primary" type="submit">Submit answers</button><button class="btn btn-ghost" type="button" data-action="reset-quiz" data-key="' + esc(k) + '">Reset quiz</button><span class="quiz-score" id="quizScore"></span></div>';
    html += "</form></section>";
    return html;
  }

  function gradeQuiz(form) {
    var k = form.getAttribute("data-key");
    var lessonRef = null;
    LESSONS.forEach(function (ref) {
      if (key(ref.module.id, ref.lesson.id) === k) lessonRef = ref;
    });
    if (!lessonRef) return;

    var questions = lessonRef.lesson.quiz;
    var marks = [];
    var score = 0;
    var allAnswered = true;

    questions.forEach(function (q, qi) {
      var fieldset = form.querySelector('fieldset[data-q="' + qi + '"]');
      var selected = form.querySelector('input[name="q' + qi + '"]:checked');
      var mark = selected ? parseInt(selected.value, 10) : -1;
      if (mark === -1) allAnswered = false;
      marks.push(mark);
      if (mark === q.answer) score += 1;

      var feedback = fieldset.querySelector(".quiz-feedback");
      feedback.hidden = false;
      feedback.className = "quiz-feedback " + (mark === q.answer ? "ok" : "no");
      var correctText = q.options[q.answer];
      if (mark === q.answer) {
        feedback.innerHTML = "<strong>Correct.</strong> " + (q.explain || "");
      } else if (mark === -1) {
        feedback.innerHTML = "<strong>No answer selected.</strong> The correct answer is “" + correctText + "”. " + (q.explain || "");
      } else {
        feedback.innerHTML = "<strong>Not quite.</strong> You chose “" + q.options[mark] + "”. The correct answer is “" + correctText + "”. " + (q.explain || "");
      }

      fieldset.querySelectorAll(".quiz-option").forEach(function (label, oi) {
        label.classList.add("locked");
        var input = label.querySelector("input");
        input.disabled = true;
        if (oi === q.answer) label.classList.add("correct");
        else if (oi === mark) label.classList.add("wrong");
      });
    });

    if (!allAnswered) {
      showToast("Answer every question for a complete score");
    }

    var pctScore = Math.round((score / questions.length) * 100);
    state.quizzes[k] = { score: score, total: questions.length, marks: marks, pct: pctScore, at: new Date().toISOString() };
    saveState();

    var scoreEl = document.getElementById("quizScore");
    if (scoreEl) scoreEl.innerHTML = "Score: <strong>" + score + "/" + questions.length + "</strong> (" + pctScore + "%)";
    renderSidebar();
    refreshProgressUI();
  }

  /* ---------------- resources ---------------- */

  function renderResources() {
    var html = '<div class="view">';
    html += crumbs([{ label: "Dashboard", href: "#/" }, { label: "Forms & Templates" }]);
    html += "<h1>Forms &amp; Templates</h1>";
    html += '<p class="muted" style="max-width:70ch;margin-bottom:26px">Field-ready starting points for common investigative documents. Copy them into your own system or download as plain text. Always adapt templates to your jurisdiction, your client contract, and the rules of the court or agency receiving them.</p>';
    html += '<div class="resource-grid">';
    RESOURCES.forEach(function (r) {
      html += '<article class="resource-card" id="res-' + esc(r.id) + '">';
      html += "<h3>" + esc(r.title) + "</h3><p>" + esc(r.description) + "</p>";
      html += '<div class="resource-actions">';
      html += '<button class="btn btn-sm" data-action="copy-resource" data-id="' + esc(r.id) + '">Copy</button>';
      html += '<button class="btn btn-sm btn-ghost" data-action="download-resource" data-id="' + esc(r.id) + '">Download .txt</button>';
      html += "</div>";
      html += "<details><summary>Preview template</summary><pre>" + esc(r.body) + "</pre></details>";
      html += "</article>";
    });
    html += "</div>";
    html += '<p class="footer-note">Templates are educational examples, not legal documents. Have counsel review contracts, affidavits, and court-facing forms before use.</p>';
    html += "</div>";
    main.innerHTML = html;
    document.title = "Forms & Templates · PI Academy";
  }

  function getResource(id) {
    for (var i = 0; i < RESOURCES.length; i++) if (RESOURCES[i].id === id) return RESOURCES[i];
    return null;
  }

  /* ---------------- glossary ---------------- */

  function renderGlossary() {
    var html = '<div class="view">';
    html += crumbs([{ label: "Dashboard", href: "#/" }, { label: "Glossary" }]);
    html += "<h1>Investigator's Glossary</h1>";
    html += '<p class="muted" style="max-width:70ch">The language of the trade: legal concepts, field terms, technology, and casework shorthand used across the academy.</p>';
    html += '<input class="glossary-search" id="glossarySearch" type="search" placeholder="Filter terms…" aria-label="Filter glossary terms" />';
    html += '<div id="glossaryList">' + glossaryMarkup("") + "</div>";
    html += "</div>";
    main.innerHTML = html;
    document.title = "Glossary · PI Academy";

    var input = document.getElementById("glossarySearch");
    var list = document.getElementById("glossaryList");
    input.addEventListener("input", function () {
      list.innerHTML = glossaryMarkup(input.value);
    });
    input.focus();
  }

  function glossaryMarkup(filter) {
    var f = (filter || "").trim().toLowerCase();
    var items = GLOSSARY.filter(function (g) {
      return !f || (g.term + " " + g.def).toLowerCase().indexOf(f) !== -1;
    });
    if (!items.length) return '<p class="glossary-empty">No terms match that filter.</p>';
    var out = "";
    var letter = "";
    var openList = false;
    items.forEach(function (g) {
      var first = g.term.charAt(0).toUpperCase();
      if (first !== letter) {
        if (openList) out += "</dl>";
        letter = first;
        out += '<h2 class="glossary-letter">' + letter + "</h2><dl>";
        openList = true;
      }
      out += '<div class="glossary-item"><dt>' + esc(g.term) + "</dt><dd>" + esc(g.def) + "</dd></div>";
    });
    if (openList) out += "</dl>";
    return out;
  }

  /* ---------------- licensing by state ---------------- */

  var STATUS_META = {
    state: { label: "Statewide license", cls: "state" },
    firm: { label: "Firm license", cls: "firm" },
    local: { label: "Local license", cls: "local" },
    none: { label: "No state license", cls: "none" }
  };

  function renderLicensing() {
    var states = LICENSING.states || [];
    var counts = { state: 0, firm: 0, local: 0, none: 0 };
    states.forEach(function (s) { if (counts[s.status] != null) counts[s.status] += 1; });

    var html = '<div class="view">';
    html += crumbs([{ label: "Dashboard", href: "#/" }, { label: "Licensing by State" }]);
    html += "<h1>Licensing by State</h1>";
    html += '<p class="muted" style="max-width:72ch">Private investigation is regulated by states, counties, and cities, not by a single national license. Use this directory to find the right regulator, understand the licensing model, and plan your application. Last compiled: <strong>' + esc(LICENSING.reviewed || "") + "</strong>.</p>";
    html += '<aside class="callout legal"><span class="callout-label">Verify before you act</span><p>Requirements, fees, and agency names change often. This is an educational directory, not legal advice. Always confirm with the official agency linked in each card before applying, paying, or advertising services.</p></aside>';

    html += '<section class="panel license-path"><h2>Universal preparation path</h2><ol class="path-steps">';
    [
      "Confirm the license class you need: employee, individual, agency, armed, or process server.",
      "Check eligibility: age, background, education or experience, and any sponsorship rule.",
      "Earn documented experience under a licensed agency and keep signed hour records.",
      "Study the state statute and exam outline; use the Licensing Pathways module.",
      "Gather fingerprints, ID, transcripts, experience letters, and exam results.",
      "Secure the bond and insurance the regulator requires.",
      "File the application (and agency/business registrations) and respond promptly to requests.",
      "Calendar renewals, continuing education, and address or employment change reports."
    ].map(function (step, i) {
      return '<li><span class="step-num">' + (i + 1) + "</span><span>" + step + "</span></li>";
    }).join("");
    html += "</ol>";
    html += '<p class="small muted" style="margin:14px 0 0">Related course module: <a href="#/module/licensing-pathways">Licensing Pathways</a>.</p>';
    html += "</section>";

    html += '<div class="licensing-controls">';
    html += '<input class="glossary-search license-search" id="licenseSearch" type="search" placeholder="Search a state, agency, or term…" aria-label="Search licensing by state" />';
    html += '<div class="filter-chips" role="group" aria-label="Filter by licensing model">';
    [
      ["all", "All", states.length],
      ["state", "Statewide", counts.state],
      ["firm", "Firm-level", counts.firm],
      ["local", "Local only", counts.local],
      ["none", "No state license", counts.none]
    ].forEach(function (f) {
      html += '<button type="button" class="filter-chip ' + (licensingStatus === f[0] ? "active" : "") + '" data-license-filter="' + f[0] + '">' + f[1] + " · " + f[2] + "</button>";
    });
    html += "</div></div>";
    html += '<div class="license-count" id="licenseCount"></div>';
    html += '<div class="state-grid" id="stateGrid"></div>';
    html += '<p class="footer-note">Sources: state statutes and regulator websites where cross-checked; compliance directories for agency names and links. "No state license" can still mean local ordinances, business licensing, recording laws, and civil liability apply. "Statewide" can still mean city-level requirements, especially New York City.</p>';
    html += "</div>";

    main.innerHTML = html;
    document.title = "Licensing by State · PI Academy";

    renderStateGrid();

    var input = document.getElementById("licenseSearch");
    input.value = licensingQuery;
    input.addEventListener("input", function () {
      licensingQuery = input.value;
      renderStateGrid();
    });
    Array.prototype.forEach.call(document.querySelectorAll("[data-license-filter]"), function (btn) {
      btn.addEventListener("click", function () {
        licensingStatus = btn.getAttribute("data-license-filter");
        Array.prototype.forEach.call(document.querySelectorAll("[data-license-filter]"), function (b) {
          b.classList.toggle("active", b === btn);
        });
        renderStateGrid();
      });
    });
  }

  function renderStateGrid() {
    var grid = document.getElementById("stateGrid");
    if (!grid) return;
    var q = licensingQuery.trim().toLowerCase();
    var items = (LICENSING.states || []).filter(function (s) {
      if (licensingStatus !== "all" && s.status !== licensingStatus) return false;
      if (!q) return true;
      return (s.name + " " + s.code + " " + (s.agency || "") + " " + (s.summary || "")).toLowerCase().indexOf(q) !== -1;
    });

    var countEl = document.getElementById("licenseCount");
    if (countEl) countEl.textContent = items.length + (items.length === 1 ? " jurisdiction shown" : " jurisdictions shown");

    if (!items.length) {
      grid.innerHTML = '<p class="glossary-empty">No jurisdictions match that search.</p>';
      return;
    }

    grid.innerHTML = items.map(function (s) {
      var meta = STATUS_META[s.status] || STATUS_META.state;
      var html = '<article class="state-card" id="state-' + esc(s.code) + '">';
      html += '<div class="sc-head"><span class="state-abbr">' + esc(s.code) + "</span><h3>" + esc(s.name) + '</h3><span class="status-badge ' + meta.cls + '">' + esc(s.statusLabel || meta.label) + "</span></div>";
      html += '<p class="sc-agency">' + esc(s.agency || "") + "</p>";
      html += '<p class="sc-summary">' + esc(s.summary || "") + "</p>";
      html += '<div class="sc-foot">';
      if (s.site) html += '<a class="sc-link" href="' + esc(s.site) + '" target="_blank" rel="noopener noreferrer">Official source ↗</a>';
      html += '<span class="verify-badge ' + (s.confidence === "high" ? "high" : "directory") + '">' + (s.confidence === "high" ? "Cross-checked" : "Confirm with agency") + "</span>";
      html += "</div></article>";
      return html;
    }).join("");
  }

  /* ---------------- final assessment ---------------- */

  function allQuizQuestions() {
    var pool = [];
    LESSONS.forEach(function (ref) {
      (ref.lesson.quiz || []).forEach(function (q) {
        pool.push({
          moduleId: ref.module.id,
          lessonId: ref.lesson.id,
          moduleTitle: ref.module.title,
          lessonTitle: ref.lesson.title,
          q: q.q,
          options: q.options,
          answer: q.answer,
          explain: q.explain
        });
      });
    });
    return pool;
  }

  function renderExam() {
    var pool = allQuizQuestions();
    var html = '<div class="view">';
    html += crumbs([{ label: "Dashboard", href: "#/" }, { label: "Final Assessment" }]);
    html += "<h1>Final Assessment</h1>";

    if (examRun && examRun.submitted) {
      return renderExamResults();
    }

    if (examRun) {
      html += '<div class="exam-progress-note"><span class="chip accent">' + examRun.questions.length + " questions · in progress</span></div>";
      html += '<p class="muted">Answer all questions and submit when ready. You will see the correct answers and explanations afterward.</p>';
      html += '<form id="examForm" novalidate>';
      examRun.questions.forEach(function (q, qi) {
        html += '<fieldset class="quiz-q" data-q="' + qi + '">';
        html += '<legend><span class="q-num">Q' + (qi + 1) + "</span>" + q.q + "</legend>";
        html += '<div class="quiz-options">';
        q.options.forEach(function (opt, oi) {
          html += '<label class="quiz-option"><input type="radio" name="eq' + qi + '" value="' + oi + '" /><span>' + opt + "</span></label>";
        });
        html += "</div></fieldset>";
      });
      html += '<div class="quiz-actions"><button class="btn btn-primary" type="submit">Submit assessment</button><button class="btn btn-ghost" type="button" data-action="abandon-exam">Abandon</button></div>';
      html += "</form>";
      html += "</div>";
      main.innerHTML = html;
      document.title = "Final Assessment · PI Academy";
      return;
    }

    html += '<div class="exam-banner"><span class="eb-ico">◎</span><div><h2>Practice assessment</h2><p>' + Math.min(30, pool.length) + " questions drawn at random from the full curriculum. A score of 80% or better is a good sign you are ready to review weak modules.</p></div></div>";

    html += '<div class="panel-grid">';
    html += '<div class="panel"><h3>What it is</h3><p class="small muted">A closed-book practice test built from every lesson quiz in the academy (' + pool.length + ' questions available). Each attempt samples ' + Math.min(30, pool.length) + ' at random, so retakes cover different material.</p></div>';
    html += '<div class="panel"><h3>What it isn\'t</h3><p class="small muted">It is not a licensing exam or certification. State licensing exams test jurisdiction-specific statutes and rules; check your licensing authority for official requirements.</p></div>';
    html += '<div class="panel"><h3>Previous attempt</h3><p class="small muted">' + (state.exam ? "Last score: <strong>" + state.exam.pct + "%</strong> (" + state.exam.score + "/" + state.exam.total + ")." : "You haven't completed an assessment yet.") + "</p></div>";
    html += "</div>";

    html += '<div class="hero-actions" style="margin-top:26px"><button class="btn btn-primary" data-action="start-exam">' + (state.exam ? "Start new attempt" : "Start assessment") + "</button></div>";
    html += "</div>";
    main.innerHTML = html;
    document.title = "Final Assessment · PI Academy";
  }

  function startExam() {
    var pool = allQuizQuestions();
    var n = Math.min(30, pool.length);
    examRun = { questions: shuffle(pool).slice(0, n), submitted: false, marks: [] };
    renderExam();
    window.scrollTo(0, 0);
  }

  function gradeExam(form) {
    if (!examRun) return;
    var marks = [];
    var score = 0;
    var unanswered = 0;

    examRun.questions.forEach(function (q, qi) {
      var sel = form.querySelector('input[name="eq' + qi + '"]:checked');
      var mark = sel ? parseInt(sel.value, 10) : -1;
      if (mark === -1) unanswered += 1;
      marks.push(mark);
      if (mark === q.answer) score += 1;
    });

    examRun.submitted = true;
    examRun.marks = marks;
    examRun.score = score;

    var pctScore = Math.round((score / examRun.questions.length) * 100);
    if (!state.exam || pctScore >= state.exam.pct) {
      state.exam = { score: score, total: examRun.questions.length, pct: pctScore, at: new Date().toISOString() };
    }
    saveState();
    if (unanswered) showToast(unanswered + " question(s) left unanswered");
    renderExamResults();
    window.scrollTo(0, 0);
  }

  function renderExamResults() {
    var qs = examRun.questions;
    var score = examRun.score;
    var pctScore = Math.round((score / qs.length) * 100);
    var html = '<div class="view">';
    html += crumbs([{ label: "Dashboard", href: "#/" }, { label: "Final Assessment" }]);
    html += "<h1>Assessment results</h1>";
    html += '<div class="exam-result"><div class="score-big">' + pctScore + '%</div><div class="score-sub">' + score + " of " + qs.length + " correct</div>";
    html += '<p class="small muted" style="margin:10px auto 0;max-width:52ch">' + (pctScore >= 80 ? "Strong result. Review any missed questions below, then revisit the related lessons to close the gaps." : "Keep going. The review below shows exactly where you missed, and the lesson links take you back to the material.") + "</p>";
    html += '<div class="hero-actions" style="justify-content:center;margin-top:18px"><button class="btn btn-primary" data-action="start-exam">Try another attempt</button><a class="btn btn-ghost" href="#/">Back to dashboard</a></div></div>';

    html += '<div class="exam-review"><h2>Review</h2>';
    qs.forEach(function (q, qi) {
      var mark = examRun.marks[qi];
      var ok = mark === q.answer;
      html += '<div class="exam-review-item ' + (ok ? "ok" : "no") + '">';
      html += '<div class="er-q">' + (qi + 1) + ". " + q.q + "</div>";
      html += '<div class="er-line"><strong>Your answer:</strong> ' + (mark === -1 ? "No answer" : q.options[mark]) + "</div>";
      if (!ok) html += '<div class="er-line"><strong>Correct answer:</strong> ' + q.options[q.answer] + "</div>";
      if (q.explain) html += '<div class="er-exp">' + q.explain + "</div>";
      html += '<div class="er-line" style="margin-top:8px"><a href="#/lesson/' + encodeURIComponent(q.moduleId) + "/" + encodeURIComponent(q.lessonId) + '">Review: ' + esc(q.lessonTitle) + " →</a></div>";
      html += "</div>";
    });
    html += "</div></div>";
    main.innerHTML = html;
    document.title = "Assessment Results · PI Academy";
  }

  /* ---------------- events ---------------- */

  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-action]");
    if (!btn) return;
    var action = btn.getAttribute("data-action");

    if (action === "toggle-complete") {
      var k = key(btn.getAttribute("data-mid"), btn.getAttribute("data-lid"));
      if (state.completed.has(k)) state.completed.delete(k);
      else state.completed.add(k);
      saveState();
      navigate();
      showToast(state.completed.has(k) ? "Lesson marked complete" : "Lesson marked incomplete");
    } else if (action === "reset-quiz") {
      var qk = btn.getAttribute("data-key");
      delete state.quizzes[qk];
      saveState();
      navigate();
    } else if (action === "print-lesson") {
      window.print();
    } else if (action === "reset-progress") {
      if (window.confirm("Reset all progress and quiz scores on this device? This cannot be undone.")) {
        state.completed = new Set();
        state.quizzes = {};
        state.exam = null;
        state.lastLesson = null;
        examRun = null;
        saveState();
        navigate();
        showToast("Progress reset");
      }
    } else if (action === "copy-resource") {
      var r = getResource(btn.getAttribute("data-id"));
      if (r) copyText(r.body);
    } else if (action === "download-resource") {
      var rd = getResource(btn.getAttribute("data-id"));
      if (rd) downloadText(rd.id + ".txt", rd.body);
    } else if (action === "start-exam") {
      startExam();
    } else if (action === "abandon-exam") {
      examRun = null;
      renderExam();
    }
  });

  document.addEventListener("submit", function (e) {
    if (e.target.id === "quizForm") {
      e.preventDefault();
      gradeQuiz(e.target);
    } else if (e.target.id === "examForm") {
      e.preventDefault();
      gradeExam(e.target);
    }
  });

  searchInput.addEventListener("input", renderSidebar);
  searchInput.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      searchInput.value = "";
      renderSidebar();
      searchInput.blur();
    }
  });

  menuBtn.addEventListener("click", function () {
    var open = sidebar.classList.toggle("open");
    overlay.hidden = !open;
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
  });

  overlay.addEventListener("click", closeSidebar);

  themeBtn.addEventListener("click", function () {
    var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem(THEME_KEY, next); } catch (e) {}
  });

  document.addEventListener("keydown", function (e) {
    var tag = (e.target.tagName || "").toLowerCase();
    if (e.key === "/" && tag !== "input" && tag !== "textarea") {
      e.preventDefault();
      searchInput.focus();
    }
  });

  window.addEventListener("hashchange", navigate);

  /* ---------------- boot ---------------- */

  loadState();
  try {
    var savedTheme = localStorage.getItem(THEME_KEY);
    if (savedTheme) document.documentElement.setAttribute("data-theme", savedTheme);
  } catch (e) {}
  navigate();
})();
