# À table !

Application React et TypeScript de recherche, de planification de recettes et de gestion d’une liste de courses.

## Démarrer l’application

```bash
npm install
npm run dev
```

## Tests Vitest

Exécuter tous les tests unitaires et d’intégration une fois :

```bash
npm run test
```

Relancer automatiquement les tests pendant le développement :

```bash
npm run test:watch
```

Les tests Vitest sont rangés dans `src/test/`.

## Tests Cypress

Exécuter les parcours utilisateur en mode headless :

```bash
npm run test:e2e
```

Ouvrir l’interface graphique de Cypress :

```bash
npm run test:e2e:open
```

Le lanceur Cypress démarre et arrête automatiquement le serveur Vite. Les scénarios se trouvent dans `cypress/e2e/`.

## Autres commandes utiles

```bash
npm run build
npm run lint
```

## Remerciements

Les recettes, images et données culinaires utilisées par l’application sont fournies par [TheMealDB](https://www.themealdb.com/).
