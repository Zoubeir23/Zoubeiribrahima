## À quoi ça sert

Des skills de Claude Code ne servent pas qu'aux développeurs. Le projet ECC en publie huit qui encodent le savoir-faire de métiers de la chaîne d'approvisionnement : transport, douane, énergie, stocks, production, qualité, retours. Chacun décrit des méthodes de travail que l'agent applique à tes données.

Ce guide les présente, avec un prompt prêt à coller et une mise en garde claire : ce sont des aides à l'analyse, pas des conseils d'un professionnel agréé.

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

## 2. Les huit skills

| Skill | Ce qu'il couvre |
| --- | --- |
| `carrier-relationship-management` | Gérer un portefeuille de transporteurs : négociation des tarifs, suivi de performance, répartition des envois, appels d'offres. |
| `customs-trade-compliance` | Documents douaniers, classification tarifaire, optimisation des droits, filtrage des parties interdites, conformité multi-juridictions. |
| `energy-procurement` | Achat d'électricité et de gaz : optimisation tarifaire, charges de pointe, évaluation des contrats d'énergie renouvelable. |
| `inventory-demand-planning` | Prévision de la demande, stock de sécurité, réapprovisionnement, effet des promotions pour des distributeurs multi-sites. |
| `logistics-exception-management` | Retards, dommages, pertes et litiges avec les transporteurs. |
| `production-scheduling` | Ordonnancement, équilibrage de ligne, changements de série, goulots d'étranglement. |
| `quality-nonconformance` | Contrôle qualité, enquête sur les non-conformités, analyse de cause racine, actions correctives, qualité des fournisseurs. |
| `returns-reverse-logistics` | Autorisation des retours, inspection, décision de traitement, remboursements, fraude, garanties. |

Le dépôt présente ces skills comme une expertise codifiée, nourrie par des professionnels du domaine : c'est un point de départ pour structurer ton analyse, pas un avis réglementaire.

## 3. Le prompt à coller

```text
Voici mon problème : [décris-le : retard récurrent d'un transporteur, stock en rupture,
non-conformité fournisseur...]. Voici les données : [colle un extrait ou indique le fichier].

1. Pose-moi d'abord les questions qui te manquent, au plus cinq.
2. Applique la méthode du skill adapté et montre chaque étape de ton raisonnement.
3. Donne trois actions classées par effet et par effort, avec le chiffre attendu
   et l'hypothèse qui le porte.
4. Dis ce que tu ne peux pas savoir sans mes données réelles.

Ne conclus rien sur la conformité légale : signale seulement ce qu'il faut faire vérifier.
```

## 4. Vérifie avant d'agir

Recalcule toi-même un chiffre clé à la main ou dans ton tableur. Pour la douane, la fiscalité ou la réglementation, fais valider par la personne compétente : une classification tarifaire erronée coûte une amende, pas un avertissement.

Source : [ECC sur GitHub](https://github.com/affaan-m/ECC), licence MIT.
