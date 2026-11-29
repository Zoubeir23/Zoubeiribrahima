# Ressources (page /ressources)

Bibliothèque publique de guides pour Claude Code. Les titres, les résumés et le début de chaque guide (l'extrait public) sont visibles et indexés ; la suite s'affiche après un prénom et un e-mail. Le formulaire est redemandé à chaque visite : l'accès n'est pas mémorisé.

Ne pas confondre avec les pages `/lead-magnet/<identifiant>` (voir `lead-magnet.md`), partagées par lien seulement, sans inscription et jamais indexées.

## Extrait public

Sans extrait, la page d'un guide ne contenait pour Google qu'un titre, une phrase et le formulaire : trop peu pour être indexée. Chaque guide montre donc son début à tout le monde, dans le HTML pré-rendu :

- l'extrait est la première section (`## `) ; s'il fait moins de 150 mots, les sections suivantes s'ajoutent, sans dépasser 300 mots ni la moitié des sections. Une section qui ferait dépasser 300 mots (par exemple un prompt complet) reste verrouillée ;
- sous l'extrait, la liste « Dans la suite du guide » donne les titres des sections verrouillées, puis vient le formulaire ;
- une fois le guide débloqué, seule la suite s'affiche sous l'extrait, sans le répéter.

Le découpage est dans `src/lib/resource-guide-preview/split-resource-guide-preview.ts`. Le plugin Vite `resource-guide-preview` (branché dans `vite.config.ts` et `vitest.config.ts`) le fait à la compilation : importer un guide avec `?resource-guide-preview` ne livre que l'extrait et les titres des sections verrouillées, jamais le texte verrouillé. Pour changer ce qui est public, déplace un titre `## ` dans le fichier du guide : le découpage suit.

## Recherche

La page `/ressources` a une barre de recherche (`src/components/resources/ResourceSearchBar.tsx`, logique dans `src/lib/resource-guide-search.ts`). Elle filtre côté navigateur : tous les mots tapés doivent être présents (accents et majuscules ignorés), dans le titre, le résumé, la catégorie, l'auteur de l'outil, les marques, le champ facultatif `keywords` du guide, l'extrait public et les titres des sections verrouillées. Le texte verrouillé n'est jamais cherché. Le HTML pré-rendu liste toujours toutes les ressources : la recherche ne change rien pour Google.

Pour qu'un mot précis trouve un guide qui ne l'emploie pas (par exemple « responsive »), ajoute-le dans `keywords` de son entrée de `src/data/resourceGuides.ts`.

## Comment fonctionne l'inscription

1. Le navigateur vérifie le prénom et l'e-mail : format, fautes de frappe courantes (`gmial.com`), adresses temporaires (`yopmail.com`...).
2. La fonction `api/resources/subscribe.ts` (Vercel) refait ces contrôles, vérifie que le domaine de l'adresse reçoit des e-mails (enregistrements MX), puis enregistre le contact dans Resend, une seule fois (voir « Un e-mail n'est envoyé qu'une fois »).
3. La suite du guide s'affiche tant que le visiteur reste sur la page. L'accès n'est jamais mémorisé : s'il quitte la page puis revient, ou recharge, le formulaire est redemandé, et chaque guide se débloque séparément. Le navigateur n'écrit rien (les anciennes entrées `resourceLibraryAccess` et `registeredResourceEmails` sont supprimées au chargement).

## Un e-mail n'est envoyé qu'une fois

Une base Neon (intégration Vercel, variable `DATABASE_URL`) garde l'empreinte SHA-256 des e-mails déjà envoyés à Resend, dans la table `registered_resource_emails` (colonnes `email_fingerprint` et `registered_at`). La fonction crée la table toute seule à sa première utilisation, sur chaque base (production et branches de prévisualisation).

1. L'e-mail est connu de la base : la fonction répond ok sans rien demander à Resend, depuis n'importe quel appareil.
2. Il est inconnu : la fonction lit le contact dans Resend, le crée s'il est absent, puis retient l'empreinte.
3. La base ne répond pas (veille, archivage, panne, délai de 4 secondes dépassé après un nouvel essai) : la fonction continue avec Resend seul. La base n'est qu'un raccourci, pas la référence : la vider ne casse rien, elle se remplit de nouveau.

La base se met en veille après 5 minutes d'inactivité et se réveille d'elle-même en quelques centaines de millisecondes (doc Neon). Pour supprimer une personne : supprimer le contact dans Resend et sa ligne dans la table (`DELETE FROM registered_resource_emails WHERE email_fingerprint = '<sha256 de l\'e-mail en minuscules>'`).

Limites assumées :

- Le contrôle prouve que l'adresse peut exister, pas qu'elle appartient à la personne : aucun e-mail de confirmation n'est envoyé (choix du propriétaire).
- Le texte des guides est dans le code JavaScript du site : quelqu'un de technique peut le lire sans s'inscrire. Seul l'extrait public est dans le HTML pré-rendu.
- Si le DNS ne répond pas, l'inscription est acceptée plutôt que de bloquer un vrai visiteur.

En local (`npm run dev`), toutes les ressources sont ouvertes sans formulaire, pour les relire. La fonction serveur ne tourne pas avec `npm run dev`.

## Configuration

- `RESEND_API_KEY` : dans `.env.local` en local, dans les variables d'environnement du projet Vercel en production (type Sensitive). Voir `.env.example`.
- `DATABASE_URL` : posée par l'intégration Neon de Vercel (production, développement et chaque branche de prévisualisation). Facultative : sans elle, Resend décide seul.
- Les inscrits se consultent dans Resend, rubrique Contacts.

## Ajouter une ressource

1. Écris le texte dans `src/data/resources/<identifiant>.md`. Chaque commande et chaque prompt va dans un bloc de code (trois accents graves) : la page ajoute un bouton « Copier ».
2. Écris la version anglaise dans `src/data/resources-en/<identifiant>.md` : mêmes sections (`## `), mêmes blocs de code, aucun accent français ni tiret cadratin. Le site passe en anglais avec le sélecteur de langue : un guide sans texte anglais fait échouer les tests.
3. Ajoute l'entrée dans `src/data/resourceGuides.ts` (titre, résumé, catégorie, auteur de l'outil, licence, source en `https`), puis son titre et son résumé anglais dans `src/data/resourceGuidesEnglish.ts` (et `toolAuthor` si l'auteur contient des mots français).
4. Ajoute l'adresse `https://zoubeir.me/ressources/<identifiant>` dans `public/sitemap.xml` et la ligne correspondante dans `public/llms.txt`.

Les tests vérifient que chaque ressource a son texte, une source en `https`, ses commandes dans des blocs de code, et qu'elle figure dans le sitemap et `llms.txt`.

## Règles de contenu

- Reformuler, jamais copier une page d'origine. Citer l'auteur, la licence et la source de chaque outil.
- Vérifier chaque commande et chaque chiffre à la source (README du dépôt, documentation officielle) avant de publier. Retirer ce qui ne se vérifie pas.
- Un dépôt sans licence (`Melvynx/shared-skills`) : renvoyer vers lui, ne pas reproduire son contenu.

## Guides issus du kit public

Quatre guides décrivent le dépôt [Zoubeir23/claude-code-kit](https://github.com/Zoubeir23/claude-code-kit) : `brancher-google-search-console-a-claude-code`, `equipe-seo-32-agents-claude-code`, `orchestrer-claude-code-et-antigravity` et `socle-claude-code-claude-md-regles-agents-de-revue`.

Le guide `ma-config-claude-code-complete-le-kit-pret-a-copier` décrit un autre dépôt, [Zoubeir23/claude-config](https://github.com/Zoubeir23/claude-config) : la copie publique du `~/.claude` du propriétaire (skills, agents, commandes, règles, scripts de hooks, réglages d'exemple). Ses chiffres (217 skills, 69 agents, 60 commandes) et ses commandes de restauration sont à revérifier dans le README du dépôt quand il change. Ce dépôt public est une copie filtrée : la référence (avec la mémoire `projects/`) est le dépôt privé `claude-config-private`, et le script `scripts/publish-public-config/publish-public-config.sh` de ce dépôt privé met la copie publique à jour. Ne jamais remettre `projects/` ni `plugins/` dans le dépôt public.

Quand un fichier du kit change (nombre d'agents, commandes d'installation, chemins), mets le guide correspondant à jour dans le même temps. Les chiffres cités (32 agents SEO, 18 agents de revue, 11 langages, 21 outils du serveur Search Console en version 0.4.2) sont à revérifier à chaque évolution.

Les agents de revue et les règles de codage viennent d'ECC (MIT, Affaan Mustafa) : l'attribution reste dans `NOTICE.md` du kit et dans le guide.

## Guides issus d'ECC

Neuf guides décrivent des skills, commandes et agents du projet [affaan-m/ECC](https://github.com/affaan-m/ECC) (MIT, Affaan Mustafa), classés par thème, plus le guide « Tests et vérification » : slugs terminant par `-ecc`. Ils décrivent le dépôt amont, pas la copie locale de `~/.claude`, qui a dérivé (par exemple `/quality-gate`, `/verify`, `/tdd`, `/e2e` ne sont plus ceux du dépôt, ou n'y existent plus).

Avant de publier ou de mettre à jour un de ces guides :

- relire chaque skill, commande et agent cité dans le dépôt amont (`gh api repos/affaan-m/ECC/contents/<chemin>`), jamais dans la copie locale ;
- vérifier la commande d'installation dans le README (version de `ecc-universal`, voies `setup` et `/plugin install ecc@ecc`) ;
- ne citer que ce qui existe : 112 skills locaux d'origine ECC y sont présents, `claude-api` et `project-guidelines-example` non ;
- les skills et agents `seo-*` du propriétaire ne viennent pas d'ECC : ils sont dans le guide `equipe-seo-32-agents-claude-code`.

Points vérifiés à relire à chaque mise à jour : `safety-guard` est consultatif (aucun blocage réel), `/multi-plan` exige l'environnement externe ccg-workflow, `continuous-learning` est obsolète au profit de `continuous-learning-v2`.

## Langues

Tout le site existe en français et en anglais (sélecteur de langue, choix gardé dans le navigateur). Pour les ressources : textes dans `src/data/resources/` (français) et `src/data/resources-en/` (anglais), catalogue anglais dans `src/data/resourceGuidesEnglish.ts`, textes de l'interface dans `src/lib/resources-interface-content.ts`. Le formulaire d'accès envoie la langue du visiteur au serveur (`language`), qui répond ses erreurs dans cette langue. Le HTML pré-rendu reste en français : l'anglais s'applique côté navigateur.
