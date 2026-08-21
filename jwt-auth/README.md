# jwt-auth

Implementation d'une authentification JWT (access token + refresh token) en TypeScript, compilee en CommonJS.

## Structure du projet

```
jwt-auth/
├── src/
│   ├── config/
│   │   └── env.ts              # variables d'environnement centralisees
│   ├── types/
│   │   └── jwtPayload.ts       # types partages (payload, user authentifie)
│   ├── utils/
│   │   └── jwtUtils.ts         # generateAccessToken, generateRefreshToken, verifyAccessToken, verifyRefreshToken, decodeToken
│   ├── middlewares/
│   │   └── authMiddleware.ts   # authenticateRequest
│   ├── services/
│   │   └── authService.ts      # registerUser, loginUser, refreshUserToken
│   ├── controllers/
│   │   └── authController.ts   # register, login, refresh, profile
│   ├── routes/
│   │   └── authRoutes.ts       # /api/auth/*
│   └── app.ts                  # point d'entree Express
├── .gitignore
├── package.json
├── tsconfig.json               # module: "CommonJS"
└── README.md
```

## Installation

```bash
npm install
```

Les valeurs de configuration (port, secrets JWT, durees d'expiration) sont directement en dur dans `src/config/env.ts`.

## Scripts

```bash
npm run dev     # lancement en mode developpement (ts-node-dev)
npm run build   # compilation TypeScript -> dist/ (CommonJS)
npm start        # execution du build compile
```

## Routes disponibles

| Methode | Route                | Description                          | Auth requise |
|---------|-----------------------|---------------------------------------|--------------|
| POST    | /api/auth/register    | Creation d'un utilisateur             | non          |
| POST    | /api/auth/login       | Connexion, retourne access+refresh    | non          |
| POST    | /api/auth/refresh     | Regenere un access token              | non          |
| GET     | /api/auth/profile     | Retourne le profil de l'utilisateur   | oui (Bearer) |

## Convention de branches

- `main` : code stable, deployable
- `develop` : integration continue des fonctionnalites
- `feature/<nom-court>` : ex. `feature/jwt-auth`, `feature/refresh-token`
- `fix/<nom-court>` : correction de bug, ex. `fix/token-expiration`
- `chore/<nom-court>` : taches techniques (config, dependances)

## Convention de commits (Conventional Commits)

Format : `<type>(<portee-optionnelle>): <description>`

Types utilises :
- `feat` : ajout d'une fonctionnalite (ex. `feat(auth): ajout generation access token`)
- `fix` : correction de bug (ex. `fix(jwt): correction expiration refresh token`)
- `refactor` : refactorisation sans changement de comportement
- `docs` : documentation (README, commentaires)
- `test` : ajout ou modification de tests
- `chore` : configuration, dependances, outillage

Exemples :
```
feat(auth): implementation du service de connexion
fix(middleware): gestion du header Authorization manquant
chore(config): mise a jour des valeurs de configuration
```

## Notes de style

- TypeScript en mode module CommonJS (`"module": "CommonJS"` dans tsconfig.json)
- Nommage des fonctions et variables en camelCase (`generateAccessToken`, `verifyRefreshToken`, `authenticateRequest`)
- Une ligne vide separe chaque bloc logique (imports, declarations, fonctions) pour la lisibilite
