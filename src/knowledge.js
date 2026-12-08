const SITE = "https://mpie.camcis.cm/";

const FAQ = [
  {
    id: "free",
    keywords: ["gratuit", "payant", "payer", "cout", "coût", "prix", "free", "pay", "cost", "price"],
    frQ: "La vérification du statut douanier est-elle payante ?",
    frA: "Non, l’outil de vérification en ligne est 100% gratuit.",
    enQ: "Is checking a phone's customs status free?",
    enA: "Yes. The online verification tool is free."
  },
  {
    id: "regularize",
    keywords: ["regulariser", "régulariser", "regularisation", "régularisation", "deja achete", "déjà acheté", "already bought", "regularize", "regularise"],
    frQ: "Puis-je régulariser un téléphone déjà acheté ?",
    frA: "Oui, en vous rapprochant du service des Douanes le plus proche.",
    enQ: "Can I regularize a phone I have already purchased?",
    enA: "Yes. You should contact the nearest Customs office."
  },
  {
    id: "undeclared",
    keywords: ["non declare", "non déclaré", "pas declare", "pas déclaré", "signale", "signalé", "acheter", "achat", "buy", "undeclared", "reported"],
    frQ: "Que faire si un téléphone que je veux acheter est signalé comme non déclaré ?",
    frA: "Il est fortement déconseillé d’acheter un téléphone non déclaré. Demandez au vendeur un autre téléphone ou exigez des justificatifs d’importation. En cas de doute, privilégiez les revendeurs agréés.",
    enQ: "What should I do if a phone I want to buy is reported as undeclared?",
    enA: "Buying an undeclared phone is strongly discouraged. Ask the seller for another phone or request proof of importation. If in doubt, choose authorized retailers."
  },
  {
    id: "objective",
    keywords: ["objectif", "but", "mission", "pourquoi", "mpi(e)", "project", "purpose", "objective", "aim"],
    frQ: "Quel est l'objectif du projet MPIE ?",
    frA: "Il permet de sécuriser les recettes de l’État découlant de l’importation des téléphones.",
    enQ: "What is the objective of the MPIE project?",
    enA: "It aims to secure State revenue arising from the importation of phones."
  },
  {
    id: "taxpayer",
    keywords: ["qui paie", "qui paye", "taxe", "taxes", "droits", "douane", "importateur", "who pays", "customs duty", "customs duties", "taxes"],
    frQ: "Qui paie les taxes et droits de douane sur les terminaux mobiles ?",
    frA: "L’importateur du téléphone portable ou du terminal concerné.",
    enQ: "Who pays customs taxes and duties on mobile devices?",
    enA: "The importer of the mobile phone or the device concerned."
  }
];

function normalize(value = "") {
  return value.toLocaleLowerCase("fr").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[’']/g, " ").replace(/[^\p{L}\p{N}\s]/gu, " ").replace(/\s+/g, " ").trim();
}

function findFaq(text) {
  const q = normalize(text);
  let best = null;
  let bestScore = 0;
  for (const item of FAQ) {
    let score = 0;
    for (const keyword of item.keywords) {
      const k = normalize(keyword);
      if (q.includes(k)) score += k.length > 7 ? 3 : 1;
    }
    if (score > bestScore) { best = item; bestScore = score; }
  }
  return bestScore >= 2 ? best : null;
}

module.exports = { SITE, FAQ, findFaq, normalize };
