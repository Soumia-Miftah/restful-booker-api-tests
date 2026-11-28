# Tests API Restful-Booker (Playwright + TypeScript)

![Playwright API Tests](https://github.com/Soumia-Miftah/restful-booker-api-tests/actions/workflows/playwright.yml/badge.svg)

Dans le cadre de ma montée en compétences en QA automation, j'ai construit ce projet de A à Z pour apprendre à tester une API. Je pars de zéro : création du projet, écriture des tests, génération d'un rapport, puis mise en place d'une intégration continue sur GitHub.

L'API testée est [Restful-Booker](https://restful-booker.herokuapp.com), une API de réservation d'hôtel faite pour s'exercer. Elle ne demande aucune inscription et permet de tester un vrai parcours.

## Le scénario testé

Un seul scénario, en quatre étapes qui s'enchaînent :

1. `POST /auth` : je récupère un token d'authentification
2. `POST /booking` : je crée une réservation
3. `GET /booking/{id}` : je vérifie que la réservation a bien été enregistrée
4. `DELETE /booking/{id}` : je la supprime en envoyant le token dans le cookie

Après la suppression, je refais un GET pour vérifier que la réservation n'existe plus (erreur 404).

Un point que j'ai remarquée en travaillant : l'API répond 200 même quand les identifiants sont faux. Je ne me suis donc pas arrêtée au statut, je vérifie aussi que le token est bien présent dans la réponse.

## Technologies

- Playwright (`@playwright/test`) pour les tests et les requêtes HTTP
- TypeScript pour typer les données
- Node.js
- GitHub Actions pour l'intégration continue

## Organisation du projet

```
├── .github/workflows/playwright.yml   # lance les tests à chaque push
├── docs/rapport-playwright.png        # capture du rapport
├── scripts/screenshot-report.js       # génère cette capture
├── test-data/bookingData.ts           # types et données de test
├── tests/booking-api.spec.ts          # le scénario
├── playwright.config.ts               # URL de base, headers, trace, rapports
├── tsconfig.json                      # configuration TypeScript
└── package.json
```

**`playwright.config.ts`** : j'y ai mis l'URL de base de l'API, les headers JSON, le timeout et les rapports. Dans les tests, j'écris juste `/auth` ou `/booking`. En CI, les tests sont relancés 2 fois en cas d'échec, pour absorber un problème réseau ponctuel.

**`test-data/bookingData.ts`** : les données sont séparées des tests. J'y ai défini des interfaces TypeScript (`LoginCredentials`, `Booking`, `BookingDates`), ce qui permet de repérer une faute (champ manquant, mauvais type) avant d'exécuter quoi que ce soit.

**`tests/booking-api.spec.ts`** : chaque étape a besoin du résultat de la précédente (le token, puis l'id de la réservation). J'ai donc utilisée `test.describe.serial` : les tests s'exécutent dans l'ordre et s'arrêtent dès qu'un échoue.

## Lancer le projet

Il faut Node.js (version 18 ou plus).

```bash
git clone https://github.com/Soumia-Miftah/restful-booker-api-tests.git
cd restful-booker-api-tests
npm ci
npm test
```

Pour ouvrir le rapport HTML :

```bash
npm run test:report
```

Pour générer la capture du rapport (il faut d'abord `npx playwright install chromium`) :

```bash
npm run report:screenshot
```

## Rapport

Un test API n'a pas d'écran, donc pas de capture d'écran classique. À la place, j'ai joint au rapport les requêtes et réponses JSON de chaque étape (le token est masqué) et activé la trace, qui détaille chaque appel. J'ai aussi écrit un petit script qui prend une capture du rapport HTML.

![Rapport Playwright](docs/rapport-playwright.png)

## Intégration continue

À chaque push, GitHub Actions installe le projet, lance les tests, puis garde en artefacts le rapport HTML et la capture, téléchargeables depuis l'onglet Actions.

## Problèmes rencontrés

- Le premier lancement échouait avec `Invalid URL` : mon fichier `playwright.config.ts` était vide, donc l'URL de base n'était pas définie.
- L'erreur `Cannot find module` venait d'un fichier de données qui n'existait pas sous le bon nom.
- Certaines commandes PowerShell ne marchaient pas parce que j'étais dans l'invite de commandes classique (cmd).
- Une virgule en trop dans `package.json` bloquait npm : le JSON doit être strictement valide.

## Pistes pour la suite

- Ajouter des tests négatifs (mauvais identifiants, id inexistant, données invalides)
- Sortir les identifiants dans des variables d'environnement
- Valider la structure des réponses JSON    Q1