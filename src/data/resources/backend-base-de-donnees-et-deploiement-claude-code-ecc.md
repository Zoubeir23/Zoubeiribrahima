## À quoi ça sert

Un agent génère vite une API, une migration ou un Dockerfile. Il oublie aussi vite la pagination, le retour en arrière d'une migration, les contrôles de santé ou le plan de déploiement. Ces oublis se paient en production.

Le projet ECC range ces savoir-faire en skills : conception d'API, bases de données, conteneurs, déploiement, surveillance après mise en ligne. Ce guide les classe et donne un prompt prêt à coller.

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
| `api-design` | Conception d'API REST : noms de ressources, codes de statut, pagination, filtres, erreurs, versions, limitation de débit. | Tu crées ou révises une API |
| `backend-patterns` | Architecture serveur, optimisation de base de données, bonnes pratiques pour Node.js, Express et les routes API de Next.js. | Tu structures un serveur |
| `postgres-patterns` | Requêtes, schéma, index et sécurité PostgreSQL, d'après les bonnes pratiques de Supabase. | Tu écris du SQL |
| `database-migrations` | Migrations sans interruption de service, avec retour en arrière, pour PostgreSQL, MySQL et les ORM courants. | Tu changes un schéma |
| `clickhouse-io` | Schémas, requêtes et ingénierie de données pour ClickHouse. | Analyse sur de gros volumes |
| `docker-patterns` | Docker et Docker Compose : développement local, sécurité des conteneurs, réseau, volumes. | Tu conteneurises |
| `deployment-patterns` | CI/CD, conteneurs, contrôles de santé, retour arrière, liste de préparation à la production. | Avant une mise en ligne |
| `canary-watch` | Surveille une adresse déployée pour détecter les régressions après un déploiement ou une fusion. | Juste après la mise en ligne |
| `benchmark` | Mesure des références de performance, détection de régressions avant et après une pull request. | Tu soupçonnes un ralentissement |
| `mcp-server-patterns` | Construire un serveur MCP avec le SDK Node et TypeScript : outils, ressources, validation Zod. | Tu crées un serveur MCP |

## 3. Les agents et commandes

- **`database-reviewer`** : spécialiste PostgreSQL, appelé à l'écriture de SQL, de migrations ou de schémas.
- **`performance-optimizer`** : repère les goulots d'étranglement, réduit la taille des paquets, traque les fuites de mémoire.
- **`doc-updater`** et les commandes `/update-docs` et `/update-codemaps` : synchronisent la documentation avec les scripts, schémas et routes, et génèrent une carte d'architecture légère.
- **`refactor-cleaner`** et `/refactor-clean` : repèrent et suppriment le code mort, avec vérification des tests à chaque étape.

## 4. Le prompt à coller

```text
Je prépare la mise en ligne de [décris le changement : API, migration, service].

Passe en revue, sans rien modifier :
1. L'API : noms, codes de statut, pagination, format d'erreur, limitation de débit.
2. Les migrations : sont-elles réversibles, sans interruption, sans perte de données ?
3. Le conteneur : utilisateur non root, secrets hors de l'image, contrôle de santé.
4. Le déploiement : étapes, test après mise en ligne, retour arrière en moins de cinq minutes.

Donne un tableau : point, risque, correctif. Termine par un go ou un no-go argumenté.
```

## 5. Vérifie avant de déployer

Fais jouer la migration sur une copie de la base, jamais d'abord sur la production. Un retour arrière jamais testé n'existe pas.

Source : [ECC sur GitHub](https://github.com/affaan-m/ECC), licence MIT.
