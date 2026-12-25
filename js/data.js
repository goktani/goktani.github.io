/**
 * Göktan İren — Kişisel Portföy Veri Kaynağı (TR / EN)
 * Tüm metinler, deneyimler, projeler, yetenekler, makaleler ve sertifikalar
 * bu dosyadan yönetilir. Kodlara dokunmadan yeni kayıt ekleyebilirsiniz.
 */
window.PORTFOLIO_DATA = {
  config: {
    githubUsername: "goktani",
    email: "34goktan60@gmail.com",
    // Ücretsiz Web3Forms anahtarınızı buraya eklerseniz form doğrudan e-posta gönderir.
    // Boş bırakıldığında ziyaretçinin e-posta uygulamasında hazır dolu taslak açılır.
    web3formsAccessKey: "",
    // Cloudflare Worker adresinizi buraya eklediğinizde canlı Gemini AI sohbeti aktif olur.
    // Boş bırakıldığında yerleşik hızlı asistan modu çalışır.
    chatbotWorkerUrl: "https://goktani.34goktan60.workers.dev/",
    cvPaths: {
      tr: "assets/cv/Goktan-Iren-CV-TR.pdf",
      en: "assets/cv/Goktan-Iren-CV-EN.pdf"
    },
    socials: {
      linkedin: "https://www.linkedin.com/in/goktani/",
      github: "https://github.com/goktani/",
      kaggle: "https://www.kaggle.com/goktani",
      medium: "https://medium.com/@goktani"
    }
  },

  tr: {
    meta: {
      title: "Göktan İren | Junior Satış Öncesi Mühendisi — Yapay Zeka & Bilgisayarlı Görü",
      description:
        "Bilgisayar Mühendisi Göktan İren'in kişisel portföyü. Yapay zeka, bilgisayarlı görü, kurumsal video analitik PoC çözümleri, projeler ve teknik yazılar."
    },
    nav: {
      about: "Hakkımda",
      experience: "Deneyim",
      projects: "Projeler",
      skills: "Yetenekler",
      writing: "Yazılar & Sertifikalar",
      contact: "İletişim"
    },
    hero: {
      badge: "ODYA Teknoloji · Junior Satış Öncesi Mühendisi",
      greeting: "Merhaba, ben",
      name: "Göktan İren",
      role: "Junior Satış Öncesi Mühendisi | Yapay Zeka & Bilgisayarlı Görü",
      location: "İstanbul, Türkiye",
      summary:
        "Bilgisayar Mühendisliği alanında güçlü bir temele sahip, Yapay Zeka ve Bilgisayarlı Görü teknolojilerinde uzmanlaşmış Junior Satış Öncesi Mühendisiyim. Kurumsal düzeydeki video analitik projeleri için teknik çözümler tasarlama, PoC süreçlerini yönetme ve GPU/CPU/RAM donanım gereksinimlerini yapılandırma konusunda deneyimliyim. Karmaşık teknik gereksinimler ile iş hedefleri arasında köprü kurarak dijital dönüşüm ihtiyaçlarına yönelik özelleştirilmiş çözümler sunuyorum.",
      primaryCta: "CV İndir (TR)",
      altCvLabel: "EN PDF",
      secondaryCta: "Projeleri İncele"
    },
    highlights: [
      { value: "3.28 / 4.00", label: "Bilgisayar Müh. GPA (Giresun Üniv.)" },
      { value: "PoC & RFP/RFI", label: "Kurumsal Video Analitik & Donanım Mimarisi" },
      { value: "90 Puan", label: "TEKNOFEST 2024 Yarı Finalist" },
      { value: "AI & CV", label: "YOLOv8/v11, PyTorch & Teknik Yazarlık" }
    ],
    sections: {
      experience: {
        eyebrow: "KARİYER & EĞİTİM",
        title: "Deneyim & Gönüllülük",
        subtitle: "Kurumsal satış öncesi mühendisliği, gerçek zamanlı bilgisayarlı görü ve toplumsal katkı adımlarım.",
        educationTitle: "Eğitim",
        languagesTitle: "Dil Yetkinlikleri",
        typeLabels: {
          work: "Profesyonel",
          international: "Uluslararası",
          volunteer: "Gönüllülük"
        }
      },
      projects: {
        eyebrow: "SEÇKİN ÇALIŞMALAR",
        title: "Öne Çıkan Projeler",
        subtitle: "Bilgisayarlı görü, IoT donanım-yazılım entegrasyonu ve veri bilimi alanlarında geliştirdiğim projeler.",
        filters: [
          { key: "all", label: "Tümü" },
          { key: "ai-cv", label: "YZ & Bilgisayarlı Görü" },
          { key: "iot-software", label: "IoT & Yazılım" },
          { key: "data-kaggle", label: "Veri Bilimi & Kaggle" }
        ],
        githubTitle: "GitHub'da Son Repolar",
        githubSubtitle: "GitHub profilimden (goktani) canlı olarak çekilen güncel açık kaynak çalışmalarım.",
        githubLoading: "GitHub repoları yükleniyor...",
        githubNoDesc: "Açık kaynak geliştirici deposu.",
        githubFallbackTitle: "GitHub Repolarını Doğrudan İnceleyin",
        githubFallbackDesc: "Şu anda canlı API bağlantısı kurulamadı. Tüm projelerimi ve kaynak kodlarını GitHub profilimde inceleyebilirsiniz.",
        githubFallbackCta: "GitHub Profiline Git",
        viewProject: "İncele"
      },
      skills: {
        eyebrow: "TEKNİK YETKİNLİKLER",
        title: "Yetenekler & Araç Seti",
        subtitle: "Hem geliştirme hem de kurumsal çözüm mimarisi süreçlerinde aktif kullandığım teknolojiler."
      },
      writing: {
        eyebrow: "YAYINLAR & GELİŞİM",
        title: "Teknik Yazılar & Sertifikalar",
        subtitle: "Medium üzerinde paylaştığım derin öğrenme rehberleri ve tamamladığım eğitim programları.",
        articlesTitle: "Medium Seçkisi",
        readMore: "Medium'da Oku",
        allArticles: "Tüm Yazıları Gör",
        certsTitle: "Sertifikalar & Programlar"
      },
      contact: {
        eyebrow: "İLETİŞİM",
        title: "Birlikte Çalışalım",
        subtitle: "Teknik iş birlikleri, projelerim veya bilgi paylaşımı için benimle doğrudan iletişime geçebilirsiniz.",
        emailLabel: "E-posta Adresi",
        copyBtn: "Kopyala",
        copiedBtn: "Kopyalandı!",
        copiedToast: "E-posta adresi panoya kopyalandı.",
        socialsTitle: "Platformlar",
        formTitle: "Mesaj Gönder",
        nameLabel: "Adınız Soyadınız",
        namePlaceholder: "Örn. Ahmet Yılmaz",
        emailInputLabel: "E-posta Adresiniz",
        emailPlaceholder: "ornek@sirket.com",
        subjectLabel: "Konu",
        subjectPlaceholder: "Proje / Teknik iş birliği hakkında",
        messageLabel: "Mesajınız",
        messagePlaceholder: "Merhaba Göktan, ...",
        submitBtn: "Mesaj Gönder",
        sendingBtn: "Gönderiliyor...",
        successWeb3: "Mesajınız başarıyla iletildi! En kısa sürede dönüş yapacağım.",
        successMailto: "E-posta uygulamanız mesaj taslağıyla birlikte açıldı. Gönder butonuna basarak iletebilirsiniz.",
        errorMsg: "Bir hata oluştu. Lütfen doğrudan 34goktan60@gmail.com adresine e-posta gönderin."
      }
    },
    experiences: [
      {
        company: "ODYA Teknoloji",
        role: "Junior Satış Öncesi Mühendisi",
        location: "İstanbul, Türkiye",
        period: "10/2025 – Devam Ediyor",
        type: "work",
        bullets: [
          "Irisity'nin gelişmiş görüntü işleme ve video analitik platformları için Kavram Kanıtlama (PoC) kurulumlarına liderlik etti.",
          "Kurumsal projeler için optimum donanım konfigürasyonlarını (GPU/CPU/RAM) boyutlandırarak tasarladı.",
          "Karmaşık kurumsal teknik gereksinimleri kapsamlı, yapay zeka odaklı RFP/RFI tekliflerine dönüştürdü."
        ]
      },
      {
        company: "Ayvos Bilgi Teknolojileri",
        role: "Yapay Zeka ve Görüntü İşleme Stajyeri",
        location: "İstanbul, Türkiye",
        period: "06/2025 – 09/2025",
        type: "work",
        bullets: [
          "Python, OpenCV ve TensorFlow kullanarak gerçek zamanlı bilgisayarlı görü iş akışları (pipeline) geliştirdi.",
          "YOLOv8 nesne tespit modellerine ince ayar (fine-tuning) yaptı; optimizasyon ve titiz teknik dokümantasyon süreçleriyle derin öğrenme dağıtımlarını iyileştirdi."
        ]
      },
      {
        company: "Outlier",
        role: "Freelance Yapay Zeka Eğitmeni",
        location: "Uzaktan",
        period: "09/2024 – 06/2026",
        type: "work",
        bullets: [
          "Büyük Dil Modellerinin (LLM) Türkçe doğal dil anlama ve kod üretme yeteneklerini önemli ölçüde geliştirmek amacıyla modelleri iyileştirdi.",
          "Karmaşık matematik ve fizik hesaplamalarında doğruluğu sağlamak için kapsamlı kalite güvence (QA) süreçleri yürüttü."
        ]
      },
      {
        company: "Noah's Ark Waterpark (Work and Travel)",
        role: "Görevli",
        location: "Wisconsin, ABD",
        period: "07/2024 – 10/2024",
        type: "international",
        bullets: [
          "Yüksek tempolu ve çok kültürlü bir çalışma ortamına hızla uyum sağlayarak uluslararası bir ekosistemde hızlı problem çözme ve güçlü kültürlerarası iletişim becerileri sergiledi."
        ]
      },
      {
        company: "Okul Destek Derneği",
        role: "Gönüllü Eğitmen",
        location: "Uzaktan / Türkiye",
        period: "06/2023 – Devam Ediyor",
        type: "volunteer",
        bullets: [
          "Depremden etkilenen bölgelerdeki ortaokul öğrencilerine temel Bilgisayar Bilimleri ve Yazılım Mühendisliği eğitimi verdi.",
          "Dijital okuryazarlığı artırmak amacıyla karmaşık teknik kavramları anlaşılır ve ilgi çekici bir müfredata dönüştürdü."
        ]
      }
    ],
    education: {
      school: "Giresun Üniversitesi",
      faculty: "Mühendislik Fakültesi",
      degree: "Bilgisayar Mühendisliği (Lisans)",
      location: "Giresun, Türkiye",
      period: "10/2021 – 01/2026",
      gpa: "GPA: 3.28 / 4.00"
    },
    spokenLanguages: [
      { name: "Türkçe", level: "Anadil (Native)" },
      { name: "İngilizce", level: "B2 (Upper-Intermediate)" }
    ],
    projects: [
      {
        title: "Vehicle License Plate Recognition (ALPR)",
        category: "ai-cv",
        categoryLabel: "YZ & Bilgisayarlı Görü",
        period: "GitHub Açık Kaynak",
        description:
          "Video akışları ve görsel veri setleri üzerinde YOLOv8 ile araç ve plaka tespiti, SORT algoritması ile çoklu nesne takibi ve OCR ile otomatik plaka metni çıkarma gerçekleştiren uçtan uca ALPR hattı.",
        tags: ["Python", "YOLOv8", "OpenCV", "SORT", "OCR"],
        links: [
          { label: "GitHub Repo", url: "https://github.com/goktani/vehicle-license-plate-recognition" }
        ]
      },
      {
        title: "postaX — Geleceğin Akıllı Posta Sistemi",
        category: "iot-software",
        categoryLabel: "IoT & Yazılım",
        period: "08/2024 – 06/2025",
        description:
          "ESP32-CAM donanım-yazılım entegrasyonunu geliştirerek güvenli erişim protokolleri, hareket tetiklemeli güvenlik özellikleri ve Telegram API üzerinden gerçek zamanlı kullanıcı bildirimleri sunan uçtan uca IoT akıllı posta kutusu.",
        tags: ["ESP32-CAM", "IoT", "Telegram API", "Gömülü Sistem"],
        links: [
          { label: "GitHub Profili", url: "https://github.com/goktani/" }
        ]
      },
      {
        title: "TEKNOFEST 2024 — İnsanlık Yararına Teknoloji",
        category: "iot-software",
        categoryLabel: "IoT & Yazılım",
        period: "08/2023 – 07/2024",
        description:
          "Multidisipliner bir ekiple iş birliği içinde ölçeklenebilir ve yenilikçi teknik çözümler geliştirerek yarı finale yükselen (90 puan) rekabetçi afet yönetimi yazılımı.",
        tags: ["Afet Yönetimi", "Yazılım Mimarisi", "TEKNOFEST", "90 Puan"],
        links: [
          { label: "LinkedIn", url: "https://www.linkedin.com/in/goktani/" }
        ]
      },
      {
        title: "Liquid Level Detection Dataset & Pipeline (YOLOv11)",
        category: "data-kaggle",
        categoryLabel: "Veri Bilimi & Kaggle",
        period: "Kaggle Veri Seti",
        description:
          "Endüstriyel kalite kontrolü ve kap içi sıvı/doluluk seviyesi kestirimi için YOLOv11 formatına göre yeniden yapılandırılmış ve veri artırma (augmentation) uygulanmış etiketli nesne tespiti veri seti.",
        tags: ["YOLOv11", "Veri Mühendisliği", "Bilgisayarlı Görü", "Kaggle"],
        links: [
          { label: "Kaggle", url: "https://www.kaggle.com/goktani" }
        ]
      },
      {
        title: "Glaucoma Detection with PyTorch & Grad-CAM",
        category: "ai-cv",
        categoryLabel: "YZ & Bilgisayarlı Görü",
        period: "Tıbbi Yapay Zeka",
        description:
          "Tıbbi görüntü sınıflandırmasında sınıf dengesizliği problemini Focal Loss ve EfficientNet mimarisiyle çözen, Grad-CAM görselleştirmeleriyle klinik açıklanabilirlik sunan derin öğrenme çalışması.",
        tags: ["PyTorch", "EfficientNet", "Focal Loss", "Grad-CAM"],
        links: [
          { label: "Medium Rehberi", url: "https://medium.com/@goktani" }
        ]
      },
      {
        title: "Blood Cell Anomaly Detection Pipeline",
        category: "data-kaggle",
        categoryLabel: "Veri Bilimi & Kaggle",
        period: "Medikal ML",
        description:
          "Tablo tabanlı medikal veriler üzerinde anomali tespiti, kapsamlı model doğrulama ve SHAP değerleriyle karar açıklanabilirliği sağlayan makine öğrenmesi iş akışı.",
        tags: ["Scikit-Learn", "SHAP", "Tabular ML", "Sağlık YZ"],
        links: [
          { label: "Kaggle", url: "https://www.kaggle.com/goktani" },
          { label: "Medium", url: "https://medium.com/@goktani" }
        ]
      }
    ],
    skills: [
      {
        title: "Programlama Dilleri",
        items: ["Python", "Java", "R", "SQL", "Swift (Temel)", "Kotlin (Temel)"]
      },
      {
        title: "Yapay Zeka & Bilgisayarlı Görü",
        items: [
          "TensorFlow",
          "PyTorch",
          "OpenCV",
          "YOLO (v8 / v11)",
          "Büyük Dil Modelleri (LLM)",
          "Prompt Mühendisliği",
          "Grad-CAM & SHAP"
        ]
      },
      {
        title: "Satış Öncesi & Çözüm Mimarisi",
        items: [
          "PoC Kurulumu & Yönetimi",
          "Donanım Boyutlandırma (GPU/CPU/RAM)",
          "RFP / RFI Hazırlama",
          "Teknik Dokümantasyon",
          "Video Analitik Platformları (Irisity)"
        ]
      },
      {
        title: "Araçlar & Platformlar",
        items: ["Git & GitHub", "ESP32 / Arduino (IoT)", "Kaggle", "Telegram API", "Linux / CLI"]
      }
    ],
    articles: [
      {
        title: "Building a Lifesaving AI: A Complete Guide to Glaucoma Detection with PyTorch",
        summary: "Tıbbi görüntü sınıflandırmasında veri dengesizliği, EfficientNet, Focal Loss ve Grad-CAM ile açıklanabilir yapay zeka uygulaması.",
        tag: "PyTorch · Medikal YZ",
        year: "2026",
        url: "https://medium.com/@goktani"
      },
      {
        title: "The Semantic Gap: Why Deep Learning Cannot Fuse Faces and Fingerprints Into a Shared Embedding Space",
        summary: "Çok modlu biyometrik kimlik doğrulama sistemlerinde yüz ve parmak izi gömme uzaylarının birleştirilmesindeki derin öğrenme sınırları.",
        tag: "Biyometri · Derin Öğrenme",
        year: "2026",
        url: "https://medium.com/@goktani"
      },
      {
        title: "Blood Cell Anomaly Detection: A Complete Tabular ML Pipeline",
        summary: "Kan hücresi verilerinde anomali tespiti için uçtan uca tablo ML hattı, model doğrulama stratejileri ve SHAP analizi.",
        tag: "Tabular ML · SHAP",
        year: "2026",
        url: "https://medium.com/@goktani"
      }
    ],
    certificates: [
      { title: "Kariyer Koçluğu Programı (Career Coaching Program)", issuer: "Lactalis", year: "2026" },
      { title: "Yapay Zeka Bootcamp", issuer: "Pupilica", year: "2025" },
      { title: "Veri Bilimi ve Yapay Zeka Mühendisliği Mini Bootcamp", issuer: "Miuul", year: "2024" },
      { title: "Veri Bilimi için Python Programlama", issuer: "Miuul", year: "2023" },
      { title: "Veri Analizi Bootcamp", issuer: "Global AI Hub", year: "2023" },
      { title: "Makine Öğrenmesi için Python", issuer: "Global AI Hub", year: "2023" },
      { title: "YetGen 21. Yüzyıl Yetkinlikleri Eğitim Programı", issuer: "Yetkin Gençler", year: "2022" }
    ],
    footer: {
      rights: "Tüm hakları saklıdır.",
      builtWith: "GitHub Pages üzerinde barındırılmak üzere saf HTML, CSS ve JavaScript ile geliştirildi."
    },
    chatbot: {
      fabLabel: "AI Asistan",
      title: "Göktan AI Asistan",
      subtitleLive: "Gemini AI ile güçlendirildi",
      subtitleLocal: "Hızlı Önizleme Modu · Gemini API'ye Hazır",
      welcome:
        "Merhaba! Ben Göktan İren'in portföy asistanıyım. ODYA Teknoloji'deki Presales deneyimi, Bilgisayarlı Görü projeleri veya teknik yetkinlikleri hakkında sorular sorabilirsiniz.",
      placeholder: "Göktan hakkında bir soru sorun...",
      sendLabel: "Gönder",
      resetLabel: "Sohbeti Sıfırla",
      closeLabel: "Kapat",
      thinking: "Yanıt hazırlanıyor...",
      errorGeneric:
        "Şu anda bağlantı kurulamadı. Dilerseniz 34goktan60@gmail.com adresinden doğrudan ulaşabilirsiniz.",
      rateLimit: "Çok fazla istek gönderildi. Lütfen 1 dakika sonra tekrar deneyin.",
      quickPrompts: [
        "ODYA'daki Presales rolü nedir?",
        "Bilgisayarlı görü projeleri neler?",
        "Hangi teknolojileri kullanıyor?"
      ]
    }
  },

  en: {
    meta: {
      title: "Göktan İren | Junior Presales Engineer — AI & Computer Vision",
      description:
        "Personal portfolio of Computer Engineer Göktan İren. Specializing in Artificial Intelligence, Computer Vision, enterprise video analytics PoC deployments, and technical writing."
    },
    nav: {
      about: "About",
      experience: "Experience",
      projects: "Projects",
      skills: "Skills",
      writing: "Writing & Certs",
      contact: "Contact"
    },
    hero: {
      badge: "ODYA Technology · Junior Presales Engineer",
      greeting: "Hi, I'm",
      name: "Göktan İren",
      role: "Junior Presales Engineer | AI & Computer Vision",
      location: "Istanbul, Turkey",
      summary:
        "Junior Presales Engineer with a strong foundation in Computer Engineering, specializing in Artificial Intelligence and Computer Vision technologies. Experienced in designing technical solutions, leading Proof of Concept (PoC) deployments, and configuring optimal GPU/CPU/RAM hardware specifications for enterprise-level video analytics projects—bridging complex technical requirements and business objectives.",
      primaryCta: "Download CV (EN)",
      altCvLabel: "TR PDF",
      secondaryCta: "View Projects"
    },
    highlights: [
      { value: "3.28 / 4.00", label: "Computer Eng. GPA (Giresun Univ.)" },
      { value: "PoC & RFP/RFI", label: "Enterprise Video Analytics & Sizing" },
      { value: "90 Points", label: "TEKNOFEST 2024 Semi-Finalist" },
      { value: "AI & CV", label: "YOLOv8/v11, PyTorch & Tech Writing" }
    ],
    sections: {
      experience: {
        eyebrow: "CAREER & EDUCATION",
        title: "Experience & Volunteering",
        subtitle: "My journey across enterprise presales engineering, real-time computer vision, and community impact.",
        educationTitle: "Education",
        languagesTitle: "Languages",
        typeLabels: {
          work: "Professional",
          international: "International",
          volunteer: "Volunteering"
        }
      },
      projects: {
        eyebrow: "SELECTED WORK",
        title: "Featured Projects",
        subtitle: "End-to-end engineering projects spanning computer vision, IoT hardware-software integration, and applied ML.",
        filters: [
          { key: "all", label: "All" },
          { key: "ai-cv", label: "AI & Computer Vision" },
          { key: "iot-software", label: "IoT & Software" },
          { key: "data-kaggle", label: "Data Science & Kaggle" }
        ],
        githubTitle: "Latest on GitHub",
        githubSubtitle: "Live open-source repositories fetched directly from my GitHub profile (goktani).",
        githubLoading: "Loading GitHub repositories...",
        githubNoDesc: "Open-source developer repository.",
        githubFallbackTitle: "Explore Repositories Directly on GitHub",
        githubFallbackDesc: "Live API connection is currently unavailable. You can browse all repositories and source code directly on my GitHub profile.",
        githubFallbackCta: "Visit GitHub Profile",
        viewProject: "Explore"
      },
      skills: {
        eyebrow: "TECHNICAL STACK",
        title: "Skills & Tooling",
        subtitle: "Technologies and architectures I actively use across engineering development and enterprise presales."
      },
      writing: {
        eyebrow: "PUBLICATIONS & GROWTH",
        title: "Technical Writing & Certificates",
        subtitle: "Deep learning guides published on Medium and completed industry bootcamps.",
        articlesTitle: "Featured Medium Articles",
        readMore: "Read on Medium",
        allArticles: "View All Articles",
        certsTitle: "Certificates & Programs"
      },
      contact: {
        eyebrow: "GET IN TOUCH",
        title: "Let's Connect",
        subtitle: "Feel free to reach out for technical collaborations, networking, or questions about my work.",
        emailLabel: "Email Address",
        copyBtn: "Copy",
        copiedBtn: "Copied!",
        copiedToast: "Email address copied to clipboard.",
        socialsTitle: "Profiles",
        formTitle: "Send a Message",
        nameLabel: "Full Name",
        namePlaceholder: "e.g. Alex Taylor",
        emailInputLabel: "Your Email",
        emailPlaceholder: "you@company.com",
        subjectLabel: "Subject",
        subjectPlaceholder: "Regarding a project / collaboration",
        messageLabel: "Message",
        messagePlaceholder: "Hi Göktan, ...",
        submitBtn: "Send Message",
        sendingBtn: "Sending...",
        successWeb3: "Your message has been sent! I'll get back to you shortly.",
        successMailto: "Your email client opened with the pre-filled draft. Just hit send to deliver it.",
        errorMsg: "Something went wrong. Please email me directly at 34goktan60@gmail.com."
      }
    },
    experiences: [
      {
        company: "ODYA Technology",
        role: "Junior Presales Engineer",
        location: "Istanbul, Turkey",
        period: "10/2025 – Present",
        type: "work",
        bullets: [
          "Spearheaded Proof of Concept (PoC) deployments for Irisity's advanced image processing and video analytics platforms.",
          "Architected optimal hardware configurations (GPU/CPU/RAM) tailored to enterprise deployment workloads.",
          "Translated complex enterprise requirements into comprehensive, AI-driven RFP/RFI technical proposals."
        ]
      },
      {
        company: "Ayvos Bilgi Teknolojileri",
        role: "AI and Image Processing Intern",
        location: "Istanbul, Turkey",
        period: "06/2025 – 09/2025",
        type: "work",
        bullets: [
          "Developed real-time computer vision pipelines using Python, OpenCV, and TensorFlow.",
          "Fine-tuned YOLOv8 object detection models, streamlining deep learning deployments through optimization and rigorous technical documentation."
        ]
      },
      {
        company: "Outlier",
        role: "Freelance AI Trainer",
        location: "Remote",
        period: "09/2024 – 06/2026",
        type: "work",
        bullets: [
          "Refined Large Language Models (LLMs) to significantly enhance Turkish natural language comprehension and code-generation capabilities.",
          "Conducted rigorous quality assurance to ensure accuracy across complex mathematical and physics computations."
        ]
      },
      {
        company: "Noah's Ark Waterpark (Work and Travel)",
        role: "Attendant",
        location: "Wisconsin, USA",
        period: "07/2024 – 10/2024",
        type: "international",
        bullets: [
          "Successfully navigated a high-paced, multicultural environment, demonstrating rapid problem-solving and strong cross-cultural communication skills."
        ]
      },
      {
        company: "Okul Destek Derneği",
        role: "Volunteer Educator",
        location: "Remote / Turkey",
        period: "06/2023 – Present",
        type: "volunteer",
        bullets: [
          "Delivered foundational Computer Science and Software Engineering education to secondary school students in earthquake-affected regions.",
          "Translated complex technical concepts into accessible, engaging curriculum to foster digital literacy."
        ]
      }
    ],
    education: {
      school: "Giresun University",
      faculty: "Faculty of Engineering",
      degree: "B.Sc. in Computer Engineering",
      location: "Giresun, Turkey",
      period: "10/2021 – 01/2026",
      gpa: "GPA: 3.28 / 4.00"
    },
    spokenLanguages: [
      { name: "Turkish", level: "Native" },
      { name: "English", level: "B2 (Upper-Intermediate)" }
    ],
    projects: [
      {
        title: "Vehicle License Plate Recognition (ALPR)",
        category: "ai-cv",
        categoryLabel: "AI & Computer Vision",
        period: "GitHub Open Source",
        description:
          "End-to-end Automatic License Plate Recognition pipeline combining YOLOv8 for vehicle/plate detection, SORT for multi-object tracking, and OCR for text extraction across videos and image datasets.",
        tags: ["Python", "YOLOv8", "OpenCV", "SORT", "OCR"],
        links: [
          { label: "GitHub Repo", url: "https://github.com/goktani/vehicle-license-plate-recognition" }
        ]
      },
      {
        title: "postaX — The Smart Mail System of the Future",
        category: "iot-software",
        categoryLabel: "IoT & Software",
        period: "08/2024 – 06/2025",
        description:
          "Co-developed an end-to-end IoT smart mailbox product, engineering ESP32-CAM hardware-software integration to deliver secure access protocols, motion-triggered security, and real-time Telegram API alerts.",
        tags: ["ESP32-CAM", "IoT", "Telegram API", "Embedded"],
        links: [
          { label: "GitHub Profile", url: "https://github.com/goktani/" }
        ]
      },
      {
        title: "TEKNOFEST 2024 — Technology for the Benefit of Humanity",
        category: "iot-software",
        categoryLabel: "IoT & Software",
        period: "08/2023 – 07/2024",
        description:
          "Engineered a competitive disaster management software product within a multidisciplinary team, advancing to the semi-finals (scoring 90 points) with scalable technical solutions.",
        tags: ["Disaster Tech", "Software Architecture", "TEKNOFEST", "90 Pts"],
        links: [
          { label: "LinkedIn", url: "https://www.linkedin.com/in/goktani/" }
        ]
      },
      {
        title: "Liquid Level Detection Dataset & Pipeline (YOLOv11)",
        category: "data-kaggle",
        categoryLabel: "Data Science & Kaggle",
        period: "Kaggle Dataset",
        description:
          "Augmented and restructured object detection dataset optimized for industrial container fill-level and fluid estimation workflows using YOLOv11.",
        tags: ["YOLOv11", "Dataset Engineering", "Computer Vision", "Kaggle"],
        links: [
          { label: "Kaggle", url: "https://www.kaggle.com/goktani" }
        ]
      },
      {
        title: "Glaucoma Detection with PyTorch & Grad-CAM",
        category: "ai-cv",
        categoryLabel: "AI & Computer Vision",
        period: "Medical AI",
        description:
          "Medical image classification pipeline addressing class imbalance with EfficientNet and Focal Loss, paired with Grad-CAM visual explainability.",
        tags: ["PyTorch", "EfficientNet", "Focal Loss", "Grad-CAM"],
        links: [
          { label: "Medium Guide", url: "https://medium.com/@goktani" }
        ]
      },
      {
        title: "Blood Cell Anomaly Detection Pipeline",
        category: "data-kaggle",
        categoryLabel: "Data Science & Kaggle",
        period: "Healthcare ML",
        description:
          "Complete tabular medical machine learning pipeline featuring rigorous model validation, anomaly classification, and SHAP explainability.",
        tags: ["Scikit-Learn", "SHAP", "Tabular ML", "Healthcare AI"],
        links: [
          { label: "Kaggle", url: "https://www.kaggle.com/goktani" },
          { label: "Medium", url: "https://medium.com/@goktani" }
        ]
      }
    ],
    skills: [
      {
        title: "Programming Languages",
        items: ["Python", "Java", "R", "SQL", "Swift (Basic)", "Kotlin (Basic)"]
      },
      {
        title: "AI & Computer Vision",
        items: [
          "TensorFlow",
          "PyTorch",
          "OpenCV",
          "YOLO (v8 / v11)",
          "Large Language Models (LLMs)",
          "Prompt Engineering",
          "Grad-CAM & SHAP"
        ]
      },
      {
        title: "Presales & Solution Architecture",
        items: [
          "PoC Deployment",
          "Hardware Sizing (GPU/CPU/RAM)",
          "RFP / RFI Preparation",
          "Technical Documentation",
          "Enterprise Video Analytics (Irisity)"
        ]
      },
      {
        title: "Tools & Platforms",
        items: ["Git & GitHub", "ESP32 / Arduino (IoT)", "Kaggle", "Telegram API", "Linux / CLI"]
      }
    ],
    articles: [
      {
        title: "Building a Lifesaving AI: A Complete Guide to Glaucoma Detection with PyTorch",
        summary: "Handling medical image class imbalance using EfficientNet, Focal Loss, and Grad-CAM explainability in PyTorch.",
        tag: "PyTorch · Medical AI",
        year: "2026",
        url: "https://medium.com/@goktani"
      },
      {
        title: "The Semantic Gap: Why Deep Learning Cannot Fuse Faces and Fingerprints Into a Shared Embedding Space",
        summary: "Exploring deep representation boundaries when fusing distinct biometric modalities in authentication systems.",
        tag: "Biometrics · Deep Learning",
        year: "2026",
        url: "https://medium.com/@goktani"
      },
      {
        title: "Blood Cell Anomaly Detection: A Complete Tabular ML Pipeline",
        summary: "End-to-end tabular medical ML workflow with cross-validation and SHAP interpretability.",
        tag: "Tabular ML · SHAP",
        year: "2026",
        url: "https://medium.com/@goktani"
      }
    ],
    certificates: [
      { title: "Career Coaching Program", issuer: "Lactalis", year: "2026" },
      { title: "Artificial Intelligence Bootcamp", issuer: "Pupilica", year: "2025" },
      { title: "Data Science and AI Engineering Mini Bootcamp", issuer: "Miuul", year: "2024" },
      { title: "Python Programming for Data Science", issuer: "Miuul", year: "2023" },
      { title: "Data Analysis Bootcamp", issuer: "Global AI Hub", year: "2023" },
      { title: "Python for Machine Learning", issuer: "Global AI Hub", year: "2023" },
      { title: "YetGen 21st Century Competencies Program", issuer: "Yetkin Gençler", year: "2022" }
    ],
    footer: {
      rights: "All rights reserved.",
      builtWith: "Built with clean HTML, CSS, and Vanilla JavaScript for GitHub Pages."
    },
    chatbot: {
      fabLabel: "Ask AI",
      title: "Göktan AI Assistant",
      subtitleLive: "Powered by Gemini AI",
      subtitleLocal: "Quick Preview Mode · Gemini API Ready",
      welcome:
        "Hi! I'm Göktan İren's portfolio assistant. Feel free to ask about his Presales Engineering experience at ODYA, Computer Vision projects, or technical stack.",
      placeholder: "Ask anything about Göktan...",
      sendLabel: "Send",
      resetLabel: "Reset Chat",
      closeLabel: "Close",
      thinking: "Thinking...",
      errorGeneric:
        "Unable to connect right now. You can reach Göktan directly at 34goktan60@gmail.com.",
      rateLimit: "Too many requests. Please try again in a minute.",
      quickPrompts: [
        "What is his Presales role?",
        "Computer Vision projects?",
        "What is his tech stack?"
      ]
    }
  }
};
