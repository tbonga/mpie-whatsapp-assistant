# MPIE WhatsApp Assistant

Application Node.js pour répondre automatiquement aux questions MPIE sur WhatsApp, en français et en anglais.

## Fonctions incluses

- Message de bienvenue et sélection de langue.
- Menu WhatsApp en texte (réponses 1 à 5).
- FAQ initiale de cinq questions.
- Orientation vers https://mpie.camcis.cm/ pour toute vérification IMEI.
- Réponses de secours lorsque la question n'est pas couverte.
- Webhook Meta WhatsApp Cloud API.
- Endpoint de santé `/health`.

Le bot ne vérifie pas les IMEI lui-même et ne consulte aucune base douanière.

## Prérequis

- Node.js 20 ou plus récent.
- Un compte Meta Business configuré pour WhatsApp Cloud API.
- Un numéro WhatsApp configuré dans WhatsApp Business Platform.
- Un jeton d'accès, le Phone Number ID, le App Secret et un serveur public HTTPS.

## Installation locale

1. Décompresser le projet.
2. Copier `.env.example` vers `.env`.
3. Renseigner les valeurs Meta dans `.env`.
4. Installer les dépendances et lancer :

```bash
npm install
npm start
```

Le serveur écoute sur le port 3000 par défaut. `/health` doit répondre avec `{"ok":true,...}`.

## Configuration du webhook Meta

Dans le tableau de bord Meta / WhatsApp :

- Callback URL : `https://VOTRE-DOMAINE/webhook`
- Verify token : la même valeur que `VERIFY_TOKEN` dans `.env`
- Abonner le webhook au champ `messages`.

Le domaine doit être public et utiliser HTTPS. La route GET `/webhook` réalise la vérification du webhook. La route POST reçoit les messages.

Renseigner `APP_SECRET` pour activer la validation de signature des notifications entrantes. Ne pas laisser le secret vide en production.

## Variables d'environnement

- `PORT` : port du serveur (défaut 3000).
- `VERIFY_TOKEN` : secret choisi pour la vérification du webhook.
- `WHATSAPP_TOKEN` : jeton d'accès Meta.
- `PHONE_NUMBER_ID` : identifiant du numéro WhatsApp dans Meta.
- `APP_SECRET` : secret de l'application Meta.
- `GRAPH_API_VERSION` : version Graph API utilisée, configurable selon celle disponible dans le compte Meta.
- `SUPPORT_CONTACT` : réservé à une future configuration d'assistance.

## Déploiement Docker

```bash
docker build -t mpie-whatsapp-assistant .
docker run --env-file .env -p 3000:3000 mpie-whatsapp-assistant
```

Configurer ensuite le domaine HTTPS et le webhook Meta.

## Personnalisation de la FAQ

Modifier `src/knowledge.js`. Chaque entrée comprend :
- `keywords` : mots-clés de reconnaissance.
- `frQ` / `frA` : question et réponse françaises.
- `enQ` / `enA` : question et réponse anglaises.

Redémarrer le serveur après modification.

## Notes importantes

- Les réponses FAQ sont celles fournies pour la première version MPIE. Faire valider les formulations par MPIE avant publication.
- La traduction anglaise est une traduction de travail.
- Le bot utilise une reconnaissance par mots-clés et non une IA générative : cela limite les réponses inventées.
- Les conversations sont traitées en mémoire. Le choix de langue est perdu lors d'un redémarrage du serveur.
- Pour une exploitation réelle, prévoir supervision, journalisation conforme à la politique MPIE, sauvegarde de configuration, gestion des erreurs et revue de sécurité.
- Les messages sortants sont soumis aux règles et fenêtres de conversation WhatsApp applicables à votre compte Meta.
