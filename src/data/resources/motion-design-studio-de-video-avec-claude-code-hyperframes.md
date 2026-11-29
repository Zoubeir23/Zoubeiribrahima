## Le motion design, en deux minutes

Le motion design, c'est du graphisme qui bouge : un titre qui se construit lettre par lettre, un logo qui rebondit, un bouton qui réagit au clic, une vidéo de lancement où chaque élément arrive avec du poids. On le voit dans les vidéos de lancement de produits, les reels et les sites modernes.

Longtemps, il fallait un logiciel de montage et des années de pratique. Avec Claude Code, on décrit ce qu'on veut, l'agent écrit le code de l'animation et le transforme en vidéo. Ce guide installe les bases (Hyperframes et FFmpeg), explique ce que tu dois préparer toi-même (références et charte graphique), puis donne des prompts prêts à coller.

## D'où vient chaque pièce

- **Hyperframes**, par HeyGen, licence Apache-2.0 : [github.com/heygen-com/hyperframes](https://github.com/heygen-com/hyperframes). Un éditeur vidéo libre où l'on écrit du HTML pour obtenir une vidéo, conçu pour les agents.
- **Open Design**, licence Apache-2.0 : [github.com/nexu-io/open-design](https://github.com/nexu-io/open-design). Un espace de conception où l'agent crée des animations, des prototypes et des sites.
- **FFmpeg** : l'outil libre qui assemble et encode les vidéos.
- **ElevenLabs** : un service de voix de synthèse, avec son serveur MCP officiel.
- **Les prompts** : des reformulations de ma main, adaptées d'un document de prompts de motion design. Je garde la méthode (analyse, storyboard validé, animation) et je l'écris à ma façon.

Descriptions relues dans les dépôts le 29 novembre 2026.

## 1. Installer Hyperframes

Il faut Node.js 22 ou plus récent, et FFmpeg (étape suivante). Pour donner les skills à Claude Code :

```bash
npx skills add heygen-com/hyperframes
```

Dans le menu qui s'ouvre, choisis « Core Skills ». Autre voie, le plugin Claude Code :

```bash
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes
```

Une fois le plugin installé, la commande s'appelle `/hyperframes:hyperframes`. Pour un projet de vidéo à la main, sans agent :

```bash
npx hyperframes init ma-video
cd ma-video
npx hyperframes preview
npx hyperframes render
```

`preview` ouvre un aperçu dans le navigateur, `render` produit le fichier MP4. Si tu préfères une interface sans code, HeyGen propose aussi l'application Hyperframes Studio, avec une offre gratuite.

## 2. Installer FFmpeg

Hyperframes en a besoin pour fabriquer le MP4. Sur Mac, avec Homebrew :

```bash
brew install ffmpeg
```

Sur Linux (Debian, Ubuntu) :

```bash
sudo apt install ffmpeg
```

Sur Windows, suis les liens de la page de téléchargement de [ffmpeg.org](https://ffmpeg.org/download.html). Dans tous les cas, vérifie que la commande répond :

```bash
ffmpeg -version
```

## 3. Prépare ce que Claude ne peut pas deviner

Deux choses font la différence entre une vidéo « générée » et une vidéo qui te ressemble. Elles dépendent de toi.

**Des exemples à imiter.** Rassemble trois à cinq vidéos ou images de motion design que tu trouves belles : captures d'écran, liens, extraits. Donne-les à Claude et demande-lui d'abord de décrire ce qui lui plaît : palette, matières, rythme, polices, mouvements de caméra. Il s'inspire, il ne copie pas.

**Ta charte graphique.** Note-la avant de lancer quoi que ce soit :

```text
Marque : [nom]
Couleurs : principale [#code], secondaire [#code], fond [#code], texte [#code]
Polices : titres [nom], texte [nom]
Logo : [fichier SVG ou PNG joint]
Ton : [premium et calme / énergique / pédagogique]
À éviter : [couleurs, effets, mots]
```

Sans elle, Claude invente une marque. Avec elle, chaque vidéo garde les mêmes couleurs et la même voix.

## 4. Les outils, par usage

| Besoin | Outil | Ce qu'il fait |
| --- | --- | --- |
| Vidéo de lancement ou démo | Hyperframes | Crée une vidéo à partir de ton site, d'un script ou d'un enregistrement d'écran. |
| Monter tes propres vidéos | Hyperframes | Prend tes rushes, ajoute sous-titres animés, textes et musique. |
| Refaire une vidéo que tu aimes | `/reverse-any-video` (Hyperframes) | Reconstruit une vidéo de référence, que tu adaptes ensuite à ta marque. |
| Série de vidéos explicatives | `/style-sampling` (Hyperframes) | Propose cinq styles de séries éprouvés. |
| Animation depuis Figma | `/figma` (Hyperframes) | Part d'une maquette Figma. |
| Prototypes, sites, motion | Open Design | Espace local où l'agent crée des animations et des prototypes. |
| Voix off | ElevenLabs via MCP | L'agent génère une voix de synthèse pour ta vidéo. |

Les skills `/reverse-any-video`, `/style-sampling` et `/figma` sont décrits dans le README d'Hyperframes. D'autres skills de la communauté existent : relis-les avant de les installer.

## 5. Open Design

Open Design s'utilise en application de bureau (Mac, Windows) ou directement dans ton agent. Pour le brancher à Claude Code :

```bash
od mcp install claude
```

Sur Mac, la commande `od` peut désigner un outil système sans rapport. Dans ce cas, ouvre « Settings » puis « MCP server » dans l'application et copie l'extrait indiqué.

## 6. Ajouter des voix off avec ElevenLabs

ElevenLabs explique lui-même comment brancher son serveur MCP à ton agent : Claude, Codex, Cursor ou tout autre client MCP. Suis la page officielle, elle est à jour : [documentation du serveur MCP hébergé d'ElevenLabs](https://elevenlabs.io/docs/agents-platform/operate/hosted-mcp).

Ce qu'il faut savoir avant : le serveur MCP local d'ElevenLabs est abandonné au profit d'un serveur hébergé, qui s'authentifie par OAuth, sans que tu recopies de clé. Une fois connecté, demande une voix off pour ton script. Les crédits ElevenLabs sont nécessaires : vérifie ton offre avant de générer de longues pistes.

## 7. Les prompts à coller

Tous suivent la même méthode : **analyser, faire valider six images, puis animer**. Ne laisse jamais Claude animer avant d'avoir validé les images fixes : c'est là que tu corriges le plus vite.

**Vidéo de lancement d'un produit**

```text
Crée une vidéo de lancement de 30 secondes pour [produit : une phrase].
Format 3840x2160, 30 images par seconde, MP4.

Voici mes références : [images jointes]. Voici ma charte graphique : [colle-la].

Étape 1, analyse. Décris ce que les références ont de commun : palette, matières,
éclairage, polices, composition. Propose six scènes et un logo simple en 3D qui revient
dans chacune. N'écris aucun code.
Étape 2, storyboard. Produis six images fixes, une par scène, vérifie-les en taille réelle
(texte qui se chevauche, couleurs ternes, éléments coupés), corrige, puis attends mon accord.
Étape 3, animation, seulement après mon accord. Donne d'abord le minutage de chaque scène.
Les éléments arrivent avec un effet de ressort, jamais en glissant à vitesse constante.
Le texte sort d'un flou, mot par mot. Chaque scène contient une interaction (clic, onde,
changement d'état). Les scènes se raccordent entre elles, sans simple fondu.

Livre le fichier 4K et un aperçu 1080p.
```

**Reel à partir d'une vidéo où tu parles face caméra**

```text
Transforme ma vidéo en reel vertical 9:16 avec un rendu de studio professionnel.
Sujet : [sujet]. Couleur d'accent : [#code]. Appel à l'action final : [texte].

1. Analyse la vidéo : durée, cadrage, où se trouvent ma tête et mes mains.
   Transcris ce que je dis avec le minutage de chaque mot.
2. Propose six plans courts (environ 2,5 secondes), en alternant : moi avec un mot géant
   placé derrière moi, plans entièrement en 3D, plan serré avec du texte à côté de moi.
   Une seule idée par plan.
3. Sous-titres sur une ligne, en bas, jamais sur mon visage, un mot mis en valeur.
4. Montre six images fixes et attends mon accord avant d'animer.

Garde mon audio d'origine, intact.
```

**Sound design d'une vidéo existante**

```text
Ajoute le sound design de la vidéo jointe avec les effets sonores joints.
Ne change ni l'image ni le minutage.

Regarde d'abord la vidéo, écoute chaque effet, puis choisis.
Cale chaque son sur ce que le spectateur voit : le clic sur l'image où le bouton s'enfonce,
l'impact au moment où le mouvement s'arrête. Un seul son pour un mouvement
qui anime plusieurs éléments.
Règle les niveaux un par un, en partant bas. Si un effet masque un mot, baisse ou raccourcis
l'effet, pas la voix. Vise un pic maximal de -1 dBTP.

Livre la vidéo mixée et un fichier WAV contenant seulement les effets, calé sur la vidéo.
```

## 8. Vérifie avant de publier

Regarde la vidéo en entier, avec le son, sur un téléphone. Contrôle la lisibilité du texte, les couleurs de ta charte et les droits de ce que tu publies : musique, voix de synthèse, polices. Un logo ou une marque qui ne t'appartient pas n'a rien à faire dans ta vidéo.

Sources : [Hyperframes](https://github.com/heygen-com/hyperframes) (Apache-2.0), [Open Design](https://github.com/nexu-io/open-design) (Apache-2.0), [serveur MCP hébergé d'ElevenLabs](https://elevenlabs.io/docs/agents-platform/operate/hosted-mcp).
