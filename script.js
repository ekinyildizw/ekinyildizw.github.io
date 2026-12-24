/* ==========================================================================
   SITE CONFIGURATION — Tüm bağlantıları buradan tek noktadan güncelleyebilirsiniz
   (Edit all links and contact details from this single configuration block)
   ========================================================================== */
const SITE_CONFIG = {
  tudyGamingHub: "https://tudyhub.onrender.com",

  github: "https://github.com/ekinyildizw",
  githubLabel: "github.com/ekinyildizw",

  linkedin: "https://linkedin.com/in/ekinyildizw",
  linkedinLabel: "linkedin.com/in/ekinyildizw",

  emailAddress: "ekin.yildiz@example.com",
};

/* ==========================================================================
   TR / EN TRANSLATION DICTIONARY
   ========================================================================== */
const I18N = {
  tr: {
    pageTitle: "Ekin Yıldız — AI Developer & Bilgisayar Programcısı",
    pageDescription:
      "Ekin Yıldız — AI Developer & Bilgisayar Programcısı. Yapay zeka destekli yazılım geliştirme, gerçek zamanlı web uygulamaları, oyun ve sistem geliştirme portföyü.",
    themeToggleLabel: "Koyu / Açık Temayı Değiştir",
    menuToggleLabel: "Menüyü aç",

    "nav.about": "Hakkımda",
    "nav.projects": "Projeler",
    "nav.experience": "Deneyim",
    "nav.contact": "İletişim",
    "nav.gamingBtn": "Tudy Gaming Hub",

    "hero.status": "Yeni projelere ve iş birliklerine açık",
    "hero.role": "AI Developer & Bilgisayar Programcısı",
    "hero.summary":
      "Yapay zeka destekli yazılım geliştirme, gerçek zamanlı web uygulamaları, oyun mekanikleri ve sistem mimarileri üzerine çalışıyorum.",
    "hero.ctaProjects": "Projelerimi İncele",
    "hero.ctaGaming": "Tudy Gaming Hub'da Oyna",

    "card.roleKey": "Rol",
    "card.roleVal": "AI Developer",
    "card.eduKey": "Eğitim",
    "card.eduVal": "ISUBÜ · Bilgisayar Programcılığı",
    "card.langKey": "Dil",
    "card.langVal": "İngilizce (B2) · Türkçe",
    "card.contactBtn": "İletişim",

    "about.eyebrow": "01 · HAKKIMDA",
    "about.title": "Hakkımda & Yetenekler",
    "about.bioTitle": "Yazılım, Oyun ve Sistem Odaklı Geliştirme",
    "about.bioText":
      "Isparta Uygulamalı Bilimler Üniversitesi Bilgisayar Programcılığı öğrencisi ve AI Developer olarak, modern yapay zeka araçlarıyla hızlı ve ölçeklenebilir ürünler geliştiriyorum. Donanım teknisyenliği geçmişim sistemleri derinlemesine anlamamı sağlarken, uluslararası otel operasyonlarındaki deneyimim güçlü iletişim ve çözüm odaklı çalışma pratiği kazandırdı.",
    "about.langTitle": "Yabancı Dil",
    "about.enName": "İngilizce",
    "about.enNote":
      "Teknik dokümantasyon, geliştirici toplulukları ve uluslararası iletişimde aktif kullanım.",

    "skills.heading": "Teknik Yetenekler",
    "skills.aiTitle": "Yapay Zeka & AI Destekli Geliştirme",
    "skills.aiSub": "AI iş akışları & hızlı prototipleme",
    "skills.javaSub": "Paper API & modüler eklentiler",
    "skills.nodeSub": "Express & gerçek zamanlı sunucular",
    "skills.webSub": "Responsive & modern arayüzler",
    "skills.godotSub": "3D FPS & çok oyunculu mekanikler",
    "skills.sqlSub": "İlişkisel veri & kalıcı depolama",
    "skills.hwTitle": "Donanım & Sistem Bakımı",
    "skills.hwSub": "PC kurulumu, arıza tespiti ve teknik destek",

    "projects.eyebrow": "02 · PROJELER",
    "projects.title": "Öne Çıkan Projeler",
    "projects.desc":
      "Gerçek zamanlı çok oyunculu web uygulamaları, özel Java sunucu eklentileri ve 3D oyun projeleri.",
    "projects.p1Badge": "Canlı Web Uygulaması",
    "projects.p1Desc":
      "Node.js, Express ve Socket.io ile geliştirilmiş, oda kodlu gerçek zamanlı çok oyunculu mini oyun platformu. Tarayıcı üzerinden anında oda kurup arkadaşlarınızla düşük gecikmeli oyunlar oynayın.",
    "projects.p1Cta": "Canlı Oyna",
    "projects.sourceCode": "Kaynak Kod",
    "projects.p2Badge": "Minecraft Java Eklentileri",
    "projects.p2Title": "TudyProjects – Özel Minecraft Eklentileri",
    "projects.p2Desc":
      "Paper API ve SQLite veritabanı kullanılarak geliştirilen modüler sunucu eklentileri: ev ve arkadaşlık sistemleri ile özel envanter arayüzleri.",
    "projects.viewGithub": "GitHub'da İncele",
    "projects.p3Badge": "Geliştirme Aşamasında",
    "projects.p3Title": "3D Multiplayer Parti Oyunu",
    "projects.p3Desc":
      "Godot Engine ile geliştirilen, 3D lobi, rol mekanikleri ve mini oyunlar içeren birinci şahıs çok oyunculu oyun projesi.",
    "projects.p3Status": "Aktif geliştirme · Yakında",

    "exp.eyebrow": "03 · DENEYİM & EĞİTİM",
    "exp.title": "İş Deneyimi & Eğitim",
    "exp.workHeading": "İş Deneyimi",
    "exp.e1Org": "Bağımsız Geliştirme",
    "exp.e1Date": "Güncel",
    "exp.e1Desc":
      "Yapay zeka destekli yazılım, gerçek zamanlı web uygulamaları ve oyun projeleri geliştirme.",
    "exp.e2Role": "Resepsiyonist",
    "exp.e2Desc":
      "Misafir ilişkileri, ön büro operasyon yönetimi ve uluslararası İngilizce iletişim.",
    "exp.e3Role": "Donanım Teknisyeni",
    "exp.e3Desc":
      "PC donanım kurulumu, bileşen arıza tespiti ve müşteri teknik desteği.",
    "exp.e4Role": "Stajyer",
    "exp.e4Desc":
      "Teknik servis ve donanım/yazılım destek süreçlerinde uygulamalı deneyim.",

    "edu.heading": "Eğitim",
    "edu.school": "Isparta Uygulamalı Bilimler Üniversitesi",
    "edu.degree": "Bilgisayar Programcılığı",
    "edu.desc":
      "Algoritma ve veri yapıları, nesne yönelimli programlama, web teknolojileri ve veritabanı sistemleri odaklı ön lisans eğitimi.",

    "contact.eyebrow": "04 · İLETİŞİM",
    "contact.title": "İletişime Geçin",
    "contact.desc":
      "Yeni projeler veya iş birlikleri için bana aşağıdaki kanallardan ulaşabilirsiniz.",
    "contact.emailLabel": "E-posta",
    "contact.copy": "Kopyala",
    "contact.copied": "E-posta adresi kopyalandı!",

    "footer.rights": "Tüm hakları saklıdır.",
    "footer.backTop": "Yukarı Çık ↑",
  },

  en: {
    pageTitle: "Ekin Yıldız — AI Developer & Computer Programmer",
    pageDescription:
      "Ekin Yıldız — AI Developer & Computer Programmer. Portfolio focused on AI-assisted software engineering, real-time web applications, game development, and systems.",
    themeToggleLabel: "Switch Dark / Light Theme",
    menuToggleLabel: "Open menu",

    "nav.about": "About",
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.contact": "Contact",
    "nav.gamingBtn": "Tudy Gaming Hub",

    "hero.status": "Open to new projects & collaborations",
    "hero.role": "AI Developer & Computer Programmer",
    "hero.summary":
      "Building AI-assisted software, real-time multiplayer web apps, game mechanics, and reliable system architectures.",
    "hero.ctaProjects": "Explore Projects",
    "hero.ctaGaming": "Play on Tudy Gaming Hub",

    "card.roleKey": "Role",
    "card.roleVal": "AI Developer",
    "card.eduKey": "Education",
    "card.eduVal": "ISUBU · Computer Programming",
    "card.langKey": "Languages",
    "card.langVal": "English (B2) · Turkish",
    "card.contactBtn": "Contact",

    "about.eyebrow": "01 · ABOUT",
    "about.title": "About & Skills",
    "about.bioTitle": "Software, Games & Systems-Driven Engineering",
    "about.bioText":
      "As a Computer Programming student at Isparta University of Applied Sciences and an AI Developer, I build fast and scalable products powered by modern AI workflows. My hardware technician background grounds how I understand systems, while international hospitality experience sharpened my communication and problem-solving skills.",
    "about.langTitle": "Languages",
    "about.enName": "English",
    "about.enNote":
      "Active use across technical documentation, developer communities, and international communication.",

    "skills.heading": "Technical Skills",
    "skills.aiTitle": "AI Tools & AI-Assisted Development",
    "skills.aiSub": "AI workflows & rapid prototyping",
    "skills.javaSub": "Paper API & modular plugins",
    "skills.nodeSub": "Express & real-time servers",
    "skills.webSub": "Responsive & modern interfaces",
    "skills.godotSub": "3D FPS & multiplayer mechanics",
    "skills.sqlSub": "Relational & embedded storage",
    "skills.hwTitle": "Hardware & System Maintenance",
    "skills.hwSub": "PC builds, diagnostics & tech support",

    "projects.eyebrow": "02 · PROJECTS",
    "projects.title": "Featured Projects",
    "projects.desc":
      "Real-time multiplayer web apps, custom Java server plugins, and 3D game development projects.",
    "projects.p1Badge": "Live Web Application",
    "projects.p1Desc":
      "A room-code-based real-time multiplayer mini-game platform built with Node.js, Express, and Socket.io. Spin up a room in seconds and play low-latency browser mini-games with friends.",
    "projects.p1Cta": "Play Live",
    "projects.sourceCode": "Source Code",
    "projects.p2Badge": "Minecraft Java Plugins",
    "projects.p2Title": "TudyProjects – Custom Minecraft Plugins",
    "projects.p2Desc":
      "Modular server plugins built with Paper API and SQLite database, featuring home/friend systems and custom inventory GUIs.",
    "projects.viewGithub": "View on GitHub",
    "projects.p3Badge": "In Development",
    "projects.p3Title": "3D Multiplayer Party Game",
    "projects.p3Desc":
      "A first-person multiplayer game built with Godot Engine featuring a 3D lobby, role mechanics, and mini-games.",
    "projects.p3Status": "Active development · Coming soon",

    "exp.eyebrow": "03 · EXPERIENCE & EDUCATION",
    "exp.title": "Work Experience & Education",
    "exp.workHeading": "Work Experience",
    "exp.e1Org": "Independent Development",
    "exp.e1Date": "Present",
    "exp.e1Desc":
      "Developing AI-assisted software, real-time web applications, and interactive game projects.",
    "exp.e2Role": "Receptionist",
    "exp.e2Desc":
      "Guest relations, front-office operations management, and daily international English communication.",
    "exp.e3Role": "Hardware Technician",
    "exp.e3Desc":
      "PC hardware assembly, component-level diagnostics, and hands-on customer support.",
    "exp.e4Role": "Intern",
    "exp.e4Desc":
      "Practical technical service experience across hardware and software support workflows.",

    "edu.heading": "Education",
    "edu.school": "Isparta University of Applied Sciences",
    "edu.degree": "Computer Programming",
    "edu.desc":
      "Associate degree focused on algorithms & data structures, object-oriented programming, web technologies, and database systems.",

    "contact.eyebrow": "04 · CONTACT",
    "contact.title": "Get In Touch",
    "contact.desc":
      "Feel free to reach out through any of the channels below for projects or collaborations.",
    "contact.emailLabel": "Email",
    "contact.copy": "Copy",
    "contact.copied": "Email address copied!",

    "footer.rights": "All rights reserved.",
    "footer.backTop": "Back to top ↑",
  },
};

/* ==========================================================================
   INITIALIZATION & INTERACTIVITY
   ========================================================================== */
(function initPortfolio() {
  let currentLang = "tr";
  let currentTheme = "dark";

  // 1. Centralized SITE_CONFIG link & text sync
  function applySiteConfig() {
    const configLinks = {
      tudyGamingHub: SITE_CONFIG.tudyGamingHub,
      github: SITE_CONFIG.github,
      linkedin: SITE_CONFIG.linkedin,
      emailHref: `mailto:${SITE_CONFIG.emailAddress}`,
    };

    document.querySelectorAll("[data-config-link]").forEach((el) => {
      const key = el.getAttribute("data-config-link");
      if (configLinks[key]) {
        el.setAttribute("href", configLinks[key]);
      }
    });

    document.querySelectorAll("[data-config-text]").forEach((el) => {
      const key = el.getAttribute("data-config-text");
      if (SITE_CONFIG[key]) {
        el.textContent = SITE_CONFIG[key];
      }
    });
  }

  // 2. Dark / Light Theme Switcher (Default: Dark)
  function setTheme(theme) {
    const normalized = theme === "light" ? "light" : "dark";
    currentTheme = normalized;
    document.documentElement.setAttribute("data-theme", normalized);

    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", normalized === "light" ? "#f6f8fc" : "#070b14");
    }

    const toggle = document.getElementById("themeToggle");
    if (toggle) {
      toggle.setAttribute("aria-pressed", String(normalized === "light"));
    }

    try {
      localStorage.setItem("ekin_portfolio_theme", normalized);
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  function initTheme() {
    let saved = "dark";
    try {
      const stored = localStorage.getItem("ekin_portfolio_theme");
      if (stored === "light" || stored === "dark") saved = stored;
    } catch (_) {
      saved = "dark";
    }
    setTheme(saved);

    const themeToggle = document.getElementById("themeToggle");
    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        setTheme(currentTheme === "dark" ? "light" : "dark");
      });
    }
  }

  // 3. Language Switcher (Default: TR)
  function setLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    const dict = I18N[lang];

    document.documentElement.lang = lang;
    document.title = dict.pageTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.pageDescription);

    const themeToggle = document.getElementById("themeToggle");
    if (themeToggle) {
      themeToggle.setAttribute("aria-label", dict.themeToggleLabel);
      themeToggle.setAttribute("title", dict.themeToggleLabel);
    }

    const menuToggle = document.getElementById("menuToggle");
    if (menuToggle) {
      menuToggle.setAttribute("aria-label", dict.menuToggleLabel);
    }

    document.querySelectorAll("[data-i18n]").forEach((el) => {
      const key = el.getAttribute("data-i18n");
      if (dict[key] !== undefined) {
        el.textContent = dict[key];
      }
    });

    document.querySelectorAll("[data-lang-label]").forEach((el) => {
      el.classList.toggle("is-active", el.getAttribute("data-lang-label") === lang);
    });

    try {
      localStorage.setItem("ekin_portfolio_lang", lang);
    } catch (_) {
      // Ignore storage restrictions
    }
  }

  function initLanguage() {
    let saved = "tr";
    try {
      const stored = localStorage.getItem("ekin_portfolio_lang");
      if (stored === "tr" || stored === "en") saved = stored;
    } catch (_) {
      saved = "tr";
    }
    setLanguage(saved);

    const langToggle = document.getElementById("langToggle");
    if (langToggle) {
      langToggle.addEventListener("click", () => {
        setLanguage(currentLang === "tr" ? "en" : "tr");
      });
    }
  }

  // 4. Mobile Navigation Drawer
  function initMobileMenu() {
    const toggle = document.getElementById("menuToggle");
    const menu = document.getElementById("mobileMenu");
    if (!toggle || !menu) return;

    function closeMenu() {
      toggle.setAttribute("aria-expanded", "false");
      menu.hidden = true;
    }

    toggle.addEventListener("click", () => {
      const expanded = toggle.getAttribute("aria-expanded") === "true";
      toggle.setAttribute("aria-expanded", String(!expanded));
      menu.hidden = expanded;
    });

    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth > 1024) closeMenu();
    });
  }

  // 5. Scroll Progress, Header State & Active Nav Spy
  function initScrollTracking() {
    const progressBar = document.getElementById("scrollProgress");
    const header = document.getElementById("siteHeader");
    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav-link");

    function onScroll() {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;

      if (progressBar) progressBar.style.width = `${percent}%`;
      if (header) header.classList.toggle("is-scrolled", scrollTop > 20);
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
            });
          });
        },
        { rootMargin: "-30% 0px -55% 0px", threshold: 0 }
      );
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  // 6. Scroll Reveal Animations
  function initRevealAnimations() {
    const items = document.querySelectorAll(".reveal");
    if (!("IntersectionObserver" in window)) {
      items.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -30px 0px" }
    );

    items.forEach((el) => observer.observe(el));
  }

  // 7. Subtle Cursor Spotlight on Glass Cards
  function initSpotlightCards() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    document.querySelectorAll(".spotlight-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
      });
    });
  }

  // 8. Copy Email & Current Year
  let toastTimer = null;
  function showToast(message) {
    const toast = document.getElementById("toast");
    if (!toast) return;
    toast.textContent = message;
    toast.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.hidden = true;
    }, 2600);
  }

  function initUtilityActions() {
    const copyBtn = document.getElementById("copyEmailBtn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const email = SITE_CONFIG.emailAddress;
        try {
          await navigator.clipboard.writeText(email);
          showToast(I18N[currentLang]["contact.copied"]);
        } catch (_) {
          const input = document.createElement("input");
          input.value = email;
          document.body.appendChild(input);
          input.select();
          document.execCommand("copy");
          document.body.removeChild(input);
          showToast(I18N[currentLang]["contact.copied"]);
        }
      });
    }

    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  applySiteConfig();
  initTheme();
  initLanguage();
  initMobileMenu();
  initScrollTracking();
  initRevealAnimations();
  initSpotlightCards();
  initUtilityActions();
})();
