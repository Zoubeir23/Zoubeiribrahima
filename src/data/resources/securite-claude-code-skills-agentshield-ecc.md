## À quoi ça sert

Deux risques distincts quand on code avec un agent. Le premier : le code qu'il écrit peut contenir des failles (secrets en clair, injections, entrées non contrôlées). Le second : sa propre configuration peut être une porte ouverte (permissions trop larges, serveur MCP douteux, hook qui exécute n'importe quoi).

Le projet ECC couvre les deux avec des skills, un agent relecteur et un scanner de configuration, AgentShield. Ce guide dit ce que chaque pièce fait, et surtout ce qu'elle ne fait pas.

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
| `security-review` | Liste de contrôle et modèles de code sûr : secrets, authentification, entrées utilisateur, API, paiement. | Tu ajoutes un login, un endpoint, un paiement |
| `security-scan` | Audite ton dossier `.claude/` avec AgentShield : `CLAUDE.md`, `settings.json`, serveurs MCP, hooks, agents. | Nouveau projet, ou après un changement de configuration |
| `safety-guard` | Trois modes : prudent (confirmation avant `rm -rf`, `git push --force`, `DROP TABLE`...), gel d'écriture sur un dossier, ou les deux. | Production, migration, agent en mode autonome |
| `django-security`, `laravel-security`, `springboot-security`, `perl-security` | Bonnes pratiques de sécurité propres à chaque cadre. | Tu relis du code de ce cadre |

Limite à connaître : `safety-guard` est consultatif. Le dépôt précise qu'il n'existe ni commande ni hook pour l'appliquer, donc rien ne bloque un appel d'outil qui enfreint la règle. C'est une consigne que l'agent suit, pas un verrou. Pour un blocage réel, passe par les permissions de Claude Code.

## 3. Le scanner de configuration

AgentShield se lance avec npx, sans installation :

```bash
npx ecc-agentshield scan
```

Pour viser un dossier précis, ou ne garder que les alertes moyennes et plus graves :

```bash
npx ecc-agentshield scan --path /chemin/vers/.claude
npx ecc-agentshield scan --min-severity medium
```

Il regarde cinq endroits : `CLAUDE.md` (secrets, consignes d'exécution automatique, injections), `settings.json` (autorisations trop larges), la configuration MCP, les hooks et les fichiers d'agents. La commande `/security-scan` lance le même audit depuis Claude Code.

## 4. L'agent

**`security-reviewer`** : détecte et corrige les vulnérabilités après l'écriture d'un code qui touche aux entrées utilisateur, à l'authentification, aux API ou aux données sensibles. Il signale secrets, SSRF, injections, cryptographie fragile et les failles du top 10 OWASP.

## 5. Le prompt à coller

```text
Fais un audit de sécurité en deux temps, sans rien modifier.

1. Configuration : lance un scan AgentShield sur .claude/ et résume les alertes
   par gravité, avec le fichier concerné.
2. Code : relis les fichiers que j'ai modifiés depuis la branche main.
   Cherche secrets en clair, injections, entrées non validées, routes sans
   contrôle d'accès, messages d'erreur trop bavards.

Pour chaque problème : fichier et ligne, risque concret en une phrase, correctif proposé.
Classe tout en critique, important ou mineur. Attends mon accord avant de corriger.
```

## 6. Vérifie avant de corriger

Un scanner se trompe dans les deux sens. Relis chaque alerte critique avant d'appliquer un correctif, et ne considère pas un rapport vide comme une preuve de sécurité : c'est un filtre, pas un audit complet.

Source : [ECC sur GitHub](https://github.com/affaan-m/ECC), licence MIT.
