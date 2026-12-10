
const { SITE, FAQ, findFaq, normalize } = require("./knowledge");

const sessions = new Map();

const copy = {
  fr: {
    welcome: "👋 Bienvenue sur MPIE !\n\nJe suis l’assistant virtuel du projet MPIE. Je peux répondre à vos questions générales et vous orienter vers la plateforme officielle.\n\nChoisissez votre langue :\n1️⃣ Français\n2️⃣ English",
    menu: "Que souhaitez-vous savoir ?\n\n1️⃣ Vérifier le statut d’un IMEI\n2️⃣ Consulter les questions fréquentes\n3️⃣ Comprendre le projet MPIE\n4️⃣ Contacter l’assistance\n5️⃣ Changer de langue\n\nTapez MENU à tout moment pour revenir ici ou FAQ pour Consulter les questions fréquentes.",
    imei: `📱 Pour vérifier le statut de votre téléphone, utilisez la plateforme officielle MPIE :\n${SITE}\n\nPour trouver votre IMEI, composez *#06# sur votre téléphone. La vérification en ligne est gratuite.`,
    objective: "Le projet MPIE permet de sécuriser les recettes de l’État découlant de l’importation des téléphones.",
    faqList: "Questions fréquentes :\n\n" + FAQ.map((f, i) => `${i + 1}️⃣ ${f.frQ}`).join("\n\n") + "\n\nEnvoyez votre question ou tapez MENU."+ "\n\nTapez le numéro d'une question pour obtenir sa réponse. Vous pouvez en consulter plusieurs à la suite. Tapez MENU pour revenir au menu principal ou FAQ pour Consulter les questions fréquentes.",
    support: "Souhaitez-vous parler à un assistant MPIE ?\n\n1️⃣ Oui, par appel téléphonique 📞\n2️⃣ Oui, par message WhatsApp 💬\n3️⃣ Non, merci.\n\nEnvoyez le numéro de votre choix.",
	fallback: `Je ne dispose pas encore d’une réponse validée à cette question. Pour éviter de vous donner une information incorrecte, consultez la plateforme officielle MPIE : ${SITE}\n\nSouhaitez-vous parler à un assistant MPIE ?\n\n1️⃣ Oui, par appel téléphonique 📞\n2️⃣ Oui, par message WhatsApp 💬\n3️⃣ Non, merci.\n\nEnvoyez le numéro de votre choix.`,
	call: "📞 Pour joindre un assistant MPIE par téléphone, cliquez sur ce numéro :\n\n WhatsApp message: https://wa.me/237657635535\n\nOu appelez directement le tel:+237657635535.",
	handoff: "Votre demande est transmise à un agent MPIE. Un agent pourra vous répondre depuis notre service d'assistance.Taper ROBOT pour continuer l'assistance automatique",
    noHandoff: `D'accord. Vous pouvez consulter la plateforme officielle MPIE : ${SITE}\n\nVous pouvez aussi reformuler votre question ou taper MENU.`,
    language: "Langue sélectionnée : français.\n\n"
  },
  en: {
    welcome: "👋 Welcome to MPIE!\n\nI am the virtual assistant for the MPIE project. I can answer general questions and direct you to the official platform.\n\nChoose your language:\n1️⃣ Français\n2️⃣ English",
    menu: "What would you like to know?\n\n1️⃣ Check an IMEI status\n2️⃣ View frequently asked questions\n3️⃣ Learn about the MPIE project\n4️⃣ Contact support\n5️⃣ Change language\n\nType MENU at any time to return here or FAQ to view frequently asked questions.",
    imei: `📱 To check your phone's status, use the official MPIE platform:\n${SITE}\n\nTo find your IMEI, dial *#06# on your phone. Online verification is free.`,
    objective: "The MPIE project aims to secure State revenue arising from the importation of phones.",
    faqList: "Frequently asked questions:\n\n" + FAQ.map((f, i) => `${i + 1}️⃣ ${f.enQ}`).join("\n\n") + "\n\nSend your question or type MENU."+ "\n\nEnter the number of a question to get its answer. You can look up several in a row. Type MENU to return to the main menu, or FAQ to view frequently asked questions.",
    support: "Would you like to speak to an MPIE assistant?\n\n1️⃣ Yes, by phone call 📞\n2️⃣ Yes, by WhatsApp message 💬\n3️⃣ No, thank you.\n\nSend the number of your choice.",
	fallback: `I don't have a validated answer to that question yet. To avoid giving you incorrect information, please visit the official MPIE platform: ${SITE}\n\nWould you like to speak to an MPIE assistant?\n\n1️⃣ Yes, by phone call 📞\n2️⃣ Yes, by WhatsApp message 💬\n3️⃣ No, thank you.\n\nSend the number of your choice.`,
	call: "📞 To reach an MPIE assistant by phone, click on this number:\n\n WhatsApp message: https://wa.me/237657635535\n\nOr tel:+237657635535 for direct call.",
	handoff: "Your request has been referred to an MPIE agent. An agent will be able to reply through our support service. Type ROBOT to continue with automated assistance",
    noHandoff: `Okay. You can visit the official MPIE platform: ${SITE}\n\nYou can also rephrase your question or type MENU.`,
    language: "Language selected: English.\n\n"
  }
};

function getSession(from) {
	if (!sessions.has(from)) {
		sessions.set(from, {
		  lang: null,
		  greeted: false,
		  pendingHuman: false,
		  awaitingFaqChoice: false,
		  awaitingSupportChoice: false
		});
  }
  return sessions.get(from);
}

function isMenu(t) {
  return ["menu", "accueil", "start", "hi", "hello", "bonjour", "salut"].includes(normalize(t));
}

function isYes(t) {
  return /^(oui|ouais|yes|y|ok|okay|daccord|d accord|1)$/.test(t);
}

function isNo(t) {
  return /^(non|no|n|2)$/.test(t);
}

function isAgentRequest(t) {
  return /\b(agent|conseiller|conseillere|humain|personne|assistance humaine|parler a quelqu|parler a un|parler a une|service client|support humain)\b/.test(t);
}

function processMessage(from, text) {
  const s = getSession(from);
  const t = normalize(text);

  if (!s.greeted) {
    s.greeted = true;
    if (/^(2|english|en)$/.test(t)) s.lang = "en";
    else if (/^(1|francais|français|fr)$/.test(t)) s.lang = "fr";
    return { text: copy[s.lang || "fr"].welcome, handoff: false };
  }

  if (!s.lang) {
    if (/^(1|fr|francais|français)$/.test(t)) {
      s.lang = "fr";
      return { text: copy.fr.language + copy.fr.menu, handoff: false };
    }
    if (/^(2|en|english)$/.test(t)) {
      s.lang = "en";
      return { text: copy.en.language + copy.en.menu, handoff: false };
    }
    if (/\b(english|hello|hi|good morning|good evening)\b/.test(t)) s.lang = "en";
    else if (/\b(bonjour|salut|bonsoir|francais|français)\b/.test(t)) s.lang = "fr";
    else return { text: copy.fr.welcome, handoff: false };
  }

  const lang = s.lang;

  // Le client demande une assistance humaine.
		if (isAgentRequest(t) || ["4", "assistance", "support", "contact"].includes(t)) {
		  s.awaitingSupportChoice = true;
		  return { text: copy[lang].support, handoff: false };
		}

		// Le client choisit son mode de contact.
		if (s.awaitingSupportChoice) {

		  // Choix 1 : appel GSM
		  if (/^(1|appel|appeler|phone|call)$/.test(t)) {
			s.awaitingSupportChoice = false;
			return { text: copy[lang].call, handoff: false };
		  }

		  // Choix 2 : assistance par message
		  if (/^(2|message|whatsapp|sms)$/.test(t)) {
			s.awaitingSupportChoice = false;
			return { text: copy[lang].handoff, handoff: true };
		  }

		  // Choix 3 : refus de l'assistance
		  if (/^(3|non|no|n)$/.test(t)) {
			s.awaitingSupportChoice = false;
			return { text: copy[lang].menu, handoff: false };
		  }

		  return { text: copy[lang].support, handoff: false };
		}

	  if (isMenu(t)) {
	  s.awaitingFaqChoice = false;
	  return { text: copy[lang].menu, handoff: false };
	}

	// Sélection d'une question par son numéro
	if (s.awaitingFaqChoice && /^\d+$/.test(t)) {
	  const number = Number(t);

	  if (number >= 1 && number <= FAQ.length) {
		s.awaitingFaqChoice = true;
		const faq = FAQ[number - 1];

		return {
		  text: lang === "en"
			? `${faq.enQ}\n\n${faq.enA}`
			: `${faq.frQ}\n\n${faq.frA}`,
		  handoff: false
		};
	  }

	  return {
		text: lang === "en"
		  ? `Please choose a number between 1 and ${FAQ.length}.`
		  : `Veuillez choisir un numéro entre 1 et ${FAQ.length}.`,
		handoff: false
	  };
	}

  if (["5", "langue", "language", "changer langue", "change language"].includes(t)) {
    s.lang = null;
    return { text: copy.fr.welcome, handoff: false };
  }

  if (["1", "verifier", "vérifier", "imei", "check imei", "check status"].includes(t)) {
    return { text: copy[lang].imei, handoff: false };
  }

	if (["2", "faq", "questions frequentes", "questions fréquentes", "frequently asked questions"].includes(t)) {
	  s.awaitingFaqChoice = true;
	  return {
		text: copy[lang].faqList ,
		handoff: false
	  };
	}

  if (["3", "objectif", "about", "about mpie", "project", "projet"].includes(t)) {
    return { text: copy[lang].objective, handoff: false };
  }

  const faq = findFaq(text);
  if (faq) {
    return {
      text: lang === "en" ? `${faq.enQ}\n\n${faq.enA}` : `${faq.frQ}\n\n${faq.frA}`,
      handoff: false
    };
  }

  if (/\b(imei|verifier|vérifier|statut|check|phone status)\b/.test(t)) {
    return { text: copy[lang].imei, handoff: false };
  }

  if (/\b(english|anglais)\b/.test(t) && /\b(langue|language|parler|speak)\b/.test(t)) {
    s.lang = lang === "fr" ? "en" : "fr";
    return { text: copy[s.lang].menu, handoff: false };
  }

  // Question inconnue : proposer un agent.
  s.awaitingSupportChoice = true;
  return { text: copy[lang].fallback, handoff: false };
}

module.exports = { processMessage };
