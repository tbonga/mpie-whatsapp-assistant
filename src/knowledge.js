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
  },
  {
    id: "equipment",
    keywords: ["types d équipements", "équipements concernés", "dispositifs électroniques", "types of equipment", "equipment covered", "devices covered", "types of devices"],
    frQ: "Quels types d'équipements sont concernés par ce projet ?",
    frA: "Ce projet est concerné par tous les dispositifs électroniques dotés d’un code IMEI. Notamment:\n• Les téléphones ;\n• Les smartphones ;\n• Les tablettes communicantes ;\n• Les modems\n• Les routeurs\n• Les dongles USB etc...;",
    enQ: "What types of equipment are covered by this project?",
    enA: "This project covers all electronic devices equipped with an IMEI code, including:\n• Phones;\n• Smartphones;\n• Cellular-enabled tablets;\n• Modems;\n• Routers;\n• USB dongles, etc."
  },
  {
    id: "imei_definition",
    keywords: ["qu est ce que le numéro imei", "qu est ce que imei", "c est quoi imei", "définition imei", "signification imei", "what is the imei", "what is an imei", "imei definition", "imei meaning", "what does imei mean"],
    frQ: "Qu’est-ce que le numéro IMEI ?",
    frA: "L’IMEI est l’acronyme de « International Mobile Equipment Identity », en français « Identité Internationale d’Équipement Mobile ». C’est un numéro unique généralement de 15 chiffres permettant à l’opérateur d’identifier le terminal mobile. Il permet également d’identifier le constructeur, la marque, le modèle et la version du terminal mobile. La structure d’IMEI suit un algorithme précis défini par un standard international.",
    enQ: "What is the IMEI number?",
    enA: "IMEI stands for International Mobile Equipment Identity. It is a unique number, generally consisting of 15 digits, that enables the operator to identify the mobile device. It also identifies the manufacturer, brand, model and version of the mobile device. The IMEI structure follows a specific algorithm defined by an international standard."
  },
  {
    id: "imei_lookup",
    keywords: ["connaitre son imei", "trouver mon imei", "voir mon imei", "obtenir mon imei", "afficher imei", "06", "find my imei", "find your imei", "check my imei", "how to find", "get my imei"],
    frQ: "Comment connaitre son IMEI ?",
    frA: "• Composer le *#06#\n• Ou allez dans réglages > général > informations. Trouvez l’IMEI en faisant un « scroll down »",
    enQ: "How can I find my IMEI?",
    enA: "• Dial *#06#\n• Or go to Settings > General > About. Scroll down to find the IMEI."
  },
  {
    id: "counterfeit",
    keywords: ["téléphone contrefait", "contrefaçon", "faux téléphone", "counterfeit phone", "fake phone", "counterfeit device"],
    frQ: "Qu’est-ce qu’un téléphone contrefait ?",
    frA: "Un téléphone contrefait est un appareil qui n’est pas fabriqué selon les normes officielles. Souvent, le numéro IMEI d’un téléphone contrefait n’est pas valide ou ne suit pas les règles internationales définies par la GSM Association.",
    enQ: "What is a counterfeit phone?",
    enA: "A counterfeit phone is a device that is not manufactured according to official standards. Often, the IMEI number of a counterfeit phone is invalid or does not follow the international rules defined by the GSM Association."
  },
  {
    id: "why_check",
    keywords: ["pourquoi l utilisateur doit il vérifier", "pourquoi vérifier", "vérifier le statut du téléphone", "envisage d acquérir", "why should the user check", "why check", "check the status of a phone", "intends to purchase"],
    frQ: "Pourquoi l’utilisateur doit-il vérifier le statut du téléphone qu’il envisage d’acquérir ?",
    frA: "Pour vérifier qu’il a bien été importé selon les nouvelles règles mises en place par la direction générale des douanes.",
    enQ: "Why should the user check the status of a phone they intend to purchase?",
    enA: "To verify that it has been imported in accordance with the new rules introduced by the Directorate General of Customs."
  },
  {
    id: "support",
    keywords: ["assistance technique", "vous contacter", "contact support", "technical assistance", "technical support", "8044", "service client", "customer service"],
    frQ: "Comment vous contacter pour une assistance technique ?",
    frA: "• Par appel au numéro court 8044,\n• Ou l’application web,",
    enQ: "How can I contact you for technical assistance?",
    enA: "• By calling the short number 8044;\n• Or through the web application."
  },
  {
    id: "blocked",
    keywords: ["téléphone bloqué", "hors d usage", "appareil bloqué", "blocked phone", "phone blocked", "out of use", "unusable"],
    frQ: "Un téléphone bloqué est-il hors d'usage ?",
    frA: "Non, il suffit de régulariser les droits de douanes pour ce téléphone car l’utilisabilité du téléphone est restreinte.",
    enQ: "Is a blocked phone unusable?",
    enA: "No, you simply need to regularize the customs duties for this phone, as its usability is restricted."
  },
  {
    id: "roaming",
    keywords: ["itinérance", "roaming", "en itinérance", "international roaming", "roaming in cameroon"],
    frQ: "Si l’utilisateur est en itinérance (roaming) au Cameroun, son téléphone sera-t-il bloqué ?",
    frA: "Non les téléphones en itinérance ne sont pas concernés par cette procédure pour autant qu’il ne sollicite pas la connexion réseau local.",
    enQ: "If a user is roaming in Cameroon, will their phone be blocked?",
    enA: "No, phones in roaming are not affected by this procedure as long as they do not request a local network connection."
  },
  {
    id: "before_purchase",
    keywords: ["vérifications à faire", "avant d acheter", "avant achat", "avant l achat", "before buying", "before purchasing", "checks before", "what checks"],
    frQ: "Quelles sont les vérifications à faire avant d’acheter un téléphone ?",
    frA: "Vérifiez le statut douanier sur mpiecmr.n-soft.com avant l’achat en introduisant l’IMEI du téléphone: si les taxes sont impayées, le téléphone est probablement issu d’une importation illicite. Il est alors fortement déconseillé de l’acheter.",
    enQ: "What checks should be made before buying a phone?",
    enA: "Check the customs status at mpiecmr.n-soft.com before purchasing by entering the phone’s IMEI: if the taxes are unpaid, the phone was probably imported illegally. Buying it is therefore strongly discouraged."
  },
  {
    id: "multi_sim",
    keywords: ["double sim", "multi sim", "dual sim", "plusieurs cartes sim", "deux cartes sim", "multiple sim", "two sim cards"],
    frQ: "Que signifie un téléphone à double ou multi-SIMs ?",
    frA: "C’est un téléphone capable d’accueillir deux ou plusieurs cartes SIMs. Les droits et taxes douanières ne dépendent pas de cet aspect, mais uniquement de la valeur taxable du téléphone.",
    enQ: "What is a dual-SIM or multi-SIM phone?",
    enA: "It is a phone capable of accommodating two or more SIM cards. Customs duties and taxes do not depend on this feature, but solely on the taxable value of the phone."
  },
  {
    id: "existing_phones",
    keywords: ["en cours d usage", "avant le lancement", "amnistie fiscale", "seront ils deconnectes", "already in use", "before the project launch", "tax amnesty", "be disconnected", "Les téléphones en cours d'usage seront ils déconnectés au lancement du projet ?", "Will phones already in use be disconnected when the project is launched?"],
    frQ: "Les téléphones en cours d'usage seront ils déconnectés au lancement du projet ?",
    frA: "Non, tout téléphone ayant été actif au moins 1 fois avant le lancement du projet sera considéré comme ayant été légalement importé; il bénéficie de l’amnistie fiscale.",
    enQ: "Will phones already in use be disconnected when the project is launched?",
    enA: "No, any phone that was active at least once before the project launch will be considered legally imported; it benefits from tax amnesty."
  },
  {
    id: "declare_import",
    keywords: ["comment declarer des telephones", "souhaite importer", "gros importateur", "manifeste", "declaration modele simplifiee", "how to declare phones", "wish to import", "large importer", "manifest", "simplified declaration", "Comment déclarer des téléphones que l’on souhaite importer ?", "How do you declare phones you wish to import?"],
    frQ: "Comment déclarer des téléphones que l’on souhaite importer ?",
    frA: "Si vous disposez de plus de 10 téléphones (Gros Importateur), vous devez télécharger les IMEI sur votre manifeste et celui ci sera téléchargé automatique sur l’interface CAMCIS ;\nSi vous possédez moins de 10 téléphones vous avez le choix entre l’application en ligne et vous rapprocher d’un bureau de douane le plus proche et obtenir une déclaration modèle simplifiée MCT.",
    enQ: "How do you declare phones you wish to import?",
    enA: "If you have more than 10 phones (large importer), you must upload the IMEIs to your manifest, which will automatically be uploaded to the CAMCIS interface.\nIf you have fewer than 10 phones, you can use the online application or visit the nearest customs office to obtain a simplified MCT declaration."
  },
  {
    id: "pay_import_duties",
    keywords: ["comment payer les droits", "apres une declaration", "mode de paiement autorise", "how to pay customs", "how do you pay customs", "pay customs duties and taxes", "after an import declaration", "authorized payment method", "Comment payer les droits de taxes de douanes après une déclaration d’importation ?", "How do you pay customs duties and taxes after an import declaration?"],
    frQ: "Comment payer les droits de taxes de douanes après une déclaration d’importation ?",
    frA: "Pour payer vos droits de douane après une déclaration d’importation, vous pouvez utiliser n’importe quel mode de paiement autorisé.",
    enQ: "How do you pay customs duties and taxes after an import declaration?",
    enA: "To pay your customs duties after an import declaration, you can use any authorized payment method."
  },
  {
    id: "declare_before_arrival",
    keywords: ["avant son arrivee", "avant d arriver", "declarer son telephone avant", "before arriving", "before arrival", "before entering the country", "declare their phone before", "Un utilisateur peut-il déclarer son téléphone avant son arrivée sur le territoire ?", "Can a user declare their phone before arriving in the country?"],
    frQ: "Un utilisateur peut-il déclarer son téléphone avant son arrivée sur le territoire ?",
    frA: "Oui",
    enQ: "Can a user declare their phone before arriving in the country?",
    enA: "Yes."
  },
  {
    id: "wifi_only",
    keywords: ["uniquement avec le wifi", "sans l avoir enregistre", "wifi sans", "wifi uniquement", "wi fi only", "only use wi fi", "without registering", "without having registered", "L’utilisateur peut-il utiliser son téléphone uniquement avec le wifi sans l'avoir enregistré ?", "Can a user use their phone only with Wi-Fi without registering it?"],
    frQ: "L’utilisateur peut-il utiliser son téléphone uniquement avec le wifi sans l'avoir enregistré ?",
    frA: "Oui il peut utiliser les wifi payants ou gratuits des hôtels et restaurants. Le non-dédouanement d’un téléphone l’empêche de se connecter aux réseaux mobiles nationaux.",
    enQ: "Can a user use their phone only with Wi-Fi without registering it?",
    enA: "Yes, they can use paid or free Wi-Fi at hotels and restaurants. Failure to clear a phone through customs prevents it from connecting to national mobile networks."
  },
  {
    id: "used_new_value",
    keywords: ["telephone usage", "usage ou neuf", "valeur lors de l enregistrement", "telephone d occasion", "valeurs administratives", "used or new", "new or second hand", "value when registering", "administrative values", "Un téléphone usagé ou neuf, comment considérer sa valeur lors de l'enregistrement?", "How is the value of a used or new phone determined when registering it?"],
    frQ: "Un téléphone usagé ou neuf, comment considérer sa valeur lors de l'enregistrement?",
    frA: "L’état du téléphone (neuf ou d’occasion) n’est pas détectable à partir de son IMEI. Neuf ou d’occasion, les droits de taxes de douane ne sont pas les valeurs réelles du téléphone, ce sont les valeurs administratives qui sont bien moins couteuses par rapport aux valeurs des téléphones sur le marché.",
    enQ: "How is the value of a used or new phone determined when registering it?",
    enA: "The condition of the phone (new or second-hand) cannot be determined from its IMEI. Whether new or second-hand, customs duties and taxes are based on administrative values rather than the actual value of the phone. These administrative values are much lower than market values."
  },
  {
    id: "declaration_limit",
    keywords: ["combien de terminaux mobiles", "combien de telephones", "peut il declarer", "nombre maximum de telephones", "how many mobile devices", "how many phones", "can a user declare", "declaration limit", "Combien de terminaux mobiles un utilisateur peut-il déclarer ?", "How many mobile devices can a user declare?"],
    frQ: "Combien de terminaux mobiles un utilisateur peut-il déclarer ?",
    frA: "Pas de limitation.",
    enQ: "How many mobile devices can a user declare?",
    enA: "There is no limit."
  },
  {
    id: "unblock_delay",
    keywords: ["combien de temps apres", "effectivement debloque", "delai de deblocage", "telephone bloque est regularise", "how long after", "actually be unblocked", "unblocking delay", "blocked phone is regularized", "Lorsqu’un téléphone bloqué est régularisé, combien de temps après sera-t-il effectivement débloqué ?", "When a blocked phone is regularized, how long after will it actually be unblocked?"],
    frQ: "Lorsqu’un téléphone bloqué est régularisé, combien de temps après sera-t-il effectivement débloqué ?",
    frA: "Au plus tard 24h.",
    enQ: "When a blocked phone is regularized, how long after will it actually be unblocked?",
    enA: "Within 24 hours at the latest."
  },
  {
    id: "imei_modification",
    keywords: ["modifier son imei", "modification de son imei", "echapper aux controles", "changer imei", "modify their imei", "change imei", "evade customs checks", "imei modification", "Un utilisateur peut-il modifier son IMEI pour échapper aux contrôles de la douane ?", "Can a user modify their IMEI to evade customs checks?"],
    frQ: "Un utilisateur peut-il modifier son IMEI pour échapper aux contrôles de la douane ?",
    frA: "La modification de son IMEI est illégale. L’utilisateur qui la pratique s’expose à une amende, voire à l’emprisonnement",
    enQ: "Can a user modify their IMEI to evade customs checks?",
    enA: "Modifying an IMEI is illegal. A user who does so faces a fine or even imprisonment."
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
