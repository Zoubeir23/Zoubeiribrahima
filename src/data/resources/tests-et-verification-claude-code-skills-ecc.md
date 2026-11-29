## À quoi ça sert

Un agent qui écrit du code et qui relit ensuite son propre code garde les mêmes angles morts dans les deux étapes. Il écrit un correctif, il le relit, il dit « c'est bon », et le bug est toujours là.

Le projet ECC range la parade dans des skills, des commandes et des agents : écrire les tests avant le code, faire passer une boucle de vérification avant chaque pull request, mesurer la fiabilité de l'agent plutôt que le croire sur parole. Ce guide te dit quoi installer, quoi demander, et donne un prompt prêt à coller.

## D'où vient chaque pièce

Tout ce guide décrit ECC, le projet d'Affaan Mustafa publié sous licence MIT : [github.com/affaan-m/ECC](https://github.com/affaan-m/ECC). Les descriptions ci-dessous sont reformulées à partir des fichiers du dépôt, relus le 29 novembre 2026. Les noms de skills, de commandes et d'agents cités existent dans le dépôt à cette date.

## 1. Installer ECC une seule fois

Il faut Node.js 18 ou plus récent, Git et Claude Code 2.1 ou plus récent. L'assistant d'installation guidé du README :

```bash
npx ecc-universal@2.2.3 setup
```

Pour un usage personnel, choisis « Global user » et les hooks « Standard ». Autre voie, sans quitter Claude Code :

```text
/plugin marketplace add https://github.com/affaan-m/ECC
/plugin install ecc@ecc
```

Choisis une seule des deux voies : les empiler duplique skills, commandes et hooks. Vérifie ensuite que `ecc@ecc` est actif :

```text
/plugin list
```

Installé comme plugin, ECC préfixe ses éléments : le README cite par exemple `/ecc:configure-ecc`. Si une commande de ce guide ne répond pas, essaie avec le préfixe `ecc:`.

## 2. Les skills de tests et de vérification

| Skill | Ce qu'il fait | Quand l'appeler |
| --- | --- | --- |
| `tdd-workflow` | Impose d'écrire les tests avant le code, avec 80 % de couverture minimum (unitaires, intégration, E2E). | Nouvelle fonctionnalité, correction de bug, refactoring |
| `verification-loop` | Passe six contrôles dans l'ordre : build, types, lint, tests, analyse de sécurité, relecture du diff. | Après un gros changement, avant une pull request |
| `e2e-testing` | Modèles de tests Playwright : Page Object Model, configuration, intégration CI, conservation des captures, tests instables. | Tester un parcours utilisateur complet |
| `ai-regression-testing` | Stratégies de tests pour le code écrit par une IA : API testées sans base de données, contrôle automatique après un bug corrigé. | Quand l'agent a modifié des routes ou de la logique serveur |
| `eval-harness` | Cadre d'évaluation de tes sessions : critères de réussite définis avant le travail, mesure de fiabilité avec les métriques pass@k. | Mesurer si l'agent réussit vraiment une tâche |

Le skill `ai-regression-testing` part d'un constat précis : quand la même IA écrit et relit, elle reproduit ses hypothèses. Il propose donc des tests qui ne dépendent pas de son jugement.

## 3. Les commandes

| Commande | Ce qu'elle fait |
| --- | --- |
| `/test-coverage` | Détecte ton outil de test, lit le rapport de couverture, repère les trous et génère les tests manquants pour viser 80 %. |
| `/checkpoint` | Crée, vérifie ou liste des points de contrôle : `/checkpoint create nom`, `/checkpoint verify nom`, `/checkpoint list`. |
| `/quality-gate` | Lance le contrôle de format sur un fichier. Réglage par variables d'environnement : `ECC_QUALITY_GATE_FIX=true` applique les corrections, `ECC_QUALITY_GATE_STRICT=true` compte les échecs. |
| `/code-review` | Relit tes changements locaux, ou une pull request si tu donnes son numéro. |
| `/react-test`, `/go-test`, `/rust-test`, `/kotlin-test`, `/cpp-test`, `/flutter-test` | Le test d'abord, pour le langage ou le cadre indiqué. |

`/quality-gate` ne prend pas de chemin en argument : il fonctionne sur le fichier que le hook lui transmet. Ne lui passe pas d'option en ligne de commande.

## 4. Les agents

- **`tdd-guide`** : spécialiste du test d'abord. Claude l'appelle de lui-même quand tu écris une fonctionnalité, corriges un bug ou refactores.
- **`e2e-runner`** : génère, maintient et lance les tests de bout en bout, avec captures d'écran, vidéos et traces à la clé.
- **`code-reviewer`** : relit le code juste après son écriture.

## 5. Le prompt à coller

```text
Ajoute la fonctionnalité suivante : [décris-la en une phrase].

Méthode obligatoire :
1. Écris d'abord les tests qui échouent, sans toucher au code de production.
2. Montre-moi qu'ils échouent, puis écris le minimum de code pour les faire passer.
3. Lance la boucle de vérification : build, types, lint, tests, sécurité, relecture du diff.
4. Si un test passe sans que tu aies écrit de code, dis-le et explique pourquoi.
5. Résume ce qui est couvert et ce qui ne l'est pas.

Ne marque rien comme terminé tant que les six contrôles ne sont pas verts.
```

## 6. Vérifie avant de faire confiance

Lis la liste des tests écrits avant de lire le code : si un test vérifie ce que le code fait plutôt que ce qu'il devrait faire, il ne protège de rien. Relance toi-même la suite de tests une fois, avant de fusionner.

Source : [ECC sur GitHub](https://github.com/affaan-m/ECC), licence MIT.
