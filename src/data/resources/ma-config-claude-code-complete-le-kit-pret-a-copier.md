## À quoi ça sert

Claude Code devient vraiment utile quand on lui donne un cadre : des règles de travail, des relecteurs spécialisés, une équipe d'agents pour un métier précis. Construire ce cadre prend des semaines d'essais.

Ma propre configuration est publiée dans un dépôt public, le kit Claude Code. Ce guide est la vue d'ensemble : ce qu'il contient, dans quel ordre l'installer, comment éviter d'écraser ce que tu as déjà, et comment vérifier que tout est en place.

## Ce que contient le kit

| Dossier | Contenu |
| --- | --- |
| `config/` | Un modèle de `CLAUDE.md` et les règles de codage : un dossier commun et un dossier par langage (11 langages). |
| `review/agents/` | 18 agents : revue de code, sécurité, tests d'abord, planification, tests de bout en bout, documentation, et un relecteur par langage. |
| `seo/` | 32 agents SEO, et le skill `setup-seo-team` qui installe le serveur MCP Google Search Console. |
| `orchestrator/` | Le skill `orchestrator`, son lanceur et la synchronisation vers Antigravity CLI. |

Le dépôt est sous licence MIT : [github.com/Zoubeir23/claude-code-kit](https://github.com/Zoubeir23/claude-code-kit). Il ne contient aucune clé.

## D'où vient chaque pièce

- Les dossiers `seo/` et `orchestrator/` sont de moi.
- Les règles de `config/rules/` et les agents de `review/agents/` sont adaptés du projet ECC d'Affaan Mustafa (licence MIT, [github.com/affaan-m/ECC](https://github.com/affaan-m/ECC)). Le fichier `NOTICE.md` du kit conserve l'attribution.
- Le serveur MCP Search Console n'est pas dans le kit : le skill `setup-seo-team` l'installe depuis PyPI. Il est publié par Amin Foroutan, licence MIT.

## 1. Récupérer le kit

```bash
git clone https://github.com/Zoubeir23/claude-code-kit.git
cd claude-code-kit
```

## 2. Sauvegarder ce que tu as déjà

Les commandes d'installation copient des fichiers dans `~/.claude`. Si un fichier du même nom existe, il est remplacé. Fais donc une copie avant :

```bash
mkdir -p ~/sauvegarde-claude
cp -R ~/.claude/agents ~/.claude/rules ~/sauvegarde-claude/ 2>/dev/null
cp ~/.claude/CLAUDE.md ~/sauvegarde-claude/ 2>/dev/null
```

Les `2>/dev/null` évitent une erreur si un de ces éléments n'existe pas encore.

## 3. Installer le socle : règles, agents de revue, CLAUDE.md

```bash
cp review/agents/*.md ~/.claude/agents/
mkdir -p ~/.claude/rules && cp -R config/rules/* ~/.claude/rules/
```

Pour le `CLAUDE.md`, ne remplace pas le tien. Copie le modèle sous un autre nom, puis reprends ce qui t'intéresse :

```bash
cp config/CLAUDE.md ~/.claude/CLAUDE.modele.md
```

Si tu n'as pas encore de `CLAUDE.md`, tu peux copier le modèle directement, puis l'adapter à ta façon de travailler :

```bash
cp config/CLAUDE.md ~/.claude/CLAUDE.md
```

Le détail de ce socle est dans le guide [Le socle Claude Code](https://zoubeir.me/ressources/socle-claude-code-claude-md-regles-agents-de-revue).

## 4. Installer l'équipe SEO

Copie d'abord le skill d'installation :

```bash
mkdir -p ~/.claude/skills && cp -R seo/skills/setup-seo-team ~/.claude/skills/
```

Lance ensuite Claude Code dans le dossier du kit et demande :

```text
Utilise le skill setup-seo-team pour installer l'équipe SEO.
```

Le skill déroule les étapes : prérequis, clé Google Cloud (que tu fournis toi-même), serveur MCP, copie des 32 agents, validation. La clé du compte de service reste sur ta machine, jamais dans Git. Les guides détaillés : [l'équipe SEO de 32 agents](https://zoubeir.me/ressources/equipe-seo-32-agents-claude-code) et [le branchement à Google Search Console](https://zoubeir.me/ressources/brancher-google-search-console-a-claude-code).

## 5. Installer l'orchestrateur (facultatif)

L'orchestrateur fait travailler Claude Code avec Antigravity CLI. Il demande Antigravity CLI et Bun. Les étapes sont dans le fichier `orchestrator/README.md` du kit, et dans le guide [Orchestrer Claude Code et Antigravity](https://zoubeir.me/ressources/orchestrer-claude-code-et-antigravity). Saute cette étape si tu n'utilises pas Antigravity.

## 6. Vérifier que tout est en place

Redémarre Claude Code, puis ouvre la liste des agents :

```text
/agents
```

Tu dois y retrouver les 18 agents de revue. Contrôle aussi les fichiers copiés :

```bash
ls ~/.claude/agents | wc -l
ls ~/.claude/rules
```

## 7. Le prompt qui installe tout à ta place

Si tu préfères que Claude fasse l'installation, colle ceci dans Claude Code, dans le dossier du kit :

```text
Installe le kit de ce dossier dans mon ~/.claude, sans rien écraser sans mon accord.

1. Liste ce qui existe déjà dans ~/.claude/agents, ~/.claude/rules et ~/.claude/CLAUDE.md.
2. Dis-moi quels fichiers du kit auraient le même nom qu'un fichier existant.
3. Fais une sauvegarde de ces fichiers dans ~/sauvegarde-claude.
4. Copie les agents de review/agents et les règles de config/rules.
5. Copie le modèle config/CLAUDE.md sous le nom CLAUDE.modele.md, sans toucher à mon CLAUDE.md.
6. Pour l'équipe SEO et l'orchestrateur, explique-moi les prérequis et attends mon feu vert.

Termine par un tableau : fichier, action faite, sauvegarde ou non.
```

## 8. Ce que le kit ne contient pas

Mes skills personnels, mes réglages (`settings.json`, hooks, permissions) et mes serveurs MCP ne sont pas dans le kit : ils contiennent des chemins et des accès propres à ma machine. Ne cherche pas à les copier. Pars plutôt du `CLAUDE.md` et des règles, puis ajoute tes propres réglages au fil de tes besoins.

## 9. Vérifie avant de faire confiance

Lis chaque agent et chaque règle avant de les garder : une règle qui ne te correspond pas fera perdre du temps à Claude comme à toi. Un `CLAUDE.md` court est mieux respecté qu'un long : retire ce que tu n'utilises pas.

Source : [claude-code-kit sur GitHub](https://github.com/Zoubeir23/claude-code-kit), licence MIT.
