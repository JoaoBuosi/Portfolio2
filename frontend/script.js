// Tema automático + botão toggle
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
document.documentElement.setAttribute("data-theme", prefersDark ? "dark" : "light");

document.getElementById("theme-toggle").addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  document.documentElement.setAttribute("data-theme", current === "dark" ? "light" : "dark");
});

// Tradução
const translations = {
  pt: {
    home: "Início",
    about: "Sobre",
    projects: "Projetos",
    skills: "Habilidades",
    contact: "Contato",
    "home-text": "Bem-vindo ao meu site. Aqui compartilho minha trajetória",
    subtitle: "Engenheiro de Software | Criador | Inovador",
    "contact-btn": "Fale comigo",
    "about-title": "Sobre Mim",
    "about-text": "Minha jornada começou no cinema",
    "skills-title": "Habilidades",
    "contact-title": "Contato"
  },
  en: {}
};

let lang = "en";
document.getElementById("lang-toggle").addEventListener("click", () => {
  lang = lang === "en" ? "pt" : "en";
  document.querySelectorAll("[data-translate]").forEach(el => {
    const key = el.getAttribute("data-translate");
    if (translations[lang][key]) el.innerText = translations[lang][key];
  });
});

// Easter egg: Konami Code
let sequence = [];
const konami = ["ArrowUp","ArrowUp","ArrowDown","ArrowDown","ArrowLeft","ArrowRight","ArrowLeft","ArrowRight","b","a"];
window.addEventListener("keydown", (e) => {
  sequence.push(e.key);
  if (sequence.slice(-konami.length).join("") === konami.join("")) {
    alert("🎉 Você desbloqueou um easter egg secreto!");
  }
});

