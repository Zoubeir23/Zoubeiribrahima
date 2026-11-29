## Start from constraints, not from fashions

The best framework is the one you master well enough to ship fast and fix without panic. For a SaaS that is just starting, iteration speed matters more than theoretical performance.

## The five criteria

### 2.1 Team mastery

A known stack cuts delivery time in half compared with a fashionable stack learned along the way.

### 2.2 Ecosystem

Authentication, payments, emails, background tasks: the more of them come from proven libraries, the less you reinvent.

### 2.3 Hiring and maintenance

You may have to hand the project over to someone else. A widespread technology makes the handover easier.

### 2.4 Hosting cost

A monolith on a single server costs a fraction of an architecture of ten services.

### 2.5 Security by default

CSRF protection, session management, input validation: choose a framework that already provides them.

## A pragmatic combination

```
Backend  : Django + Django REST Framework
Frontend : React + TypeScript
Database : PostgreSQL
Tasks    : Celery + Redis
Mobile   : Flutter or React Native, later
```

This choice covers administration, the API, the web and mobile without multiplying languages. Start with a monolith, and split only when a part justifies it.

## Key takeaways

- Mastery first, novelty later.
- A well-organized monolith is enough for a long time.
- Keep the API clean so you can add mobile without redoing everything.
