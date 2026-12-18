(() => {
  const html = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const langBtn = document.getElementById("lang-toggle");
  const printBtn = document.getElementById("print-btn");
  const copyBtn = document.getElementById("copy-email");
  const filterBtns = document.querySelectorAll(".filter-btn");
  const projectItems = document.querySelectorAll(".ledger-item");
  const expandBtns = document.querySelectorAll(".expand-btn");

  const translations = {
    en: {
      skip: "Skip to content",
      "topbar.location": "SÃO PAULO · BR & INTL",
      "nav.projects": "Projects",
      "nav.services": "Consulting",
      "nav.experience": "Experience",
      "nav.stack": "Stack",
      "nav.contact": "Contact",
      "controls.themeEditorial": "TERMINAL",
      "controls.themeTerminal": "EDITORIAL",
      "controls.print": "CV / PDF",
      "hero.dossier": "PROFESSIONAL DOSSIER · RENE LEON CONSULTING · RLI",
      "hero.subtitle": "B.Sc. in Accounting (Brazilian CFC Passed) · Finance BPO, FP&A, Odoo ERP & Minimalist Systems",
      "hero.bio1": "Accounting graduate (UNINOVE · CFC 2018), former Financial Supervisor, and trilingual consultant (ES/PT/EN). Working at the intersection of <strong>corporate finance rigor</strong> and <strong>minimalist software engineering, process automation, and applied AI</strong> — from raw fiscal documents to executive reporting.",
      "hero.bio2": "Currently building an independent <strong>Finance BPO &amp; FP&amp;A practice on Odoo Enterprise</strong> (planned launch January 2027), offering <strong>Google Workspace consulting for finance teams</strong>, developing CLI/TUI and web tools, and working remotely in international corporate operations.",
      "hero.ctaEmail": "Get in touch",
      "hero.ctaProjects": "View projects",
      "fig.corp": "CORPORATE PORTRAIT",
      "fig.personal": "EDITORIAL PORTRAIT",
      "meta.brandLabel": "Practice",
      "meta.baseLabel": "Location",
      "meta.baseVal": "Itapecerica da Serra, SP — Brazil",
      "meta.focusLabel": "Current Focus",
      "meta.focusVal": "Finance BPO · Odoo ERP · FP&A · AI",
      "meta.langLabel": "Languages",
      "meta.langVal": "ES (Native) · PT & EN (Fluent) · JP / DE",
      "meta.envLabel": "Environment",
      "meta.emailLabel": "Email",
      "projects.title": "Projects in Development & Portfolio",
      "projects.note": "Clear distinction between live deliverables, systems under active build, and editorial initiatives.",
      "filter.all": "All",
      "filter.finance": "Finance & ERP",
      "filter.engineering": "Engineering & AI",
      "filter.web": "Web & Education",
      "btn.details": "+ Details",
      "btn.close": "− Close",
      "detail.arch": "ARCHITECTURE & SCOPE",
      "detail.stage": "CURRENT STAGE",
      "p1.status": "STRUCTURING · 2027",
      "p1.title": "Finance BPO & FP&A Operation on Odoo Enterprise",
      "p1.summary": "Centralized multi-company financial outsourcing architecture on Odoo Enterprise, designed to operate without intrusive access to client internet banking or internal ERPs.",
      "p1.detail1": "Standardized intake of XML fiscal documents, invoices, and bank statements; chart of accounts, cost centers, and analytic accounting; CNAB 240 payment files, daily P&L (DRE) and cash-flow projections (DFC), plus weekly review meetings via Google Meet (optional tax invoicing via AvaTax).",
      "p1.detail2": "Operational simulation completed in test environment; process standardization, pricing, and commercial offer underway targeting January 2027 launch.",
      "p2.status": "IN DEVELOPMENT",
      "p2.title": "Fin CLI — Modular Terminal ERP & FP&A (CLI / TUI)",
      "p2.summary": "Terminal-first financial interface inspired by institutional terminals (Bloomberg / classic TUI), built for speed, auditability, and Brazilian fiscal workflows.",
      "p2.detail1": "A lightweight alternative to bloated web apps for day-to-day financial analysts: keyboard-driven workflows, transparent SQLite/PostgreSQL schemas, and planned direct integration with Odoo databases.",
      "p2.detail2": "Modular architecture and interface prototypes under active development on Debian Linux.",
      "p3.status": "LIVE",
      "p3.title": "Viza Pet Store — E-commerce with Finance Modules & AI",
      "p3.summary": "Online store deployed on Firebase Hosting integrating NF-e inventory intake, built-in P&L and cash-flow modules, and a Gemini-powered virtual assistant.",
      "p3.detail1": "Connects the customer storefront directly to inventory and financial visibility (NF-e stock entry, DRE, and cash flow), demonstrating end-to-end integration of commerce, back-office, and AI assistance.",
      "p3.detail2": "Deployed on Firebase Hosting; available for technical walkthrough upon request.",
      "p4.status": "IN DEVELOPMENT",
      "p4.title": "Gaia — Multi-tenant SaaS PWA for Beauty Salons",
      "p4.summary": "Multi-tenant Progressive Web App built with Material Design 3 principles for scheduling and operations of local beauty salons in Itapecerica da Serra.",
      "p4.detail1": "Focused on clean mobile usability, fast loading, and strict multi-tenant isolation for neighborhood businesses that need reliable management without software bloat.",
      "p4.detail2": "Functional design and UI/workflow implementation currently in progress.",
      "p5.status": "EDITORIAL & BOOK",
      "p5.title": "Practical Finance Department with Google Workspace (TUPI Case)",
      "p5.summary": "Technical book and structured educational series guiding finance operations from Google Sheets to Google Cloud using the fictional retail chain TUPI as an end-to-end case study.",
      "p5.detail1": "Covers a realistic maturity path for SMB finance teams: auditable spreadsheets → Apps Script automation → internal AppSheet apps → Looker Studio dashboards → BigQuery and Cloud Run analytics.",
      "p5.detail2": "Ongoing chapter drafting, working templates, and technical scripts (alongside planned Odoo Finance educational videos).",
      "p6.status": "RESEARCH & AUTOMATION",
      "p6.title": "AI Agents & Custom Skills for Financial Back-office",
      "p6.summary": "Supervised agent workflows and specialized skills for invoice extraction, minimalist financial formatting, Looker Studio table preparation, and bank reconciliation support.",
      "p6.detail1": "Controlled application of AI to repetitive ERP and controllership work — always paired with human oversight, audit trails, and tight integration with Google Workspace and a local Debian home server.",
      "p6.detail2": "Custom skills already used in daily workflows; integrated ERP agents in active prototyping.",
      "p7.status": "LIVE",
      "p7.title": "Box Breathing — Single-file Tactical Breathing Web App",
      "p7.summary": "Zero-dependency single-file web utility using native Web Audio API synthesis for tactical breathing and focus protocols.",
      "p7.detail1": "A practical expression of lean engineering: quiet interface, instant offline execution, and browser-synthesized audio cues with no external frameworks.",
      "p7.detail2": "Completed and in personal daily use.",
      "p8.status": "CREATIVE & WRITING",
      "p8.title": "Local Business Media Production & Cold War Techno-Thriller Novel",
      "p8.summary": "Creative track spanning AI-assisted branding and promotional videos for local businesses (Aji Oriental, Hórus Tec) and writing a Cold War techno-thriller set between Havana and the United States.",
      "p8.detail1": "Combines historical research and technical rigor (complete story bible and technical dossier) with practical visual communication for local businesses.",
      "p8.detail2": "Side initiatives pursued alongside core finance and ERP consulting.",
      "services.title": "Consulting & Practice",
      "services.note": "Services structured for SMBs seeking financial predictability, clear processes, and auditable technology.",
      "s1.title": "Finance BPO & FP&A",
      "s1.desc": "Structured outsourcing for accounts payable & receivable, bank reconciliation, document organization, chart of accounts, cost centers, CNAB 240 remittances, and executive P&L / cash-flow reporting — operated on a multi-company Odoo architecture with strict confidentiality.",
      "s2.title": "Google Workspace & Process Standardization",
      "s2.desc": "BPMN mapping, Lean Office practices, and end-to-end financial workflows across Google Sheets, Apps Script, AppSheet, Looker Studio, and BigQuery to eliminate manual rework and deliver reliable metrics.",
      "s3.title": "Automation, Internal Tools & Applied AI",
      "s3.desc": "Custom scripts, fiscal document automation, SQL/PostgreSQL integrations, and supervised AI workflows (Gemini, Vertex AI, MCP) to accelerate back-office operations without unnecessary software complexity.",
      "exp.title": "Experience & Education",
      "exp.note": "Chronological overview of corporate roles, independent consulting, and academic background.",
      "e1.period": "PRESENT",
      "e1.role": "Independent Consultant & Founder — Rene Leon Consulting / RLI",
      "e1.loc": "São Paulo, Brazil · Remote",
      "e1.b1": "Structuring an independent Finance BPO & FP&A operation on multi-company Odoo Enterprise (planned launch Jan 2027).",
      "e1.b2": "Consulting on process standardization (BPMN, Lean Office) and Google Workspace financial stacks for SMBs.",
      "e1.b3": "Building minimalist financial software (Fin CLI), web applications, and supervised AI automations.",
      "e2.period": "2026 · REMOTE",
      "e2.role": "Account Support Specialist — Wide Evolution Systems (WES)",
      "e2.loc": "Miami, USA (International Remote Operations)",
      "e2.b1": "Corporate account and operational user support in English (Microsoft 365, RingCentral, ticket management).",
      "e2.b2": "Ongoing support across managed IT services, business communication, and B2B digital marketing initiatives.",
      "e3.period": "2023 — 2026",
      "e3.role": "Financial Supervisor — Neon Reagentes Analíticos",
      "e3.loc": "São Paulo, Brazil · Chemical / Analytical Reagents Sector",
      "e3.b1": "Hands-on supervision and execution of full finance operations: AP/AR, bank reconciliation, cash flow, and internal controls.",
      "e3.b2": "Financial analysis, management dashboards, results interpretation, and tailored software implementation for operational workflows.",
      "e4.period": "2020 — 2022",
      "e4.role": "Director — Rene Leon Internacional (English School)",
      "e4.loc": "São Paulo, Brazil",
      "e4.b1": "Founded and directed an independent English school, overseeing financial management, commercial growth, and teaching methodology.",
      "e5.period": "2019",
      "e5.role": "International Account Support Specialist — Formula 1 Brazil",
      "e5.loc": "São Paulo, Brazil",
      "e5.b1": "Trilingual international account support and operational coordination under high-pressure, deadline-critical event conditions.",
      "e6.period": "2007 — 2017",
      "e6.role": "Earlier Career — Language Teaching, Administration & Operations",
      "e6.loc": "Cotia (Brazil) & Havana (Cuba)",
      "e6.b1": "<strong>CNA Idiomas</strong> (2016–2017, Cotia) — English Teacher.",
      "e6.b2": "<strong>Almacenes El Trebol S.A. de C.V.</strong> (2008–2014, Havana) — Administrative Assistant.",
      "e6.b3": "<strong>Irrigation and Drainage Research Institute</strong> (2007–2008, Havana) — Warehouse Manager.",
      "edu.period": "EDUCATION",
      "edu.role": "B.Sc. in Accounting — Universidade Nove de Julho (UNINOVE)",
      "edu.loc": "2015 — 2018 · Passed Brazilian Federal Accounting Council Exam (CFC, 2018)",
      "edu.b1": "Completed Bachelor's degree in Accounting (UNINOVE) and passed the Brazilian Federal Accounting Council (CFC) proficiency exam in 2018.",
      "edu.b2": "Continuous applied training in Controllership (Excel & Power BI), Odoo ERP, Google Workspace / Cloud, programming (C, Python, SQL), and applied business AI.",
      "stack.title": "Capabilities, Stack & Languages",
      "st1.key": "FINANCE & OPERATIONS",
      "st1.val": "Finance BPO · FP&A · Controllership · Accounts Payable & Receivable · Bank Reconciliation · Management P&L (DRE) & Cash Flow (DFC) · Chart of Accounts · Cost Centers · Analytic Accounting · CNAB 240 · BPMN · Lean Office",
      "st2.key": "ERP & GOOGLE ECOSYSTEM",
      "st3.key": "ENGINEERING, DATA & LINUX",
      "st4.key": "APPLIED AI",
      "st5.key": "LANGUAGES",
      "st5.val": "Spanish (Native) · Portuguese (Fluent) · English (Fluent) · Japanese (Continuous study) · German (Technical reading) · Russian & Korean (Early practice)",
      "about.title": "Work Ethos & Background",
      "about.p1": "I favor solid, lightweight, auditable tools under direct ownership. My daily environment runs on Debian Linux in the terminal — drawing aesthetic cues from Material Design 3 clarity, 1960s corporate editorial sobriety, and the information density of classic text interfaces like the Bloomberg Terminal and Norton Commander.",
      "about.p2": "Away from spreadsheets and terminals, I maintain a disciplined physical and focus routine, study computing history (Unix, MS-DOS, mainframes, and Linux distributions), play acoustic guitar with a fondness for Cuban music, cook traditional dishes like congrí and ropa vieja, and read espionage, strategy, and speculative fiction.",
      "about.colophon": "DEBIAN · TMUX · BLOOMBERG TUI · COMPUTING HISTORY · ACOUSTIC GUITAR · TECHNICAL & FICTION WRITING",
      "contact.title": "Contact",
      "contact.note": "Open to conversations regarding Finance BPO, Odoo / Google Workspace consulting, technical projects, and corporate roles in Brazil or internationally.",
      "contact.emailLabel": "DIRECT EMAIL",
      "contact.copy": "Copy",
      "contact.copied": "Copied",
      "contact.domainLabel": "DOMAIN",
      "contact.locationLabel": "LOCATION",
      "contact.locationVal": "Itapecerica da Serra, SP — Brazil (Serving Brazil & International)",
      "footer.shortcuts": "Shortcuts: [T] Theme · [L] Language · [P] Print CV"
    }
  };

  // Capture original Portuguese HTML strings on load
  const ptOriginals = {};
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    ptOriginals[el.dataset.i18n] = el.innerHTML;
  });
  ptOriginals["controls.themeEditorial"] = "TERMINAL";
  ptOriginals["controls.themeTerminal"] = "EDITORIAL";
  ptOriginals["btn.details"] = "+ Detalhes";
  ptOriginals["btn.close"] = "− Fechar";
  ptOriginals["contact.copied"] = "Copiado";

  let currentLang = localStorage.getItem("rl_lang") || "pt";
  let currentTheme = localStorage.getItem("rl_theme") || "terminal";

  function getText(key) {
    if (currentLang === "en" && translations.en[key]) {
      return translations.en[key];
    }
    return ptOriginals[key] || "";
  }

  function applyTheme(theme, persist = false) {
    currentTheme = theme;
    html.setAttribute("data-theme", theme);
    if (persist) {
      localStorage.setItem("rl_theme", theme);
    }
    const label = themeBtn.querySelector(".ctrl-label");
    label.textContent = theme === "editorial" ? getText("controls.themeEditorial") : getText("controls.themeTerminal");
  }

  function applyLang(lang) {
    currentLang = lang;
    html.lang = lang === "en" ? "en" : "pt-BR";
    localStorage.setItem("rl_lang", lang);
    langBtn.querySelector(".ctrl-label").textContent = lang === "en" ? "EN" : "PT";

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.dataset.i18n;
      const text = getText(key);
      if (text) el.innerHTML = text;
    });

    // Update theme toggle label for the active language
    const themeLabel = themeBtn.querySelector(".ctrl-label");
    themeLabel.textContent = currentTheme === "editorial"
      ? getText("controls.themeEditorial")
      : getText("controls.themeTerminal");

    // Update expand buttons text
    expandBtns.forEach((btn) => {
      const expanded = btn.getAttribute("aria-expanded") === "true";
      btn.textContent = expanded ? getText("btn.close") : getText("btn.details");
    });
  }

  // Filter logic
  filterBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active ? "true" : "false");
      });

      projectItems.forEach((item) => {
        const match = filter === "all" || item.dataset.category === filter;
        item.hidden = !match;
      });
    });
  });

  // Expandable details rows
  expandBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      const item = btn.closest(".ledger-item");
      const details = item.querySelector(".ledger-details");
      const isOpen = btn.getAttribute("aria-expanded") === "true";
      btn.setAttribute("aria-expanded", String(!isOpen));
      details.hidden = isOpen;
      btn.textContent = isOpen ? getText("btn.details") : getText("btn.close");
    });
  });

  // Controls events
  themeBtn.addEventListener("click", () => {
    applyTheme(currentTheme === "editorial" ? "terminal" : "editorial", true);
  });

  langBtn.addEventListener("click", () => {
    applyLang(currentLang === "pt" ? "en" : "pt");
  });

  printBtn.addEventListener("click", () => {
    window.print();
  });

  copyBtn.addEventListener("click", async () => {
    const email = "reneleonreguero@gmail.com";
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      const tmp = document.createElement("textarea");
      tmp.value = email;
      document.body.appendChild(tmp);
      tmp.select();
      document.execCommand("copy");
      document.body.removeChild(tmp);
    }
    copyBtn.textContent = getText("contact.copied");
    setTimeout(() => {
      copyBtn.textContent = getText("contact.copy");
    }, 1800);
  });

  // Keyboard shortcuts (T = Theme, L = Language, P = Print CV)
  document.addEventListener("keydown", (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const tag = (e.target.tagName || "").toLowerCase();
    if (tag === "input" || tag === "textarea" || e.target.isContentEditable) return;

    const key = e.key.toLowerCase();
    if (key === "t") {
      applyTheme(currentTheme === "editorial" ? "terminal" : "editorial", true);
    } else if (key === "l") {
      applyLang(currentLang === "pt" ? "en" : "pt");
    } else if (key === "p") {
      e.preventDefault();
      window.print();
    }
  });

  // Dynamic footer year
  const yearEl = document.getElementById("year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  // Initialize saved state
  applyTheme(currentTheme);
  applyLang(currentLang);
})();
