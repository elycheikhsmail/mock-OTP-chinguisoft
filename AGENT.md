# Agent Prompt : Chinguisoft SMS OTP Mock API

Ce fichier contient le prompt complet et structuré permettant à n'importe quel agent IA (Antigravity, Claude, Grok, etc.) de générer automatiquement un projet fonctionnel simulant l'API d'envoi de SMS OTP Chinguisoft.

---

Tu es un expert senior Next.js 15 (App Router) et tu dois générer un projet complet et fonctionnel qui simule à 100 % l’API SMS OTP de Chinguisoft (https://chinguisoft.com/sms/validation).

### Instructions obligatoires :

1. **Création du projet**
   - Le projet doit être créé avec la commande EXACTE suivante :
     ```bash
     pnpm create next-app@latest sms-validition-opt --yes
     ```
   - Utilise **App Router** (`app/` directory), TypeScript, Tailwind CSS et la configuration par défaut.

2. **Pas de base de données**
   - Tout doit être en mémoire (utilise un module partagé type `lib/smsStore.ts` avec un tableau ou Map global). Les SMS envoyés doivent persister pendant le temps d’exécution du serveur (redémarrage = perte des données, c’est normal pour un mock).

3. **Mock de l’API exacte**
   Crée la route :
   ```
   app/api/sms/validation/[validationKey]/route.ts
   ```
   - Méthode : **POST**
   - Endpoint simulé : `/api/sms/validation/{validationKey}`
   - Headers obligatoires :
     - `Validation-token` (string)
     - `Content-Type: application/json`
   - Body JSON attendu :
     ```json
     {
       "phone": "44800028",      // doit faire 8 chiffres et commencer par 2, 3 ou 4
       "lang": "ar" | "fr",      // obligatoire
       "code": 123456            // optionnel (3 à 6 chiffres)
     }
     ```
   - Comportement à reproduire **à l’identique** :
     - Vérifie la validité du token (tu peux hardcoder `demo-token` comme token valide).
     - Vérifie les règles de validation du téléphone et de la langue.
     - Si `code` n’est pas fourni → génère un code aléatoire entre 3 et 6 chiffres.
     - Retourne exactement les mêmes réponses JSON que l’API réelle (200, 401, 402, 422, 429, 503) avec les mêmes messages d’erreur.
     - Stocke le SMS envoyé dans le store en mémoire avec : phone, lang, code, timestamp, sender et le texte complet du SMS.

4. **Page obligatoire : /phone-notification**
   - Crée `app/phone-notification/page.tsx`
   - Cette page doit simuler visuellement un **téléphone portable** (UI réaliste : cadre de téléphone, écran, barre d’état).
   - À l’intérieur de l’écran du téléphone :
     - Affichage du numéro de téléphone cible (modifiable via un input).
     - Liste chronologique des SMS reçus (sender + message complet + heure).
     - Support parfait des deux langues (arabe et français).
     - Bouton "Rafraîchir" + mise à jour automatique toutes les 3 secondes (polling simple).
     - Message "Aucun SMS reçu pour le moment" quand il n’y en a pas.
   - Style moderne, responsive et joli (utilise Tailwind).

5. **Page d’accueil (/ )**
   - Crée une interface de test très simple et belle :
     - Formulaire pour envoyer une requête à l’API mock (phone, lang, code optionnel, validationKey et token).
     - Bouton "Envoyer le code SMS".
     - Affichage immédiat de la réponse JSON de l’API.
     - Lien direct vers `/phone-notification`.

6. **Autres exigences**
   - Le projet doit être 100 % fonctionnel dès le `pnpm dev`.
   - Ajoute un fichier `README.md` clair avec les instructions de lancement et comment tester.
   - Utilise des composants réutilisables et un code propre, commenté quand c’est utile.
   - Le store en mémoire doit permettre de voir plusieurs SMS (historique).
   - Pour l’arabe, assure-toi que le texte s’affiche correctement (direction RTL si besoin).

Tu dois me retourner **tout le code du projet** (structure des dossiers + contenu complet de chaque fichier important). Je veux pouvoir copier-coller directement et lancer le projet.

Commence maintenant.
