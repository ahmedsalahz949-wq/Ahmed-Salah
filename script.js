// Portfolio Starter JS (dark mode + simple language toggle + mailto form + mobile menu)

const $ = (sel) => document.querySelector(sel);
const $$ = (sel) => document.querySelectorAll(sel);

const THEME_KEY = "portfolio_theme";
const LANG_KEY = "portfolio_lang";

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  const icon = theme === "light" ? "🌙" : "☀️";
  const t1 = $("#themeToggle");
  const t2 = $("#themeToggleMobile");
  if (t1) t1.textContent = icon;
  if (t2) t2.textContent = icon + (theme === "light" ? "" : "");
}

function toggleTheme() {
  const current = document.documentElement.getAttribute("data-theme") || "dark";
  setTheme(current === "dark" ? "light" : "dark");
}

const I18N = {
  en: {
    portfolio:"Porfolio",
    Download_cv:"C.V.",
    hero_pill: "Student Specializing in Industrial and Energy Systems",
    hero_hi: "Hi, I'm",
    hero_name:"Ahmed Salah",

    hero_subtitle:
      "A Marine Engineering student passionate about the design, operation, and maintenance of marine systems.This portfolio showcases my academic and practical projects in ship engineering, propulsion systems, and marine equipment maintenance, reflecting my technical skills, hands-on experience, and readiness to work in the maritime sector.",
    hero_btn_projects: "View Projects",
    hero_btn_contact: "Contact Me",
    hero_location: "Qalyubia, Egypt",
    hero_degree: "East Port Said University of Technology",
    profile_role: "Technology student specializing in ship operation and maintenance",
    stat_projects: "Projects",
    stat_certificates: "Certificates",
    stat_internships: "Internships",

    about_title: "About Me",
    about_text:
      "Marine Maintenance Engineering Student passionate about ship operations and technical systems. Experienced in AutoCAD and hydraulic systems, with a strong commitment to OSHA safety protocols. Currently looking for hands-on internship opportunities at shipyards to bridge the gap between academic theory and maritime industry practice,Specialized in Non-Destructive Testing (NDT) Level I, focusing on quality control and welding inspection in marine structures.",
    about_highlights: "Highlights",
    hl1: "Participated in practical training in ship operation and maintenance",
    hl2: "FPassionate about structural design and proficient in AutoCAD",
    hl3: "Committed to safety procedures and teamwork in marine environmeCompleted NDT Level I training with KITE Inspection, gaining hands-on experience in specialized non-destructive testing techniquesnts",
    about_education: "Education",
    edu1: "East Port Said University of Technology",
    edu1b: "Ship Operation and Maintenance Program",
    edu2: "Expected Graduation: 2027",

    skills_title: "Skills",
    skills_tech: "Technical",
    skills_tools: "Tools",
    skills_soft: "Soft Skills",
    soft1: "Strong Communication and Teamwork Skills",
    soft2: "Analytical Problem-Solving and Decision-Making Skills",
    soft3: "Time management",

    projects_title: "Projects",
    p1_desc: "Worked on creating a pioneering Stern Tube material, the first of its kind.Enhanced performance, durability, and reliability for marine applications.Gained hands-on experience in material selection, testing, and marine engineering design.",
    p2_desc: "Completed NDT Level I training with KITE Inspection, gaining hands-on experience in specialized non-destructive testing techniques",
  

    contact_title: "Contact",
    contact_quick: "Quick Links",
    form_name: "Your name",
    form_email: "Your email",
    form_message: "Message",
    form_send: "Send",

    back_to_top: "Back to top ↑",
  },

  ar: {
    portfolio:"ملف الأعمال الشخصي",
    Download_cv:"السيرة الذاتية",

    hero_pill: "طالب متخصص في أنظمة الصناعة والطاقة",
    hero_hi: "مرحبًا، أنا",
    hero_name:"احمد صلاح",
    hero_subtitle:
      "طالب هندسة بحرية شغوف بتصميم وتشغيل وصيانة الأنظمة البحرية.تعرض هذه المحفظة مشاريعي الأكاديمية والتطبيقية في هندسة السفن، وأنظمة الدفع، وصيانة المعدات البحرية، مما يعكس مهاراتي التقنية وخبرتي العملية واستعدادي للعمل في القطاع البحري.",
    hero_btn_projects: "عرض المشاريع",
    hero_btn_contact: "تواصل معي",
    hero_location: "القليوبيه، مصر",
    hero_degree: "جامعة شرق بورسعيد التكنولوجية",
    profile_role: "طالب تكنولوجى فى مجال تشغيل وصيانه سفن",
    stat_projects: "المشاريع",
    stat_certificates: "الشهادات",
    stat_internships: "التدريبات",
    

    about_title: "نبذة عني",
    about_text:
      "طالب هندسة صيانة السفن، شغوف بعمليات السفن وأنظمتها التقنية. لديه خبرة في برنامج AutoCAD والأنظمة الهيدروليكية، مع التزام قوي ببروتوكولات السلامة والصحة المهنية (OSHA). يبحث حاليًا عن فرص تدريب عملي في أحواض بناء السفن لسد الفجوة بين النظرية الأكاديمية والتطبيق العملي في الصناعة البحرية. متخصص في الاختبارات غير المتلفة (NDT) المستوى الأول، مع التركيز على مراقبة الجودة وفحص اللحام في الهياكل البحرية.",
    about_highlights: "أبرز النقاط",
    hl1: "المشاركة في تدريب عملي في تشغيل وصيانة السفن",
    hl2: "شغوف بالتصميم الإنشائي وماهر في استخدام AutoCAD",
    hl3: "الالتزام بإجراءات السلامة والعمل الجماعي في البيئات البحريةأكملت تدريب NDT المستوى الأول مع KITE Inspection، واكتسبت خبرة عملية في تقنيات الاختبار غير المدمر المتخصصة.",
    about_education: "التعليم",
    edu1: "جامعة شرق بورسعيد التكنولوجية",
    edu1b: "برنامج تكنولوجيا تشغيل وصيانة السفن",
    edu2: "متوقع التخرج: 2027",

    skills_title: "المهارات",
    skills_tech: "المهارات التقنية",
    skills_tools: "الأدوات",
    skills_soft: "المهارات الشخصية",
    soft1: "مهارات قوية في التواصل والعمل الجماعي",
    soft2: "مهارات تحليلية في حل المشكلات واتخاذ القرارات",
    soft3: "إدارة الوقت",

    projects_title: "المشاريع",
    p1_desc: "العمل على تطوير مادة رائدة لأنبوب الدفة، الأولى من نوعها، مع تحسين الأداء والمتانة والموثوقية في التطبيقات البحرية، واكتساب خبرة عملية في اختيار المواد، الاختبار، وتصميم الهندسة البحرية.",
    p2_desc: "أكملت تدريب المستوى الأول في الاختبارات غير التدميرية (NDT) مع KITE Inspection، واكتسبت خبرة عملية في تقنيات الاختبار غير التدميري المتخصصة..",

    contact_title: "التواصل",
    contact_quick: "روابط سريعة",
    form_name: "الاسم",
    form_email: "البريد الإلكتروني",
    form_message: "الرسالة",
    form_send: "إرسال",

    back_to_top: "العودة إلى الأعلى ↑",



  },
};

function setLanguage(lang) {
  const dict = I18N[lang] || I18N.en;
  document.documentElement.lang = lang === "ar" ? "ar" : "en";
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";

  $$("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.textContent = dict[key];
  });

  const btn = $("#langToggle");
  const btnM = $("#langToggleMobile");
  const label = lang === "ar" ? "EN" : "AR";
  if (btn) btn.textContent = label;
  if (btnM) btnM.textContent = label;

  localStorage.setItem(LANG_KEY, lang);
}

function toggleLanguage() {
  const current = localStorage.getItem(LANG_KEY) || "en";
  setLanguage(current === "en" ? "ar" : "en");
}

function setupMobileMenu() {
  const burger = $("#burger");
  const menu = $("#mobileMenu");
  if (!burger || !menu) return;

  function closeMenu() {
    menu.hidden = true;
    burger.setAttribute("aria-expanded", "false");
  }

  burger.addEventListener("click", () => {
    const open = burger.getAttribute("aria-expanded") === "true";
    burger.setAttribute("aria-expanded", String(!open));
    menu.hidden = open;
  });

  $$(".mobileLink").forEach((a) => a.addEventListener("click", closeMenu));
}

function setupContactForm() {
  const form = $("#contactForm");
  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const message = String(data.get("message") || "").trim();

    const subject = encodeURIComponent(`Portfolio message from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);

    // Replace with your real email:
    const to = "you@example.com";
    window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
  });
}

function init() {
  // Footer year
  const y = $("#year");
  if (y) y.textContent = String(new Date().getFullYear());

  // Theme
  const savedTheme = localStorage.getItem(THEME_KEY) || "dark";
  setTheme(savedTheme);
  $("#themeToggle")?.addEventListener("click", toggleTheme);
  $("#themeToggleMobile")?.addEventListener("click", toggleTheme);

  // Language
  const savedLang = localStorage.getItem(LANG_KEY) || "en";
  setLanguage(savedLang);
  $("#langToggle")?.addEventListener("click", toggleLanguage);
  $("#langToggleMobile")?.addEventListener("click", toggleLanguage);

  setupMobileMenu();
  setupContactForm();
}

document.addEventListener("DOMContentLoaded", init);
