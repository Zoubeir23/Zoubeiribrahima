## Understanding vibe coding

### 1.1 Where does the term come from?

The term "vibe coding" was popularized in early 2025 by Andrej Karpathy (co-founder of OpenAI, formerly Tesla AI). He described his way of working with AI agents: instead of writing every line of code, he described what he wanted, the agent generated it, and he approved or corrected.

The idea is appealing. And it works, under certain conditions.

Here is the difference between two developers using Claude Code on the same project:

```
DEVELOPER A (passive vibe coder)
─────────────────────────────────
Prompt: "Build me a complete e-commerce app with Django"
         ↓
Claude Code generates 40 files
         ↓
Developer A: "It works, I'm pushing to GitHub"
         ↓
3 weeks later:
- A production bug that is impossible to locate
- A security hole in the payment system
- Impossible to add a feature without breaking everything
- The developer does not understand their own project


DEVELOPER B (active vibe coder)
─────────────────────────────────
Prompt: "In views.py, create a ListView for Product
          with pagination of 10 items"
         ↓
Claude Code generates 20 lines
         ↓
Developer B: reads the diff, understands, tests, commits
         ↓
3 weeks later:
- Clean, understandable code
- Passing tests
- Easy to evolve
- The developer learned by validating each step
```

The difference is not the tool. It is the method.

---

### 1.2 The vibe coding spectrum

Vibe coding is not binary. There is a spectrum between two extremes:

```
PASSIVE                                                   ACTIVE
────────────────────────────────────────────────────────────────
"Do it all"    "Generate     "Refactor     "Explain     "Suggest
               the           this          this bug"    a name"
               structure"    function"
    ↑                                                       ↑
Dangerous                                             Productive
for beginners                                       at any level
```

For a complete beginner, staying in the right half of the spectrum is essential. Every generated line must be read, understood, and absorbed into your head before being accepted.

---

### 1.3 Why it is dangerous when misused

Here are three real scenarios where passive vibe coding creates real problems:

**Scenario 1 — The invisible security hole**

```python
# Claude Code generates this code for a Flask API
@app.route('/user/<user_id>/data')
def get_user_data(user_id):
    # Retrieves the user's data
    conn = sqlite3.connect('database.db')
    cursor = conn.cursor()
    cursor.execute(f"SELECT * FROM users WHERE id = {user_id}")
    # ↑ SQL INJECTION — if user_id = "1 OR 1=1"
    # → returns ALL the users
    data = cursor.fetchone()
    return jsonify(data)
```

A passive vibe coder sees that it works and pushes to production. An active vibe coder reads the line `cursor.execute(f"...")` and knows the f-string is a hole.

**Scenario 2 — The invisible technical debt**

```python
# Generated quickly, it "works"
def process_everything(data, user, config, db, cache, logger, email_service):
    # 200 lines that do everything at once
    # Impossible to unit test
    # Impossible to modify without breaking everything
    pass
```

**Scenario 3 — The hardcoded token**

```python
# Claude Code generates an example with a "fake" key
API_KEY = "sk-ant-example-key-replace-me"

# The developer replaces it with their real key IN THE FILE
API_KEY = "sk-ant-REAL_SECRET_KEY_123"

# Commits without looking, pushes to a public GitHub
# → The key is exposed, the account compromised
```

---

## In practice — active vibe coding

### 2.1 The rule of bounded prompts

The difference between a good and a bad AI agent prompt is the boundary.

```
✗ PROMPT TOO BROAD
────────────────────
"Build a task management application"

→ The agent invents:
  - the framework (maybe not the one you wanted)
  - the database structure
  - the authentication system
  - the CSS style
  - the business rules
You get something functional but opaque.


✓ BOUNDED PROMPT
──────────────────
"In models.py (Django), create a Task model with:
 - title: CharField(max_length=200)
 - description: TextField(blank=True)
 - completed: BooleanField(default=False)
 - created_at: DateTimeField(auto_now_add=True)
 - owner: ForeignKey to the existing User model
 Add the __str__ method and the Meta class with ordering."

→ You get exactly what you asked for.
  You can read and understand the 20 generated lines.
  You know exactly what you have in your project.
```

---

### 2.2 Complete workflow: building a feature with active vibe coding

**Context:** you are working on a Django project. You want to add a feature to search tasks by title.

**Step 1 — Git snapshot before anything**
```bash
git add .
git commit -m "chore: snapshot before adding search feature"
# If the agent does something silly, you can come back here
```

**Step 2 — Bounded prompt for the view**
```bash
claude "In views.py, add a function-based view search_tasks(request)
        that:
        - retrieves the GET parameter 'q' from the URL
        - filters Task by title__icontains=q
        - returns JSON with the list of matching tasks
        - returns an empty list if q is missing or empty
        The Task model has the fields: id, title, completed, created_at"
```

**Generated code — you read every line:**
```python
# views.py (generated addition)
from django.http import JsonResponse
from django.views.decorators.http import require_GET
from .models import Task


@require_GET
def search_tasks(request):
    """
    Search tasks by title.

    GET /tasks/search/?q=<term>

    Returns:
        JSON with the list of matching tasks
    """
    query = request.GET.get('q', '').strip()

    if not query:
        return JsonResponse({'tasks': [], 'count': 0})

    tasks = Task.objects.filter(
        title__icontains=query
    ).values('id', 'title', 'completed', 'created_at')

    return JsonResponse({
        'tasks': list(tasks),
        'count': tasks.count()
    })
```

**What you check line by line:**
```python
query = request.GET.get('q', '').strip()
# ✓ Default value '' if 'q' is missing
# ✓ strip() removes stray spaces

if not query:
    return JsonResponse({'tasks': [], 'count': 0})
# ✓ Empty case handled — no useless database query

tasks = Task.objects.filter(title__icontains=query)
# ✓ icontains = case-insensitive
# ✓ Django parameterizes automatically — no SQL injection

.values('id', 'title', 'completed', 'created_at')
# ✓ We do not return every field (no sensitive data)
# ✓ created_at is a DateTimeField — check the JSON serialization
```

**A question to ask the agent if you do not understand something:**
```bash
claude "In the code you just generated, explain why
        .values() is preferable to fetching the Task objects directly
        when returning JSON"
```

**Step 3 — Prompt for the URL**
```bash
claude "In urls.py, add the URL pattern for the search_tasks view
        with the path 'tasks/search/'"
```

**Generated code:**
```python
# urls.py (addition)
from django.urls import path
from . import views

urlpatterns = [
    # ... existing patterns ...
    path('tasks/search/', views.search_tasks, name='search-tasks'),
]
```

**Step 4 — Prompt for the tests**
```bash
claude "Generate pytest-django tests for the search_tasks view in
        tests/test_views.py. Cover:
        - search with results
        - search without results
        - missing q parameter
        - empty q parameter
        - case-insensitive search
        Use pytest fixtures and create the necessary Task objects."
```

**Generated tests — you read and validate:**
```python
# tests/test_views.py
import pytest
from django.urls import reverse
from tasks.models import Task


@pytest.fixture
def sample_tasks(db):
    """Creates test tasks."""
    Task.objects.create(title="Learn Django", completed=False)
    Task.objects.create(title="Learn Python", completed=True)
    Task.objects.create(title="Go shopping", completed=False)


class TestSearchTasksView:

    def test_search_with_results(self, client, sample_tasks):
        response = client.get(reverse('search-tasks'), {'q': 'learn'})
        assert response.status_code == 200
        data = response.json()
        assert data['count'] == 2
        assert len(data['tasks']) == 2

    def test_search_without_results(self, client, sample_tasks):
        response = client.get(reverse('search-tasks'), {'q': 'xyz_nonexistent'})
        assert response.status_code == 200
        data = response.json()
        assert data['count'] == 0
        assert data['tasks'] == []

    def test_missing_q_parameter(self, client, sample_tasks):
        response = client.get(reverse('search-tasks'))
        assert response.status_code == 200
        data = response.json()
        assert data['tasks'] == []

    def test_empty_q_parameter(self, client, sample_tasks):
        response = client.get(reverse('search-tasks'), {'q': ''})
        assert response.status_code == 200
        assert response.json()['tasks'] == []

    def test_case_insensitive_search(self, client, sample_tasks):
        response = client.get(reverse('search-tasks'), {'q': 'LEARN'})
        assert response.status_code == 200
        assert response.json()['count'] == 2

    def test_post_method_rejected(self, client):
        response = client.post(reverse('search-tasks'), {'q': 'test'})
        assert response.status_code == 405  # Method Not Allowed
```

**Step 5 — Run the tests**
```bash
pytest tests/test_views.py -v

# Expected result:
# test_search_with_results PASSED
# test_search_without_results PASSED
# test_missing_q_parameter PASSED
# test_empty_q_parameter PASSED
# test_case_insensitive_search PASSED
# test_post_method_rejected PASSED
# =================== 6 passed in 0.34s ===================
```

**Step 6 — Commit cleanly**
```bash
git add views.py urls.py tests/test_views.py
git commit -m "feat(tasks): add search endpoint with case-insensitive filtering

- GET /tasks/search/?q=<term> returns matching tasks as JSON
- Empty or missing query returns empty list
- Tests cover 6 scenarios including edge cases"
```

---

### 2.3 The "understand before accepting" technique

For each block of code generated by an agent, apply this mental checklist:

```
GENERATED CODE VALIDATION CHECKLIST
───────────────────────────────────────

□ 1. I UNDERSTAND WHAT EACH LINE DOES
      If not → ask the agent to explain that specific line

□ 2. THE BUSINESS LOGIC IS CORRECT
      The agent does not know your domain. Check that the business
      rules are properly implemented (calculations, conditions, validations)

□ 3. NO SENSITIVE DATA EXPOSED
      - No hardcoded keys
      - No passwords
      - No more data than necessary in the API responses

□ 4. USER INPUTS ARE VALIDATED
      Everything coming from outside (form, URL, API)
      must be validated and cleaned

□ 5. ERROR CASES ARE HANDLED
      What happens if the database is down? If the input is null?
      If the file does not exist?

□ 6. I COULD REWRITE THIS CODE IF NEEDED
      This is the ultimate test. If the answer is no,
      keep reading and asking questions.
```

---

### 2.4 Using the agent to learn, not just to generate

Active vibe coding can speed up your learning if you use it as a teaching tool.

**Ask for explanations:**
```bash
claude "You just generated this Django code:
        Task.objects.filter(title__icontains=query).values(...)
        Explain to me:
        1. What exactly does __icontains do?
        2. Why .values() and not .all()?
        3. When is this query sent to the database?"
```

**Ask for alternatives:**
```bash
claude "You used a function-based view for search_tasks.
        Show me how it would look with a class-based view (View).
        Explain the advantages and disadvantages of each approach."
```

**Ask for a code review:**
```bash
claude "Here is a function I wrote myself:
        [paste your code]
        Identify the potential problems, the bad practices,
        and suggest improvements while explaining why."
```

---

## Frequent mistakes and how to avoid them

### Mistake 1: "it compiles so it's fine"

**Situation:**
```bash
claude "Create a function that computes the price after a discount"

# Generated code:
def apply_discount(price, discount):
    return price - (price * discount)

# Quick test:
apply_discount(100, 0.2)  # → 80.0 ✓

# Deployed to production.
# Two weeks later:
apply_discount(100, 20)   # → -1900.0 ✗
# The user entered 20 (for 20%) instead of 0.2
```

**Lesson:** compiling and returning a result does not mean the logic is correct. Always test the edge cases.

```python
# Robust version — to request explicitly
def apply_discount(price: float, discount_percent: float) -> float:
    """
    Applies a discount to a price.

    Args:
        price: Original price (positive)
        discount_percent: Discount percentage between 0 and 100

    Returns:
        Price after the discount

    Raises:
        ValueError: if discount_percent is not between 0 and 100
        ValueError: if price is negative
    """
    if not 0 <= discount_percent <= 100:
        raise ValueError(
            f"The percentage must be between 0 and 100, received: {discount_percent}"
        )
    if price < 0:
        raise ValueError(f"The price cannot be negative, received: {price}")

    return price * (1 - discount_percent / 100)


# Tests
assert apply_discount(100, 20) == 80.0    # ✓
assert apply_discount(100, 0) == 100.0    # ✓
assert apply_discount(100, 100) == 0.0   # ✓

try:
    apply_discount(100, 150)              # must raise ValueError
    assert False, "Should have raised an error"
except ValueError:
    pass  # ✓
```

---

### Mistake 2: accumulating code you do not understand

**Symptom:**
```
Week 1: "I understand 90% of my code"
Week 2: "I understand 70% of my code"
Week 4: "I understand 40% of my code"
Week 8: "I no longer understand my project"
```

This is comprehension debt. Every session where you accept code without understanding it makes it worse.

**Solution: the 10-minute rule**

Before accepting generated code, force yourself to 10 minutes of active reading:

```bash
# 1. See exactly what changed
git diff

# 2. For each line you do not understand, ask
claude "In the code you just generated, explain the line:
        'tasks = Task.objects.filter(title__icontains=query).values(...)'
        I am a beginner in the Django ORM."

# 3. Try to rewrite the part in your own words
#    (on paper or in a scratch file)

# 4. Only then → accept and commit
```

---

### Mistake 3: using vibe coding to avoid learning the basics

**Problematic situation:**
```
Beginner → uses Claude Code for everything
         → never understands the basics
         → depends entirely on the agent
         → unable to debug without the agent
         → unable to pass a technical interview
         → unable to work without an internet connection
```

**Healthy approach:**
```
Beginner → learns the basics (Python, Django, SQL, Git)
         → uses the agent to speed up repetitive tasks
         → uses the agent to explore new concepts
         → validates and understands every generated line
         → becomes autonomous with the agent as an accelerator
```

**Practical rule:** if you are learning a new concept (e.g. classes in Python, Django migrations, SQL queries), write the code yourself first. Use the agent to correct, improve or explain, not to generate in your place.

---

### Mistake 4: not using Git as a safety net

```bash
# ✗ Workflow without a net
claude "Refactor the whole src/ folder"
# → 15 files modified
# → Something breaks
# → Impossible to know what existed before


# ✓ Workflow with a net
git add . && git commit -m "chore: snapshot before refactoring"
claude "Refactor the whole src/ folder"
git diff                    # see exactly what changed
pytest tests/ -v            # check that nothing is broken

# If something is wrong:
git checkout src/services.py   # undo the changes on one file
# or
git reset --hard HEAD          # undo EVERYTHING since the last commit
```

---

## Comparing development approaches

### 4.1 Development without an agent vs with an agent (active) vs with an agent (passive)

| Criterion | Without an agent | Active agent | Passive agent |
|---------|-----------|-------------|--------------|
| Development speed | Slow | Fast | Very fast |
| Understanding of the code | Complete | Good | Weak |
| Code quality | Variable | Good | Variable |
| Security | Depends on the dev | Good (if reviewed) | Risky |
| Learning | Strong | Strong | Weak |
| Maintainability | Good | Very good | Poor |
| Autonomy | Complete | Complete | Dependence |
| Recommended for beginners | Yes (basics) | Yes (after the basics) | No |

---

### 4.2 When to use the agent, when not to

```
USE THE AGENT FOR:                  DO NOT USE THE AGENT FOR:
────────────────────────────        ─────────────────────────────
✓ Generating repetitive boilerplate ✗ Learning a concept for the 1st time
✓ Refactoring code you already      ✗ Writing algorithms you must
  understand                          master (sorting, recursion, etc.)
✓ Generating unit tests             ✗ Understanding an error without
✓ Writing documentation               trying yourself first
✓ Suggesting variable names         ✗ Designing your project's architecture
✓ Explaining unfamiliar code        ✗ Validating critical business logic
✓ Finding bugs in code              ✗ Deciding important technical choices
  you understand
```

---

### 4.3 Which tool for which use

Coding agents shorten the search, copy, debug cycle: they offer code directly in the context of the project. They do not replace your reasoning, and they do not all have the same strengths:

- **Claude Code** is strong at understanding the project's context and at refactoring.
- **Cursor** is excellent in the daily flow of a code editor.
- **OpenClaw** is powerful for more complex multi-agent workflows.

Whatever the tool, the golden rule stays the same: read the diff, test, then commit, and never the other way around. You must be able to explain the generated code before accepting it.

---

## Recap: the 5 rules of active vibe coding

```
RULE 1 — Commit before every intervention
  git add . && git commit -m "chore: snapshot"

RULE 2 — Bounded prompts, no "do it all"
  ✗ "Build my application"
  ✓ "In views.py, add this precise function"

RULE 3 — Read every line of git diff
  git diff
  → If you do not understand a line, ask for an explanation

RULE 4 — Test before committing
  pytest tests/ -v
  → If a test breaks, understand WHY before fixing

RULE 5 — You must be able to rewrite what you accept
  → This is the ultimate test of understanding
```

---

## Actionable checklist

- [ ] On an existing project, make a snapshot commit before any agent intervention
- [ ] Write 3 bounded prompts (one precise feature at a time)
- [ ] Read the whole `git diff` after each generation
- [ ] Identify a line in the generated code that you do not understand and ask for an explanation
- [ ] Write a test yourself for a function generated by the agent
- [ ] Apply the validation checklist to the next generated code
- [ ] Identify in your project a place where the agent could have generated a hole (unvalidated user input, an SQL query built with an f-string, a hardcoded key)

---

## Conclusion

Vibe coding is not a trend to run away from, nor a revolution to adopt blindly. It is a spectrum. At one end, the passive developer who generates without understanding and accumulates an invisible technical and security debt. At the other, the active developer who uses the agent as an intelligent accelerator: to go faster on repetitive tasks, to explore new concepts more quickly, and to maintain a code quality they fully master.

The rule is simple: **the agent speeds up what you already understand. It does not replace what you have not yet learned.**
