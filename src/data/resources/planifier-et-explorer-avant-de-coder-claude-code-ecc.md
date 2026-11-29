## À quoi ça sert

Le défaut classique d'un agent de code : il écrit tout de suite. Il réinvente une bibliothèque qui existe, devine une API de mémoire, ou se lance dans une fonctionnalité dont personne n'avait besoin.

Le projet ECC met des garde-fous avant la première ligne : chercher ce qui existe, valider l'idée, lire la documentation à jour, planifier, et attendre ton feu vert. Ce guide liste ces pièces et donne un prompt prêt à coller.

## D'où vient chaque pièce

Tout vient d'ECC, le projet d'Affaan Mustafa sous licence MIT : [github.com/affaan-m/ECC](https://github.com/affaan-m/ECC). Descriptions reformulées à partir du dépôt, relu le 29 novembre 2026. Les noms cités existent dans le dépôt à cette date.

## 1. Installer ECC une seule fois

Il faut Node.js 18 ou plus, Git et Claude Code 2.1 ou plus. L'assistant guidé du README :

```bash
npx ecc-universal@2.2.3 setup
```

Ou, depuis Claude Code :

```text
/plugin marketplace add https://github.com/affaan-m/ECC
/plugin install ecc@ecc
```

Choisis une seule voie. Installé comme plugin, ECC préfixe ses éléments (le README cite `/ecc:configure-ecc`) : si une commande ne répond pas, essaie avec `ecc:`.

## 2. Les skills

| Skill | Ce qu'il fait | Quand l'appeler |
| --- | --- | --- |
| `search-first` | Cherche dans npm, PyPI, les serveurs MCP, les skills et GitHub avant d'écrire du code, puis te fait choisir : adopter, étendre ou construire. | Avant d'ajouter une fonctionnalité ou une dépendance |
| `product-lens` | Teste le pourquoi avant de construire : diagnostic de produit qui rend un `PRODUCT-BRIEF.md` avec une recommandation go ou no-go. | Idée floue, choix entre deux fonctionnalités |
| `documentation-lookup` | Lit la documentation à jour via Context7 au lieu de s'appuyer sur la mémoire du modèle. | Question d'installation, d'API, de configuration |
| `codebase-onboarding` | Analyse un projet inconnu : carte de l'architecture, points d'entrée, conventions, et un `CLAUDE.md` de départ. | Première ouverture d'un dépôt |
| `architecture-decision-records` | Range chaque décision d'architecture dans `docs/adr/` : contexte, alternatives, conséquences. | Tu dis « note cette décision » ou tu choisis une base, un cadre |

## 3. Les commandes

| Commande | Ce qu'elle fait |
| --- | --- |
| `/plan` | Reformule la demande, évalue les risques, écrit un plan étape par étape, puis attend ta confirmation avant de toucher au code. |
| `/plan-prd` | Écrit un cahier des charges court centré sur le problème, puis passe la main à `/plan`. |
| `/plan-canvas` | Ouvre le plan dans le navigateur pour l'annoter et l'approuver. |
| `/feature-dev` | Développement guidé : compréhension du code existant, puis architecture. |
| `/prp-plan` | Plan d'implémentation détaillé, avec analyse du code et des modèles déjà en place. |

## 4. Les agents

- **`planner`** : planification des fonctionnalités complexes et des refactorings, appelé de lui-même.
- **`architect`** : conception de système, extensibilité, décisions techniques.
- **`docs-lookup`** : répond aux questions sur une bibliothèque avec des exemples tirés de la documentation courante.

## 5. Le prompt à coller

```text
Je veux ajouter : [décris la fonctionnalité en une phrase].

Avant d'écrire du code :
1. Cherche si une bibliothèque, un skill ou un serveur MCP fait déjà le travail.
   Donne-moi trois options : adopter, étendre ou construire, avec le coût de chacune.
2. Lis la documentation à jour de chaque bibliothèque retenue, sans te fier à ta mémoire.
3. Écris un plan en étapes : fichiers touchés, risques, retour en arrière possible.
4. Si je choisis une option structurante, note la décision dans docs/adr/.

Ne modifie aucun fichier avant que je réponde « ok ».
```

## 6. Vérifie avant de répondre « ok »

Compte les fichiers touchés par le plan : s'il en annonce beaucoup pour une petite demande, c'est le signal de le réduire. Vérifie aussi qu'il prévoit un retour en arrière.

Source : [ECC sur GitHub](https://github.com/affaan-m/ECC), licence MIT.
