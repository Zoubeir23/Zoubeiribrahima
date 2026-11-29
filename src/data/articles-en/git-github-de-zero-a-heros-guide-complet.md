**From Zero to Hero**

> Git is not just a tool, it is a memory for your code and a wing for your team.
> - Linus Torvalds, creator of Git

**Patrice Neussi** (inspired by the previous guides)
*Full-Stack Developer - University of Yaounde I*

---

## Table of contents

**Preface**
**1. Introduction to version control**
**2. Installation and configuration**
2.1 Installing Git (Windows, macOS, Linux)
2.2 Setting your name and email
2.3 Creating a GitHub account
2.4 SSH connection between Git and GitHub
**3. First steps with Git**
**4. Exploring the history**
**5. Undoing and fixing**
**6. Working with branches**
**7. Remote repositories (GitHub)**
**8. Collaborating with GitHub**
**9. Collaborative workflows**
**10. Handling advanced conflicts**
**11. Advanced Git**
**12. Best practices and commit messages**
**13. Git in a team: useful commands**
**14. Revision sheet**
**15. Conclusion**

---

## Preface

Welcome to **Git & GitHub - From Zero to Hero**.

Whether you are a beginner or already a little familiar, this guide will give you the keys to use Git with confidence, alone or in a team. Git is now **essential** and present on almost every professional project.

Each chapter contains:
- simple explanations,
- commands ready to be typed,
- practical exercises,
- tips to avoid the traps.

> Do not be afraid to break things: with Git, everything can be repaired.

---

## 1. Introduction to version control

### 1.1 Why Git?

- **History**: keep every version of your files.
- **Collaboration**: several people can work together without overwriting each other.
- **Backup**: the code is safe (local + remote).
- **Experimentation**: create branches to test ideas without risk.

### 1.2 Centralized vs distributed

- **Centralized** (e.g. Subversion): a single central server.
- **Distributed** (Git): every developer has a complete copy of the history.

### 1.3 Git and GitHub: the differences

- **Git**: the versioning tool.
- **GitHub**: the platform that hosts Git repositories (PRs, issues, CI/CD, etc.).

---

**Exercise 1**: Explain in one sentence to a colleague why Git is useful.

---

## 2. Installation and configuration

### 2.1 Installing Git

- **Windows**: [git-scm.com](https://git-scm.com), then Git Bash.
- **macOS**: `brew install git` or the official installer.
- **Linux**: `sudo apt install git` (Ubuntu/Debian) or `sudo dnf install git` (Fedora).

```bash
git --version
```

### 2.2 Setting your name and email

```bash
git config --global user.name "Your Name"
git config --global user.email "you@email.com"
git config --list
```

### 2.3 Creating a GitHub account

Go to [github.com](https://github.com), create an account, then confirm your email.

### 2.4 SSH connection between Git and GitHub: the recommended setup

SSH (Secure Shell) authenticates your machine with GitHub without retyping your credentials on every `push`.

#### Why SSH rather than HTTPS?

| HTTPS | SSH |
|-------|-----|
| Token often required | One-time setup |
| Simpler at the start | More practical day to day |
| May ask for frequent prompts | Local private key + public key on GitHub |

#### Quick steps

1. Check whether a key already exists:

```bash
ls ~/.ssh/id_ed25519.pub
```

2. Generate a key:

```bash
ssh-keygen -t ed25519 -C "you@email.com"
```

3. Start the agent and add the key:

```bash
eval "$(ssh-agent -s)"
ssh-add ~/.ssh/id_ed25519
```

4. Copy the public key:

```bash
cat ~/.ssh/id_ed25519.pub
```

5. Add the key in GitHub -> Settings -> SSH and GPG keys.

6. Test:

```bash
ssh -T git@github.com
```

#### Using SSH on an existing repository

```bash
git remote set-url origin git@github.com:user/my-project.git
git remote -v
```

#### Troubleshooting

- `Permission denied (publickey)`: check that the key was added + `ssh-add -l`
- Agent not started: `eval "$(ssh-agent -s)"`
- Restrictive firewall: fall back to HTTPS

---

**Exercise 2**: Install Git, set up your identity and create a GitHub account.

---

## 3. First steps with Git

### 3.1 Initializing a repository

```bash
mkdir my-project
cd my-project
git init
```

### 3.2 First commit

```bash
echo "# My Project" > README.md
git add README.md
git commit -m "Add the README"
```

### 3.3 Life cycle of files

- **Untracked**
- **Modified**
- **Staged**
- **Committed**

### 3.4 Basic commands

```bash
git status
git add <file>
git add .
git commit -m "message"
```

---

**Exercise 3**: Initialize a repository, add two files, commit, modify one file, then check `git status`.

---

## 4. Exploring the history

### 4.1 git log

```bash
git log
git log --oneline
git log --graph --oneline
```

### 4.2 git diff

```bash
git diff
git diff --staged
```

### 4.3 git show

```bash
git show <commit-hash>
```

---

**Exercise 4**: Make three commits, list them with `git log --oneline`, then inspect one with `git show`.

---

## 5. Undoing and fixing

### 5.1 Undoing local changes

```bash
git restore <file>
```

### 5.2 Unstaging a file

```bash
git restore --staged <file>
```

### 5.3 git reset

```bash
git reset --soft HEAD~1
git reset --mixed HEAD~1
git reset --hard HEAD~1
```

### 5.4 git revert

```bash
git revert <commit-hash>
```

### 5.5 Modifying the last commit

```bash
git commit --amend -m "New message"

git add forgotten_file
git commit --amend --no-edit
```

---

**Exercise 5**: Change a commit message with `--amend`, then undo a commit with `revert`.

---

## 6. Working with branches

### 6.1 Why branches?

A branch is an independent line of development.

### 6.2 Creating, listing, switching

```bash
git branch my-branch
git branch
git switch my-branch
git switch -c new-branch
```

### 6.3 Merging

```bash
git switch main
git merge my-branch
```

### 6.4 Conflicts

```text
<<<<<<< HEAD
code from the current branch
=======
code from the other branch
>>>>>>> my-branch
```

Resolve it, then `git add` and `git commit`.

---

**Exercise 6**: Create a branch, add a file, merge into `main`, cause a conflict and resolve it.

---

## 7. Remote repositories (GitHub)

### 7.1 Cloning

```bash
git clone https://github.com/user/project.git
```

### 7.2 Adding a remote

```bash
git remote add origin https://github.com/your-account/my-project.git
git remote -v
```

### 7.3 Push

```bash
git push -u origin main
```

### 7.4 Pull and fetch

```bash
git fetch
git pull origin main
```

---

**Exercise 7**: Create an empty GitHub repository, link your local repository to it, then push your code.

---

## 8. Collaborating with GitHub

### 8.1 Forks and pull requests

Workflow: fork -> clone -> branch -> commit -> push -> pull request.

### 8.2 Issues and projects

Issues are used to track bugs and improvements. Projects are used for Kanban-style tracking.

### 8.3 Code review

Line-by-line comments, change requests, approval.

### 8.4 GitHub Actions (intro)

YAML workflows in `.github/workflows/` for tests and deployment.

---

**Exercise 8**: Fork a public repository, modify the README and open a PR.

---

## 9. Collaborative workflows

### 9.1 Centralized workflow

Everyone pushes to `main`.

### 9.2 Feature branch workflow

Each feature on its own branch, merged through a PR.

### 9.3 Gitflow

Branches `main`, `develop`, `feature/*`, `release/*`, `hotfix/*`.

### 9.4 GitHub Flow

`main` always deployable, a small branch, a PR, a merge.

---

**Exercise 9**: Set up a feature branch workflow on your project.

---

## 10. Handling advanced conflicts

### 10.1 Resolution tools

- `git mergetool`
- VS Code interface (Accept Current / Incoming / Both)

### 10.2 Merge strategies

```bash
git merge --no-ff my-branch
git merge --squash my-branch
```

### 10.3 Rebase vs merge

```bash
git switch feature
git rebase main
```

Do not rebase commits that are already published on a shared branch.

---

**Exercise 10**: Simulate a conflict and resolve it, then try a `rebase`.

---

## 11. Advanced Git

### 11.1 Stash

```bash
git stash
git stash list
git stash pop
git stash apply
```

### 11.2 Cherry-pick

```bash
git cherry-pick <commit-hash>
```

### 11.3 Tags

```bash
git tag v1.0.0
git tag -a v1.0.0 -m "Version 1.0.0"
git push --tags
```

### 11.4 Submodules

```bash
git submodule add https://github.com/.../lib.git
git submodule update --init --recursive
```

---

**Exercise 11**: Use `stash`, then create a tag and push it.

---

## 12. Best practices and commit messages

### 12.1 Conventional Commits

Format: `<type>(scope): description`

Examples:

```bash
git commit -m "feat(auth): add oauth login"
git commit -m "fix(api): fix email validation"
```

### 12.2 .gitignore

Example:

```text
node_modules/
.env
*.log
__pycache__/
```

### 12.3 Git hooks (intro)

Automatic scripts (`pre-commit`, `pre-push`) for lint, tests and formatting.

---

**Exercise 12**: Create a `.gitignore` for a Python project and check `git status`.

---

## 13. Git in a team: useful commands

### 13.1 git blame

```bash
git blame index.html
```

### 13.2 git bisect

```bash
git bisect start
git bisect bad
git bisect good <known-good-hash>
# test, then mark good/bad
git bisect reset
```

### 13.3 git reflog

```bash
git reflog
git checkout <hash>
```

---

**Exercise 13**: Simulate a `reset --hard`, then recover a lost commit with `reflog`.

---

## 14. Revision sheet

### 14.1 Essential commands

| Command | Explanation |
|----------|-------------|
| `git init` | Create a repository |
| `git clone <url>` | Copy a remote repository |
| `git status` | See the state |
| `git add <file>` | Stage |
| `git commit -m "msg"` | Commit |
| `git push` | Send to the remote |
| `git pull` | Fetch and merge |
| `git branch` | List branches |
| `git switch <branch>` | Switch branch |
| `git merge <branch>` | Merge |
| `git log --oneline --graph` | Graphical history |
| `git stash` | Set aside |
| `git reset --hard` | Undo commits (local) |
| `git revert <hash>` | Undo cleanly |
| `git rebase <branch>` | Rebase |

### 14.2 Typical workflow (feature branch)

```bash
git switch -c feature/new-feature
# work + commits
git push -u origin feature/new-feature
# open a PR
git switch main
git pull
git branch -d feature/new-feature
```

### 14.3 Frequent errors

- `detached HEAD`: `git switch -c my-branch`
- `refusing to merge unrelated histories`: `git pull origin main --allow-unrelated-histories`
- `failed to push some refs`: `git pull --rebase` then `git push`

---

## 15. Conclusion

### 15.1 Recap

You have learned:
- repository, commit, branch, remote,
- add/commit/push/pull/merge,
- forks/PRs/issues,
- conflicts and workflows,
- stash/rebase/cherry-pick/reflog.

### 15.2 Projects to practice

1. **Logbook**: one commit per day.
2. **Team mini-project**: branches, PRs, review.
3. **Open source**: fix a `good first issue`.
4. **Automation**: add a `pre-commit` hook.

> A good developer writes code. A great developer writes code and versions it properly.

---

**Guide by Patrice Neussi (inspired by the Django guide style)**
*PROPENTATECH - 2025*
Email: propentatech@gmail.com
Web: www.propentatech.com
