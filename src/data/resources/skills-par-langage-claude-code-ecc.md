## À quoi ça sert

Un agent écrit du Python correct mais pas forcément du Python idiomatique, du Go qui compile mais ignore les habitudes de la communauté, du Kotlin qui oublie la sécurité des coroutines. Le projet ECC fournit, pour chaque langage ou cadre, un skill de bonnes pratiques, un skill de tests, et souvent une commande de relecture et un agent qui répare les erreurs de compilation.

Ce guide est la carte : quoi appeler selon ton langage, avec un prompt prêt à coller. Les 18 agents de revue en général sont déjà décrits dans le guide « Le socle Claude Code ».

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

## 2. La carte par langage

| Langage ou cadre | Skills | Commandes | Agents |
| --- | --- | --- | --- |
| Python | `python-patterns`, `python-testing` | `/python-review` | `python-reviewer` |
| Go | `golang-patterns`, `golang-testing` | `/go-review`, `/go-test`, `/go-build` | `go-reviewer`, `go-build-resolver` |
| Rust | `rust-patterns`, `rust-testing` | `/rust-review`, `/rust-test`, `/rust-build` | `rust-reviewer`, `rust-build-resolver` |
| Kotlin et Android | `kotlin-patterns`, `kotlin-testing`, `kotlin-coroutines-flows`, `kotlin-exposed-patterns`, `kotlin-ktor-patterns`, `android-clean-architecture`, `compose-multiplatform-patterns` | `/kotlin-review`, `/kotlin-test`, `/kotlin-build`, `/gradle-build` | `kotlin-reviewer`, `kotlin-build-resolver` |
| Java et Spring Boot | `java-coding-standards`, `jpa-patterns`, `springboot-patterns`, `springboot-tdd`, `springboot-verification`, `springboot-security` | aucune dédiée | `java-reviewer`, `java-build-resolver` |
| C++ | `cpp-coding-standards`, `cpp-testing` | `/cpp-review`, `/cpp-test`, `/cpp-build` | `cpp-reviewer`, `cpp-build-resolver` |
| Flutter et Dart | `flutter-dart-code-review` | `/flutter-review`, `/flutter-test`, `/flutter-build` | `flutter-reviewer` |
| TypeScript et React | `coding-standards`, `frontend-patterns`, `bun-runtime` | `/react-review`, `/react-test`, `/react-build` | `typescript-reviewer`, `build-error-resolver` |
| Django | `django-patterns`, `django-tdd`, `django-verification`, `django-security` | aucune dédiée | aucun dédié |
| Laravel | `laravel-patterns`, `laravel-tdd`, `laravel-verification`, `laravel-security`, `laravel-plugin-discovery` | aucune dédiée | aucun dédié |
| Swift | `swift-actor-persistence`, `swift-protocol-di-testing` | aucune dédiée | aucun dédié |
| Perl | `perl-patterns`, `perl-testing`, `perl-security` | aucune dédiée | aucun dédié |
| PyTorch | `pytorch-patterns` | aucune dédiée | `pytorch-build-resolver` |

D'autres commandes existent pour d'autres cadres : `/vue-review` pour Vue.js et `/fastapi-review` pour FastAPI.

## 3. Comment les enchaîner

Le schéma que propose le dépôt est toujours le même, quel que soit le langage :

1. le skill de bonnes pratiques guide l'écriture ;
2. la commande `-test` impose le test d'abord ;
3. la commande `-build` répare la compilation par petites corrections ;
4. la commande `-review` relit à la fin, en appelant l'agent du langage.

Les agents `*-build-resolver` visent des corrections minimales : ils règlent l'erreur sans refaire l'architecture.

## 4. Le prompt à coller

```text
Mon projet est en [langage / cadre]. Passe en revue ce que j'ai modifié depuis main.

1. Applique les bonnes pratiques propres à ce langage et signale ce qui n'est pas idiomatique.
2. Vérifie la gestion des erreurs, la concurrence et la sécurité des entrées.
3. Lance le build et les tests ; si quelque chose casse, corrige par le plus petit changement possible.
4. Donne un tableau : fichier, problème, gravité, correctif.

Ne change pas la structure du projet. Ne corrige rien avant que je valide le tableau.
```

## 5. Vérifie avant de valider

Les skills de langage sont des recommandations générales : si ton projet suit déjà une convention différente, la cohérence avec ton code existant passe avant le skill. Dis-le à Claude dans le prompt.

Source : [ECC sur GitHub](https://github.com/affaan-m/ECC), licence MIT.
