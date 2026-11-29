/* ============================================================
   KVM Link admin dashboard.
   Everything a visitor typed on the public site is rendered with
   textContent (never innerHTML), so a malicious message can't run code here.
   ============================================================ */
(function () {
  "use strict";

  var cfg = window.KVM_ADMIN_CONFIG || {};
  var configured = cfg.supabaseUrl && cfg.supabaseUrl.indexOf("YOUR-") === -1 &&
                   cfg.supabaseAnonKey && cfg.supabaseAnonKey.indexOf("YOUR-") === -1;

  /* ---------- Translations ---------- */
  var D = {
    en: {
      "brand.admin": "admin",
      "a11y.lang": "Language",
      "auth.title": "Owner sign in",
      "auth.sub": "This page is for the site owner only.",
      "auth.email": "Email",
      "auth.password": "Password",
      "auth.signin": "Sign in",
      "auth.signingin": "Signing in...",
      "auth.signout": "Sign out",
      "auth.err.empty": "Enter your email and password.",
      "auth.err.bad": "Wrong email or password.",
      "auth.err.config": "Add your Supabase URL and anon key to admin-config.js first.",
      "tabs.label": "Dashboard sections",
      "tabs.overview": "Overview",
      "tabs.complaints": "Complaints",
      "tabs.suggestions": "Suggestions",

      "ov.title": "Overview",
      "ov.refresh": "Refresh",
      "ov.site": "Website",
      "ov.complaints": "Complaints",
      "ov.visits": "Visits",
      "ov.downloads": "Downloads",
      "ov.chart": "Last 14 days",
      "ov.visitsTotal": "Total visits",
      "ov.winDl": "Windows downloads (setup.exe)",
      "ov.andDl": "Android downloads (app.apk)",
      "ov.cTotal": "Total complaints",
      "ov.cPending": "Pending",
      "ov.cViewed": "Viewed",
      "ov.cResolved": "Resolved",
      "ov.sTotal": "Total suggestions",

      "co.search": "Search ticket, name, Discord or email",
      "co.status": "Filter by status",
      "co.platform": "Filter by app",
      "f.status.all": "All statuses",
      "f.platform.all": "All apps",
      "st.pending": "Pending",
      "st.viewed": "Viewed",
      "st.resolved": "Resolved",
      "pf.windows": "Windows",
      "pf.android": "Android",
      "co.empty": "No complaints match.",
      "co.emptyAll": "No complaints yet.",
      "co.message": "Problem description",
      "co.contact": "Contact",
      "co.noContact": "No contact details left",
      "co.copyEmail": "Copy email",
      "co.copyDiscord": "Copy Discord",
      "co.setStatus": "Status",
      "co.setReply": "Reply sent via",
      "co.note": "Public note",
      "co.noteHint": "The person sees this when they track their ticket. Don't put private info here.",
      "co.save": "Save changes",
      "co.saving": "Saving...",
      "co.saved": "Saved",
      "rc.none": "None",
      "rc.email": "Email",
      "rc.discord": "Discord",
      "rc.both": "Both",

      "su.empty": "No suggestions yet.",
      "su.markReviewed": "Mark as reviewed",
      "su.reviewed": "Reviewed",
      "su.delete": "Delete",
      "su.confirm": "Delete this suggestion for good?",
      "su.deleted": "Deleted",

      "err.load": "Couldn't load data. Check your connection and that schema.sql has been run, then refresh.",
      "err.save": "That didn't save. Try again.",
      "toast.copied": "Copied",
      "toast.copyFail": "Couldn't copy.",

      "issue.usb": "USB connection / device not detected",
      "issue.wifi": "Wi-Fi pairing or IP and port error",
      "issue.mouse": "Mouse lag or screen-edge switching",
      "issue.keyboard": "Keyboard layout or shortcut",
      "issue.clipboard": "Clipboard sync",
      "issue.launcher": "Launcher permissions / accessibility",
      "issue.other": "Other",
    },
    ar: {
      "brand.admin": "الإدارة",
      "a11y.lang": "اللغة",
      "auth.title": "دخول المالك",
      "auth.sub": "الصفحة دي لصاحب الموقع بس.",
      "auth.email": "الإيميل",
      "auth.password": "كلمة المرور",
      "auth.signin": "تسجيل الدخول",
      "auth.signingin": "جاري الدخول...",
      "auth.signout": "تسجيل الخروج",
      "auth.err.empty": "اكتب الإيميل وكلمة المرور.",
      "auth.err.bad": "الإيميل أو كلمة المرور غلط.",
      "auth.err.config": "ضيف رابط Supabase والـ anon key في admin-config.js الأول.",
      "tabs.label": "أقسام لوحة التحكم",
      "tabs.overview": "نظرة عامة",
      "tabs.complaints": "الشكاوى",
      "tabs.suggestions": "الاقتراحات",

      "ov.title": "نظرة عامة",
      "ov.refresh": "تحديث",
      "ov.site": "الموقع",
      "ov.complaints": "الشكاوى",
      "ov.visits": "الزيارات",
      "ov.downloads": "التحميلات",
      "ov.chart": "آخر 14 يوم",
      "ov.visitsTotal": "إجمالي الزيارات",
      "ov.winDl": "تحميلات الويندوز (setup.exe)",
      "ov.andDl": "تحميلات الأندرويد (app.apk)",
      "ov.cTotal": "إجمالي الشكاوى",
      "ov.cPending": "معلقة",
      "ov.cViewed": "تمت مشاهدتها",
      "ov.cResolved": "تم حلها",
      "ov.sTotal": "إجمالي الاقتراحات",

      "co.search": "ابحث برقم التذكرة أو الاسم أو الديسكورد أو الإيميل",
      "co.status": "فلتر بالحالة",
      "co.platform": "فلتر بالتطبيق",
      "f.status.all": "كل الحالات",
      "f.platform.all": "كل التطبيقات",
      "st.pending": "معلقة",
      "st.viewed": "تمت مشاهدتها",
      "st.resolved": "تم حلها",
      "pf.windows": "ويندوز",
      "pf.android": "أندرويد",
      "co.empty": "مفيش شكاوى مطابقة.",
      "co.emptyAll": "مفيش شكاوى لحد دلوقتي.",
      "co.message": "وصف المشكلة",
      "co.contact": "التواصل",
      "co.noContact": "ما سابش بيانات تواصل",
      "co.copyEmail": "انسخ الإيميل",
      "co.copyDiscord": "انسخ الديسكورد",
      "co.setStatus": "الحالة",
      "co.setReply": "تم الرد عبر",
      "co.note": "ملاحظة ظاهرة للمستخدم",
      "co.noteHint": "صاحب الشكوى بيشوفها لما يتتبع تذكرته. ماتكتبش فيها معلومات خاصة.",
      "co.save": "احفظ التغييرات",
      "co.saving": "جاري الحفظ...",
      "co.saved": "تم الحفظ",
      "rc.none": "لا أحد",
      "rc.email": "الإيميل",
      "rc.discord": "الديسكورد",
      "rc.both": "الاتنين",

      "su.empty": "مفيش اقتراحات لحد دلوقتي.",
      "su.markReviewed": "علّم إنه اتراجع",
      "su.reviewed": "تمت المراجعة",
      "su.delete": "حذف",
      "su.confirm": "تحذف الاقتراح ده نهائيًا؟",
      "su.deleted": "تم الحذف",

      "err.load": "ماقدرناش نحمّل البيانات. اتأكد من النت ومن إنك شغّلت schema.sql، وبعدين حدّث الصفحة.",
      "err.save": "ماتحفظش. جرّب تاني.",
      "toast.copied": "تم النسخ",
      "toast.copyFail": "ماقدرناش ننسخ.",

      "issue.usb": "مشكلة الاتصال السلكي USB / عدم التعرف على الهاتف",
      "issue.wifi": "فشل الربط اللاسلكي Wi-Fi أو مشكلة في IP والمنفذ",
      "issue.mouse": "تأخر الماوس أو الانتقال من حافة الشاشة",
      "issue.keyboard": "تخطيط الكيبورد أو الاختصارات",
      "issue.clipboard": "مزامنة الحافظة",
      "issue.launcher": "أذونات اللانشر / تسهيل الاستخدام",
      "issue.other": "أخرى",
    },
  };

  var LANG_KEY = "kvm_admin_lang";
  var lang = "en";
  function t(k) { return (D[lang] && D[lang][k]) || D.en[k] || k; }

  function applyI18n() {
    document.querySelectorAll("[data-i18n]").forEach(function (el) { el.textContent = t(el.getAttribute("data-i18n")); });
    document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) { el.setAttribute("placeholder", t(el.getAttribute("data-i18n-placeholder"))); });
    document.querySelectorAll("[data-i18n-aria]").forEach(function (el) { el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria"))); });
    document.title = "KVM Link " + t("brand.admin");
  }

  function setLang(l, silent) {
    lang = l === "ar" ? "ar" : "en";
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    try { localStorage.setItem(LANG_KEY, lang); } catch (e) {}
    document.querySelectorAll("[data-lang-btn]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-lang-btn") === lang));
    });
    applyI18n();
    if (!silent && state.loaded) renderAll();
  }

  /* ---------- Small helpers ---------- */
  function $(s, r) { return (r || document).querySelector(s); }

  // h("div", {class: "x", text: "hi"}, child, child)  -- safe: text goes through textContent
  function h(tag, props) {
    var el = document.createElement(tag);
    props = props || {};
    Object.keys(props).forEach(function (k) {
      var v = props[k];
      if (v == null || v === false) return;
      if (k === "text") el.textContent = v;
      else if (k === "class") el.className = v;
      else if (k.indexOf("on") === 0) el.addEventListener(k.slice(2), v);
      else if (k === "value") el.value = v;
      else el.setAttribute(k, v === true ? "" : v);
    });
    for (var i = 2; i < arguments.length; i++) {
      var c = arguments[i];
      if (c == null || c === false) continue;
      el.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    }
    return el;
  }

  var toastTimer;
  function toast(msg, bad) {
    var el = $("#toast");
    el.textContent = msg;
    el.classList.toggle("bad", !!bad);
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.classList.remove("show"); }, 1900);
  }

  function copy(text) {
    var done = function () { toast(t("toast.copied")); };
    var fail = function () { toast(t("toast.copyFail"), true); };
    if (navigator.clipboard && window.isSecureContext) { navigator.clipboard.writeText(text).then(done, fail); return; }
    var ta = h("textarea", { readonly: true, style: "position:fixed;opacity:0" });
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand("copy") ? done() : fail(); } catch (e) { fail(); }
    document.body.removeChild(ta);
  }

  function fmtDate(iso) {
    try {
      return new Date(iso).toLocaleString(lang === "ar" ? "ar-EG" : "en-GB", { year: "numeric", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });
    } catch (e) { return iso; }
  }

  /* ---------- State + Supabase ---------- */
  var state = { loaded: false, subs: [], counts: {}, daily: [], open: {}, tab: "overview" };
  var sb = null;
  if (configured && window.supabase && window.supabase.createClient) {
    sb = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false },
    });
  }

  function show(view) {
    $("#loginView").hidden = view !== "login";
    $("#appView").hidden = view !== "app";
    $("#signOut").hidden = view !== "app";
  }

  /* ---------- Auth ---------- */
  function initAuth() {
    if (!sb) {
      show("login");
      $("#loginErr").textContent = t("auth.err.config");
      return;
    }
    sb.auth.getSession().then(function (res) { route(res.data && res.data.session); });
    sb.auth.onAuthStateChange(function (evt, session) {
      if (evt === "SIGNED_OUT") { state.loaded = false; show("login"); }
      else if (evt === "SIGNED_IN") route(session);
    });

    $("#loginForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var email = $("#email").value.trim();
      var pass = $("#password").value;
      var err = $("#loginErr");
      err.textContent = "";
      if (!email || !pass) { err.textContent = t("auth.err.empty"); return; }
      var btn = $("#loginBtn");
      btn.disabled = true;
      btn.textContent = t("auth.signingin");
      sb.auth.signInWithPassword({ email: email, password: pass }).then(function (res) {
        btn.disabled = false;
        btn.textContent = t("auth.signin");
        if (res.error) { err.textContent = t("auth.err.bad"); return; }
        $("#password").value = "";
      });
    });

    $("#signOut").addEventListener("click", function () { sb.auth.signOut(); });
  }

  var routing = false;
  function route(session) {
    if (!session) { show("login"); return; }
    show("app");
    if (routing || state.loaded) return; // token refreshes also fire SIGNED_IN; don't reload every time
    routing = true;
    loadAll().then(function () { routing = false; });
  }

  /* ---------- Data ---------- */
  function countOf(type) {
    return sb.from("analytics_events").select("*", { count: "exact", head: true }).eq("event_type", type)
      .then(function (r) { if (r.error) throw r.error; return r.count || 0; });
  }

  function loadAll() {
    $("#loadErr").textContent = "";
    return Promise.all([
      sb.from("submissions").select("*").order("created_at", { ascending: false }).limit(2000),
      countOf("visit"),
      countOf("download_windows"),
      countOf("download_android"),
      sb.rpc("admin_daily", { p_days: 14 }),
    ]).then(function (r) {
      if (r[0].error) throw r[0].error;
      if (r[4].error) throw r[4].error;
      state.subs = r[0].data || [];
      state.counts = { visit: r[1], windows: r[2], android: r[3] };
      state.daily = r[4].data || [];
      state.loaded = true;
      renderAll();
    }).catch(function () {
      $("#loadErr").textContent = t("err.load");
    });
  }

  function complaints() { return state.subs.filter(function (s) { return s.type === "complaint"; }); }
  function suggestions() { return state.subs.filter(function (s) { return s.type === "suggestion"; }); }

  /* ---------- Render: overview ---------- */
  function statCard(label, value, cls) {
    return h("div", { class: "stat " + (cls || "") }, h("div", { class: "n", text: String(value) }), h("div", { class: "l", text: label }));
  }

  function renderStats() {
    var c = complaints();
    var by = function (s) { return c.filter(function (x) { return x.status === s; }).length; };
    var box = $("#stats");
    box.textContent = "";
    box.appendChild(h("div", { class: "stat-group" },
      h("h2", { text: t("ov.site") }),
      h("div", { class: "stats" },
        statCard(t("ov.visitsTotal"), state.counts.visit),
        statCard(t("ov.winDl"), state.counts.windows),
        statCard(t("ov.andDl"), state.counts.android))));
    box.appendChild(h("div", { class: "stat-group" },
      h("h2", { text: t("ov.complaints") }),
      h("div", { class: "stats" },
        statCard(t("ov.cTotal"), c.length),
        statCard(t("ov.cPending"), by("pending"), "pending"),
        statCard(t("ov.cViewed"), by("viewed"), "viewed"),
        statCard(t("ov.cResolved"), by("resolved"), "resolved"),
        statCard(t("ov.sTotal"), suggestions().length))));

    $("#countComplaints").textContent = String(by("pending"));
    $("#countSuggestions").textContent = String(suggestions().filter(function (s) { return s.status === "pending"; }).length);
  }

  var NS = "http://www.w3.org/2000/svg";
  function svg(tag, attrs, text) {
    var el = document.createElementNS(NS, tag);
    Object.keys(attrs || {}).forEach(function (k) { el.setAttribute(k, attrs[k]); });
    if (text != null) el.textContent = text;
    return el;
  }

  function renderChart() {
    var host = $("#chart");
    host.textContent = "";
    var data = state.daily.map(function (d) { return { day: String(d.day), v: Number(d.visits), d: Number(d.downloads) }; });
    if (!data.length) return;

    var W = 720, H = 250, L = 38, R = 12, T = 14, B = 28;
    var max = Math.max.apply(null, data.map(function (x) { return Math.max(x.v, x.d); }).concat([4]));
    var step = Math.ceil(max / 4);
    max = step * 4;
    var X = function (i) { return L + (i * (W - L - R)) / Math.max(data.length - 1, 1); };
    var Y = function (v) { return T + (1 - v / max) * (H - T - B); };

    var s = svg("svg", { viewBox: "0 0 " + W + " " + H, role: "img", "aria-label": t("ov.chart") + ": " + t("ov.visits") + ", " + t("ov.downloads") });

    for (var g = 0; g <= 4; g++) {
      var val = g * step, y = Y(val);
      s.appendChild(svg("line", { x1: L, x2: W - R, y1: y, y2: y, stroke: "rgba(143,176,255,0.12)", "stroke-width": 1 }));
      s.appendChild(svg("text", { x: L - 8, y: y + 4, "text-anchor": "end" }, String(val)));
    }
    data.forEach(function (p, i) {
      if (i % 2 === 0 || i === data.length - 1) {
        s.appendChild(svg("text", { x: X(i), y: H - 8, "text-anchor": "middle" }, p.day.slice(5)));
      }
    });

    function line(key, color) {
      var d = data.map(function (p, i) { return (i ? "L" : "M") + X(i).toFixed(1) + " " + Y(p[key]).toFixed(1); }).join(" ");
      s.appendChild(svg("path", { d: d, fill: "none", stroke: color, "stroke-width": 2.2, "stroke-linejoin": "round", "stroke-linecap": "round" }));
      data.forEach(function (p, i) {
        var c = svg("circle", { cx: X(i), cy: Y(p[key]), r: 3.6, fill: "#181C26", stroke: color, "stroke-width": 2 });
        c.appendChild(svg("title", {}, p.day + ": " + p[key] + " " + (key === "v" ? t("ov.visits") : t("ov.downloads"))));
        s.appendChild(c);
      });
    }
    line("v", "#8FB0FF");
    line("d", "#34D399");
    host.appendChild(s);
  }

  /* ---------- Render: complaints ---------- */
  function filteredComplaints() {
    var q = $("#fSearch").value.trim().toLowerCase();
    var st = $("#fStatus").value;
    var pf = $("#fPlatform").value;
    return complaints().filter(function (c) {
      if (st !== "all" && c.status !== st) return false;
      if (pf !== "all" && c.platform !== pf) return false;
      if (!q) return true;
      return [c.ticket_id, c.name, c.discord_username, c.email].some(function (f) { return f && String(f).toLowerCase().indexOf(q) !== -1; });
    });
  }

  function selectEl(options, current, labelFn) {
    var sel = h("select", { class: "select" });
    options.forEach(function (o) {
      var op = h("option", { value: o, text: labelFn(o) });
      if (o === current) op.selected = true;
      sel.appendChild(op);
    });
    return sel;
  }

  function complaintItem(c) {
    var statusSel = selectEl(["pending", "viewed", "resolved"], c.status, function (v) { return t("st." + v); });
    var replySel = selectEl(["none", "email", "discord", "both"], c.reply_channel, function (v) { return t("rc." + v); });
    var note = h("textarea", { class: "textarea", maxlength: "1000", id: "note-" + c.id });
    note.value = c.admin_note || "";
    var saveBtn = h("button", { type: "button", class: "btn btn-primary btn-sm", text: t("co.save") });

    saveBtn.addEventListener("click", function () {
      saveBtn.disabled = true;
      saveBtn.textContent = t("co.saving");
      var patch = { status: statusSel.value, reply_channel: replySel.value, admin_note: note.value.trim() || null };
      sb.from("submissions").update(patch).eq("id", c.id).select().then(function (res) {
        saveBtn.disabled = false;
        saveBtn.textContent = t("co.save");
        if (res.error || !res.data || !res.data.length) { toast(t("err.save"), true); return; }
        Object.assign(c, res.data[0]);
        toast(t("co.saved"));
        renderStats();
        renderComplaints();
      });
    });

    var contact = h("div", { class: "contact" });
    if (c.email) contact.appendChild(h("span", { class: "pair" }, h("span", { class: "mono", text: c.email }),
      h("button", { type: "button", class: "btn btn-ghost btn-sm", text: t("co.copyEmail"), onclick: function () { copy(c.email); } })));
    if (c.discord_username) contact.appendChild(h("span", { class: "pair" }, h("span", { class: "mono", text: c.discord_username }),
      h("button", { type: "button", class: "btn btn-ghost btn-sm", text: t("co.copyDiscord"), onclick: function () { copy(c.discord_username); } })));
    if (!c.email && !c.discord_username) contact.appendChild(h("span", { text: t("co.noContact") }));

    var issueLabel = t("issue." + c.issue_category);
    if (issueLabel === "issue." + c.issue_category) issueLabel = c.issue_category || "";

    var item = h("details", { class: "item" },
      h("summary", {},
        h("span", { class: "tid", text: c.ticket_id || "-" }),
        h("span", { class: "who" }, h("strong", { text: c.name }), h("small", { text: issueLabel })),
        h("span", { class: "meta" },
          h("span", { class: "badge plain", text: t("pf." + c.platform) }),
          h("span", { class: "badge " + c.status, text: t("st." + c.status) }),
          h("span", { class: "date", text: fmtDate(c.created_at) }))),
      h("div", { class: "item-body" },
        h("div", {}, h("div", { class: "hint", text: t("co.message") }), h("p", { class: "msg", text: c.message })),
        h("div", {}, h("div", { class: "hint", text: t("co.contact") }), contact),
        h("div", { class: "controls" },
          h("div", { class: "field" }, h("label", { text: t("co.setStatus") }), statusSel),
          h("div", { class: "field" }, h("label", { text: t("co.setReply") }), replySel),
          h("div", { class: "field full" },
            h("label", { for: "note-" + c.id }, t("co.note")),
            note,
            h("span", { class: "hint", text: t("co.noteHint") }))),
        h("div", { class: "actions" }, saveBtn)));

    if (state.open[c.id]) item.open = true;
    item.addEventListener("toggle", function () { state.open[c.id] = item.open; });
    return item;
  }

  function renderComplaints() {
    var list = $("#complaintList");
    list.textContent = "";
    var rows = filteredComplaints();
    if (!rows.length) {
      list.appendChild(h("div", { class: "empty", text: complaints().length ? t("co.empty") : t("co.emptyAll") }));
      return;
    }
    rows.forEach(function (c) { list.appendChild(complaintItem(c)); });
  }

  /* ---------- Render: suggestions ---------- */
  function renderSuggestions() {
    var list = $("#suggestionList");
    list.textContent = "";
    var rows = suggestions();
    if (!rows.length) { list.appendChild(h("div", { class: "empty", text: t("su.empty") })); return; }

    rows.forEach(function (s) {
      var reviewed = s.status !== "pending";
      var toggle = h("button", {
        type: "button",
        class: "btn btn-sm " + (reviewed ? "btn-ghost" : "btn-primary"),
        "aria-pressed": String(reviewed),
        text: reviewed ? t("su.reviewed") : t("su.markReviewed"),
        onclick: function () {
          toggle.disabled = true;
          sb.from("submissions").update({ status: reviewed ? "pending" : "viewed" }).eq("id", s.id).select().then(function (res) {
            if (res.error || !res.data || !res.data.length) { toggle.disabled = false; toast(t("err.save"), true); return; }
            Object.assign(s, res.data[0]);
            renderStats();
            renderSuggestions();
          });
        },
      });
      var del = h("button", {
        type: "button", class: "btn btn-danger btn-sm", text: t("su.delete"),
        onclick: function () {
          if (!window.confirm(t("su.confirm"))) return;
          sb.from("submissions").delete().eq("id", s.id).select().then(function (res) {
            if (res.error || !res.data || !res.data.length) { toast(t("err.save"), true); return; }
            state.subs = state.subs.filter(function (x) { return x.id !== s.id; });
            toast(t("su.deleted"));
            renderStats();
            renderSuggestions();
          });
        },
      });

      var contact = h("div", { class: "contact" });
      if (s.discord_username) contact.appendChild(h("span", { class: "pair" }, h("span", { class: "mono", text: s.discord_username }),
        h("button", { type: "button", class: "btn btn-ghost btn-sm", text: t("co.copyDiscord"), onclick: function () { copy(s.discord_username); } })));
      if (s.email) contact.appendChild(h("span", { class: "pair" }, h("span", { class: "mono", text: s.email }),
        h("button", { type: "button", class: "btn btn-ghost btn-sm", text: t("co.copyEmail"), onclick: function () { copy(s.email); } })));

      list.appendChild(h("article", { class: "sug" + (reviewed ? " reviewed" : "") },
        h("div", { class: "sug-head" },
          h("div", {}, h("div", { class: "who", text: s.name }), h("div", { class: "hint", text: fmtDate(s.created_at) })),
          h("div", { class: "actions" }, toggle, del)),
        contact.childNodes.length ? contact : null,
        h("p", { class: "msg", text: s.message })));
    });
  }

  function renderAll() {
    renderStats();
    renderChart();
    renderComplaints();
    renderSuggestions();
  }

  /* ---------- Tabs ---------- */
  function initTabs() {
    var tabs = Array.prototype.slice.call(document.querySelectorAll("[role=tab]"));
    function select(tab) {
      tabs.forEach(function (b) {
        var on = b === tab;
        b.setAttribute("aria-selected", String(on));
        b.tabIndex = on ? 0 : -1;
        document.getElementById(b.getAttribute("aria-controls")).hidden = !on;
      });
    }
    tabs.forEach(function (tab, i) {
      tab.addEventListener("click", function () { select(tab); });
      tab.addEventListener("keydown", function (e) {
        var dir = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (document.documentElement.dir === "rtl") dir = -dir;
        if (!dir) return;
        var next = tabs[(i + dir + tabs.length) % tabs.length];
        select(next);
        next.focus();
      });
    });
  }

  /* ---------- Boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    var saved = null;
    try { saved = localStorage.getItem(LANG_KEY); } catch (e) {}
    setLang(saved || ((navigator.language || "").toLowerCase().indexOf("ar") === 0 ? "ar" : "en"), true);

    document.addEventListener("click", function (e) {
      var b = e.target.closest("[data-lang-btn]");
      if (b) setLang(b.getAttribute("data-lang-btn"));
    });

    initTabs();
    ["fSearch", "fStatus", "fPlatform"].forEach(function (id) {
      $("#" + id).addEventListener("input", renderComplaints);
      $("#" + id).addEventListener("change", renderComplaints);
    });
    $("#refresh").addEventListener("click", function () { if (sb) loadAll(); });
    initAuth();
  });
})();
