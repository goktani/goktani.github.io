/**
 * Göktan İren — Portfolio Interactive Logic
 * Handles browser language auto-detection, TR/EN switching, Dark/Light theme,
 * project category filtering, GitHub REST API integration, clipboard copy, and contact form.
 */
(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const STORAGE_LANG_KEY = "portfolio_lang";
  const STORAGE_THEME_KEY = "portfolio_theme";
  const GITHUB_CACHE_KEY = "gh_repos_goktani";
  const GITHUB_CACHE_TTL_MS = 30 * 60 * 1000;

  let currentLang = detectInitialLanguage();
  let currentFilter = "all";
  let cachedRepos = null;

  function detectInitialLanguage() {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === "tr" || saved === "en") return saved;
    } catch (e) {
      // ignore storage errors
    }
    const browserLang = (navigator.language || navigator.userLanguage || "en").toLowerCase();
    return browserLang.startsWith("tr") ? "tr" : "en";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function setText(id, text) {
    const el = document.getElementById(id);
    if (el && typeof text === "string") {
      el.textContent = text;
    }
  }

  function renderLanguage(lang) {
    currentLang = lang === "tr" ? "tr" : "en";
    const t = DATA[currentLang];
    const altLang = currentLang === "tr" ? "en" : "tr";

    document.documentElement.lang = currentLang;
    document.title = t.meta.title;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t.meta.description);

    // Update language toggle pills
    document.querySelectorAll("[data-lang-opt]").forEach((pill) => {
      pill.classList.toggle("is-active", pill.getAttribute("data-lang-opt") === currentLang);
    });

    // Update nav links
    document.querySelectorAll("[data-nav]").forEach((link) => {
      const key = link.getAttribute("data-nav");
      if (t.nav[key]) link.textContent = t.nav[key];
    });

    // Hero
    setText("hero-badge", t.hero.badge);
    setText("hero-greeting", t.hero.greeting);
    setText("hero-name", t.hero.name);
    setText("hero-role", t.hero.role);
    setText("hero-location-text", t.hero.location);
    setText("hero-summary", t.hero.summary);
    setText("primary-cv-text", t.hero.primaryCta);
    setText("alt-cv-text", t.hero.altCvLabel);
    setText("hero-projects-text", t.hero.secondaryCta);

    const primaryCvBtn = document.getElementById("primary-cv-btn");
    const altCvBtn = document.getElementById("alt-cv-btn");
    if (primaryCvBtn) primaryCvBtn.setAttribute("href", DATA.config.cvPaths[currentLang]);
    if (altCvBtn) altCvBtn.setAttribute("href", DATA.config.cvPaths[altLang]);

    // Highlights
    const highlightsEl = document.getElementById("highlights-grid");
    if (highlightsEl) {
      highlightsEl.innerHTML = t.highlights
        .map(
          (item) => `
          <div class="highlight-card">
            <div class="highlight-value">${escapeHtml(item.value)}</div>
            <div class="highlight-label">${escapeHtml(item.label)}</div>
          </div>`
        )
        .join("");
    }

    // Experience & Education
    setText("exp-eyebrow", t.sections.experience.eyebrow);
    setText("exp-title", t.sections.experience.title);
    setText("exp-subtitle", t.sections.experience.subtitle);
    setText("edu-section-title", t.sections.experience.educationTitle);
    setText("spoken-lang-title", t.sections.experience.languagesTitle);

    const timelineEl = document.getElementById("experience-timeline");
    if (timelineEl) {
      timelineEl.innerHTML = t.experiences
        .map(
          (exp) => `
          <article class="card timeline-item">
            <div class="exp-top">
              <div>
                <h3 class="exp-role">${escapeHtml(exp.role)}</h3>
                <p class="exp-company">${escapeHtml(exp.company)}</p>
              </div>
              <div class="exp-meta">
                <span class="exp-period">${escapeHtml(exp.period)}</span>
                <span class="type-pill">${escapeHtml(t.sections.experience.typeLabels[exp.type] || exp.type)}</span>
              </div>
            </div>
            <p class="exp-location">${escapeHtml(exp.location)}</p>
            <ul class="exp-bullets">
              ${exp.bullets.map((b) => `<li>${escapeHtml(b)}</li>`).join("")}
            </ul>
          </article>`
        )
        .join("");
    }

    const eduEl = document.getElementById("education-content");
    if (eduEl) {
      const edu = t.education;
      eduEl.innerHTML = `
        <p class="edu-school">${escapeHtml(edu.school)}</p>
        <p class="edu-degree">${escapeHtml(edu.degree)}</p>
        <p class="edu-faculty">${escapeHtml(edu.faculty)}</p>
        <p class="edu-meta">${escapeHtml(edu.location)} · ${escapeHtml(edu.period)}</p>
        <span class="edu-gpa">${escapeHtml(edu.gpa)}</span>`;
    }

    const spokenEl = document.getElementById("spoken-lang-list");
    if (spokenEl) {
      spokenEl.innerHTML = t.spokenLanguages
        .map(
          (sl) => `
          <li class="spoken-lang-item">
            <span>${escapeHtml(sl.name)}</span>
            <span class="spoken-lang-level">${escapeHtml(sl.level)}</span>
          </li>`
        )
        .join("");
    }

    // Projects
    setText("proj-eyebrow", t.sections.projects.eyebrow);
    setText("proj-title", t.sections.projects.title);
    setText("proj-subtitle", t.sections.projects.subtitle);
    setText("gh-title", t.sections.projects.githubTitle);
    setText("gh-subtitle", t.sections.projects.githubSubtitle);
    renderProjectFilters();
    renderProjects();
    if (cachedRepos) {
      renderGitHubRepos(cachedRepos);
    }

    // Skills
    setText("skills-eyebrow", t.sections.skills.eyebrow);
    setText("skills-title", t.sections.skills.title);
    setText("skills-subtitle", t.sections.skills.subtitle);
    const skillsEl = document.getElementById("skills-grid");
    if (skillsEl) {
      skillsEl.innerHTML = t.skills
        .map(
          (group) => `
          <div class="card">
            <h3 class="skill-group-title">${escapeHtml(group.title)}</h3>
            <div class="skill-pills">
              ${group.items.map((item) => `<span class="skill-pill">${escapeHtml(item)}</span>`).join("")}
            </div>
          </div>`
        )
        .join("");
    }

    // Writing & Certificates
    setText("writing-eyebrow", t.sections.writing.eyebrow);
    setText("writing-title", t.sections.writing.title);
    setText("writing-subtitle", t.sections.writing.subtitle);
    setText("articles-heading", t.sections.writing.articlesTitle);
    setText("all-articles-text", t.sections.writing.allArticles);
    setText("certs-heading", t.sections.writing.certsTitle);

    const articlesEl = document.getElementById("articles-grid");
    if (articlesEl) {
      articlesEl.innerHTML = t.articles
        .map(
          (art) => `
          <article class="card article-card">
            <div>
              <span class="article-tag">${escapeHtml(art.tag)} · ${escapeHtml(art.year)}</span>
              <h4 class="article-title">${escapeHtml(art.title)}</h4>
              <p class="article-summary">${escapeHtml(art.summary)}</p>
            </div>
            <a href="${escapeHtml(art.url)}" target="_blank" rel="noopener noreferrer" class="project-link">
              ${escapeHtml(t.sections.writing.readMore)} &rarr;
            </a>
          </article>`
        )
        .join("");
    }

    const certsEl = document.getElementById("certs-grid");
    if (certsEl) {
      certsEl.innerHTML = t.certificates
        .map(
          (cert) => `
          <div class="card cert-card">
            <p class="cert-title">${escapeHtml(cert.title)}</p>
            <div class="cert-meta">
              <span>${escapeHtml(cert.issuer)}</span>
              <span>${escapeHtml(cert.year)}</span>
            </div>
          </div>`
        )
        .join("");
    }

    // Contact
    const c = t.sections.contact;
    setText("contact-eyebrow", c.eyebrow);
    setText("contact-title", c.title);
    setText("contact-subtitle", c.subtitle);
    setText("contact-email-label", c.emailLabel);
    setText("copy-email-text", c.copyBtn);
    setText("contact-socials-title", c.socialsTitle);
    setText("form-title", c.formTitle);
    setText("label-name", c.nameLabel);
    setText("label-email", c.emailInputLabel);
    setText("label-subject", c.subjectLabel);
    setText("label-message", c.messageLabel);
    setText("form-submit-btn", c.submitBtn);

    const nameIn = document.getElementById("sender-name");
    const emailIn = document.getElementById("sender-email");
    const subjIn = document.getElementById("sender-subject");
    const msgIn = document.getElementById("sender-message");
    if (nameIn) nameIn.placeholder = c.namePlaceholder;
    if (emailIn) emailIn.placeholder = c.emailPlaceholder;
    if (subjIn) subjIn.placeholder = c.subjectPlaceholder;
    if (msgIn) msgIn.placeholder = c.messagePlaceholder;

    // Footer
    setText("footer-rights", t.footer.rights);
    setText("footer-built", t.footer.builtWith);

    renderChatbotLanguage();
  }

  function renderProjectFilters() {
    const filterBar = document.getElementById("project-filters");
    if (!filterBar) return;
    const filters = DATA[currentLang].sections.projects.filters;
    filterBar.innerHTML = filters
      .map(
        (f) => `
        <button type="button" role="tab" aria-selected="${f.key === currentFilter}"
          class="filter-btn ${f.key === currentFilter ? "is-active" : ""}"
          data-filter="${escapeHtml(f.key)}">
          ${escapeHtml(f.label)}
        </button>`
      )
      .join("");

    filterBar.querySelectorAll("[data-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentFilter = btn.getAttribute("data-filter") || "all";
        renderProjectFilters();
        renderProjects();
      });
    });
  }

  function renderProjects() {
    const grid = document.getElementById("projects-grid");
    if (!grid) return;
    const projects = DATA[currentLang].projects.filter(
      (p) => currentFilter === "all" || p.category === currentFilter
    );

    grid.innerHTML = projects
      .map(
        (proj) => `
        <article class="card project-card">
          <div>
            <div class="project-top">
              <span class="project-category">${escapeHtml(proj.categoryLabel)}</span>
              <span class="project-period">${escapeHtml(proj.period)}</span>
            </div>
            <h3 class="project-title">${escapeHtml(proj.title)}</h3>
            <p class="project-desc">${escapeHtml(proj.description)}</p>
          </div>
          <div>
            <div class="tag-list">
              ${proj.tags.map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
            </div>
            <div class="project-links" style="margin-top: 14px;">
              ${proj.links
                .map(
                  (lnk) =>
                    `<a href="${escapeHtml(lnk.url)}" target="_blank" rel="noopener noreferrer" class="project-link">${escapeHtml(lnk.label)} &rarr;</a>`
                )
                .join("")}
            </div>
          </div>
        </article>`
      )
      .join("");
  }

  function renderGitHubFallback() {
    const grid = document.getElementById("github-repos-grid");
    if (!grid) return;
    const pText = DATA[currentLang].sections.projects;
    grid.innerHTML = `
      <div class="card gh-fallback">
        <div>
          <h4 class="card-heading" style="margin-bottom: 6px;">${escapeHtml(pText.githubFallbackTitle)}</h4>
          <p class="subsection-desc">${escapeHtml(pText.githubFallbackDesc)}</p>
        </div>
        <a href="${escapeHtml(DATA.config.socials.github)}" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
          ${escapeHtml(pText.githubFallbackCta)} &rarr;
        </a>
      </div>`;
  }

  function renderGitHubRepos(repos) {
    const grid = document.getElementById("github-repos-grid");
    if (!grid) return;
    if (!Array.isArray(repos) || repos.length === 0) {
      renderGitHubFallback();
      return;
    }

    const noDesc = DATA[currentLang].sections.projects.githubNoDesc;
    const sorted = [...repos].sort((a, b) => Number(a.fork) - Number(b.fork)).slice(0, 6);

    grid.innerHTML = sorted
      .map((repo) => {
        const updated = repo.updated_at ? new Date(repo.updated_at).toLocaleDateString(currentLang === "tr" ? "tr-TR" : "en-US", { year: "numeric", month: "short" }) : "";
        return `
          <a href="${escapeHtml(repo.html_url)}" target="_blank" rel="noopener noreferrer" class="card gh-card">
            <div>
              <div class="gh-name">${escapeHtml(repo.name)}</div>
              <p class="gh-desc">${escapeHtml(repo.description || noDesc)}</p>
            </div>
            <div class="gh-meta">
              <span>${escapeHtml(repo.language || "Code")}</span>
              <span>&#9733; ${Number(repo.stargazers_count || 0)} · ${escapeHtml(updated)}</span>
            </div>
          </a>`;
      })
      .join("");
  }

  async function loadGitHubRepos() {
    const grid = document.getElementById("github-repos-grid");
    if (!grid) return;

    try {
      const rawCache = sessionStorage.getItem(GITHUB_CACHE_KEY);
      if (rawCache) {
        const parsed = JSON.parse(rawCache);
        if (parsed && Date.now() - parsed.ts < GITHUB_CACHE_TTL_MS && Array.isArray(parsed.data)) {
          cachedRepos = parsed.data;
          renderGitHubRepos(cachedRepos);
          return;
        }
      }
    } catch (e) {
      // ignore storage errors
    }

    grid.innerHTML = `<div class="card gh-fallback"><p class="subsection-desc">${escapeHtml(DATA[currentLang].sections.projects.githubLoading)}</p></div>`;

    try {
      const res = await fetch(
        `https://api.github.com/users/${encodeURIComponent(DATA.config.githubUsername)}/repos?sort=updated&per_page=6`,
        { headers: { Accept: "application/vnd.github+json" } }
      );
      if (!res.ok) throw new Error("GitHub API status " + res.status);
      const repos = await res.json();
      cachedRepos = repos;
      try {
        sessionStorage.setItem(GITHUB_CACHE_KEY, JSON.stringify({ ts: Date.now(), data: repos }));
      } catch (e) {
        // ignore quota errors
      }
      renderGitHubRepos(repos);
    } catch (err) {
      renderGitHubFallback();
    }
  }

  function initThemeToggle() {
    const btn = document.getElementById("theme-toggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "dark";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem(STORAGE_THEME_KEY, next);
      } catch (e) {
        // ignore
      }
    });
  }

  function initLanguageToggle() {
    const btn = document.getElementById("lang-toggle");
    if (!btn) return;
    btn.addEventListener("click", () => {
      const next = currentLang === "tr" ? "en" : "tr";
      try {
        localStorage.setItem(STORAGE_LANG_KEY, next);
      } catch (e) {
        // ignore
      }
      renderLanguage(next);
    });
  }

  function initMobileMenu() {
    const menuBtn = document.getElementById("mobile-menu-btn");
    const nav = document.getElementById("main-nav");
    if (!menuBtn || !nav) return;

    menuBtn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      menuBtn.setAttribute("aria-expanded", String(isOpen));
    });

    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("is-open");
        menuBtn.setAttribute("aria-expanded", "false");
      });
    });
  }

  function initActiveNavObserver() {
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link[data-nav]");
    if (!("IntersectionObserver" in window) || sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((lnk) => {
              lnk.classList.toggle("active", lnk.getAttribute("data-nav") === id);
            });
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sections.forEach((sec) => observer.observe(sec));
  }

  function initCopyEmail() {
    const btn = document.getElementById("copy-email-btn");
    const feedback = document.getElementById("copy-feedback");
    if (!btn) return;

    btn.addEventListener("click", async () => {
      const email = DATA.config.email;
      const c = DATA[currentLang].sections.contact;

      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(email);
        } else {
          const temp = document.createElement("textarea");
          temp.value = email;
          document.body.appendChild(temp);
          temp.select();
          document.execCommand("copy");
          document.body.removeChild(temp);
        }
        setText("copy-email-text", c.copiedBtn);
        if (feedback) feedback.textContent = c.copiedToast;
        setTimeout(() => {
          setText("copy-email-text", DATA[currentLang].sections.contact.copyBtn);
          if (feedback) feedback.textContent = "";
        }, 2500);
      } catch (e) {
        if (feedback) feedback.textContent = email;
      }
    });
  }

  function initContactForm() {
    const form = document.getElementById("contact-form");
    const statusEl = document.getElementById("form-status");
    const submitBtn = document.getElementById("form-submit-btn");
    if (!form) return;

    form.addEventListener("submit", async (e) => {
      e.preventDefault();
      const c = DATA[currentLang].sections.contact;
      const name = document.getElementById("sender-name")?.value.trim() || "";
      const email = document.getElementById("sender-email")?.value.trim() || "";
      const subject = document.getElementById("sender-subject")?.value.trim() || "";
      const message = document.getElementById("sender-message")?.value.trim() || "";

      if (!name || !email || !message) {
        if (statusEl) {
          statusEl.classList.add("is-error");
          statusEl.textContent = c.errorMsg;
        }
        return;
      }

      if (statusEl) {
        statusEl.classList.remove("is-error");
        statusEl.textContent = "";
      }

      const accessKey = (DATA.config.web3formsAccessKey || "").trim();
      if (accessKey) {
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = c.sendingBtn;
        }
        try {
          const response = await fetch("https://api.web3forms.com/submit", {
            method: "POST",
            headers: { "Content-Type": "application/json", Accept: "application/json" },
            body: JSON.stringify({ access_key: accessKey, name, email, subject, message })
          });
          const result = await response.json();
          if (result.success) {
            if (statusEl) statusEl.textContent = c.successWeb3;
            form.reset();
          } else {
            throw new Error("Web3Forms rejected");
          }
        } catch (err) {
          if (statusEl) {
            statusEl.classList.add("is-error");
            statusEl.textContent = c.errorMsg;
          }
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = DATA[currentLang].sections.contact.submitBtn;
          }
        }
      } else {
        const mailSubject = encodeURIComponent(subject || `Portfolio Contact from ${name}`);
        const mailBody = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
        window.location.href = `mailto:${DATA.config.email}?subject=${mailSubject}&body=${mailBody}`;
        if (statusEl) statusEl.textContent = c.successMailto;
      }
    });
  }

  let previousInteractionId = null;
  let chatInitialized = false;

  function renderChatbotLanguage() {
    const cb = DATA[currentLang].chatbot;
    if (!cb) return;

    const isLive = Boolean((DATA.config.chatbotWorkerUrl || "").trim());
    setText("chat-fab-label", cb.fabLabel);
    setText("chat-title", cb.title);
    setText("chat-subtitle", isLive ? cb.subtitleLive : cb.subtitleLocal);

    const inputEl = document.getElementById("chat-input");
    if (inputEl) inputEl.placeholder = cb.placeholder;

    const resetBtn = document.getElementById("chat-reset-btn");
    if (resetBtn) {
      resetBtn.setAttribute("title", cb.resetLabel);
      resetBtn.setAttribute("aria-label", cb.resetLabel);
    }
    const closeBtn = document.getElementById("chat-close-btn");
    if (closeBtn) {
      closeBtn.setAttribute("title", cb.closeLabel);
      closeBtn.setAttribute("aria-label", cb.closeLabel);
    }
    const sendBtn = document.getElementById("chat-send-btn");
    if (sendBtn) sendBtn.setAttribute("aria-label", cb.sendLabel);

    const promptsEl = document.getElementById("chat-quick-prompts");
    if (promptsEl && Array.isArray(cb.quickPrompts)) {
      promptsEl.innerHTML = cb.quickPrompts
        .map((q) => `<button type="button" class="chat-chip">${escapeHtml(q)}</button>`)
        .join("");

      promptsEl.querySelectorAll(".chat-chip").forEach((chip) => {
        chip.addEventListener("click", () => {
          const text = chip.textContent?.trim();
          if (text) submitChatMessage(text);
        });
      });
    }

    if (chatInitialized) {
      const messagesEl = document.getElementById("chat-messages");
      if (messagesEl && messagesEl.children.length === 1 && messagesEl.firstElementChild?.dataset?.welcome === "1") {
        messagesEl.firstElementChild.textContent = cb.welcome;
      }
    }
  }

  function appendChatMessage(role, text, options = {}) {
    const messagesEl = document.getElementById("chat-messages");
    if (!messagesEl) return null;

    const msgEl = document.createElement("div");
    msgEl.className = `chat-msg ${role === "user" ? "chat-msg-user" : "chat-msg-bot"}`;
    if (options.thinking) msgEl.classList.add("chat-msg-thinking");
    if (options.welcome) msgEl.dataset.welcome = "1";
    msgEl.textContent = text;
    messagesEl.appendChild(msgEl);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    return msgEl;
  }

  function getLocalAssistantReply(query, lang) {
    const q = query.toLowerCase();
    const isTr = lang === "tr";

    if (/odya|presales|satış öncesi|irisity|rfp|rfi|poc|donanım|sizing/.test(q)) {
      return isTr
        ? "Göktan, Ekim 2025'ten bu yana ODYA Teknoloji'de Junior Satış Öncesi Mühendisi (Presales) olarak çalışmaktadır. Irisity video analitik platformları için PoC kurulumlarına liderlik etmekte, GPU/CPU/RAM donanım boyutlandırması yapmakta ve kurumsal yapay zeka RFP/RFI teklifleri hazırlamaktadır."
        : "Göktan has been working at ODYA Technology as a Junior Presales Engineer since October 2025. He leads Proof of Concept (PoC) deployments for Irisity's video analytics platforms, architects GPU/CPU/RAM hardware sizing, and prepares enterprise AI-driven RFP/RFI proposals.";
    }

    if (/proje|project|yolo|alpr|plaka|glaucoma|glokom|postax|teknofest|kaggle|liquid|blood|kan/.test(q)) {
      return isTr
        ? "Öne çıkan projeleri arasında YOLOv8 + SORT + OCR tabanlı Araç Plaka Tanıma (ALPR), ESP32-CAM ve Telegram API kullanan postaX Akıllı Posta Sistemi, TEKNOFEST 2024 Yarı Finalist (90 puan) afet yönetimi yazılımı, Kaggle'da YOLOv11 Liquid Level veri seti, PyTorch/Grad-CAM Glokom Tespiti ve SHAP tabanlı Kan Hücresi Anomali Tespiti yer almaktadır."
        : "His key projects include YOLOv8 + SORT + OCR Vehicle License Plate Recognition (ALPR), postaX Smart Mail System (ESP32-CAM & Telegram API), TEKNOFEST 2024 Semi-Finalist (90 pts) disaster management software, a YOLOv11 Liquid Level Dataset on Kaggle, Glaucoma Detection (PyTorch & Grad-CAM), and a Blood Cell Anomaly Detection pipeline (SHAP).";
    }

    if (/teknoloji|yetenek|skill|stack|dil|python|pytorch|tensorflow|opencv|llm/.test(q)) {
      return isTr
        ? "Programlama dilleri: Python, Java, R, SQL (temel düzeyde Swift ve Kotlin). Yapay zeka & bilgisayarlı görü tarafında TensorFlow, PyTorch, OpenCV, YOLOv8/v11, LLM'ler, Prompt Mühendisliği, Grad-CAM ve SHAP; Presales tarafında ise PoC, GPU/CPU/RAM donanım boyutlandırma, RFP/RFI ve Irisity video analitik platformlarında deneyimlidir."
        : "Programming languages: Python, Java, R, SQL (plus basic Swift & Kotlin). For AI & Computer Vision he uses TensorFlow, PyTorch, OpenCV, YOLOv8/v11, LLMs, Prompt Engineering, Grad-CAM, and SHAP; for Presales he specializes in PoC deployments, GPU/CPU/RAM hardware sizing, RFP/RFI, and Irisity video analytics.";
    }

    if (/ayvos|outlier|staj|intern|deneyim|experience|eğitim|education|giresun|gpa|sertifika|certificate/.test(q)) {
      return isTr
        ? "Giresun Üniversitesi Bilgisayar Mühendisliği mezunudur (GPA: 3.28/4.00). ODYA Teknoloji'nin yanı sıra Ayvos Bilgi Teknolojileri'nde YZ ve Görüntü İşleme Stajyeri (YOLOv8, OpenCV, TensorFlow), Outlier'da Freelance Yapay Zeka Eğitmeni ve Okul Destek Derneği'nde gönüllü eğitmen olarak görev almıştır."
        : "He holds a B.Sc. in Computer Engineering from Giresun University (GPA: 3.28/4.00). Alongside ODYA Technology, he worked as an AI & Image Processing Intern at Ayvos (YOLOv8, OpenCV, TensorFlow), Freelance AI Trainer at Outlier, and Volunteer Educator at Okul Destek Derneği.";
    }

    if (/iletişim|contact|mail|email|linkedin|github|medium/.test(q)) {
      return isTr
        ? "Göktan'a 34goktan60@gmail.com e-posta adresinden, sayfadaki iletişim formundan veya LinkedIn (/in/goktani), GitHub (@goktani), Kaggle (/goktani) ve Medium (@goktani) profilleri üzerinden ulaşabilirsiniz."
        : "You can reach Göktan via email at 34goktan60@gmail.com, through the contact form on this page, or via LinkedIn (/in/goktani), GitHub (@goktani), Kaggle (/goktani), and Medium (@goktani).";
    }

    return isTr
      ? "Göktan İren, ODYA Teknoloji'de Junior Satış Öncesi Mühendisi (Presales) olarak çalışan bir Bilgisayar Mühendisidir. ODYA'daki PoC/donanım boyutlandırma çalışmaları, Bilgisayarlı Görü projeleri (YOLOv8/v11, PyTorch), teknik yetenekleri veya iletişim bilgileri hakkında soru sorabilirsiniz."
      : "Göktan İren is a Computer Engineer working as a Junior Presales Engineer at ODYA Technology. You can ask about his PoC and hardware sizing work at ODYA, his Computer Vision projects (YOLOv8/v11, PyTorch), his tech stack, or how to contact him.";
  }

  async function submitChatMessage(rawText) {
    const text = (rawText || "").trim();
    if (!text) return;

    const cb = DATA[currentLang].chatbot;
    const inputEl = document.getElementById("chat-input");
    const sendBtn = document.getElementById("chat-send-btn");

    appendChatMessage("user", text);
    if (inputEl) inputEl.value = "";
    if (sendBtn) sendBtn.disabled = true;

    const thinkingBubble = appendChatMessage("bot", cb.thinking, { thinking: true });
    const workerUrl = (DATA.config.chatbotWorkerUrl || "").trim();

    try {
      let replyText = "";
      if (workerUrl) {
        const res = await fetch(workerUrl, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: text,
            lang: currentLang,
            previousInteractionId
          })
        });
        const data = await res.json().catch(() => ({}));
        if (res.status === 429) {
          replyText = cb.rateLimit;
        } else if (!res.ok || !data.reply) {
          throw new Error(data.error || "Worker error");
        } else {
          replyText = data.reply;
          if (data.interactionId) previousInteractionId = data.interactionId;
        }
      } else {
        await new Promise((r) => setTimeout(r, 220));
        replyText = getLocalAssistantReply(text, currentLang);
      }

      if (thinkingBubble) {
        thinkingBubble.classList.remove("chat-msg-thinking");
        thinkingBubble.textContent = replyText;
      }
    } catch (err) {
      if (thinkingBubble) {
        thinkingBubble.classList.remove("chat-msg-thinking");
        thinkingBubble.textContent = cb.errorGeneric;
      }
    } finally {
      if (sendBtn) sendBtn.disabled = false;
      const messagesEl = document.getElementById("chat-messages");
      if (messagesEl) messagesEl.scrollTop = messagesEl.scrollHeight;
    }
  }

  function initChatbot() {
    const fab = document.getElementById("chat-fab");
    const panel = document.getElementById("chat-panel");
    const closeBtn = document.getElementById("chat-close-btn");
    const resetBtn = document.getElementById("chat-reset-btn");
    const form = document.getElementById("chat-form");
    const input = document.getElementById("chat-input");
    const messagesEl = document.getElementById("chat-messages");
    if (!fab || !panel || !form || !input || !messagesEl) return;

    function setOpen(open) {
      panel.classList.toggle("is-open", open);
      panel.setAttribute("aria-hidden", String(!open));
      fab.setAttribute("aria-expanded", String(open));
      if (open) {
        setTimeout(() => input.focus(), 120);
      }
    }

    function resetConversation() {
      previousInteractionId = null;
      messagesEl.innerHTML = "";
      appendChatMessage("bot", DATA[currentLang].chatbot.welcome, { welcome: true });
    }

    fab.addEventListener("click", () => {
      setOpen(!panel.classList.contains("is-open"));
    });

    if (closeBtn) {
      closeBtn.addEventListener("click", () => setOpen(false));
    }

    if (resetBtn) {
      resetBtn.addEventListener("click", resetConversation);
    }

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && panel.classList.contains("is-open")) {
        setOpen(false);
      }
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      submitChatMessage(input.value);
    });

    resetConversation();
    chatInitialized = true;
    renderChatbotLanguage();
  }

  document.addEventListener("DOMContentLoaded", () => {
    const yearEl = document.getElementById("footer-year");
    if (yearEl) yearEl.textContent = String(new Date().getFullYear());

    renderLanguage(currentLang);
    initThemeToggle();
    initLanguageToggle();
    initMobileMenu();
    initActiveNavObserver();
    initCopyEmail();
    initContactForm();
    initChatbot();
    loadGitHubRepos();
  });
})();
