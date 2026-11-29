**Next-Generation Python Web Framework**

"Django makes it easier to build web pages using Python."
- Adrian Holovaty, Co-creator of Django

"Every expert was once a beginner. Code a line, learn one thing, and repeat - that is how developers are born."

June 6, 2025

## Table of contents

- Preface
- 1 Introduction to Django
  - 1.1 What is Django?
  - 1.2 MTV architecture
  - 1.3 The "Batteries Included" philosophy
- 2 Installation and Configuration
  - 2.1 Prerequisites
  - 2.2 Virtual environment
  - 2.3 Installing Django
- 3 Structure of a Django Project
  - 3.1 Creating the project
  - 3.2 File structure
  - 3.3 The settings.py file
  - 3.4 The urls.py file
- 4 Django Applications
  - 4.1 The concept of an application
  - 4.2 Creating an application
  - 4.3 Registering the application
  - 4.4 A first simple view
  - 4.5 URL configuration
- 5 Models and Database
  - 5.1 Defining models
  - 5.2 Essential field types
  - 5.3 Relations between models
  - 5.4 Migrations
  - 5.5 Using the ORM
- 6 Administration Interface
  - 6.1 Enabling the admin
  - 6.1.1 Creating a superuser
  - 6.2 Registering models
  - 6.3 Advanced customization
  - 6.4 Custom actions
- 7 Views and Templates
  - 7.1 Function-based views
  - 7.2 Django templates
  - 7.2.1 Base template
  - 7.2.2 List template
  - 7.3 The Django template language
  - 7.3.1 Variables and filters
  - 7.3.2 Control tags
  - 7.4 Class-based views
- 8 Forms
  - 8.1 ModelForms
  - 8.2 Use in views
  - 8.3 Form template
  - 8.4 Custom forms
- 9 Authentication
  - 9.1 Basic configuration
  - 9.2 Authentication URLs
  - 9.3 Sign-up view
  - 9.4 Authentication templates
  - 9.5 Protecting views
  - 9.6 Extended user profile
- 10 Static and Media Files
  - 10.1 Configuration
  - 10.2 Recommended structure
  - 10.3 Use in templates
  - 10.4 File uploads
  - 10.5 URL configuration (development)
- 11 Unit Tests
  - 11.1 Model tests
  - 11.2 View tests
  - 11.3 Running the tests
  - 11.4 Coverage
- 12 Deployment
  - 12.1 Preparing for production
  - 12.1.1 Production settings
  - 12.2 Deploying on Heroku
  - 12.2.1 Required files
  - 12.2.2 Deployment commands
  - 12.3 Deployment checklist
- 13 Django REST Framework
  - 13.1 Introduction to REST APIs
  - 13.2 Installation and configuration
  - 13.3 Advanced serializers
  - 13.4 ViewSets and API views
  - 13.5 JWT authentication
  - 13.6 API URLs and routing
  - 13.7 API tests
  - 13.8 Automatic API documentation
- 14 Django Middleware and Signals
  - 14.1 Custom middleware
  - 14.2 Django signals
- 15 Cache and Performance
  - 15.1 Cache configuration
  - 15.2 View cache
  - 15.3 Template cache
  - 15.4 Query optimization
- 16 Asynchronous Tasks with Celery
  - 16.1 Installation and configuration
  - 16.2 Asynchronous tasks
  - 16.3 Using the tasks
  - 16.4 Launching Celery
- 17 Advanced Security
  - 17.1 Protection against attacks
  - 17.2 Rate limiting
  - 17.3 Validation and sanitization
  - 17.4 Query optimization
  - 17.5 Cache and performance
  - 17.6 Security
- 18 Revision Sheet
  - 18.1 Essential commands
  - 18.2 Development workflow
  - 18.3 Django patterns
  - 18.4 Resources to go further
  - 18.5 Project checklist
- 19 Conclusion
  - 19.1 Recap
  - 19.2 Next steps

## Preface

Welcome to this modern Django guide! This course was designed to guide you efficiently through learning the most popular web framework in Python.

### Why this guide?

This guide favors clarity and practicality. Every concept is illustrated with concise examples and detailed explanations. The goal is to make you master Django quickly and solidly.

Django, created in 2003, now powers thousands of websites, from Instagram to Pinterest. Its "batteries included" philosophy makes it an ideal choice for developers who care about efficiency.

Objectives: master Django from A to Z, and build modern and secure web applications.

---

## Chapter 1 - Introduction to Django

### 1.1 What is Django?

Django is a high-level Python web framework that encourages rapid development and clean design. It follows the DRY principle (Don't Repeat Yourself) and favors conventions.

#### Django's strengths

- Speed: accelerated development
- Security: built-in protection
- Scalability: supports growth in load
- Versatility: all kinds of applications

### 1.2 MTV architecture

Django uses the Model-Template-View pattern:

- Model: data management
- Template: user interface
- View: business logic

### 1.3 The "Batteries Included" philosophy

Django provides everything needed to develop a complete web application.

#### Built-in components

A powerful ORM, admin interface, authentication, forms, templates, security, internationalization.

---

## Chapter 2 - Installation and Configuration

### 2.1 Prerequisites

Before starting, make sure you have:

- Python 3.8+ installed
- pip (package manager)
- A modern code editor

### 2.2 Virtual environment

Creating a virtual environment is essential to isolate your projects.

```bash
# Create the environment
python -m venv django_env

# Activate (Windows)
django_env\Scripts\activate

# Activate (macOS / Linux)
source django_env/bin/activate
```

### 2.3 Installing Django

```bash
# Install Django
pip install django

# Check the installation
django-admin --version
```

> Warning: always work in an activated virtual environment to avoid conflicts between projects.

#### Exercise 1: Installation

1. Create a virtual environment django_project
2. Activate it and install Django 4.2
3. Check that everything works

---

## Chapter 3 - Structure of a Django Project

### 3.1 Creating the project

```bash
# Create the project
django-admin startproject myblog

# Start the server
cd myblog
python manage.py runserver
```

Visit http://127.0.0.1:8000 to see the Django welcome page.

### 3.2 File structure

```text
myblog/
  manage.py                # Management utility
  myblog/
    __init__.py
    settings.py            # Configuration
    urls.py                # Main routing
    wsgi.py                # Web deployment
```

### 3.3 The settings.py file

The heart of Django configuration:

```python
# Basic settings
DEBUG = True  # False in production
SECRET_KEY = 'your-secret-key'  # keep secret
ALLOWED_HOSTS = []

# Installed applications
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    'django.contrib.contenttypes',
    # ...
]

# Database (SQLite by default)
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.sqlite3',
        'NAME': BASE_DIR / 'db.sqlite3',
    }
}

# Localization
LANGUAGE_CODE = 'en-us'
TIME_ZONE = 'Africa/Douala'
```

Technical explanation:

- DEBUG=True enables detailed errors (always False in production)
- SECRET_KEY is used to sign sessions and CSRF tokens
- INSTALLED_APPS declares the available modules
- SQLite is ideal in development, PostgreSQL is recommended in production

### 3.4 The urls.py file

URL routing in Django:

```python
from django.contrib import admin
from django.urls import path

urlpatterns = [
    path('admin/', admin.site.urls),
    # Your custom routes here
]
```

Technical explanation:

- path() maps a URL to a view
- The first parameter is the URL pattern
- admin.site.urls includes the admin routes
- urlpatterns is the list Django goes through

#### Exercise 2: First project

1. Create a portfolio project
2. Explore the generated files
3. Change the time zone
4. Start the server and test

---

## Chapter 4 - Django Applications

### 4.1 The concept of an application

Project vs application:

- Project: a complete website with its configuration
- Application: a specific functional module (blog, shop...)

A project contains several reusable applications.

### 4.2 Creating an application

```bash
python manage.py startapp blog
```

Generated structure:

```text
blog/
  __init__.py
  admin.py
  apps.py
  models.py
  views.py
  tests.py
  migrations/
```

### 4.3 Registering the application

Add your application in settings.py:

```python
INSTALLED_APPS = [
    'django.contrib.admin',
    'django.contrib.auth',
    # ...
    'blog',
]
```

### 4.4 A first simple view

Let's create a basic view in blog/views.py:

```python
from django.http import HttpResponse

def home(request):
    # request contains the HTTP information
    return HttpResponse("Welcome to my Django blog!")

def article_detail(request, article_id):
    return HttpResponse(f"Article number {article_id}")
```

Technical explanation:

- Each view receives a request object
- HttpResponse returns a simple HTTP response
- URL parameters are passed automatically
- Django handles the URL -> view routing

### 4.5 URL configuration

Create blog/urls.py:

```python
from django.urls import path
from . import views

urlpatterns = [
    path('', views.home, name='home'),
    path('article/<int:article_id>/', views.article_detail, name='detail'),
]
```

Include it in myblog/urls.py:

```python
from django.contrib import admin
from django.urls import path, include

urlpatterns = [
    path('admin/', admin.site.urls),
    path('blog/', include('blog.urls')),
]
```

Quick test:

- /blog/ -> Home page
- /blog/article/1/ -> Detail of article 1

#### Exercise 3: First application

1. Create the portfolio application
2. Register it in settings
3. Create a projects view
4. Configure the URLs
5. Test in the browser

---

## Chapter 5 - Models and Database

### 5.1 Defining models

Django models represent your data:

```python
from django.db import models
from django.contrib.auth.models import User

class Article(models.Model):
    # CharField for short text
    title = models.CharField(max_length=200)
    # TextField for long text
    content = models.TextField()
    # Many-to-One relation to User
    author = models.ForeignKey(User, on_delete=models.CASCADE)
    # Date set automatically at creation
    created_at = models.DateTimeField(auto_now_add=True)

    def __str__(self):
        return self.title
```

Technical explanation:

- models.Model is the base class
- on_delete=models.CASCADE deletes the articles if the user is deleted
- auto_now_add=True fills in the date at creation
- __str__ provides the text display (admin)

### 5.2 Essential field types

```python
class Product(models.Model):
    # Text fields
    name = models.CharField(max_length=100)
    description = models.TextField()

    # Numeric fields
    price = models.DecimalField(max_digits=8, decimal_places=2)  # 999999.99
    stock = models.IntegerField()

    # Date / boolean fields
    added_at = models.DateTimeField(auto_now_add=True)
    available = models.BooleanField(default=True)
```

Technical explanation:

- DecimalField is more precise than FloatField for prices
- default=True sets a default value
- IntegerField stores integers

### 5.3 Relations between models

```python
class Category(models.Model):
    name = models.CharField(max_length=100)

class Tag(models.Model):
    name = models.CharField(max_length=50)

class Article(models.Model):
    title = models.CharField(max_length=200)
    category = models.ForeignKey(Category, on_delete=models.CASCADE)
    tags = models.ManyToManyField('Tag')
```

Technical explanation:

- ForeignKey: 1-to-N relation
- ManyToManyField: N-to-N relation
- Django creates the intermediate table automatically

### 5.4 Migrations

```bash
# Create the migrations
python manage.py makemigrations

# Apply the migrations
python manage.py migrate

# See the state of the migrations
python manage.py showmigrations
```

### 5.5 Using the ORM

```python
# In the shell: python manage.py shell
from blog.models import Article

# Create an object (INSERT)
article = Article.objects.create(
    title="My first article",
    content="Test content...",
    author_id=1,
)

# Retrieve objects (SELECT)
all_articles = Article.objects.all()
specific_article = Article.objects.get(id=1)
recent_articles = Article.objects.filter(
    created_at__gte='2024-01-01'
).order_by('-created_at')

# Update (UPDATE)
Article.objects.filter(id=1).update(title="New title")

# Count / delete
count = Article.objects.count()
Article.objects.filter(id=1).delete()
```

Technical explanation:

- objects is the default manager
- create() inserts and returns the object
- filter() returns a QuerySet
- get() returns a single object or raises an exception
- __gte = greater than or equal

#### Exercise 4: Models

1. Create a Project model with name, description, created_at
2. Create a Technology model as Many-to-Many
3. Generate and apply the migrations
4. Test object creation in the shell

---

## Chapter 6 - Administration Interface

### 6.1 Enabling the admin

The Django admin interface generates a web interface to manage the data.

#### 6.1.1 Creating a superuser

```bash
python manage.py createsuperuser
```

### 6.2 Registering models

In blog/admin.py:

```python
from django.contrib import admin
from .models import Article, Category

admin.site.register(Article)
admin.site.register(Category)
```

### 6.3 Advanced customization

```python
from django.contrib import admin
from .models import Article

@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    list_display = ['title', 'author', 'created_at']
    list_filter = ['created_at', 'author']
    search_fields = ['title', 'content']
    date_hierarchy = 'created_at'
    prepopulated_fields = {'slug': ('title',)}
```

Useful options:

- list_display: displayed columns
- list_filter: side filters
- search_fields: search fields
- date_hierarchy: navigation by date

### 6.4 Custom actions

```python
@admin.register(Article)
class ArticleAdmin(admin.ModelAdmin):
    actions = ['publish_articles']

    def publish_articles(self, request, queryset):
        updated = queryset.update(status='published')
        self.message_user(request, f'{updated} articles published.')

    publish_articles.short_description = "Publish the selected articles"
```

Productivity: the admin saves hours of development.

Access: http://127.0.0.1:8000/admin/

#### Exercise 5: Administration

1. Create a superuser
2. Register your models
3. Customize with list_display
4. Add filters and search
5. Test object creation

---

## Chapter 7 - Views and Templates

### 7.1 Function-based views

```python
from django.shortcuts import render, get_object_or_404
from .models import Article

def article_list(request):
    articles = Article.objects.all().order_by('-created_at')
    context = {'articles': articles}
    return render(request, 'blog/list.html', context)

def article_detail(request, pk):
    article = get_object_or_404(Article, pk=pk)
    context = {'article': article}
    return render(request, 'blog/detail.html', context)
```

### 7.2 Django templates

#### 7.2.1 Base template

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <title>{% block title %}My Blog{% endblock %}</title>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
</head>
<body>
  <nav>
    <a href="{% url 'blog:list' %}">Home</a>
  </nav>

  <main>
    {% block content %}{% endblock %}
  </main>
</body>
</html>
```

#### 7.2.2 List template

```html
{% extends 'base.html' %}

{% block title %}Articles - {{ block.super }}{% endblock %}

{% block content %}
<h1>Blog Articles</h1>

{% for article in articles %}
  <article>
    <h2><a href="{% url 'blog:detail' article.pk %}">{{ article.title }}</a></h2>
    <p>By {{ article.author }} on {{ article.created_at|date:"m/d/Y" }}</p>
    <p>{{ article.content|truncatewords:20 }}</p>
  </article>
{% empty %}
  <p>No articles available.</p>
{% endfor %}
{% endblock %}
```

### 7.3 The Django template language

#### 7.3.1 Variables and filters

```django
{{ article.title|title }}
{{ article.content|truncatewords:30 }}
{{ article.created_at|date:"m/d/Y" }}
{{ article.price|floatformat:2 }}
```

#### 7.3.2 Control tags

```django
{% if user.is_authenticated %}
  <p>Hello {{ user.username }}!</p>
{% else %}
  <a href="{% url 'login' %}">Sign in</a>
{% endif %}

{% for item in items %}
  <p>{{ forloop.counter }}. {{ item }}</p>
{% endfor %}
```

### 7.4 Class-based views

```python
from django.views.generic import ListView, DetailView

class ArticleListView(ListView):
    model = Article
    template_name = 'blog/list.html'
    context_object_name = 'articles'
    paginate_by = 10

class ArticleDetailView(DetailView):
    model = Article
    template_name = 'blog/detail.html'
    context_object_name = 'article'
```

Matching URLs:

```python
from django.urls import path
from . import views

urlpatterns = [
    path('', views.ArticleListView.as_view(), name='list'),
    path('article/<int:pk>/', views.ArticleDetailView.as_view(), name='detail'),
]
```

#### Exercise 6: Views and Templates

1. Create views to list/display your projects
2. Create the matching templates
3. Use template inheritance
4. Add date filters
5. Test the navigation

---

## Chapter 8 - Forms

### 8.1 ModelForms

```python
from django import forms
from .models import Article

class ArticleForm(forms.ModelForm):
    class Meta:
        model = Article
        fields = ['title', 'content']
        widgets = {
            'title': forms.TextInput(attrs={'class': 'form-control'}),
            'content': forms.Textarea(attrs={'class': 'form-control', 'rows': 5}),
        }

    def clean_title(self):
        title = self.cleaned_data['title']
        if len(title) < 5:
            raise forms.ValidationError("The title must contain at least 5 characters.")
        return title
```

### 8.2 Use in views

```python
from django.shortcuts import render, redirect
from django.contrib import messages
from .forms import ArticleForm

def create_article(request):
    if request.method == 'POST':
        form = ArticleForm(request.POST)
        if form.is_valid():
            article = form.save(commit=False)
            article.author = request.user
            article.save()
            messages.success(request, 'Article created successfully!')
            return redirect('blog:detail', pk=article.pk)
    else:
        form = ArticleForm()

    return render(request, 'blog/create.html', {'form': form})
```

### 8.3 Form template

```html
{% extends 'base.html' %}

{% block content %}
<h1>Create an Article</h1>

<form method="post">
  {% csrf_token %}

  {% if form.errors %}
    <div class="alert alert-danger">
      {{ form.errors }}
    </div>
  {% endif %}

  <div class="form-group">
    {{ form.title.label_tag }}
    {{ form.title }}
  </div>

  <div class="form-group">
    {{ form.content.label_tag }}
    {{ form.content }}
  </div>

  <button type="submit" class="btn btn-primary">Create</button>
  <a href="{% url 'blog:list' %}" class="btn btn-secondary">Cancel</a>
</form>
{% endblock %}
```

### 8.4 Custom forms

```python
class ContactForm(forms.Form):
    name = forms.CharField(max_length=100)
    email = forms.EmailField()
    message = forms.CharField(widget=forms.Textarea)

    def send_email(self):
        from django.core.mail import send_mail
        send_mail(
            subject=f"Contact from {self.cleaned_data['name']}",
            message=self.cleaned_data['message'],
            from_email=self.cleaned_data['email'],
            recipient_list=['admin@mysite.com'],
        )
```

CSRF protection: always include `{% csrf_token %}`.

#### Exercise 7: Forms

1. Create a form to add projects
2. Add a custom validation
3. Create the matching template
4. Test creation/validation
5. Add a contact form

---

## Chapter 9 - Authentication

### 9.1 Basic configuration

```python
LOGIN_URL = '/accounts/login/'
LOGIN_REDIRECT_URL = '/'
LOGOUT_REDIRECT_URL = '/'

AUTH_PASSWORD_VALIDATORS = [
    {
        'NAME': 'django.contrib.auth.password_validation.MinimumLengthValidator',
        'OPTIONS': {'min_length': 8},
    },
    {
        'NAME': 'django.contrib.auth.password_validation.CommonPasswordValidator',
    },
]
```

### 9.2 Authentication URLs

```python
from django.contrib.auth import views as auth_views
from django.urls import path

urlpatterns = [
    path('login/', auth_views.LoginView.as_view(), name='login'),
    path('logout/', auth_views.LogoutView.as_view(), name='logout'),
    path('signup/', views.signup, name='signup'),
]
```

### 9.3 Sign-up view

```python
from django.contrib.auth.forms import UserCreationForm
from django.contrib.auth import login
from django.shortcuts import render, redirect

def signup(request):
    if request.method == 'POST':
        form = UserCreationForm(request.POST)
        if form.is_valid():
            user = form.save()
            login(request, user)
            messages.success(request, 'Account created successfully!')
            return redirect('blog:list')
    else:
        form = UserCreationForm()

    return render(request, 'registration/signup.html', {'form': form})
```

### 9.4 Authentication templates

```html
{% extends 'base.html' %}

{% block content %}
<h2>Sign in</h2>

<form method="post">
  {% csrf_token %}
  {{ form.as_p }}
  <button type="submit">Sign in</button>
</form>

<p><a href="{% url 'signup' %}">Create an account</a></p>
{% endblock %}
```

### 9.5 Protecting views

```python
from django.contrib.auth.decorators import login_required
from django.contrib.auth.mixins import LoginRequiredMixin

@login_required
def create_article(request):
    pass

class ArticleCreateView(LoginRequiredMixin, CreateView):
    model = Article
```

### 9.6 Extended user profile

```python
class UserProfile(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    bio = models.TextField(max_length=500, blank=True)
    photo = models.ImageField(upload_to='profiles/', blank=True)

    def __str__(self):
        return f"Profile of {self.user.username}"
```

#### Exercise 8: Authentication

1. Configure authentication
2. Create a sign-up view
3. Protect project creation
4. Add a profile model
5. Test sign-in/sign-out

---

## Chapter 10 - Static and Media Files

### 10.1 Configuration

```python
import os

# Static files (CSS, JS, images)
STATIC_URL = '/static/'
STATICFILES_DIRS = [BASE_DIR / 'static']
STATIC_ROOT = BASE_DIR / 'staticfiles'

# Media files (user uploads)
MEDIA_URL = '/media/'
MEDIA_ROOT = BASE_DIR / 'media'
```

### 10.2 Recommended structure

```text
myproject/
  static/
    css/style.css
    js/main.js
    img/logo.png
  media/
    uploads/
    profiles/
```

### 10.3 Use in templates

```django
{% load static %}

<link rel="stylesheet" href="{% static 'css/style.css' %}">
<img src="{% static 'img/logo.png' %}" alt="Logo">

{% if user.profile.photo %}
  <img src="{{ user.profile.photo.url }}" alt="Photo">
{% endif %}
```

### 10.4 File uploads

```python
class Article(models.Model):
    title = models.CharField(max_length=200)
    image = models.ImageField(upload_to='articles/', blank=True)

    def delete(self, *args, **kwargs):
        if self.image:
            self.image.delete(save=False)
        super().delete(*args, **kwargs)
```

### 10.5 URL configuration (development)

```python
from django.conf import settings
from django.conf.urls.static import static

urlpatterns = [
    # Your URLs...
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)
```

#### Exercise 9: Files

1. Configure the static files
2. Add custom CSS
3. Create an image field for the projects
4. Test upload and display
5. Organize the files cleanly

---

## Chapter 11 - Unit Tests

### 11.1 Model tests

```python
from django.test import TestCase
from django.contrib.auth.models import User
from .models import Article

class ArticleModelTest(TestCase):
    def setUp(self):
        self.user = User.objects.create_user('test', 'test@test.com', 'pass')

    def test_article_creation(self):
        article = Article.objects.create(
            title='Test Article',
            content='Test content',
            author=self.user,
        )
        self.assertEqual(article.title, 'Test Article')
        self.assertEqual(str(article), 'Test Article')

    def test_str_representation(self):
        article = Article(title='My Article')
        self.assertEqual(str(article), 'My Article')
```

### 11.2 View tests

```python
from django.test import TestCase, Client
from django.urls import reverse

class ArticleViewTest(TestCase):
    def setUp(self):
        self.client = Client()
        self.user = User.objects.create_user('test', 'test@test.com', 'pass')

    def test_article_list_view(self):
        response = self.client.get(reverse('blog:list'))
        self.assertEqual(response.status_code, 200)

    def test_creation_requires_login(self):
        response = self.client.get(reverse('blog:create'))
        self.assertEqual(response.status_code, 302)

        self.client.login(username='test', password='pass')
        response = self.client.get(reverse('blog:create'))
        self.assertEqual(response.status_code, 200)
```

### 11.3 Running the tests

```bash
# All tests
python manage.py test

# Tests of one application
python manage.py test blog

# A specific test
python manage.py test blog.tests.ArticleModelTest.test_article_creation

# With verbosity
python manage.py test --verbosity=2
```

### 11.4 Coverage

```bash
pip install coverage
coverage run --source='.' manage.py test
coverage report
coverage html
```

Best practices:

- Test every important model and view
- Aim for 80%+
- Test the error cases and validations

#### Exercise 10: Tests

1. Write tests for your models
2. Test your main views
3. Measure the coverage
4. Fix the errors
5. Add form tests

---

## Chapter 12 - Deployment

### 12.1 Preparing for production

#### 12.1.1 Production settings

```python
from .base import *
import os

# Security
DEBUG = False
ALLOWED_HOSTS = ['your-domain.com', 'www.your-domain.com']
SECRET_KEY = os.environ.get('SECRET_KEY')

# Database
DATABASES = {
    'default': {
        'ENGINE': 'django.db.backends.postgresql',
        'NAME': os.environ.get('DB_NAME'),
        'USER': os.environ.get('DB_USER'),
        'PASSWORD': os.environ.get('DB_PASSWORD'),
        'HOST': os.environ.get('DB_HOST', 'localhost'),
        'PORT': os.environ.get('DB_PORT', '5432'),
    }
}

# HTTPS security
SECURE_SSL_REDIRECT = True
SECURE_BROWSER_XSS_FILTER = True
SECURE_CONTENT_TYPE_NOSNIFF = True
```

### 12.2 Deploying on Heroku

#### 12.2.1 Required files

`requirements.txt`:

```text
Django==4.2.0
gunicorn==21.2.0
psycopg2-binary==2.9.7
whitenoise==6.5.0
python-decouple==3.8
```

`Procfile`:

```text
web: gunicorn myproject.wsgi --log-file -
```

#### 12.2.2 Deployment commands

```bash
# Installation and creation
heroku create my-django-blog
heroku addons:create heroku-postgresql:hobby-dev

# Environment variables
heroku config:set DEBUG=False
heroku config:set SECRET_KEY="your-secret-key"

# Deployment
git add .
git commit -m "Deploy to production"
git push heroku main

# Migrations and data
heroku run python manage.py migrate
heroku run python manage.py createsuperuser
heroku run python manage.py collectstatic --noinput
```

### 12.3 Deployment checklist

- Production settings configured
- Environment variables defined
- Production database
- Static files collected
- HTTPS enabled
- Backup configured
- Monitoring in place

Production security: never commit secrets (SECRET_KEY, passwords). Use environment variables.

#### Exercise 11: Deployment

1. Create production settings
2. Prepare the project for Heroku
3. Configure the environment variables
4. Deploy the application
5. Test in production

---

## Chapter 13 - Django REST Framework

### 13.1 Introduction to REST APIs

A REST API lets applications communicate over HTTP. DRF greatly simplifies building modern APIs.

Why an API?

- Mobile applications
- Modern frontends (React, Vue, Angular)
- Third-party integrations
- Microservices

### 13.2 Installation and configuration

```bash
pip install djangorestframework
pip install django-cors-headers
pip install djangorestframework-simplejwt
```

```python
# settings.py
INSTALLED_APPS = [
    # ...
    'rest_framework',
    'rest_framework_simplejwt',
    'corsheaders',
]

MIDDLEWARE = [
    'corsheaders.middleware.CorsMiddleware',
    'django.middleware.common.CommonMiddleware',
    # ...
]

REST_FRAMEWORK = {
    'DEFAULT_AUTHENTICATION_CLASSES': [
        'rest_framework_simplejwt.authentication.JWTAuthentication',
        'rest_framework.authentication.SessionAuthentication',
    ],
    'DEFAULT_PERMISSION_CLASSES': [
        'rest_framework.permissions.IsAuthenticatedOrReadOnly',
    ],
    'DEFAULT_PAGINATION_CLASS': 'rest_framework.pagination.PageNumberPagination',
    'PAGE_SIZE': 20,
    'DEFAULT_RENDERER_CLASSES': [
        'rest_framework.renderers.JSONRenderer',
        'rest_framework.renderers.BrowsableAPIRenderer',
    ]
}

CORS_ALLOWED_ORIGINS = [
    "http://localhost:3000",
    "http://127.0.0.1:3000",
]
```

### 13.3 Advanced serializers

```python
from rest_framework import serializers
from django.contrib.auth.models import User
from .models import Article, Category

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'username', 'first_name', 'last_name']

class CategorySerializer(serializers.ModelSerializer):
    articles_count = serializers.SerializerMethodField()

    class Meta:
        model = Category
        fields = ['id', 'name', 'description', 'articles_count']

    def get_articles_count(self, obj):
        return obj.articles.count()

class ArticleSerializer(serializers.ModelSerializer):
    author = UserSerializer(read_only=True)
    category = CategorySerializer(read_only=True)
    category_id = serializers.IntegerField(write_only=True, required=False)

    class Meta:
        model = Article
        fields = [
            'id', 'title', 'content', 'author', 'category',
            'category_id', 'created_at', 'updated_at'
        ]
        read_only_fields = ['author', 'created_at', 'updated_at']

    def validate_title(self, value):
        if len(value) < 5:
            raise serializers.ValidationError("The title must contain at least 5 characters.")
        return value

    def create(self, validated_data):
        validated_data['author'] = self.context['request'].user
        return super().create(validated_data)

class ArticleCreateSerializer(serializers.ModelSerializer):
    class Meta:
        model = Article
        fields = ['title', 'content', 'category']
```

### 13.4 ViewSets and API views

```python
from rest_framework import viewsets, status, permissions
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Q
from .models import Article, Category
from .serializers import ArticleSerializer, CategorySerializer

class CategoryViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = Category.objects.all()
    serializer_class = CategorySerializer
    permission_classes = [permissions.AllowAny]

class ArticleViewSet(viewsets.ModelViewSet):
    queryset = Article.objects.select_related('author', 'category')
    serializer_class = ArticleSerializer
    permission_classes = [permissions.IsAuthenticatedOrReadOnly]

    def get_queryset(self):
        queryset = super().get_queryset()

        category = self.request.query_params.get('category')
        if category:
            queryset = queryset.filter(category__name__icontains=category)

        search = self.request.query_params.get('search')
        if search:
            queryset = queryset.filter(
                Q(title__icontains=search) | Q(content__icontains=search)
            )

        return queryset.order_by('-created_at')

    def perform_create(self, serializer):
        serializer.save(author=self.request.user)

    def get_permissions(self):
        if self.action in ['update', 'partial_update', 'destroy']:
            permission_classes = [permissions.IsAuthenticated]
        else:
            permission_classes = [permissions.IsAuthenticatedOrReadOnly]
        return [permission() for permission in permission_classes]

    @action(detail=False, methods=['get'])
    def my_articles(self, request):
        if not request.user.is_authenticated:
            return Response(
                {'error': 'Authentication required'},
                status=status.HTTP_401_UNAUTHORIZED
            )

        articles = self.get_queryset().filter(author=request.user)
        serializer = self.get_serializer(articles, many=True)
        return Response(serializer.data)

    @action(detail=True, methods=['post'])
    def toggle_like(self, request, pk=None):
        article = self.get_object()
        return Response({'status': 'like toggled'})
```

### 13.5 JWT authentication

```python
from datetime import timedelta

# settings.py
SIMPLE_JWT = {
    'ACCESS_TOKEN_LIFETIME': timedelta(minutes=60),
    'REFRESH_TOKEN_LIFETIME': timedelta(days=7),
    'ROTATE_REFRESH_TOKENS': True,
}

# urls.py
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

urlpatterns = [
    path('api/token/', TokenObtainPairView.as_view(), name='token_obtain_pair'),
    path('api/token/refresh/', TokenRefreshView.as_view(), name='token_refresh'),
]
```

### 13.6 API URLs and routing

```python
# api/urls.py
from rest_framework.routers import DefaultRouter
from rest_framework.authtoken.views import obtain_auth_token
from blog.api_views import ArticleViewSet, CategoryViewSet

router = DefaultRouter()
router.register(r'articles', ArticleViewSet, basename='article')
router.register(r'categories', CategoryViewSet, basename='category')

urlpatterns = [
    path('auth/token/', obtain_auth_token, name='api_token_auth'),
] + router.urls

# main urls.py
urlpatterns = [
    path('admin/', admin.site.urls),
    path('api/v1/', include('api.urls')),
    path('api-auth/', include('rest_framework.urls')),
]
```

### 13.7 API tests

```python
from rest_framework.test import APITestCase
from rest_framework import status
from django.contrib.auth.models import User
from django.urls import reverse
from .models import Article

class ArticleAPITest(APITestCase):
    def setUp(self):
        self.user = User.objects.create_user('testuser', 'test@test.com', 'pass')
        self.article = Article.objects.create(
            title='Test Article',
            content='Test content',
            author=self.user
        )

    def test_get_article_list(self):
        url = reverse('article-list')
        response = self.client.get(url)
        self.assertEqual(response.status_code, status.HTTP_200_OK)

    def test_create_article_authenticated(self):
        self.client.force_authenticate(user=self.user)
        url = reverse('article-list')
        data = {'title': 'New Article', 'content': 'Content of the new article'}
        response = self.client.post(url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_201_CREATED)

    def test_create_article_unauthenticated(self):
        url = reverse('article-list')
        data = {'title': 'Test', 'content': 'Test'}
        response = self.client.post(url, data, format='json')
        self.assertEqual(response.status_code, status.HTTP_401_UNAUTHORIZED)
```

### 13.8 Automatic API documentation

```bash
pip install drf-yasg
```

```python
# settings.py
INSTALLED_APPS = [
    # ...
    'drf_yasg',
]

# urls.py
from drf_yasg.views import get_schema_view
from drf_yasg import openapi

schema_view = get_schema_view(
    openapi.Info(
        title="Blog API",
        default_version='v1',
        description="API for our Django blog",
    ),
    public=True,
    permission_classes=[permissions.AllowAny],
)

urlpatterns = [
    path('swagger/', schema_view.with_ui('swagger'), name='schema-swagger-ui'),
    path('redoc/', schema_view.with_ui('redoc'), name='schema-redoc'),
]
```

Interactive documentation: available at /swagger/.

#### Exercise 12: REST API

1. Install DRF and configure the settings
2. Create serializers
3. Implement CRUD ViewSets
4. Add JWT auth
5. Test through the browsable API
6. Configure Swagger

---

## Chapter 14 - Django Middleware and Signals

### 14.1 Custom middleware

```python
# myproject/middleware.py
import time
from django.utils.deprecation import MiddlewareMixin

class ResponseTimeMiddleware(MiddlewareMixin):
    """Measure the response time"""

    def process_request(self, request):
        request.start_time = time.time()

    def process_response(self, request, response):
        if hasattr(request, 'start_time'):
            duration = time.time() - request.start_time
            response['X-Response-Time'] = f'{duration:.2f}s'
        return response

class UserActivityMiddleware:
    """Track user activity"""

    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        if request.user.is_authenticated:
            pass

        response = self.get_response(request)
        return response
```

Configuration:

```python
MIDDLEWARE = [
    'django.middleware.security.SecurityMiddleware',
    'myproject.middleware.ResponseTimeMiddleware',
    'myproject.middleware.UserActivityMiddleware',
    # ...
]
```

### 14.2 Django signals

```python
# blog/signals.py
from django.db.models.signals import post_save, pre_delete
from django.dispatch import receiver
from django.contrib.auth.models import User
from django.core.mail import send_mail
from .models import Article, UserProfile

@receiver(post_save, sender=User)
def create_user_profile(sender, instance, created, **kwargs):
    if created:
        UserProfile.objects.create(user=instance)

@receiver(post_save, sender=Article)
def article_published_notification(sender, instance, created, **kwargs):
    if not created and instance.status == 'published':
        send_mail(
            subject=f'New article: {instance.title}',
            message=f'A new article "{instance.title}" has been published.',
            from_email='noreply@myblog.com',
            recipient_list=['admin@myblog.com'],
            fail_silently=True,
        )

@receiver(pre_delete, sender=Article)
def backup_article_before_delete(sender, instance, **kwargs):
    print(f"Backing up the article: {instance.title}")
```

Registering the signals:

```python
from django.apps import AppConfig

class BlogConfig(AppConfig):
    default_auto_field = 'django.db.models.BigAutoField'
    name = 'blog'

    def ready(self):
        import blog.signals
```

---

## Chapter 15 - Cache and Performance

### 15.1 Cache configuration

```python
# settings.py
CACHES = {
    'default': {
        'BACKEND': 'django.core.cache.backends.redis.RedisCache',
        'LOCATION': 'redis://127.0.0.1:6379/1',
        'OPTIONS': {
            'CLIENT_CLASS': 'django_redis.client.DefaultClient',
        },
        'KEY_PREFIX': 'myblog',
        'TIMEOUT': 300,
    }
}

# Session cache
SESSION_ENGINE = 'django.contrib.sessions.backends.cache'
SESSION_CACHE_ALIAS = 'default'
```

### 15.2 View cache

```python
from django.views.decorators.cache import cache_page
from django.core.cache import cache
from django.utils.decorators import method_decorator

@cache_page(60 * 15)
def article_list(request):
    articles = Article.objects.all()
    return render(request, 'blog/list.html', {'articles': articles})

@method_decorator(cache_page(60 * 15), name='dispatch')
class ArticleListView(ListView):
    model = Article

def get_popular_articles():
    cache_key = 'popular_articles'
    articles = cache.get(cache_key)

    if articles is None:
        articles = Article.objects.filter(status='published').order_by('-views')[:10]
        cache.set(cache_key, articles, 60 * 30)

    return articles

def invalidate_articles_cache():
    cache.delete('popular_articles')
    cache.delete_many(['article_1', 'article_2'])
```

### 15.3 Template cache

```django
{% load cache %}

{% cache 500 sidebar %}
  {% for article in popular_articles %}
    <div>{{ article.title }}</div>
  {% endfor %}
{% endcache %}

{% cache 300 article_detail article.id %}
  <h1>{{ article.title }}</h1>
  <p>{{ article.content }}</p>
{% endcache %}
```

### 15.4 Query optimization

```python
from django.db.models import Prefetch, Count, Q

class ArticleListView(ListView):
    def get_queryset(self):
        return Article.objects.select_related('author', 'category') \
            .prefetch_related('tags') \
            .annotate(
                comments_count=Count('comments'),
                likes_count=Count('likes')
            ) \
            .only('title', 'created_at', 'author__username')

articles = Article.objects.prefetch_related(
    Prefetch(
        'comments',
        queryset=Comment.objects.filter(approved=True).select_related('author')
    )
)

def optimized_article_list(request):
    articles = Article.objects.select_related('author').prefetch_related('tags')
    return render(request, 'blog/list.html', {'articles': articles})
```

---

## Chapter 16 - Asynchronous Tasks with Celery

### 16.1 Installation and configuration

```bash
pip install celery
pip install redis
```

```python
# myproject/celery.py
import os
from celery import Celery

os.environ.setdefault('DJANGO_SETTINGS_MODULE', 'myproject.settings')

app = Celery('myproject')
app.config_from_object('django.conf:settings', namespace='CELERY')
app.autodiscover_tasks()

# settings.py
CELERY_BROKER_URL = 'redis://localhost:6379/0'
CELERY_RESULT_BACKEND = 'redis://localhost:6379/0'
CELERY_ACCEPT_CONTENT = ['json']
CELERY_TASK_SERIALIZER = 'json'
CELERY_RESULT_SERIALIZER = 'json'
CELERY_TIMEZONE = 'Africa/Douala'
```

### 16.2 Asynchronous tasks

```python
from celery import shared_task
from django.core.mail import send_mail
from django.contrib.auth.models import User
from .models import Article

@shared_task
def send_newsletter(article_id):
    try:
        article = Article.objects.get(id=article_id)
        users = User.objects.filter(profile__newsletter=True)

        for user in users:
            send_mail(
                subject=f'New article: {article.title}',
                message=f'Hello {user.first_name},\n\n{article.content[:200]}...',
                from_email='newsletter@myblog.com',
                recipient_list=[user.email],
                fail_silently=True,
            )

        return f'Newsletter sent to {users.count()} users'
    except Article.DoesNotExist:
        return 'Article not found'

@shared_task
def generate_sitemap():
    return 'Sitemap generated successfully'

@shared_task
def cleanup_old_sessions():
    from django.core.management import call_command
    call_command('clearsessions')
    return 'Sessions cleaned up'
```

### 16.3 Using the tasks

```python
from .tasks import send_newsletter

def publish_article(request, pk):
    article = get_object_or_404(Article, pk=pk)
    article.status = 'published'
    article.save()

    send_newsletter.delay(article.id)

    messages.success(request, "Article published! Newsletter being sent.")
    return redirect('blog:detail', pk=pk)

from celery.schedules import crontab

# settings.py
CELERY_BEAT_SCHEDULE = {
    'cleanup-sessions': {
        'task': 'blog.tasks.cleanup_old_sessions',
        'schedule': crontab(hour=2, minute=0),
    },
    'generate-sitemap': {
        'task': 'blog.tasks.generate_sitemap',
        'schedule': crontab(hour=3, minute=0, day_of_week=1),
    },
}
```

### 16.4 Launching Celery

```bash
# Worker
celery -A myproject worker --loglevel=info

# Scheduler
celery -A myproject beat --loglevel=info

# Monitoring
pip install flower
celery -A myproject flower
# http://localhost:5555
```

---

## Chapter 17 - Advanced Security

### 17.1 Protection against attacks

```python
# settings.py production
SECURE_BROWSER_XSS_FILTER = True
SECURE_CONTENT_TYPE_NOSNIFF = True
SECURE_HSTS_SECONDS = 31536000
SECURE_HSTS_INCLUDE_SUBDOMAINS = True
SECURE_HSTS_PRELOAD = True
X_FRAME_OPTIONS = 'DENY'
SECURE_SSL_REDIRECT = True

CSRF_COOKIE_SECURE = True
CSRF_COOKIE_HTTPONLY = True
SESSION_COOKIE_SECURE = True
SESSION_COOKIE_HTTPONLY = True

INSTALLED_APPS = [
    # ...
    'django_ratelimit',
]
```

### 17.2 Rate limiting

```python
from django_ratelimit.decorators import ratelimit
from django.contrib.auth.decorators import login_required

@ratelimit(key='ip', rate='5/m', method='POST')
def contact_view(request):
    if request.method == 'POST':
        pass
    return render(request, 'contact.html')

@ratelimit(key='user', rate='10/h')
@login_required
def api_endpoint(request):
    return JsonResponse({'data': 'some data'})

from django_ratelimit.exceptions import Ratelimited
from django.http import HttpResponseTooManyRequests

def ratelimited_error(request, exception):
    return HttpResponseTooManyRequests('Too many requests. Please try again later.')
```

### 17.3 Validation and sanitization

```python
import bleach
from django.core.exceptions import ValidationError
import re

def clean_html_content(value):
    allowed_tags = ['p', 'b', 'i', 'u', 'em', 'strong', 'a']
    allowed_attributes = {'a': ['href']}

    cleaned = bleach.clean(
        value,
        tags=allowed_tags,
        attributes=allowed_attributes,
        strip=True,
    )
    return cleaned

def validate_secure_filename(value):
    if not re.match(r'^[a-zA-Z0-9._-]+$', value):
        raise ValidationError('Invalid file name')
    return value
```

#### Best practices - Project structure

```text
myproject/
  myproject/
    settings/
      __init__.py
      base.py
      development.py
      production.py
  apps/
    blog/
    accounts/
    api/
  static/
  media/
  templates/
  requirements/
    base.txt
    development.txt
    production.txt
```

### 17.4 Query optimization

```python
# Avoid N+1
articles = Article.objects.select_related('author', 'category').all()
articles = Article.objects.prefetch_related('tags').all()

# Limit the fields
articles = Article.objects.only('title', 'created_at')

# Annotations
from django.db.models import Count
articles = Article.objects.annotate(comments_count=Count('comments'))
```

### 17.5 Cache and performance

```python
from django.core.cache import cache
from django.views.decorators.cache import cache_page

@cache_page(60 * 15)
def article_list(request):
    return render(request, 'blog/list.html')

def get_popular_articles():
    articles = cache.get('popular_articles')
    if articles is None:
        articles = Article.objects.order_by('-views')[:10]
        cache.set('popular_articles', articles, 60 * 30)
    return articles
```

### 17.6 Security

```python
# settings.py
SECURE_BROWSER_XSS_FILTER = True
SECURE_CONTENT_TYPE_NOSNIFF = True
SECURE_HSTS_SECONDS = 31536000

# Input validation
from django.core.exceptions import ValidationError

def clean_phone_number(value):
    import re
    if not re.match(r'^\+?[\d\s\-()]+$', value):
        raise ValidationError('Invalid number')
    return value
```

---

## Chapter 18 - Revision Sheet

### 18.1 Essential commands

Essential Django commands:

- django-admin startproject: new project
- python manage.py startapp: new application
- python manage.py makemigrations: create migrations
- python manage.py migrate: apply migrations
- python manage.py runserver: start the server
- python manage.py shell: Django console
- python manage.py createsuperuser: admin
- python manage.py test: tests

### 18.2 Development workflow

1. Create the project and applications
2. Define models and migrations
3. Configure the admin
4. Create views and templates
5. Configure URLs and test
6. Add authentication if needed
7. Create forms
8. Write unit tests
9. Optimize and secure
10. Deploy to production

### 18.3 Django patterns

Fundamental principles:

- DRY: Don't Repeat Yourself
- MTV: Model-Template-View
- Convention over configuration
- Fat models, thin views
- Explicit is better than implicit

### 18.4 Resources to go further

- Official documentation: https://docs.djangoproject.com/
- Django REST Framework: modern APIs
- Django Channels: WebSockets and real time
- Celery: asynchronous tasks
- Django CMS: content management

### 18.5 Project checklist

- Virtual environment
- Settings configured
- Models with migrations
- Admin interface
- Views and URLs
- Templates with inheritance
- Validated forms
- Authentication
- Static/media files
- Unit tests
- Security applied
- Ready for production

---

## Chapter 19 - Conclusion

### 19.1 Recap

Congratulations! You now have a solid foundation in Django. This guide has taken you through:

- The fundamentals: installation, configuration, structure
- Models: data management with the ORM
- Views: business logic and request handling
- Templates: dynamic user interface
- Forms: interaction and validation
- Authentication: user management
- Deployment: going to production

### 19.2 Next steps

To keep progressing:

1. Practice: build your own projects
2. Explore: Django REST Framework, Channels
3. Optimize: performance, cache, security
4. Contribute: open source, community

Final message:

Django is a powerful tool that grows with your needs. Start simple, then add complexity gradually. The official documentation and the community are your best allies.

"Every expert was once a beginner. Every pro was once an amateur. Every icon was once an unknown." - Robin Sharma

Happy developing with Django!
