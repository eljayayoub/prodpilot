/* ProdPilot — interactive demo dashboard (no backend, sample data). */
(function () {
  "use strict";

  var I18N = {
    fr: {
      "nav.overview": "Vue d'ensemble", "nav.oee": "OEE / TRS", "nav.quality": "Qualité", "nav.downtime": "Arrêts",
      "nav.bi": "Business Intelligence", "nav.reports": "Rapports", "nav.calculators": "Calculateurs", "nav.settings": "Paramètres",
      "side.pilotage": "Pilotage", "side.analyse": "Analyse", "side.compte": "Compte", "line.1": "Ligne 1", "line.2": "Ligne 2", "line.3": "Ligne 3",
      "side.trial": "Essai gratuit · 14 jours", "side.trialSub": "Démo interactive, données fictives.", "side.upgrade": "Voir les plans",
      "top.plant": "Usine de Kénitra", "top.line": "Ligne 2", "top.title": "Vue d'ensemble", "top.demo": "Démo",
      "period.7": "7 jours", "period.14": "14 jours", "period.30": "30 jours", "line.all": "Toutes les lignes",
      "page.title": "Vue d'ensemble", "page.sub": "Semaine 49 · 5 jours de production · données de démonstration",
      "page.reports": "Rapports", "page.entry": "Nouvelle saisie",
      "kpi.oee": "TRS", "kpi.target": "Cible 85 %", "kpi.vs": "vs semaine dernière",
      "kpi.avail": "Disponibilité", "kpi.targetAvail": "Cible 92 %", "kpi.perf": "Performance", "kpi.targetPerf": "Cible 90 %",
      "kpi.quality": "Qualité", "kpi.targetQuality": "Cible 97 %",
      "tab.overview": "Vue d'ensemble", "tab.oee": "OEE / TRS", "tab.quality": "Qualité", "tab.downtime": "Arrêts",
      "tab.bi": "Business Intelligence", "tab.reports": "Rapports", "tab.settings": "Paramètres",
      "chart.title": "TRS — 14 derniers jours", "chart.sub": "Ligne 2 · toutes équipes", "chart.legendOee": "TRS réel", "chart.legendTarget": "Objectif 85 %",
      "alerts.title": "Alertes", "alerts.1t": "Performance ligne 2", "alerts.1s": "−1,2 pt vs semaine dernière. Vérifier le réglage outil.",
      "alerts.2t": "TRS en hausse", "alerts.2s": "+6,2 pts en 14 jours. Stabiliser le changement de série.",
      "alerts.3t": "Saisie manquante", "alerts.3s": "Équipe de nuit du 09/12 à compléter.",
      "losses.title": "Top pertes", "loss.1": "Changement de série", "loss.2": "Panne machine", "loss.3": "Manque matière",
      "table.title": "Lignes & équipes", "table.all": "Voir tout",
      "th.line": "Ligne", "th.shift": "Équipe", "th.avail": "Dispo.", "th.perf": "Perf.", "th.quality": "Qualité", "th.status": "Statut", "th.cause": "Cause principale", "th.gap": "Écart", "th.reading": "Lecture",
      "shift.morning": "Matin", "shift.afternoon": "Après-midi", "shift.night": "Nuit",
      "status.ok": "Conforme", "status.watch": "À surveiller", "status.low": "Sous objectif", "status.progress": "En cours", "status.done": "Fait", "status.todo": "À faire",
      "oee.title": "Décomposition du TRS", "oee.target": "Objectif & écart", "oee.targetSub": "TRS 78,4 % vs cible 85 %", "oee.actions": "Actions prioritaires",
      "oee.a2": "Stock mini REF-200", "oee.a3": "Réglage outil", "cause.1": "Changement de série", "cause.2": "Panne machine", "cause.3": "Manque matière",
      "q.ftq": "FTQ", "q.ppm": "PPM", "q.scrap": "Rebut", "q.pareto": "Pareto des défauts", "q.d1": "Aspect", "q.d2": "Dimension", "q.d3": "Assemblage", "q.d4": "Matière", "q.d5": "Autre",
      "q.insights": "Lecture qualité", "q.i1t": "Aspect = 41 % des défauts", "q.i1s": "Vérifier la propreté des moules et l'éclairage du poste de contrôle.",
      "q.i2t": "FTQ en amélioration", "q.i2s": "+0,4 pt sur 14 jours. Stabiliser le réglage de la ligne 3.",
      "dt.title": "Pareto des arrêts", "dt.c1": "Panne machine", "dt.c2": "Manque matière", "dt.c3": "Changement série", "dt.c4": "Réglage outillage", "dt.c5": "Attente contrôle",
      "dt.cost": "Coût estimé", "dt.costSub": "5 jours · 20 MAD/min", "dt.actions": "Actions", "dt.a1": "SMED ligne 2", "dt.a1s": "Réduire le changement de série de 30 %.", "dt.a2": "Stock mini REF-200", "dt.a2s": "Éviter les arrêts matière de 100 min.",
      "bi.title": "Cette semaine vs semaine dernière", "bi.insights": "Insights",
      "bi.i1t": "3 causes = 79,8 % des pertes", "bi.i1s": "Panne, réglage et matière : concentrez les actions ici.",
      "bi.i2t": "Ligne 3 meilleure que ligne 2", "bi.i2s": "+5,4 pts de TRS. Analyser l'organisation des réglages.",
      "bi.i3t": "Nuit = 71,3 %", "bi.i3s": "Écart de 8 pts avec le matin. Priorité formation/réglage.",
      "bi.table": "Comparaison par équipe", "bi.r1": "Progrès régulier", "bi.r2": "Stable", "bi.r3": "À investiguer",
      "rep.oee": "TRS, disponibilité, performance, qualité, Pareto et plan d'action.", "rep.open": "Ouvrir l'exemple",
      "rep.q": "Rapport Qualité — FTQ / PPM", "rep.qSub": "Bon du premier coup, rebuts, retouches et tendance par produit.", "rep.model": "Télécharger le modèle",
      "rep.dt": "Rapport Arrêts & maintenance", "rep.dtSub": "Durées, causes, équipes et coût estimé des arrêts.", "rep.print": "Impression", "rep.printBtn": "Imprimer",
      "set.title": "Paramètres de la démo", "set.lang": "Langue", "set.currency": "Devise", "set.plant": "Usine", "set.target": "Objectif TRS (%)", "set.saved": "Paramètres enregistrés (démo).", "set.save": "Enregistrer", "set.back": "Retour au site",
      "demo.note": "Démonstration visuelle avec des données fictives. Aucun compte réel n'est créé et aucune donnée n'est envoyée."
    },
    en: {
      "nav.overview": "Overview", "nav.oee": "OEE / TRS", "nav.quality": "Quality", "nav.downtime": "Downtime",
      "nav.bi": "Business Intelligence", "nav.reports": "Reports", "nav.calculators": "Calculators", "nav.settings": "Settings",
      "side.pilotage": "Management", "side.analyse": "Analysis", "side.compte": "Account", "line.1": "Line 1", "line.2": "Line 2", "line.3": "Line 3",
      "side.trial": "Free trial · 14 days", "side.trialSub": "Interactive demo, sample data.", "side.upgrade": "See plans",
      "top.plant": "Kénitra plant", "top.line": "Line 2", "top.title": "Overview", "top.demo": "Demo",
      "period.7": "7 days", "period.14": "14 days", "period.30": "30 days", "line.all": "All lines",
      "page.title": "Overview", "page.sub": "Week 49 · 5 production days · demo data",
      "page.reports": "Reports", "page.entry": "New entry",
      "kpi.oee": "OEE", "kpi.target": "Target 85%", "kpi.vs": "vs last week",
      "kpi.avail": "Availability", "kpi.targetAvail": "Target 92%", "kpi.perf": "Performance", "kpi.targetPerf": "Target 90%",
      "kpi.quality": "Quality", "kpi.targetQuality": "Target 97%",
      "tab.overview": "Overview", "tab.oee": "OEE / TRS", "tab.quality": "Quality", "tab.downtime": "Downtime",
      "tab.bi": "Business Intelligence", "tab.reports": "Reports", "tab.settings": "Settings",
      "chart.title": "OEE — last 14 days", "chart.sub": "Line 2 · all shifts", "chart.legendOee": "Actual OEE", "chart.legendTarget": "Target 85%",
      "alerts.title": "Alerts", "alerts.1t": "Line 2 performance", "alerts.1s": "−1.2 pts vs last week. Check tool setup.",
      "alerts.2t": "OEE rising", "alerts.2s": "+6.2 pts over 14 days. Stabilise changeovers.",
      "alerts.3t": "Missing entry", "alerts.3s": "Night shift of 09/12 to complete.",
      "losses.title": "Top losses", "loss.1": "Changeover", "loss.2": "Machine breakdown", "loss.3": "Material wait",
      "table.title": "Lines & shifts", "table.all": "View all",
      "th.line": "Line", "th.shift": "Shift", "th.avail": "Avail.", "th.perf": "Perf.", "th.quality": "Quality", "th.status": "Status", "th.cause": "Main cause", "th.gap": "Gap", "th.reading": "Reading",
      "shift.morning": "Morning", "shift.afternoon": "Afternoon", "shift.night": "Night",
      "status.ok": "On target", "status.watch": "Watch", "status.low": "Below target", "status.progress": "In progress", "status.done": "Done", "status.todo": "To do",
      "oee.title": "OEE breakdown", "oee.target": "Target & gap", "oee.targetSub": "OEE 78.4% vs 85% target", "oee.actions": "Priority actions",
      "oee.a2": "Min stock REF-200", "oee.a3": "Tool setup", "cause.1": "Changeover", "cause.2": "Machine breakdown", "cause.3": "Material wait",
      "q.ftq": "FTQ", "q.ppm": "PPM", "q.scrap": "Scrap", "q.pareto": "Defect Pareto", "q.d1": "Appearance", "q.d2": "Dimension", "q.d3": "Assembly", "q.d4": "Material", "q.d5": "Other",
      "q.insights": "Quality reading", "q.i1t": "Appearance = 41% of defects", "q.i1s": "Check mould cleanliness and inspection lighting.",
      "q.i2t": "FTQ improving", "q.i2s": "+0.4 pt over 14 days. Stabilise line 3 setup.",
      "dt.title": "Downtime Pareto", "dt.c1": "Machine breakdown", "dt.c2": "Material wait", "dt.c3": "Changeover", "dt.c4": "Tool setup", "dt.c5": "Inspection wait",
      "dt.cost": "Estimated cost", "dt.costSub": "5 days · 20 MAD/min", "dt.actions": "Actions", "dt.a1": "SMED line 2", "dt.a1s": "Cut changeover time by 30%.", "dt.a2": "Min stock REF-200", "dt.a2s": "Avoid 100 min of material downtime.",
      "bi.title": "This week vs last week", "bi.insights": "Insights",
      "bi.i1t": "3 causes = 79.8% of losses", "bi.i1s": "Breakdown, setup and material: focus actions here.",
      "bi.i2t": "Line 3 beats line 2", "bi.i2s": "+5.4 OEE pts. Analyse setup organisation.",
      "bi.i3t": "Night = 71.3%", "bi.i3s": "8 pts below morning. Training/setup priority.",
      "bi.table": "Shift comparison", "bi.r1": "Steady progress", "bi.r2": "Stable", "bi.r3": "Investigate",
      "rep.oee": "OEE, availability, performance, quality, Pareto and action plan.", "rep.open": "Open sample",
      "rep.q": "Quality report — FTQ / PPM", "rep.qSub": "First-time quality, scrap, rework and trend by product.", "rep.model": "Download template",
      "rep.dt": "Downtime & maintenance report", "rep.dtSub": "Duration, causes, shifts and estimated downtime cost.", "rep.print": "Print", "rep.printBtn": "Print",
      "set.title": "Demo settings", "set.lang": "Language", "set.currency": "Currency", "set.plant": "Plant", "set.target": "OEE target (%)", "set.saved": "Settings saved (demo).", "set.save": "Save", "set.back": "Back to site",
      "demo.note": "Visual demonstration with sample data. No real account is created and no data is sent."
    },
    ar: {
      "nav.overview": "نظرة عامة", "nav.oee": "OEE / TRS", "nav.quality": "الجودة", "nav.downtime": "التوقفات",
      "nav.bi": "التحليل الذكي", "nav.reports": "التقارير", "nav.calculators": "الحاسبات", "nav.settings": "الإعدادات",
      "side.pilotage": "القيادة", "side.analyse": "التحليل", "side.compte": "الحساب", "line.1": "الخط 1", "line.2": "الخط 2", "line.3": "الخط 3",
      "side.trial": "تجربة مجانية · 14 يومًا", "side.trialSub": "عرض تفاعلي ببيانات افتراضية.", "side.upgrade": "شاهد الخطط",
      "top.plant": "مصنع القنيطرة", "top.line": "الخط 2", "top.title": "نظرة عامة", "top.demo": "عرض",
      "period.7": "7 أيام", "period.14": "14 يومًا", "period.30": "30 يومًا", "line.all": "كل الخطوط",
      "page.title": "نظرة عامة", "page.sub": "الأسبوع 49 · 5 أيام إنتاج · بيانات تجريبية",
      "page.reports": "التقارير", "page.entry": "إدخال جديد",
      "kpi.oee": "TRS", "kpi.target": "الهدف 85 %", "kpi.vs": "مقارنة بالأسبوع الماضي",
      "kpi.avail": "الإتاحة", "kpi.targetAvail": "الهدف 92 %", "kpi.perf": "الأداء", "kpi.targetPerf": "الهدف 90 %",
      "kpi.quality": "الجودة", "kpi.targetQuality": "الهدف 97 %",
      "tab.overview": "نظرة عامة", "tab.oee": "OEE / TRS", "tab.quality": "الجودة", "tab.downtime": "التوقفات",
      "tab.bi": "التحليل الذكي", "tab.reports": "التقارير", "tab.settings": "الإعدادات",
      "chart.title": "TRS — آخر 14 يومًا", "chart.sub": "الخط 2 · كل الورديات", "chart.legendOee": "TRS الفعلي", "chart.legendTarget": "الهدف 85 %",
      "alerts.title": "التنبيهات", "alerts.1t": "أداء الخط 2", "alerts.1s": "−1,2 نقطة مقارنة بالأسبوع الماضي. تحقق من ضبط الأداة.",
      "alerts.2t": "TRS في ارتفاع", "alerts.2s": "+6,2 نقطة خلال 14 يومًا. ثبّت تغيير المقاس.",
      "alerts.3t": "إدخال ناقص", "alerts.3s": "وردية ليل 09/12 بحاجة إلى إكمال.",
      "losses.title": "أكبر الخسائر", "loss.1": "تغيير المقاس", "loss.2": "عطل الآلة", "loss.3": "انتظار المواد",
      "table.title": "الخطوط والورديات", "table.all": "عرض الكل",
      "th.line": "الخط", "th.shift": "الوردية", "th.avail": "الإتاحة", "th.perf": "الأداء", "th.quality": "الجودة", "th.status": "الحالة", "th.cause": "السبب الرئيسي", "th.gap": "الفجوة", "th.reading": "القراءة",
      "shift.morning": "صباح", "shift.afternoon": "بعد الظهر", "shift.night": "ليل",
      "status.ok": "مطابق", "status.watch": "للمراقبة", "status.low": "دون الهدف", "status.progress": "قيد التنفيذ", "status.done": "تم", "status.todo": "متبقٍ",
      "oee.title": "تفكيك TRS", "oee.target": "الهدف والفجوة", "oee.targetSub": "TRS 78,4 % مقابل هدف 85 %", "oee.actions": "إجراءات أولوية",
      "oee.a2": "مخزون أدنى REF-200", "oee.a3": "ضبط الأداة", "cause.1": "تغيير المقاس", "cause.2": "عطل الآلة", "cause.3": "انتظار المواد",
      "q.ftq": "FTQ", "q.ppm": "PPM", "q.scrap": "الهدر", "q.pareto": "باريتو العيوب", "q.d1": "المظهر", "q.d2": "الأبعاد", "q.d3": "التجميع", "q.d4": "المادة", "q.d5": "أخرى",
      "q.insights": "قراءة الجودة", "q.i1t": "المظهر = 41 % من العيوب", "q.i1s": "تحقق من نظافة القوالب وإضاءة محطة الفحص.",
      "q.i2t": "FTQ في تحسن", "q.i2s": "+0,4 نقطة خلال 14 يومًا. ثبّت ضبط الخط 3.",
      "dt.title": "باريتو التوقفات", "dt.c1": "عطل الآلة", "dt.c2": "انتظار المواد", "dt.c3": "تغيير المقاس", "dt.c4": "ضبط العدة", "dt.c5": "انتظار الفحص",
      "dt.cost": "التكلفة التقديرية", "dt.costSub": "5 أيام · 20 درهم/دقيقة", "dt.actions": "الإجراءات", "dt.a1": "SMED الخط 2", "dt.a1s": "تقليل زمن تغيير المقاس بنسبة 30 %.", "dt.a2": "مخزون أدنى REF-200", "dt.a2s": "تجنب 100 دقيقة توقف بسبب المواد.",
      "bi.title": "هذا الأسبوع مقابل الأسبوع الماضي", "bi.insights": "رؤى",
      "bi.i1t": "3 أسباب = 79,8 % من الخسائر", "bi.i1s": "عطل، ضبط، مواد: ركّز الإجراءات هنا.",
      "bi.i2t": "الخط 3 أفضل من الخط 2", "bi.i2s": "+5,4 نقطة TRS. حلّل تنظيم الضبط.",
      "bi.i3t": "الليل = 71,3 %", "bi.i3s": "فارق 8 نقاط عن الصباح. أولوية التدريب/الضبط.",
      "bi.table": "مقارنة الورديات", "bi.r1": "تقدم منتظم", "bi.r2": "مستقر", "bi.r3": "يحتاج تحقيقًا",
      "rep.oee": "TRS والإتاحة والأداء والجودة وباريتو وخطة العمل.", "rep.open": "افتح النموذج",
      "rep.q": "تقرير الجودة — FTQ / PPM", "rep.qSub": "الجيد من أول مرة، الهدر، إعادة التشغيل والاتجاه حسب المنتج.", "rep.model": "حمّل النموذج",
      "rep.dt": "تقرير التوقفات والصيانة", "rep.dtSub": "المدد والأسباب والورديات وتكلفة التوقف التقديرية.", "rep.print": "طباعة", "rep.printBtn": "اطبع",
      "set.title": "إعدادات العرض", "set.lang": "اللغة", "set.currency": "العملة", "set.plant": "المصنع", "set.target": "هدف TRS (%)", "set.saved": "تم حفظ الإعدادات (عرض).", "set.save": "حفظ", "set.back": "العودة للموقع",
      "demo.note": "عرض بصري ببيانات افتراضية. لا يُنشأ حساب حقيقي ولا تُرسل أي بيانات."
    }
  };

  var lang = new URLSearchParams(location.search).get("lang") || localStorage.getItem("pp_lang") || "fr";
  if (!I18N[lang]) lang = "fr";
  var currentTab = "overview";
  var currentPeriod = 14;

  var DATA = {
    7: [72.1, 74.6, 73.2, 76.8, 75.4, 78.1, 78.4],
    14: [68.2, 70.1, 69.4, 72.8, 71.6, 74.2, 73.8, 76.1, 75.2, 77.4, 76.8, 79.1, 78.0, 78.4],
    30: [64, 65, 66, 64, 67, 68, 67, 69, 70, 69, 71, 70, 72, 73, 72, 74, 73, 75, 74, 76, 75, 77, 76, 78, 77, 79, 78, 79, 78, 78.4]
  };
  var SPARKS = {
    oee: [68, 70, 69, 73, 72, 74, 74, 76, 75, 77, 77, 79, 78, 78.4],
    avail: [88, 89, 88, 90, 90, 91, 90, 91, 91, 92, 91, 92, 91, 91.2],
    perf: [90, 89, 90, 89, 88, 89, 88, 88, 89, 88, 88, 89, 88, 88.1],
    quality: [95, 96, 95, 96, 96, 97, 96, 97, 97, 97, 96, 97, 97, 96.8]
  };

  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.from((r || document).querySelectorAll(s)); }
  function tr(key) { return (I18N[lang] && I18N[lang][key]) || I18N.fr[key] || key; }
  function fmt(v, dec) { return Number(v).toLocaleString(lang === "ar" ? "fr-FR" : lang === "en" ? "en-US" : "fr-FR", { minimumFractionDigits: dec || 0, maximumFractionDigits: dec || 0 }); }

  function applyLang(code) {
    lang = I18N[code] ? code : "fr";
    localStorage.setItem("pp_lang", lang);
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    $$("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      if (I18N[lang][key] !== undefined) el.textContent = I18N[lang][key];
    });
    $$("[data-lang-label]").forEach(function (el) { el.textContent = lang.toUpperCase(); });
    $$("[data-set-lang]").forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("data-set-lang") === lang); });
    var sel = $("[data-set-lang-select]"); if (sel) sel.value = lang;
    updateTopTitle();
    renderAll();
  }

  function updateTopTitle() {
    var label = tr("tab." + currentTab);
    var h1 = $(".app-topbar h1"); if (h1) h1.textContent = label;
    var h2 = $(".app-page-head h2"); if (h2) h2.textContent = label;
  }

  function setTab(name) {
    if (!name) return;
    currentTab = name;
    $$(".tab[data-tab]").forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-tab") === name); });
    $$("[data-panel]").forEach(function (p) { p.classList.toggle("is-active", p.getAttribute("data-panel") === name); });
    $$("[data-tab-link]").forEach(function (a) { a.classList.toggle("is-active", a.getAttribute("data-tab-link") === name); });
    updateTopTitle();
    if (name === "oee") renderOeeBars();
    if (name === "bi") renderBi();
    if (history.replaceState) history.replaceState(null, "", "#" + name);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function lineChart(el, series, opts) {
    if (!el) return;
    opts = opts || {};
    var w = 760, h = 260, padL = 38, padR = 14, padT = 16, padB = 30;
    var vals = series.reduce(function (a, s) { return a.concat(s.values); }, []);
    var min = Math.min.apply(null, vals) - 4, max = Math.max.apply(null, vals) + 4;
    if (opts.min !== undefined) min = opts.min;
    if (opts.max !== undefined) max = opts.max;
    var pw = w - padL - padR, ph = h - padT - padB;
    var x = function (i) { return padL + (series[0].values.length === 1 ? pw / 2 : pw * i / (series[0].values.length - 1)); };
    var y = function (v) { return padT + ph - (v - min) / (max - min) * ph; };
    var grid = "";
    for (var g = 0; g <= 4; g++) {
      var gv = min + (max - min) * g / 4, gy = y(gv);
      grid += '<line x1="' + padL + '" y1="' + gy.toFixed(1) + '" x2="' + (w - padR) + '" y2="' + gy.toFixed(1) + '" stroke="#EEF0F3"/>';
      grid += '<text x="' + (padL - 7) + '" y="' + (gy + 3.5).toFixed(1) + '" text-anchor="end" font-size="9" fill="#9CA3AF">' + fmt(gv, 0) + '</text>';
    }
    var body = '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="' + (opts.label || "chart") + '">' + grid;
    if (opts.target) {
      body += '<line x1="' + padL + '" y1="' + y(opts.target).toFixed(1) + '" x2="' + (w - padR) + '" y2="' + y(opts.target).toFixed(1) + '" stroke="#1F2937" stroke-opacity=".35" stroke-dasharray="5 4" stroke-width="1.2"/>';
    }
    series.forEach(function (s, si) {
      var color = s.color || (si === 0 ? "#D71920" : "#9CA3AF");
      var pts = s.values.map(function (v, i) { return [x(i), y(v)]; });
      if (s.area) {
        var grad = "areaGrad" + si + "_" + Math.random().toString(36).slice(2, 7);
        body += '<defs><linearGradient id="' + grad + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + color + '" stop-opacity=".18"/><stop offset="1" stop-color="' + color + '" stop-opacity="0"/></linearGradient></defs>';
        body += '<path d="M' + pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L") + ' L' + (w - padR) + " " + (padT + ph) + " L" + padL + " " + (padT + ph) + ' Z" fill="url(#' + grad + ')"/>';
      }
      body += '<polyline points="' + pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" ") + '" fill="none" stroke="' + color + '" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"/>';
      pts.forEach(function (p, i) {
        body += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="2.6" fill="#fff" stroke="' + color + '" stroke-width="1.6"><title>' + fmt(s.values[i], 1) + ' %</title></circle>';
      });
    });
    var labels = opts.labels || series[0].values.map(function (_, i) { return String(i + 1); });
    labels.forEach(function (lab, i) {
      if (labels.length > 14 && i % 2) return;
      body += '<text x="' + x(i).toFixed(1) + '" y="' + (h - 8) + '" text-anchor="middle" font-size="9" fill="#9CA3AF">' + lab + '</text>';
    });
    body += '<line x1="' + padL + '" y1="' + (padT + ph) + '" x2="' + (w - padR) + '" y2="' + (padT + ph) + '" stroke="#D1D5DB"/></svg>';
    el.innerHTML = body;
  }

  function spark(el, values) {
    var w = 150, h = 34, min = Math.min.apply(null, values), max = Math.max.apply(null, values);
    var pts = values.map(function (v, i) {
      return (w * i / (values.length - 1)).toFixed(1) + "," + (h - 4 - (v - min) / (max - min || 1) * (h - 8)).toFixed(1);
    }).join(" ");
    el.innerHTML = '<svg viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" aria-hidden="true"><polyline points="' + pts + '" fill="none" stroke="#D71920" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/></svg>';
  }

  function renderAll() {
    var data = DATA[currentPeriod];
    lineChart($("#trs-chart"), [{ values: data, color: "#D71920", area: true }], { target: 85, min: 60, max: 90, label: tr("chart.title") });
    $$("[data-spark]").forEach(function (el) { spark(el, SPARKS[el.getAttribute("data-spark")] || SPARKS.oee); });
    if (currentTab === "oee") renderOeeBars();
    if (currentTab === "bi") renderBi();
  }

  function renderOeeBars() {
    var el = $("#oee-bars"); if (!el) return;
    var items = [
      { label: tr("kpi.avail"), value: 91.2, color: "#D71920" },
      { label: tr("kpi.perf"), value: 88.1, color: "#1F2937" },
      { label: tr("kpi.quality"), value: 96.8, color: "#9CA3AF" }
    ];
    var w = 760, h = 220, padL = 110, padR = 50, padT = 18, rowH = 54, barH = 22;
    var body = '<svg viewBox="0 0 ' + w + ' ' + h + '" role="img" aria-label="OEE components">';
    items.forEach(function (it, i) {
      var y = padT + i * rowH;
      var bw = (w - padL - padR) * it.value / 100;
      body += '<text x="' + (padL - 10) + '" y="' + (y + 16) + '" text-anchor="end" font-size="11" fill="#5B6573">' + it.label + '</text>';
      body += '<rect x="' + padL + '" y="' + y + '" width="' + (w - padL - padR) + '" height="' + barH + '" rx="5" fill="#F1F3F5"/>';
      body += '<rect x="' + padL + '" y="' + y + '" width="' + bw.toFixed(1) + '" height="' + barH + '" rx="5" fill="' + it.color + '"/>';
      body += '<text x="' + (padL + bw + 8) + '" y="' + (y + 16) + '" font-size="11" font-weight="700" fill="#14181F">' + fmt(it.value, 1) + ' %</text>';
    });
    body += '<line x1="' + padL + '" y1="' + (padT + 3 * rowH - 14) + '" x2="' + (w - padR) + '" y2="' + (padT + 3 * rowH - 14) + '" stroke="#E5E7EB"/></svg>';
    el.innerHTML = body;
  }

  function renderBi() {
    var el = $("#bi-chart"); if (!el) return;
    lineChart(el, [
      { values: [74.8, 75.1, 72.0, 76.2, 75.0, 77.1, 78.4], color: "#D71920", area: true },
      { values: [70.1, 71.4, 69.8, 72.0, 71.2, 73.0, 74.8], color: "#9CA3AF" }
    ], { target: 85, min: 60, max: 90, labels: ["Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"], label: tr("bi.title") });
  }

  /* events */
  document.addEventListener("click", function (e) {
    var tabBtn = e.target.closest("[data-tab]");
    if (tabBtn) { e.preventDefault(); setTab(tabBtn.getAttribute("data-tab")); return; }
    var tabLink = e.target.closest("[data-tab-link], [data-tab-target]");
    if (tabLink) { e.preventDefault(); setTab(tabLink.getAttribute("data-tab-link") || tabLink.getAttribute("data-tab-target")); return; }
    var langLink = e.target.closest("[data-set-lang]");
    if (langLink) { e.preventDefault(); applyLang(langLink.getAttribute("data-set-lang")); var m = $("[data-lang-menu]"); if (m) m.classList.remove("open"); return; }
    var langBtn = e.target.closest("[data-lang-toggle]");
    if (langBtn) { var menu = $("[data-lang-menu]"); if (menu) menu.classList.toggle("open"); return; }
    var appMenu = e.target.closest("[data-app-menu]");
    if (appMenu) { var sb = $("#app-sidebar"); if (sb) sb.classList.toggle("is-open"); var ov = $("[data-overlay]"); if (ov) ov.classList.toggle("open"); return; }
    var overlay = e.target.closest("[data-overlay]");
    if (overlay) { var s = $("#app-sidebar"); if (s) s.classList.remove("is-open"); overlay.classList.remove("open"); return; }
    var pbtn = e.target.closest("[data-period-btn]");
    if (pbtn) {
      currentPeriod = parseInt(pbtn.getAttribute("data-period-btn"), 10) || 14;
      $$("[data-period-btn]").forEach(function (b) { b.classList.toggle("is-active", b === pbtn); });
      var sel = $("[data-period]"); if (sel) sel.value = String(currentPeriod);
      renderAll();
    }
  });

  var periodSelect = $("[data-period]");
  if (periodSelect) periodSelect.addEventListener("change", function () {
    currentPeriod = parseInt(this.value, 10) || 14;
    $$("[data-period-btn]").forEach(function (b) { b.classList.toggle("is-active", b.getAttribute("data-period-btn") === String(currentPeriod)); });
    renderAll();
  });
  var langSelect = $("[data-set-lang-select]");
  if (langSelect) langSelect.addEventListener("change", function () { applyLang(this.value); });

  var initial = (location.hash || "").replace("#", "");
  if (initial && $("[data-panel='" + initial + "']")) setTab(initial);
  applyLang(lang);
})();
