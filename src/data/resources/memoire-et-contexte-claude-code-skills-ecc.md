## À quoi ça sert

Une session Claude Code a deux fragilités : la fenêtre de contexte se remplit, et tout ce qui a été appris disparaît à la fermeture. Résultat : des compactages au mauvais moment, des explications à répéter, et les mêmes erreurs d'une session à l'autre.

Le projet ECC propose des skills et des commandes pour économiser le contexte, sauvegarder une session, reprendre où tu t'es arrêté, et faire retenir à Claude ce qui a marché. Ce guide les classe et donne un prompt prêt à coller.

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
| `context-budget` | Oriente vers le compteur de contexte de Claude Code, et ne fait un audit des composants (agents, skills, serveurs MCP, règles) que si tu le demandes. | Session lourde, outils trop nombreux |
| `strategic-compact` | Propose de compacter à la main entre deux phases de travail plutôt qu'au hasard. | La limite approche et une tâche vient de se terminer |
| `continuous-learning-v2` | Observe tes sessions, en tire de petites habitudes avec un score de confiance, puis les fait évoluer en skills, commandes ou agents. | Tu veux que Claude retienne tes pratiques |
| `iterative-retrieval` | Affine la recherche de contexte en plusieurs passes quand un sous-agent manque d'information. | Un sous-agent répond à côté |
| `skill-stocktake` | Audite la qualité de tes skills et commandes, en rapide (changés seulement) ou complet. | Tes skills s'accumulent |
| `rules-distill` | Extrait les principes qui reviennent dans plusieurs skills et les range dans tes règles. | Une même consigne se répète partout |
| `skill-comply` | Mesure si skills, règles et agents sont réellement suivis, à trois niveaux de consigne. | Tu soupçonnes que Claude ignore une règle |

Le skill `continuous-learning` (sans « v2 ») est marqué obsolète dans le dépôt : n'installe que la version 2.

## 3. Les commandes

| Commande | Ce qu'elle fait |
| --- | --- |
| `/save-session` | Enregistre l'état de la session dans un fichier daté, dans `~/.claude/session-data/`. |
| `/resume-session` | Recharge le fichier le plus récent et reprend avec tout le contexte. |
| `/sessions` | Gère l'historique, les alias et les métadonnées de session. |
| `/aside` | Répond à une question rapide sans perdre le fil de la tâche en cours. |
| `/learn` et `/learn-eval` | Tirent des motifs réutilisables de la session ; `/learn-eval` les évalue avant de les ranger en global ou par projet. |
| `/instinct-status` | Liste les habitudes apprises, avec leur confiance. |
| `/instinct-export` et `/instinct-import` | Exportent ou importent des habitudes vers un fichier ou une adresse. |
| `/promote` et `/prune` | Passent une habitude de projet en global, ou suppriment celles en attente depuis plus de 30 jours. |
| `/evolve` | Propose des structures plus évoluées à partir des habitudes. |
| `/skill-health` | Tableau de bord chiffré de l'usage et du taux de réussite de tes skills. |
| `/cost-report` | Résumé local des dépenses suivies, en terminal ou en CSV. |

## 4. L'agent

**`harness-optimizer`** : améliore la fiabilité et le coût de ta configuration d'agent, avec des mesures de type pass@k.

## 5. Le prompt à coller

```text
Fais le point de fin de session, sans rien supprimer.

1. Résume en dix lignes : ce qui est fini, ce qui reste, les décisions prises et pourquoi,
   les pièges rencontrés.
2. Enregistre ce résumé avec /save-session.
3. Liste ce que j'ai dû te répéter plus d'une fois dans cette session : ce sont des
   candidats pour mon CLAUDE.md ou pour une règle.
4. Pour chaque candidat, dis s'il est propre à ce projet ou valable partout.

Ne modifie aucun fichier de configuration avant mon accord.
```

## 6. Vérifie avant de faire confiance

Ouvre le fichier de session enregistré et relis-le : un résumé qui oublie une décision te coûtera plus cher qu'une relecture de trente secondes. Et ne laisse jamais une habitude apprise passer en global sans l'avoir lue.

Source : [ECC sur GitHub](https://github.com/affaan-m/ECC), licence MIT.
