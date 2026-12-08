const { SITE, FAQ, findFaq, normalize } = require("./knowledge");

const sessions = new Map();

const copy = {
  fr: {
    welcome: "👋 Bienvenue sur MPIE Assistance !\n\nJe suis l’assistant virtuel du projet MPIE. Je peux répondre à vos questions générales et vous orienter vers la plateforme officielle.\n\nChoisissez votre langue :\n1️⃣ Français\n2️⃣ English",
    menu: "Que souhaitez-vous savoir ?\n\n1️⃣ Vérifier le statut d’un IMEI\n2️⃣ Consulter les questions fréquentes\n3️⃣ Comprendre le projet MPIE\n4️⃣ Contacter l’assistance\n5️⃣ Changer de langue\n\nTapez MENU à tout moment pour revenir ici.",
    imei: `📱 Pour vérifier le statut de votre téléphone, utilisez la plateforme officielle MPIE :\n${SITE}\n\nPour trouver votre IMEI, composez *#06# sur votre téléphone. La vérification en ligne est gratuite.`,
    objective: "Le projet MPIE permet de sécuriser les recettes de l’État découlant de l’importation des téléphones.",
    faqList: "Questions fréquentes :\n\n" + FAQ.map((f, i) => `${i + 1}️⃣ ${f.frQ}`).join("\n\n") + "\n\nEnvoyez votre question ou tapez MENU.",
    support: "Votre demande nécessite peut-être l’intervention d’un agent MPIE. Merci de contacter le service d’assistance par le canal officiel communiqué par MPIE.",
    fallback: `Je ne dispose pas encore d’une réponse validée à cette question. Pour éviter de vous donner une information incorrecte, consultez la plateforme officielle MPIE : ${SITE}\n\nVous pouvez aussi reformuler votre question ou taper MENU.`,
    language: "Langue sélectionnée : français.\n\n" 
  },
  en: {
    welcome: "👋 Welcome to MPIE assistance!\n\nI am the virtual assistant for the MPIE project. I can answer general questions and direct you to the official platform.\n\nChoose your language:\n1️⃣ Français\n2️⃣ English",
    menu: "What would you like to know?\n\n1️⃣ Check an IMEI status\n2️⃣ View frequently asked questions\n3️⃣ Learn about the MPIE project\n4️⃣ Contact support\n5️⃣ Change language\n\nType MENU at any time to return here.",
    imei: `📱 To check your phone's status, use the official MPIE platform:\n${SITE}\n\nTo find your IMEI, dial *#06# on your phone. Online verification is free.`,
    objective: "The MPIE project aims to secure State revenue arising from the importation of phones.",
    faqList: "Frequently asked questions:\n\n" + FAQ.map((f, i) => `${i + 1}️⃣ ${f.enQ}`).join("\n\n") + "\n\nSend your question or type MENU.",
    support: "Your request may require assistance from an MPIE representative. Please contact MPIE support through its official communication channel.",
    fallback: `I don't have a validated answer to that question yet. To avoid giving you incorrect information, please visit the official MPIE platform: ${SITE}\n\nYou can also rephrase your question or type MENU.`,
    language: "Language selected: English.\n\n"
  }
};

function getSession(from) {
  if (!sessions.has(from)) sessions.set(from, { lang: null, greeted: false });
  return sessions.get(from);
}

function isMenu(t) { return ["menu", "accueil", "start", "hi", "hello", "bonjour", "salut"].includes(normalize(t)); }

function replyFor(from, text) {
  const s = getSession(from);
  const t = normalize(text);

  if (!s.greeted) {
    s.greeted = true;
    if (/^(2|english|en)$/.test(t)) s.lang = "en";
    else if (/^(1|francais|français|fr)$/.test(t)) s.lang = "fr";
    return copy[s.lang || "fr"].welcome;
  }

  if (/^(1|fr|francais|français)$/.test(t) && !s.lang) {
    s.lang = "fr"; return copy.fr.language + copy.fr.menu;
  }
  if (/^(2|en|english)$/.test(t) && !s.lang) {
    s.lang = "en"; return copy.en.language + copy.en.menu;
  }
  if (!s.lang) {
    if (/\b(english|hello|hi|good morning|good evening)\b/.test(t)) s.lang = "en";
    else if (/\b(bonjour|salut|bonsoir|francais|français)\b/.test(t)) s.lang = "fr";
    else return copy.fr.welcome;
  }

  const lang = s.lang;
  if (isMenu(t)) return copy[lang].menu;
  if (["5", "langue", "language", "changer langue", "change language"].includes(t)) {
    s.lang = null; return copy.fr.welcome;
  }
  if (["1", "verifier", "vérifier", "imei", "check imei", "check status"].includes(t)) return copy[lang].imei;
  if (["2", "faq", "questions frequentes", "questions fréquentes", "frequently asked questions"].includes(t)) return copy[lang].faqList;
  if (["3", "objectif", "about", "about mpie", "project", "projet"].includes(t)) return copy[lang].objective;
  if (["4", "agent", "assistance", "support", "contact"].includes(t)) return copy[lang].support;

  const faq = findFaq(text);
  if (faq) return lang === "en" ? `${faq.enQ}\n\n${faq.enA}` : `${faq.frQ}\n\n${faq.frA}`;

  if (/\b(imei|verifier|vérifier|statut|check|phone status)\b/.test(t)) return copy[lang].imei;
  if (/\b(english|anglais)\b/.test(t) && /\b(langue|language|parler|speak)\b/.test(t)) {
    s.lang = lang === "fr" ? "en" : "fr"; return copy[s.lang].menu;
  }
  return copy[lang].fallback;
}

module.exports = { replyFor };
