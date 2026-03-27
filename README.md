# API Chinguisoft SMS OTP - Projet Mock (Simulateur)

Bienvenue dans le projet de simulation (Mock) de l'**API SMS OTP de Chinguisoft**.

Ce projet offre une interface Next.js moderne et complète, combinant à la fois un **backend en mémoire** pour simuler les envois de SMS et un **dashboard interactif** avec un vrai simulateur de téléphone mobile pour la récupération des messages en temps réel. Il a été conçu pour permettre aux développeurs de tester leur intégration sans affecter les vrais crédits API.

L'intégralité du design est propulsée par **Tailwind CSS**, offrant une esthétique réaliste, riche (glassmorphism) et 100% responsive.

## 🚀 Fonctionnalités Clés

- **API Mock 100% Fonctionnelle** : L'endpoint `POST /api/sms/validation/` reproduit fidèlement les comportements, règles de validation (numéros mauritaniens, langues ar/fr) et codes HTTP (200, 422, etc.) de la véritable API.
- **Base de Données en Mémoire** : Génération et persistance des SMS en local à l'intérieur du serveur via `globalThis` pour un accès continu pendant le développement.
- **Dashboard de Test Intégré** : Une page d'accueil (`/`) contenant un formulaire de test simplifiant l'envoi manuel des fausses requêtes.
- **Terminal JSON "Live"** : Affichage instantané du résultat brut de la requête API.
- **Simulateur de Téléphone Visuel** : Un écran de smartphone très réaliste interrogeant automatiquement le backend (polling toutes les 3s) pour afficher les textos reçus en temps réel.
- **Support Bilingue (Arabe / Français)** : Gestion fluide des spécificités d'affichage de texte de gauche à droite (LTR) et de droite à gauche (RTL) dynamiquement.

## 🛠️ Stack Technique

- **Framework** : Next.js 15 (App Router)
- **Langage** : TypeScript
- **Styling** : Tailwind CSS, CSS Vanilla & CSS Modules
- **Typographie** : Next/Font (Geist Sans et Geist Mono)

## 💻 Démarrage Rapide

Assurez-vous d'avoir Node.js installé. Ensuite, lancez l'application via les étapes suivantes :

1. **Installer les dépendances** :
   ```bash
   npm install
   # ou
   yarn install
   # ou
   pnpm install
   ```

2. **Démarrer le serveur de développement** :
   ```bash
   npm run dev
   # ou
   yarn dev
   # ou
   pnpm dev
   ```

3. **Accéder à l'application** :
   Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur. Le formulaire de test et le téléphone virtuel s'afficheront côte à côte.

## 📂 Structure du Projet

- `src/app/page.tsx` : Page principale contenant votre panneau de contrôle des requêtes et composant l'affichage fluide du téléphone.
- `src/components/PhoneSimulator.tsx` : Le code source du simulateur visuel du téléphone iOS/Android affichant la chronologie des SMS.
- `src/app/api/sms/validation/[validationKey]/route.ts` : Endpoint principal reproduisant les codes HTTP et les erreurs de Chinguisoft.
- `src/app/api/messages/route.ts` : Endpoint pour questionner la base de données interne et retourner les SMS au simulateur de mobile.
- `src/lib/smsStore.ts` : Datastore en mémoire conservant les paramètres et traces de vos instances de test (pour ne pas tout perdre au rechargement du mode dev).
- `AGENT.md` / `GEMINI.md` : Les templates de prompts structurés permettant aux agents d'IA de régénérer ce projet automatiquement à la volée.

## 📝 Exemple de Requête API

Comme pour l'API originale (et via le mock testable en page d'accueil) :

```http
POST /api/sms/validation/{validation_key}

Headers:
Validation-token: demo-token
Content-Type: application/json

{
  "phone": "44800028",
  "lang": "ar",
  "code": "234323" // Optionnel
}
```

## 📄 Licence

Ce projet est un projet utilitaire destiné à simuler pour le développement les environnements de Chinguisoft SMS Validation.
