const T = {
  ru: {
    navProjects: "Проекты",
    navAbout: "Обо мне",
    navSkills: "Навыки",
    navContact: "Контакты",
    eyebrow: "PYTHON-РАЗРАБОТЧИК · ОРЕНБУРГ, РОССИЯ",
    heroTitle: "Привет, я <span>Рамиль</span> Абдурахманов.",
    heroLead:
      "Разрабатываю веб-приложения и API. Соединяю инженерный подход, интерес к технологиям и более чем 13-летний опыт в санитарно-эпидемиологической сфере.",
    viewProjects: "Мои проекты ↗",
    available: "Открыт к интересным задачам",
    projectsTitle: "Избранные проекты",
    projectsIntro: "Практика, эксперименты и решения реальных задач.",
    aboutTitle: "Опыт на стыке<br>медицины и IT.",
    aboutText:
      "У меня медицинское образование и более 13 лет профессионального опыта в санитарно-эпидемиологической сфере. Сейчас развиваюсь как Python-разработчик и создаю цифровые инструменты, в том числе для здравоохранения и работы с нормативной информацией.",
    years: "лет профессионального опыта",
    hours: "часов обучения Python",
    focus: "Django · Flask · FastAPI · PostgreSQL",
    skillsTitle: "Инструменты",
    skillsIntro: "Технологии, с которыми работаю и продолжаю углублять знания.",
    contactTitle: "Давайте создавать<br>что-то полезное.",
    contactText:
      "Открыт к предложениям о работе, сотрудничеству и интересным проектам.",
    phoneLabel: "Телефон",
    maxAction: "Написать в MAX",
    footer: "Сделано с интересом к технологиям.",
  },
  en: {
    navProjects: "Projects",
    navAbout: "About",
    navSkills: "Skills",
    navContact: "Contact",
    eyebrow: "PYTHON DEVELOPER · ORENBURG, RUSSIA",
    heroTitle: "Hi, I’m <span>Ramil</span> Abdurakhmanov.",
    heroLead:
      "I build web applications and APIs, combining an engineering mindset with an interest in technology and 13+ years of experience in public health and sanitary epidemiology.",
    viewProjects: "Explore projects ↗",
    available: "Open to interesting opportunities",
    projectsTitle: "Selected projects",
    projectsIntro:
      "Practice, experiments and solutions to real-world problems.",
    aboutTitle: "At the intersection of<br>healthcare and IT.",
    aboutText:
      "I have a medical degree and 13+ years of professional experience in sanitary and epidemiological work. I am now growing as a Python developer and building digital tools, especially for healthcare and regulatory information.",
    years: "years of professional experience",
    hours: "hours of Python training",
    focus: "Django · Flask · FastAPI · PostgreSQL",
    skillsTitle: "Toolkit",
    skillsIntro: "Technologies I use and continue to explore.",
    contactTitle: "Let’s build<br>something useful.",
    contactText:
      "Open to job opportunities, collaboration and interesting projects.",
    phoneLabel: "Phone",
    maxAction: "Message me on MAX",
    footer: "Built with curiosity for technology.",
  },
};
let lang = localStorage.getItem("portfolio-language") || "ru",
  theme = localStorage.getItem("portfolio-theme") || "light";
function language() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((e) => {
    let k = e.dataset.i18n;
    if (T[lang][k]) e.innerHTML = T[lang][k];
  });
  document.querySelector("#lang").textContent = lang === "ru" ? "EN" : "RU";
}
function appearance() {
  document.body.classList.toggle("dark", theme === "dark");
  document.querySelector("#theme").textContent = theme === "dark" ? "☀" : "☾";
}
document.querySelector("#lang").onclick = () => {
  lang = lang === "ru" ? "en" : "ru";
  localStorage.setItem("portfolio-language", lang);
  language();
  renderProjects();
};
document.querySelector("#theme").onclick = () => {
  theme = theme === "light" ? "dark" : "light";
  localStorage.setItem("portfolio-theme", theme);
  appearance();
};
document.querySelector("#year").textContent = new Date().getFullYear();
language();
appearance();
let projects = [];
function renderProjects() {
  document.querySelector("#project-grid").innerHTML = projects
    .map(
      (p) =>
        '<article class="project"><div class="project-top"><span class="eyebrow">' +
        p.type +
        '</span><a href="' +
        p.url +
        '" target="_blank" rel="noreferrer">GitHub ↗</a></div><h3>' +
        p.name +
        "</h3><p>" +
        p.description[lang] +
        '</p><div class="tags">' +
        p.stack.map((s) => "<span>" + s + "</span>").join("") +
        "</div></article>",
    )
    .join("");
}
fetch("data/projects.json?v=20261204-3", { cache: "no-store" })
  .then((r) => r.json())
  .then((data) => {
    projects = data;
    renderProjects();
  })
  .catch(() => {
    document.querySelector("#project-grid").textContent =
      "Не удалось загрузить список проектов.";
  });
