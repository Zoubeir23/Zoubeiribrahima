## À quoi ça sert

Laisser un agent tourner seul pendant des heures est tentant et risqué : sans règle d'arrêt, sans contrôle qualité, il peut boucler sur la même erreur ou empiler du code faux. Faire travailler plusieurs agents en parallèle demande en plus de les isoler les uns des autres.

Le projet ECC range des modèles éprouvés pour ces deux cas : des boucles autonomes avec garde-fous, et l'orchestration de plusieurs agents. Ce guide les classe, dit ce qui est prêt à l'emploi et ce qui demande un outil externe.

## D'où vient chaque pièce

Tout vient d'ECC, le projet d'Affaan Mustafa sous licence MIT : [github.com/affaan-m/ECC](https://github.com/affaan-m/ECC). Descriptions reformulées à partir du dépôt, relu le 29 novembre 2026. Les noms cités existent dans le dépôt à cette date.

## 1. Installer ECC une seule fois

Il faut Node.js 18 ou plus, Git et Claude Code 2.1 ou plus.

```bash
npx ecc-universal@2.2.3 setup
```

Ou, depuis Claude Code :

```text
/plugin marketplace add https://github.com/affaan-m/ECC
/plugin install ecc@ecc
```

Une seule voie, jamais les deux. Installé comme plugin, ECC préfixe ses éléments (`/ecc:...`).

## 2. Les skills

| Skill | Ce qu'il fait | Quand l'appeler |
| --- | --- | --- |
| `autonomous-loops` | Modèles de boucles autonomes, du simple enchaînement jusqu'aux graphes d'agents pilotés par un cahier des charges. | Tu veux laisser Claude avancer seul |
| `continuous-agent-loop` | Boucles continues avec contrôles qualité, évaluations et reprise après erreur. | Une boucle doit durer sans dérive |
| `ralphinho-rfc-pipeline` | Exécution multi-agents pilotée par un RFC : unités de travail, contrôles, file de fusion. | Gros chantier découpé en morceaux |
| `dmux-workflows` | Orchestration de plusieurs sessions d'agents en parallèle avec dmux, un gestionnaire de panneaux tmux. | Plusieurs agents, un seul écran |
| `agentic-engineering` | Méthode d'ingénieur d'agents : évaluer d'abord, décomposer, choisir le modèle selon le coût. | Planifier un travail confié aux agents |
| `agent-harness-construction` | Conçoit les outils et les retours d'un agent pour qu'il réussisse plus souvent. | Tu définis ou révises ses outils |
| `agent-eval` | Compare des agents de code sur tes tâches : réussite, coût, durée, régularité. | Choisir entre deux agents |
| `enterprise-agent-ops` | Exploitation d'agents de longue durée : observabilité, limites de sécurité, cycle de vie. | Agents qui tournent en continu |

## 3. Les commandes

| Commande | Ce qu'elle fait |
| --- | --- |
| `/loop-start` | Prépare une boucle avec des garde-fous et des conditions d'arrêt explicites, puis affiche les commandes pour la lancer et la suivre. Modèles : `sequential`, `continuous-pr`, `rfc-dag`, `infinite`. Mode `safe` (par défaut) ou `fast`. |
| `/loop-status` | Inspecte la boucle active : avancement, signes d'échec, intervention recommandée. |
| `/model-route` | Recommande le niveau de modèle selon la complexité, le risque et le budget. |
| `/santa-loop` | Deux relecteurs indépendants doivent tous deux approuver le code avant livraison. |
| `/pm2` | Détecte les services du projet et génère les commandes PM2. |
| `/harness-audit` | Tableau de bord chiffré de la préparation de ton dépôt pour les agents. |

Les commandes `/multi-plan`, `/multi-execute`, `/multi-workflow`, `/multi-backend` et `/multi-frontend` font collaborer plusieurs modèles. Le dépôt précise que `/multi-plan` exige un environnement externe (ccg-workflow) qui ne fait pas partie de l'installation de base : n'attends pas qu'elles marchent sans cela.

## 4. L'agent

**`loop-operator`** : fait tourner les boucles autonomes, suit l'avancement et intervient quand elles stagnent.

## 5. Le prompt à coller

```text
Prépare une boucle autonome pour la tâche suivante : [décris-la].

Avant de lancer quoi que ce soit, donne-moi :
1. le modèle de boucle recommandé et pourquoi ;
2. les conditions d'arrêt : nombre maximal de tours, échec répété, budget ;
3. les contrôles à chaque tour : tests, lint, relecture ;
4. ce que l'agent n'a pas le droit de faire seul (pousser sur main, supprimer, déployer) ;
5. comment je suis l'avancement et comment j'arrête tout.

Mode sûr uniquement. Ne lance rien avant mon accord.
```

## 6. Vérifie avant de lancer

Une boucle sans limite de tours ni de budget n'est pas prête. Lance d'abord sur une branche jetable, regarde les trois premiers tours, puis seulement laisse tourner.

Source : [ECC sur GitHub](https://github.com/affaan-m/ECC), licence MIT.
