## À quoi ça sert

Claude Code ne sert pas qu'à coder. Avec les bons skills, il rédige un article dans ta voix, décline une idée en posts adaptés à chaque réseau, mène une recherche sourcée ou prépare un dossier d'investisseurs.

Le projet ECC range ces usages en skills. Ce guide les classe et donne un prompt prêt à coller pour transformer une idée en contenu pour plusieurs plateformes.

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
| `article-writing` | Écrit articles, guides, tutoriels et lettres d'information dans une voix tirée de tes exemples. | Texte long, voix constante |
| `content-engine` | Crée des contenus natifs pour X, LinkedIn, TikTok, YouTube et newsletters, à partir d'une source unique. | Un sujet, plusieurs formats |
| `crosspost` | Diffuse sur X, LinkedIn, Threads et Bluesky en adaptant le texte à chaque plateforme, sans jamais publier le même texte partout. | Publier sur plusieurs réseaux |
| `x-api` | Publier, lire des fils et chercher sur X via l'API : authentification OAuth, limites de débit. | Automatiser X |
| `deep-research` | Recherche multi-sources avec Firecrawl et Exa, rapport cité avec les sources. | Question de fond |
| `exa-search` | Recherche neuronale via Exa : web, code, entreprises, personnes. | Veille ciblée |
| `market-research` | Étude de marché, analyse de concurrence, veille sectorielle, avec sources. | Décision commerciale |
| `investor-materials` | Présentations, notes d'une page, mémos, dossiers pour accélérateurs. | Levée de fonds |
| `investor-outreach` | E-mails à froid, présentations par un tiers, relances pour les investisseurs. | Prise de contact investisseurs |

## 3. Les agents

- **`chief-of-staff`** : trie e-mails, Slack, LINE et Messenger en quatre niveaux (ignorer, information, réunion, action requise) et prépare les réponses.

## 4. Le prompt à coller

```text
Voici mon idée : [une phrase].

1. Cherche trois sources fiables qui la confirment ou la contredisent, avec les liens.
2. Écris-en une version pour LinkedIn (accroche, trois points, question finale)
   et une version pour X (un fil de cinq messages), dans la voix de ces exemples : [colle deux de tes textes].
3. Les deux textes ne doivent pas se ressembler : change l'accroche et l'ordre.
4. Liste chaque chiffre cité avec sa source.

Ne publie rien. Donne-moi les textes à relire.
```

## 5. Vérifie avant de publier

Contrôle chaque chiffre et chaque citation à sa source, et relis le texte à voix haute : s'il ne ressemble pas à toi, retire ce qui sonne faux. Respecte aussi les règles de chaque plateforme sur l'automatisation.

Source : [ECC sur GitHub](https://github.com/affaan-m/ECC), licence MIT.
