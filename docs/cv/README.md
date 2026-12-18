# CV

Copies de référence des CV, gardées dans le dépôt pour leur historique :

- `cv-zoubeir-ibrahima-amed-fr.pdf` : version française
- `cv-zoubeir-ibrahima-amed-en.pdf` : version anglaise (mise à jour du 18 décembre 2026)

Le site propose le CV dans la langue du visiteur (boutons de l'accueil et de la page Contact), d'après `src/lib/cv-files.ts` :

| Langue | Fichier servi | Nom du téléchargement |
|---|---|---|
| Français | `public/CV.pdf` (adresse historique `/CV.pdf`) | `Zoubeir-Ibrahima-Amed-CV.pdf` |
| Anglais | `public/CV-en.pdf` | `Zoubeir-Ibrahima-Amed-CV-EN.pdf` |

Quand un CV change, remplace la copie de `docs/cv` et le fichier de `public/` par la même version :

```bash
cp docs/cv/cv-zoubeir-ibrahima-amed-fr.pdf public/CV.pdf
cp docs/cv/cv-zoubeir-ibrahima-amed-en.pdf public/CV-en.pdf
```

Un test vérifie que les copies et les fichiers servis sont identiques. Les CV contiennent un numéro de téléphone et une adresse e-mail, déjà publics sur la page Contact.
