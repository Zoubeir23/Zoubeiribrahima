## À quoi ça sert

Claude Code devient vraiment utile quand on lui donne un cadre : des règles de travail, des relecteurs spécialisés, des commandes, des skills. Construire ce cadre prend des semaines d'essais.

Une copie de mon dossier `~/.claude` est publiée sur GitHub, dans le dépôt `claude-config`. Ma version complète, avec ma mémoire et mes notes, reste dans un dépôt privé. Ce guide t'explique comment récupérer la copie publique : sur une nouvelle machine, ou en piochant seulement ce qui t'intéresse si tu as déjà ta propre configuration.

## Deux dépôts, deux usages

| Dépôt | Ce que c'est | Quand le prendre |
| --- | --- | --- |
| [claude-config](https://github.com/Zoubeir23/claude-config) | La copie publique de mon `~/.claude` : 217 skills, 69 agents, 60 commandes, les règles de 12 dossiers (commun et 11 langages), les scripts de hooks et un modèle de réglages. | Tu veux toute ma configuration, ou tu veux choisir dedans. |
| [claude-code-kit](https://github.com/Zoubeir23/claude-code-kit) | Une sélection prête à copier : règles, 18 agents de revue, équipe SEO, orchestrateur. Licence MIT. | Tu veux le minimum, bien rangé, avec des guides pour chaque partie. |

Ce guide suit `claude-config`. Le kit reste le bon choix pour démarrer petit : voir [Le socle Claude Code](https://zoubeir.me/ressources/socle-claude-code-claude-md-regles-agents-de-revue).

## Ce que contient claude-config, et ce qu'il ne contient pas

Dedans : les règles, les agents, les commandes, les skills, les contextes, les scripts des hooks et des validateurs, un fichier de réglages d'exemple (`settings.example.json`) et le `CLAUDE.md`.

Dehors, volontairement : mes identifiants (`~/.claude.json`, `.credentials.json`), le vrai `settings.json`, ma mémoire et mes notes personnelles, les chemins des plugins propres à ma machine, l'historique, les sessions et les transcriptions, les caches. Le `.gitignore` fonctionne en liste blanche : un nouveau fichier est ignoré tant qu'il n'est pas autorisé.

## D'où vient chaque pièce

- Mes règles de travail, mes agents SEO, l'orchestrateur et mes scripts sont de moi.
- Une grande partie des skills, des agents de revue, des commandes et des règles de codage est adaptée du projet ECC d'Affaan Mustafa (licence MIT, [github.com/affaan-m/ECC](https://github.com/affaan-m/ECC)). D'autres skills viennent d'autres auteurs.
- Le dépôt ne déclare pas de licence globale. Pour ta propre configuration, sers-toi librement. Si tu veux republier un skill, lis d'abord la licence de son auteur.

## 1. Cas simple : une machine sans configuration

Si ton dossier `~/.claude` n'existe pas encore, ou si tu veux repartir de zéro, clone le dépôt directement à sa place :

```bash
git clone https://github.com/Zoubeir23/claude-config.git ~/.claude
cd ~/.claude/scripts && bun install
cp ~/.claude/settings.example.json ~/.claude/settings.json
```

La deuxième commande installe les dépendances des scripts de hooks (il faut Bun). La troisième crée tes réglages à partir de l'exemple : relis-les et adapte-les à ton projet. Ensuite, reconnecte tes serveurs MCP et tes plugins, car les accès ne sont jamais publiés. Dans Claude Code :

```text
/mcp
/plugin
```

## 2. Cas courant : tu as déjà un ~/.claude

N'écrase rien. Clone le dépôt dans un autre dossier, puis pioche :

```bash
git clone https://github.com/Zoubeir23/claude-config.git ~/claude-config-source
mkdir -p ~/sauvegarde-claude
cp -R ~/.claude/agents ~/.claude/rules ~/.claude/commands ~/.claude/skills ~/sauvegarde-claude/ 2>/dev/null
```

La sauvegarde protège ce que tu as déjà. Ensuite, copie seulement les morceaux que tu veux. Par exemple les règles et les agents :

```bash
mkdir -p ~/.claude/rules ~/.claude/agents
cp -R ~/claude-config-source/rules/* ~/.claude/rules/
cp ~/claude-config-source/agents/*.md ~/.claude/agents/
```

Pour un skill précis, copie son dossier :

```bash
cp -R ~/claude-config-source/skills/NOM-DU-SKILL ~/.claude/skills/
```

## 3. Ce que tu ne dois pas copier tel quel

- **`CLAUDE.md`** : c'est le mien, avec mes préférences personnelles (langue, ton, façon de travailler). Copie-le sous un autre nom, par exemple `CLAUDE.modele.md`, et reprends ce qui te correspond.
- **`settings.example.json`** : un exemple, pas un réglage à garder. Relis les autorisations avant de l'activer.

## 4. L'orchestration avec Antigravity (facultatif)

Le dépôt contient une synchronisation vers Antigravity CLI. Elle recopie règles, skills, agents et hooks vers `agy` :

```bash
cd ~/.claude/scripts && bun run antigravity-sync
```

N'y touche pas si tu n'utilises pas Antigravity. Le guide [Orchestrer Claude Code et Antigravity](https://zoubeir.me/ressources/orchestrer-claude-code-et-antigravity) détaille cette partie.

## 5. Vérifier que tout est en place

Redémarre Claude Code, puis ouvre la liste des agents :

```text
/agents
```

Contrôle aussi les fichiers copiés :

```bash
ls ~/.claude/agents | wc -l
ls ~/.claude/rules
```

## 6. Le prompt qui fait le tri à ta place

Colle ceci dans Claude Code après avoir cloné le dépôt dans `~/claude-config-source` :

```text
Compare ma configuration ~/.claude avec ~/claude-config-source, sans rien modifier.

1. Liste les agents, règles, commandes et skills du dépôt que je n'ai pas.
2. Liste ceux qui ont le même nom qu'un des miens mais un contenu différent.
3. Classe les nouveautés par intérêt pour mon travail : [décris ton métier et tes langages].
4. Propose un plan de copie : ce que tu copierais, ce que tu laisserais, pourquoi.
5. Prévois une sauvegarde dans ~/sauvegarde-claude avant toute copie.

Ne copie ni CLAUDE.md ni settings. Attends mon accord avant d'écrire quoi que ce soit.
```

## 7. Vérifie avant de faire confiance

Lis chaque agent, chaque règle et chaque script de hook avant de l'activer : ils s'exécutent sur ta machine. Une règle qui ne te correspond pas fera perdre du temps à Claude comme à toi. Un `CLAUDE.md` court est mieux respecté qu'un long : retire ce que tu n'utilises pas.

Source : [claude-config sur GitHub](https://github.com/Zoubeir23/claude-config).
