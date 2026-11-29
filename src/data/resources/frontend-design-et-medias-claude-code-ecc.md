## À quoi ça sert

Sur le front, un agent produit vite des composants, mais il livre souvent des pages lentes, des mises en page génériques, et il ne regarde jamais le rendu. Il peut aussi te servir pour des présentations, des images et des vidéos si on lui donne la bonne méthode.

Le projet ECC range ces méthodes en skills : modèles React et Next.js, design system, test visuel dans un navigateur, présentations HTML, génération de médias, montage vidéo. Ce guide les classe.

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
| `frontend-patterns` | Modèles pour React et Next.js : état, performance, bonnes pratiques d'interface. | Tu construis ou relis un front |
| `nextjs-turbopack` | Next.js 16 et plus avec Turbopack : build incrémental, cache, vitesse en développement, quand préférer webpack. | Le serveur de développement est lent |
| `nuxt4-patterns` | Nuxt 4 : hydratation sans erreur, performance, règles de routes, chargement différé, `useFetch` et `useAsyncData`. | Projet Nuxt |
| `design-system` | Génère ou audite un design system, contrôle la cohérence visuelle, relit les pull requests qui touchent au style. | Interface incohérente |
| `browser-qa` | Automatise le test visuel et l'interaction dans un navigateur après un déploiement. | Vérifier le rendu réel |
| `frontend-slides` | Crée des présentations HTML animées, ou convertit un PowerPoint. | Présentation sans PowerPoint |
| `fal-ai-media` | Génère image, vidéo et audio via le serveur MCP fal.ai. | Visuels et sons générés |
| `videodb` | Ingère des vidéos et de l'audio (fichiers, adresses, flux) pour les analyser et en tirer du contexte. | Exploiter une vidéo existante |
| `video-editing` | Flux de montage assisté : découpe, structure et enrichissement d'images réelles. | Monter une vidéo |

## 3. Le prompt à coller

```text
Voici la page à améliorer : [adresse ou chemin du fichier].

1. Ouvre-la dans un navigateur à trois largeurs : 375, 768 et 1280 pixels.
   Décris ce qui déborde, ce qui se chevauche, ce qui est illisible.
2. Compare les couleurs, les espacements et les tailles de texte avec le reste du site :
   liste les écarts de cohérence.
3. Mesure ce qui ralentit le chargement : images, scripts, polices.
4. Propose les corrections par ordre d'effet sur l'utilisateur.

N'applique rien avant mon accord, et ne change pas la direction visuelle.
```

## 4. Vérifie avant de publier

Regarde toi-même le rendu sur un vrai téléphone : une capture automatique ne remplace pas ton œil. Pour les médias générés, vérifie les droits d'usage de chaque service avant de publier.

Source : [ECC sur GitHub](https://github.com/affaan-m/ECC), licence MIT.
