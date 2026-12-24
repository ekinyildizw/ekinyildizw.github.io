/* ==========================================================================
   SITE CONFIGURATION — Linkleri buradan tek noktadan kolayca güncelleyebilirsiniz
   (You can easily update all links and placeholders from this single object)
   ========================================================================== */
const SITE_CONFIG = {
  // Tudy Gaming Hub canlı Render adresinizi buraya yapıştırın:
  tudyGamingHub: "[RENDER_LINKIN]",

  // Sosyal & İletişim Linkleri:
  github: "https://github.com/ekinyildizw",
  githubLabel: "github.com/ekinyildizw",

  linkedin: "https://linkedin.com/in/ekinyildizw",
  linkedinLabel: "linkedin.com/in/ekinyildizw",

  // E-posta adresinizi buraya yazın:
  emailAddress: "ekin.yildiz@example.com",
};

/* ==========================================================================
   TR / EN TRANSLATION DICTIONARY
   ========================================================================== */
const I18N = {
  tr: {
    pageTitle: "Ekin Yıldız — AI Developer & Bilgisayar Programcısı",
    pageDescription:
      "Ekin Yıldız — AI Developer & Bilgisayar Programcısı. Yapay zeka destekli yazılım geliştirme, gerçek zamanlı web uygulamaları, oyun ve sistem geliştirme portföyü ve interaktif CV.",
    "nav.about": "Hakkımda",
    "nav.skills": "Yetenekler",
    "nav.projects": "Projeler",
    "nav.experience": "Deneyim",
    "nav.education": "Eğitim",
    "nav.contact": "İletişim",
    "nav.gamingBtn": "Oyunlarım / Tudy Gaming Hub",

    "hero.status": "İnteraktif Portföy & CV · Yeni Projelere Açık",
    "hero.role": "AI Developer & Bilgisayar Programcısı",
    "hero.summary":
      "Yapay zeka destekli yazılım geliştirme, gerçek zamanlı çok oyunculu web uygulamaları, oyun mekanikleri ve sistem mimarileri üzerine çalışan geliştirici. Fikirleri hızlı, ölçeklenebilir ve etkileşimli dijital deneyimlere dönüştürüyorum.",
    "hero.ctaProjects": "Projelerimi İncele",
    "hero.ctaGaming": "Tudy Gaming Hub'da Oyna",
    "hero.ctaPrint": "CV Yazdır / PDF",
    "hero.stat1": "Yazılım Geliştirme",
    "hero.stat2": "Web & Çok Oyunculu",
    "hero.stat3": "Upper Intermediate",

    "card.roleKey": "Rol",
    "card.roleVal": "AI Developer",
    "card.eduKey": "Eğitim",
    "card.eduVal": "ISUBÜ · Bilgisayar Prog.",
    "card.langKey": "Dil",
    "card.langVal": "Türkçe · İngilizce (B2)",
    "card.focusKey": "Odak",
    "card.focusVal": "AI · Web · Oyun · Sistem",
    "card.contactBtn": "İletişim",

    "about.eyebrow": "01 / HAKKIMDA",
    "about.title": "Hakkımda & Dil Yetkinliği",
    "about.bioTitle": "Yazılım, Oyun ve Sistem Odaklı Yaklaşım",
    "about.bioP1":
      "Isparta Uygulamalı Bilimler Üniversitesi Bilgisayar Programcılığı öğrencisi ve AI Developer olarak modern yapay zeka araçlarını yazılım geliştirme süreçlerine entegre ediyorum. Gerçek zamanlı çok oyunculu web uygulamaları, özel Java sunucu eklentileri ve Godot Engine tabanlı 3D oyun sistemleri geliştiriyorum.",
    "about.bioP2":
      "Geçmişteki donanım teknisyenliği deneyimim sistemleri temel seviyede anlama yetkinliği kazandırırken, uluslararası otel operasyonlarındaki resepsiyon deneyimim güçlü iletişim, hızlı çözüm üretme ve ekip koordinasyonu becerilerimi pekiştirdi.",
    "about.langTitle": "Yabancı Dil",
    "about.langSubtitle": "Aktif sözlü ve yazılı iletişim",
    "about.enName": "İngilizce",
    "about.enNote":
      "Teknik dokümantasyon okuma, global geliştirici topluluklarıyla iletişim ve uluslararası misafir ilişkileri deneyimi.",
    "about.trName": "Türkçe",
    "about.trLevel": "Anadil",

    "skills.eyebrow": "02 / YETENEKLER",
    "skills.title": "Teknik Yetenekler & Araçlar",
    "skills.desc":
      "Yapay zeka destekli modern iş akışlarından gerçek zamanlı web ve oyun sistemlerine kadar aktif kullandığım teknolojiler.",
    "skills.aiTitle": "Yapay Zeka Araçları & AI Destekli Geliştirme",
    "skills.aiDesc":
      "Prompt mühendisliği, AI iş akışları, hızlı prototipleme ve kod otomasyonu",
    "skills.javaDesc":
      "Nesne yönelimli programlama, Paper API ve modüler eklenti mimarisi",
    "skills.nodeDesc":
      "Express sunucuları, WebSocket iletişim protokolleri ve oda bazlı gerçek zamanlı sistemler",
    "skills.webDesc":
      "Modern responsive arayüzler, etkileşimli UI tasarımları ve performans odaklı frontend",
    "skills.godotDesc":
      "3D birinci şahıs mekanikler, çok oyunculu lobi mimarisi ve mini oyun tasarımı",
    "skills.sqlDesc":
      "İlişkisel veritabanı tasarımı, kalıcı oyuncu verisi yönetimi ve hafif depolama çözümleri",
    "skills.hwTitle": "Donanım & Sistem Bakımı",
    "skills.hwDesc":
      "PC donanım kurulumu, bileşen arıza tespiti, performans optimizasyonu ve teknik servis süreçleri",

    "projects.eyebrow": "03 / PROJELER",
    "projects.title": "Öne Çıkan Projeler",
    "projects.desc":
      "Gerçek zamanlı web platformlarından oyun sunucu eklentilerine ve 3D çok oyunculu projelere kadar geliştirdiğim çalışmalar.",
    "projects.p1Badge": "Canlı Web Uygulaması",
    "projects.p1Desc":
      "Node.js, Express ve Socket.io ile geliştirilmiş, oda kodlu gerçek zamanlı çok oyunculu mini oyun platformu. Arkadaşlarınızla anında oda oluşturup tarayıcı üzerinden düşük gecikmeli mini oyunlar oynayabilirsiniz.",
    "projects.p1Tag": "Oda Kodlu Çok Oyunculu",
    "projects.p1Cta": "Canlı Oyna",
    "projects.sourceCode": "Kaynak Kod",
    "projects.p2Badge": "Java Sunucu Eklentileri",
    "projects.p2Title": "TudyProjects – Özel Minecraft Java Eklentileri",
    "projects.p2Desc":
      "Paper API ve SQLite veritabanı kullanılarak geliştirilen modüler sunucu eklentileri (ev/arkadaşlık sistemleri, özel arayüzler). Yüksek performanslı veri kalıcılığı ve kullanıcı dostu envanter menüleriyle sunucu deneyimini zenginleştirir.",
    "projects.p2Tag": "Özel Arayüz (GUI)",
    "projects.viewGithub": "GitHub'da İncele",
    "projects.p3Badge": "Geliştirme Aşamasında",
    "projects.p3Title": "3D Multiplayer Parti Oyunu",
    "projects.p3Desc":
      "Godot Engine ile geliştirilen, 3D lobi, rol mekanikleri ve mini oyunlar içeren birinci şahıs çok oyunculu oyun projesi. Akıcı ağ senkronizasyonu ve dinamik parti turu sistemi üzerine inşa edilmektedir.",
    "projects.p3Tag": "Rol & Mini Oyunlar",
    "projects.p3Status": "Aktif geliştirme · Yakında",

    "exp.eyebrow": "04 / İŞ DENEYİMİ",
    "exp.title": "Kariyer Zaman Çizelgesi",
    "exp.desc":
      "Donanım teknik desteğinden uluslararası misafir operasyonlarına ve yapay zeka destekli yazılım geliştirmeye uzanan yolculuğum.",
    "exp.e1Org": "Bağımsız / Proje Bazlı Geliştirme",
    "exp.e1Date": "Güncel",
    "exp.e1Desc":
      "Yapay zeka destekli yazılım, web ve oyun projeleri geliştirme. Modern AI araçları ile hızlı prototipleme, gerçek zamanlı web platformları (Node.js & Socket.io), Java sunucu eklentileri ve Godot Engine 3D projelerinin uçtan uca geliştirilmesi.",
    "exp.e2Role": "Resepsiyonist",
    "exp.e2Tag": "Operasyon & İletişim",
    "exp.e2Desc":
      "Misafir ilişkileri, operasyon yönetimi ve İngilizce iletişim. Uluslararası misafirlerle aktif iletişim, giriş-çıkış süreçlerinin koordinasyonu ve yüksek tempolu ön büro operasyonlarının yönetimi.",
    "exp.e3Role": "Donanım Teknisyeni",
    "exp.e3Tag": "Donanım & Teknik Destek",
    "exp.e3Desc":
      "PC donanım kurulumu, arıza tespiti ve teknik destek. Masaüstü ve dizüstü sistemlerin toplanması, bileşen bazlı arıza analizi, bakım ve müşteri teknik destek süreçlerinin yürütülmesi.",
    "exp.e4Role": "Stajyer",
    "exp.e4Tag": "Teknik Servis Stajı",
    "exp.e4Desc":
      "Teknik servis ve donanım/yazılım destek süreçleri. İşletim sistemi kurulumu, donanım bakımı, yazılım sorun giderme ve servis iş akışlarında uygulamalı deneyim.",

    "edu.eyebrow": "05 / EĞİTİM",
    "edu.title": "Eğitim Geçmişi",
    "edu.school": "Isparta Uygulamalı Bilimler Üniversitesi",
    "edu.degree": "Bilgisayar Programcılığı",
    "edu.desc":
      "Algoritma tasarımı, nesne yönelimli programlama, web teknolojileri, veritabanı yönetimi ve modern yazılım mühendisliği temelleri üzerine uygulamalı ön lisans eğitimi.",
    "edu.tag1": "Algoritmalar & Veri Yapıları",
    "edu.tag2": "Web Programlama",
    "edu.tag3": "Nesne Yönelimli Programlama",
    "edu.tag4": "Veritabanı Sistemleri",

    "contact.eyebrow": "06 / İLETİŞİM",
    "contact.title": "Benimle İletişime Geçin",
    "contact.desc":
      "Yeni projeler, iş birlikleri veya yazılım fırsatları için aşağıdaki kanallardan ulaşabilirsiniz.",
    "contact.githubSub": "Projeler & açık kaynak çalışmalar",
    "contact.linkedinSub": "Profesyonel ağ & kariyer profili",
    "contact.emailLabel": "E-posta",
    "contact.emailSub": "Doğrudan mesaj gönderin",
    "contact.copy": "Kopyala",
    "contact.copied": "E-posta adresi kopyalandı!",

    "footer.rights": "Tüm hakları saklıdır.",
    "footer.backTop": "Yukarı Çık ↑",
  },

  en: {
    pageTitle: "Ekin Yıldız — AI Developer & Computer Programmer",
    pageDescription:
      "Ekin Yıldız — AI Developer & Computer Programmer. Portfolio and interactive CV focused on AI-assisted software engineering, real-time web applications, game development, and systems.",
    "nav.about": "About",
    "nav.skills": "Skills",
    "nav.projects": "Projects",
    "nav.experience": "Experience",
    "nav.education": "Education",
    "nav.contact": "Contact",
    "nav.gamingBtn": "My Games / Tudy Gaming Hub",

    "hero.status": "Interactive Portfolio & CV · Open to Opportunities",
    "hero.role": "AI Developer & Computer Programmer",
    "hero.summary":
      "Developer focused on AI-assisted software engineering, real-time multiplayer web applications, game mechanics, and systems architecture. Turning ideas into fast, scalable, and interactive digital experiences.",
    "hero.ctaProjects": "Explore Projects",
    "hero.ctaGaming": "Play on Tudy Gaming Hub",
    "hero.ctaPrint": "Print CV / PDF",
    "hero.stat1": "Software Development",
    "hero.stat2": "Web & Multiplayer",
    "hero.stat3": "Upper Intermediate",

    "card.roleKey": "Role",
    "card.roleVal": "AI Developer",
    "card.eduKey": "Education",
    "card.eduVal": "ISUBU · Computer Prog.",
    "card.langKey": "Languages",
    "card.langVal": "Turkish · English (B2)",
    "card.focusKey": "Focus",
    "card.focusVal": "AI · Web · Games · Systems",
    "card.contactBtn": "Contact",

    "about.eyebrow": "01 / ABOUT",
    "about.title": "About Me & Language Proficiency",
    "about.bioTitle": "Software, Games & Systems-Driven Mindset",
    "about.bioP1":
      "As a Computer Programming student at Isparta University of Applied Sciences and an AI Developer, I integrate modern AI tools into end-to-end software development workflows. I build real-time multiplayer web apps, custom Java server plugins, and 3D game systems in Godot Engine.",
    "about.bioP2":
      "My hands-on background in PC hardware diagnostics gives me a strong foundation in how systems operate under the hood, while front-office experience in international hospitality sharpened my communication, problem-solving, and team coordination skills.",
    "about.langTitle": "Languages",
    "about.langSubtitle": "Active spoken & written communication",
    "about.enName": "English",
    "about.enNote":
      "Comfortable with technical documentation, global developer communities, and international guest communication.",
    "about.trName": "Turkish",
    "about.trLevel": "Native",

    "skills.eyebrow": "02 / SKILLS",
    "skills.title": "Technical Skills & Stack",
    "skills.desc":
      "Core technologies and workflows I actively use across AI-assisted software, real-time web, game engines, and hardware systems.",
    "skills.aiTitle": "AI Tools & AI-Assisted Development",
    "skills.aiDesc":
      "Prompt engineering, modern AI workflows, rapid prototyping, and intelligent code automation",
    "skills.javaDesc":
      "Object-oriented programming, Paper API, and modular server plugin architecture",
    "skills.nodeDesc":
      "Express servers, WebSocket communication protocols, and room-based real-time systems",
    "skills.webDesc":
      "Modern responsive interfaces, interactive UI craft, and performance-focused frontend",
    "skills.godotDesc":
      "3D first-person mechanics, multiplayer lobby architecture, and mini-game systems",
    "skills.sqlDesc":
      "Relational schema design, persistent player data storage, and lightweight embedded databases",
    "skills.hwTitle": "Hardware & System Maintenance",
    "skills.hwDesc":
      "PC assembly, component-level diagnostics, performance tuning, and technical support workflows",

    "projects.eyebrow": "03 / PROJECTS",
    "projects.title": "Featured Projects",
    "projects.desc":
      "Selected work spanning real-time web gaming platforms, modular Java server plugins, and 3D multiplayer games.",
    "projects.p1Badge": "Live Web Application",
    "projects.p1Desc":
      "A room-code-based real-time multiplayer mini-game platform built with Node.js, Express, and Socket.io. Create an instant room with friends and play low-latency browser mini-games together.",
    "projects.p1Tag": "Room-Code Multiplayer",
    "projects.p1Cta": "Play Live",
    "projects.sourceCode": "Source Code",
    "projects.p2Badge": "Java Server Plugins",
    "projects.p2Title": "TudyProjects – Custom Minecraft Java Plugins",
    "projects.p2Desc":
      "Modular server plugins developed using Paper API and SQLite database, including home/friend systems and custom GUI interfaces built for responsive player progression and reliability.",
    "projects.p2Tag": "Custom GUI",
    "projects.viewGithub": "View on GitHub",
    "projects.p3Badge": "In Development",
    "projects.p3Title": "3D Multiplayer Party Game",
    "projects.p3Desc":
      "A first-person multiplayer game built with Godot Engine featuring a 3D lobby, role-based mechanics, and fast-paced mini-games powered by smooth network synchronization.",
    "projects.p3Tag": "Roles & Mini-Games",
    "projects.p3Status": "Active development · Coming soon",

    "exp.eyebrow": "04 / EXPERIENCE",
    "exp.title": "Career Timeline",
    "exp.desc":
      "My path from PC hardware diagnostics and international hospitality operations to AI-assisted software and game development.",
    "exp.e1Org": "Independent / Project-Based Development",
    "exp.e1Date": "Present",
    "exp.e1Desc":
      "Developing AI-assisted software, web, and game projects. Rapid prototyping with modern AI tools and building real-time web apps (Node.js & Socket.io), custom Java server plugins, and 3D Godot Engine experiences.",
    "exp.e2Role": "Receptionist",
    "exp.e2Tag": "Operations & Guest Relations",
    "exp.e2Desc":
      "Guest relations, front-office operations management, and English communication. Coordinating check-in/out operations, resolving guest inquiries, and communicating daily with international travelers.",
    "exp.e3Role": "Hardware Technician",
    "exp.e3Tag": "Hardware & Technical Support",
    "exp.e3Desc":
      "PC hardware installation, fault diagnostics, and technical support. Building custom desktop/laptop setups, troubleshooting component issues, and delivering hands-on customer support.",
    "exp.e4Role": "Intern",
    "exp.e4Tag": "Technical Service Internship",
    "exp.e4Desc":
      "Technical service and hardware/software support processes. Practical experience with OS deployment, preventive maintenance, software troubleshooting, and repair workflows.",

    "edu.eyebrow": "05 / EDUCATION",
    "edu.title": "Education",
    "edu.school": "Isparta University of Applied Sciences",
    "edu.degree": "Computer Programming",
    "edu.desc":
      "Applied associate degree focused on algorithm design, object-oriented programming, web technologies, relational databases, and core software engineering.",
    "edu.tag1": "Algorithms & Data Structures",
    "edu.tag2": "Web Programming",
    "edu.tag3": "Object-Oriented Programming",
    "edu.tag4": "Database Systems",

    "contact.eyebrow": "06 / CONTACT",
    "contact.title": "Get In Touch",
    "contact.desc":
      "Feel free to reach out for collaborations, new projects, or developer opportunities.",
    "contact.githubSub": "Projects & open-source repositories",
    "contact.linkedinSub": "Professional network & career profile",
    "contact.emailLabel": "Email",
    "contact.emailSub": "Send a direct message",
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

  // 1. Apply centralized SITE_CONFIG links & text
  function applySiteConfig() {
    const configLinks = {
      tudyGamingHub: SITE_CONFIG.tudyGamingHub,
      github: SITE_CONFIG.github,
      linkedin: SITE_CONFIG.linkedin,
      emailHref: `mailto:${SITE_CONFIG.emailAddress}`,
    };

    document.querySelectorAll("[data-config-link]").forEach((el) => {
      const key = el.getAttribute("data-config-link");
      const url = configLinks[key];
      if (!url) return;
      // Only overwrite if user updated SITE_CONFIG or element still uses placeholder
      const currentHref = el.getAttribute("href") || "";
      if (url !== "[RENDER_LINKIN]" || currentHref === "" || currentHref === "[RENDER_LINKIN]") {
        el.setAttribute("href", url);
      }
    });

    document.querySelectorAll("[data-config-text]").forEach((el) => {
      const key = el.getAttribute("data-config-text");
      if (SITE_CONFIG[key]) {
        el.textContent = SITE_CONFIG[key];
      }
    });
  }

  // 2. Language Switcher (Default: TR)
  function setLanguage(lang) {
    if (!I18N[lang]) return;
    currentLang = lang;
    const dict = I18N[lang];

    document.documentElement.lang = lang;
    document.title = dict.pageTitle;

    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", dict.pageDescription);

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

  // 3. Mobile Navigation Drawer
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
      if (window.innerWidth > 1140) closeMenu();
    });
  }

  // 4. Scroll Progress & Header Elevation & Active Nav Spy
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

  // 5. Scroll Reveal Animations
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

  // 6. Subtle Cursor Spotlight Effect on Glass Cards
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

  // 7. Copy Email & Print CV Actions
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
          // Fallback copy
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

    const printBtn = document.getElementById("printCvBtn");
    if (printBtn) {
      printBtn.addEventListener("click", () => window.print());
    }

    const yearEl = document.getElementById("currentYear");
    if (yearEl) {
      yearEl.textContent = String(new Date().getFullYear());
    }
  }

  applySiteConfig();
  initLanguage();
  initMobileMenu();
  initScrollTracking();
  initRevealAnimations();
  initSpotlightCards();
  initUtilityActions();
})();
