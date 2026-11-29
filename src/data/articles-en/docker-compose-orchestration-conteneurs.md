**Complete Technical Guide**

"Container orchestration simplifies the deployment of complex applications"

"Every expert was once a beginner. Code a line, learn one thing, and repeat - that is how developers are born."

June 2, 2025

## Table of contents

- Introduction
  - 1.1 Why Docker Compose?
  - 1.1.1 The evolution of software architectures
  - 1.1.2 The challenges before Docker Compose
  - 1.1.3 The Docker Compose revolution
  - 1.2 Why master Docker Compose today?
  - 1.2.1 An essential skill
  - 1.2.2 Concrete day-to-day benefits
  - 1.3 What you will learn
- Docker Compose Architecture
  - 2.1 Relationship with Docker
  - 2.1.1 Docker: the foundations
  - 2.1.2 Detailed Docker Compose workflow
  - 2.2 Internal architecture
  - 2.2.1 Main components
  - 2.2.2 Life cycle of a project
  - 2.3 Comparison: Docker vs Docker Compose
- Structure of the docker-compose.yml file
  - 3.1 YAML syntax
  - 3.1.1 Basic structure
  - 3.1.2 Supported versions
  - 3.2 Services section
  - 3.2.1 Essential properties
  - 3.2.2 Advanced properties
  - 3.3 Networks section
  - 3.3.1 Default network
  - 3.3.2 Custom networks
  - 3.3.3 Advanced network configuration
  - 3.4 Volumes section
  - 3.4.1 Types of volumes
- Docker Compose Commands
  - 4.1 Life cycle commands
  - 4.1.1 docker-compose up
  - 4.1.2 docker-compose down
  - 4.1.3 Managing services individually
  - 4.2 Information commands
  - 4.2.1 docker-compose ps
  - 4.2.2 docker-compose logs
  - 4.2.3 docker-compose top
  - 4.3 Execution commands
  - 4.3.1 docker-compose exec
  - 4.3.2 docker-compose run
  - 4.4 Configuration commands
  - 4.4.1 docker-compose config
  - 4.4.2 docker-compose build
  - 4.4.3 docker-compose pull
- Installation and Configuration
  - 5.1 Installation on Ubuntu
  - 5.1.1 Prerequisites
  - 5.1.2 Installing Docker
  - 5.1.3 Installing Docker Compose
  - 5.2 Installation on Windows
  - 5.2.1 Docker Desktop
  - 5.3 Post-installation configuration
- Practical Exercises
  - 6.1 Exercise 1: Hello World
  - 6.2 Exercise 2: Web server
  - 6.3 Exercise 3: Multi-service application
- Network Management
  - 7.1 Default networks
  - 7.2 Custom networks
  - 7.2.1 Multi-tier isolation
  - 7.2.2 Advanced configuration
  - 7.3 External networks
- Volume Management
  - 8.1 Types of volumes
  - 8.1.1 Named volumes
  - 8.1.2 Bind mounts
  - 8.1.3 Temporary volumes (tmpfs)
  - 8.2 Advanced volume configuration
  - 8.2.1 Custom drivers
  - 8.2.2 External volumes
- Environment Variables
  - 9.1 Ways to define them
  - 9.1.1 Direct variables
  - 9.1.2 Variables from the host
  - 9.1.3 The .env file
  - 9.2 env files
- Management Tools
  - 10.1 Docker Desktop
  - 10.2 Portainer
  - 10.3 Command-line tools
  - 10.3.1 Lazydocker
  - 10.3.2 Docker Compose V2
- Advanced Use Cases
  - 11.1 Multiple environments
  - 11.1.1 Overlay files
  - 11.2 Profiles
  - 11.3 A complete application
- Best Practices
  - 12.1 Security
  - 12.1.1 Basic principles
  - 12.1.2 Secure configuration
  - 12.2 Performance
  - 12.2.1 Image optimization
  - 12.2.2 Resource limits
  - 12.3 Maintenance
  - 12.3.1 Health checks
  - 12.3.2 Logging
- Debugging and Troubleshooting
  - 13.1 Common problems
  - 13.1.1 Port already in use
  - 13.1.2 Services that do not communicate
  - 13.1.3 Volumes that do not persist
  - 13.2 Diagnostic commands
- Complete Examples
  - 14.1 LAMP stack
  - 14.2 MEAN stack
- Conclusion
  - 15.1 Recap
  - 15.2 Final advice

---

## Chapter 1 - Introduction

### 1.1 Why Docker Compose?

#### 1.1.1 The evolution of software architectures

In the modern technology landscape, applications have become more and more complex. The days of simple monolithic applications are over! Today we build distributed systems made of multiple interconnected services: databases, APIs, user interfaces, caches, message queues, and much more.

This evolution toward microservices and distributed architectures has brought many advantages:

- Scalability: each component can be sized independently
- Maintainability: teams specialized in specific services
- Resilience: the failure of one service does not affect the whole
- Technology: freedom to choose the best tool for each task

But this architectural complexity has also introduced new challenges, particularly for development and deployment.

#### 1.1.2 The challenges before Docker Compose

Before Docker Compose arrived, managing a multi-service application was an obstacle course:

The local environment nightmare:

- Manual installation of each dependency (PostgreSQL, Redis, Elasticsearch...)
- Managing version conflicts between projects
- Complex configuration of communication between services
- "It works on my machine" but not elsewhere

Typical example of a modern web application:

```bash
# Tedious manual start of a full stack
sudo service postgresql start
sudo service redis-server start
sudo service elasticsearch start
cd frontend && npm start &
cd backend && python manage.py runserver &
cd worker && celery worker -A myapp &
# ... and so on
```

This approach was not only time-consuming, but also a source of errors and inconsistencies between development, test and production environments.

#### 1.1.3 The Docker Compose revolution

Docker Compose revolutionized this approach by introducing the concept of Infrastructure as Code for multi-container applications. With a simple YAML file, we can:

- Declare the complete architecture of our application
- Orchestrate the start and stop of all the services
- Reproduce exactly the same environment everywhere
- Simplify the development and deployment process

Magic transformation:

```bash
# Before: 15 minutes of manual configuration
# After: a single command
docker-compose up
```

### 1.2 Why master Docker Compose today?

#### 1.2.1 An essential skill

In today's job market, Docker Compose has become a fundamental skill for:

Developers:

- Reproducible development environments
- Easier integration tests
- Simplified team collaboration
- Getting up to speed on orchestration

DevOps and system administrators:

- Automated deployments
- Managing complex infrastructures
- Monitoring and supervision
- A gateway to Kubernetes

Architects and CTOs:

- Designing modern architectures
- Containerization strategies
- Infrastructure cost optimization
- Faster time-to-market

#### 1.2.2 Concrete day-to-day benefits

Phenomenal time savings:

- No need to install dependencies manually
- Onboarding new developers in minutes
- Switching projects without polluting the environment

Increased reliability:

- Identical environments everywhere
- No more "it works on my machine"
- Reproducible and reliable tests

Scalability:

- Easy addition of new services
- Risk-free experimentation
- Migration to more advanced solutions (Kubernetes)

### 1.3 What you will learn

This guide will accompany you toward a complete mastery of Docker Compose, from the basics to advanced techniques:

Fundamentals: architecture, key concepts, first steps

Practice: YAML configuration, essential commands, exercises

Advanced: multiple environments, complex networks, security

Production: best practices, monitoring, troubleshooting

At the end of this path, you will be able to design, deploy and maintain modern applications with Docker Compose, a valuable skill in today's technology ecosystem.

---

## Chapter 2 - Docker Compose Architecture

### 2.1 Relationship with Docker

#### 2.1.1 Docker: the foundations

Docker Compose relies entirely on the Docker Engine. It does not replace Docker, but orchestrates it intelligently. To understand this relationship, imagine Docker as a talented chef, and Docker Compose as the executive chef who coordinates the whole kitchen team.

Hierarchy and responsibilities:

YOUR APPLICATIONS -> Docker Compose -> Docker Engine -> Operating System

- Applications: WordPress, e-commerce, REST API, web applications
- Docker Compose: multi-container orchestration, dependency management
- Docker Engine: container management, images, volumes, networks
- Operating system: Linux, Windows, macOS, hardware resources

#### 2.1.2 Detailed Docker Compose workflow

The internal process of Docker Compose follows a precise and optimized workflow:

```
docker-compose.yml -> YAML parser -> Translator -> Docker API -> Containers
                   Declarative configuration
                   Syntax validation
                   Schema verification
                   Conversion into Docker commands
                   Execution of the commands
                   Running services
```

Details of the process:

1. Reading and validation (YAML parser)
   - Checking the YAML syntax
   - Validating the Compose schema version
   - Detecting circular references
   - Checking that the Dockerfiles exist

2. Dependency resolution (translator)
   - Analyzing depends_on to determine the order
   - Automatically creating the necessary networks
   - Configuring shared volumes
   - Resolving environment variables

3. Orchestration (Docker API)
   - Downloading missing images
   - Creating the containers in the optimal order
   - Configuring network links
   - Monitoring the state of the services

### 2.2 Internal architecture

#### 2.2.1 Main components

Docker Compose is made of three fundamental elements:

1. Services: definition of the containers
2. Networks: communication between containers
3. Volumes: storage and data persistence

#### 2.2.2 Life cycle of a project

1. Definition: creating the docker-compose.yml file
2. Validation: parsing and checking the syntax
3. Creation: generating the Docker resources
4. Start: launching the containers in order
5. Monitoring: supervising the state of the services
6. Stop: clean removal of the resources

### 2.3 Comparison: Docker vs Docker Compose

| Aspect | Docker | Docker Compose |
|--------|--------|-----------------|
| Scope | Single container | Multi-container |
| Configuration | Command line | YAML file |
| Networks | Manual | Automatic |
| Volumes | Individual management | Global orchestration |
| Dependencies | None | Automatic management |
| Reproducibility | Limited | Complete |

---

## Chapter 3 - Structure of the docker-compose.yml file

### 3.1 YAML syntax

#### 3.1.1 Basic structure

```yaml
version: '3.8'

services:
  service_name:
    property: value

volumes:
  volume_name:

networks:
  network_name:
```

#### 3.1.2 Supported versions

| Version | Docker Engine | Key features |
|---------|---------------|----------------------|
| 3.8 | 19.03.0+ | Profiles, init, resource limits |
| 3.7 | 18.06.0+ | External secrets |
| 3.6 | 18.02.0+ | External configs |
| 3.5 | 17.12.0+ | Secrets and configs |

Information: always use version 3.8 to benefit from the latest features.

### 3.2 Services section

#### 3.2.1 Essential properties

**image** - Specifies the Docker image to use

```yaml
services:
  web:
    image: nginx:alpine
  database:
    image: postgres:13
  cache:
    image: redis:latest
```

**build** - Building a custom image

```yaml
services:
  app:
    build: .
  custom:
    build:
      context: ./app
      dockerfile: Dockerfile.dev
```

**ports** - Exposing ports

```yaml
services:
  web:
    ports:
      - "80:80"  # host:container
      - "8080:80"  # different port
      - "3306"  # random port on the host
```

**volumes** - Mounting storage

```yaml
services:
  db:
    volumes:
      - db_data:/var/lib/mysql  # named volume
      - ./config:/etc/mysql/conf.d:ro  # bind mount
      - /tmp  # anonymous volume
```

**environment** - Environment variables

```yaml
services:
  app:
    environment:
      - NODE_ENV=production
      - DEBUG=false
```

**depends_on** - Dependencies between services

```yaml
services:
  web:
    depends_on:
      - db
      - redis
  db:
    image: postgres:13
```

**restart** - Restart policy

```yaml
services:
  app:
    restart: no  # Never (default)
    # OR
    restart: always  # Always
    # OR
    restart: on-failure  # On error
    # OR
    restart: unless-stopped  # Unless stopped manually
```

#### 3.2.2 Advanced properties

**networks** - Custom networks

```yaml
services:
  web:
    networks:
      - frontend
      - backend
```

**healthcheck** - Health check

```yaml
services:
  web:
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost"]
      interval: 30s
      timeout: 10s
      retries: 3
```

**deploy** - Deployment configuration

```yaml
services:
  web:
    deploy:
      resources:
        limits:
          cpus: '0.5'
          memory: 512M
```

### 3.3 Networks section

#### 3.3.1 Default network

Docker Compose automatically creates a bridge network named <project>_default.

```yaml
version: '3.8'
services:
  web:
    image: nginx
  db:
    image: postgres:13
# Network: myproject_default
```

#### 3.3.2 Custom networks

```yaml
version: '3.8'

services:
  web:
    networks:
      - frontend
  api:
    networks:
      - frontend
      - backend
  db:
    networks:
      - backend

networks:
  frontend:
    driver: bridge
  backend:
    driver: bridge
    internal: true  # No internet access
```

#### 3.3.3 Advanced network configuration

```yaml
networks:
  custom:
    driver: bridge
    ipam:
      config:
        - subnet: 172.20.0.0/16
    driver_opts:
      com.docker.network.bridge.name: br-custom
```

### 3.4 Volumes section

#### 3.4.1 Types of volumes

Named volumes: managed by Docker

```yaml
services:
  db:
    volumes:
      - db_data:/var/lib/postgresql/data

volumes:
  db_data:
    driver: local
```

Bind mounts: direct link with the host

```yaml
services:
  web:
    volumes:
      - ./html:/usr/share/nginx/html:ro
      - ./logs:/var/log/nginx:rw
```

External volumes: already existing

```yaml
volumes:
  existing_volume:
    external: true
    name: my-volume
```

---

## Chapter 4 - Docker Compose Commands

### 4.1 Life cycle commands

#### 4.1.1 docker-compose up

Starts the services defined in the compose file.

```bash
docker-compose up  # All services, foreground
docker-compose up -d  # All services, background
docker-compose up web db  # Specific services
docker-compose up --scale web=3  # 3 instances of the web service
```

#### 4.1.2 docker-compose down

Stops and removes the containers and networks created by up.

```bash
docker-compose down  # Standard stop
docker-compose down -v  # + remove volumes
docker-compose down --rmi all  # + remove images
```

#### 4.1.3 Managing services individually

```bash
docker-compose start [service]  # Start existing services
docker-compose stop [service]  # Stop services
docker-compose restart [service]  # Restart services
docker-compose pause [service]  # Pause
docker-compose unpause [service]  # Resume
```

### 4.2 Information commands

#### 4.2.1 docker-compose ps

```bash
docker-compose ps  # All services
docker-compose ps web  # Specific service
docker-compose ps --services  # Service names only
```

#### 4.2.2 docker-compose logs

```bash
docker-compose logs  # All logs
docker-compose logs -f web  # Real-time logs of the web service
docker-compose logs --tail 50 db  # Last 50 lines of db
```

#### 4.2.3 docker-compose top

```bash
docker-compose top  # All services
docker-compose top web  # Specific service
```

### 4.3 Execution commands

#### 4.3.1 docker-compose exec

Runs a command in a running container.

```bash
docker-compose exec web bash  # Interactive shell
docker-compose exec db psql -U user  # PostgreSQL client
docker-compose exec web ls -la  # Simple command
```

#### 4.3.2 docker-compose run

Runs a command in a new container.

```bash
docker-compose run web echo "test"  # One-off command
docker-compose run --rm web bash  # Temporary shell
docker-compose run --no-deps web cmd  # Without starting dependencies
```

### 4.4 Configuration commands

#### 4.4.1 docker-compose config

Validates and displays the Compose configuration.

```bash
docker-compose config  # Full configuration
docker-compose config --services  # List of services
docker-compose config --volumes  # List of volumes
```

#### 4.4.2 docker-compose build

Builds the images defined with build.

```bash
docker-compose build  # All images
docker-compose build web  # Specific image
docker-compose build --no-cache  # Without cache
```

#### 4.4.3 docker-compose pull

Downloads the images from a registry.

```bash
docker-compose pull  # All images
docker-compose pull web db  # Specific images
```

---

## Chapter 5 - Installation and Configuration

### 5.1 Installation on Ubuntu

#### 5.1.1 Prerequisites

```bash
lsb_release -a  # Ubuntu version
uname -r  # Kernel version (3.10+ required)
```

#### 5.1.2 Installing Docker

```bash
# Update
sudo apt update

# Dependencies
sudo apt install -y apt-transport-https ca-certificates curl gnupg

# GPG key
curl -fsSL https://download.docker.com/linux/ubuntu/gpg | \
sudo gpg --dearmor -o /usr/share/keyrings/docker-archive-keyring.gpg

# Repository
echo "deb [signed-by=/usr/share/keyrings/docker-archive-keyring.gpg] \
https://download.docker.com/linux/ubuntu $(lsb_release -cs) stable" | \
sudo tee /etc/apt/sources.list.d/docker.list

# Installation
sudo apt update && sudo apt install -y docker-ce

# User configuration
sudo usermod -aG docker $USER
newgrp docker
```

#### 5.1.3 Installing Docker Compose

```bash
sudo curl -L "https://github.com/docker/compose/releases/latest/download/docker-compose-$(uname -s)-$(uname -m)" \
-o /usr/local/bin/docker-compose
sudo chmod +x /usr/local/bin/docker-compose

# Verification
docker-compose --version
```

### 5.2 Installation on Windows

#### 5.2.1 Docker Desktop

1. Download from https://docker.com
2. Run the installer
3. Restart the system
4. Configure WSL2 (recommended)

WSL2 configuration:

```powershell
# PowerShell as Administrator
wsl --install
wsl --set-default-version 2
```

### 5.3 Post-installation configuration

```bash
# Recommended environment variables
export COMPOSE_HTTP_TIMEOUT=300
export DOCKER_CLIENT_TIMEOUT=300

# Add to the shell profile
echo 'export COMPOSE_HTTP_TIMEOUT=300' >> ~/.bashrc
```

---

## Chapter 6 - Practical Exercises

### 6.1 Exercise 1: Hello World

Goal: first contact with Docker Compose

```bash
mkdir hello-compose && cd hello-compose
```

docker-compose.yml:

```yaml
version: '3.8'
services:
  hello:
    image: hello-world
```

Run:

```bash
docker-compose up
docker-compose down
```

### 6.2 Exercise 2: Web server

Goal: a web server with custom content

Structure:

```bash
mkdir web-demo && cd web-demo
mkdir html
```

html/index.html:

```html
<!DOCTYPE html>
<html>
<head><title>Docker Compose</title></head>
<body>
<h1>Docker Compose Web Server</h1>
<p>Works perfectly!</p>
</body>
</html>
```

docker-compose.yml:

```yaml
version: '3.8'
services:
  web:
    image: nginx:alpine
    ports:
      - "8080:80"
    volumes:
      - ./html:/usr/share/nginx/html:ro
```

Test:

```bash
docker-compose up -d
curl http://localhost:8080
docker-compose down
```

### 6.3 Exercise 3: Multi-service application

Goal: web + database + communication

docker-compose.yml:

```yaml
version: '3.8'

services:
  web:
    image: nginx:alpine
    ports:
      - "8080:80"
    depends_on:
      - db

  db:
    image: postgres:13-alpine
    environment:
      POSTGRES_PASSWORD: secret
      POSTGRES_DB: myapp
    volumes:
      - db_data:/var/lib/postgresql/data

volumes:
  db_data:
```

Tests:

```bash
docker-compose up -d
docker-compose ps
docker-compose exec db psql -U postgres -d myapp
docker-compose exec web ping db
docker-compose down -v
```

---

## Chapter 7 - Network Management

### 7.1 Default networks

Docker Compose automatically creates a bridge network for each project.

Network name: <folder_name>_default

```yaml
version: '3.8'
services:
  web:
    image: nginx
  api:
    image: node:alpine
  db:
    image: postgres:13
```

Automatic communication:
- web can reach api through http://api:port
- api can reach db through postgresql://db:5432

### 7.2 Custom networks

#### 7.2.1 Multi-tier isolation

```yaml
version: '3.8'

services:
  frontend:
    image: nginx
    networks:
      - public
    ports:
      - "80:80"

  api:
    image: node:alpine
    networks:
      - public
      - private

  database:
    image: postgres:13
    networks:
      - private

networks:
  public:
    driver: bridge
  private:
    driver: bridge
    internal: true  # No internet access
```

#### 7.2.2 Advanced configuration

```yaml
networks:
  custom_net:
    driver: bridge
    ipam:
      config:
        - subnet: 172.20.0.0/16
          gateway: 172.20.0.1
    driver_opts:
      com.docker.network.bridge.name: br-custom
```

### 7.3 External networks

```bash
# Create an external network
docker network create shared-network
```

```yaml
version: '3.8'
services:
  app:
    image: nginx
    networks:
      - shared

networks:
  shared:
    external: true
    name: shared-network
```

---

## Chapter 8 - Volume Management

### 8.1 Types of volumes

#### 8.1.1 Named volumes

Entirely managed by Docker.

```yaml
version: '3.8'

services:
  database:
    image: postgres:13
    volumes:
      - db_data:/var/lib/postgresql/data

volumes:
  db_data:
    driver: local
```

Advantages:
- Automatic management by Docker
- Persistence after the containers are removed
- Portability between systems
- Easier backup

#### 8.1.2 Bind mounts

Direct link with the host system.

```yaml
services:
  web:
    image: nginx
    volumes:
      - ./html:/usr/share/nginx/html:ro  # Read-only
      - ./logs:/var/log/nginx:rw  # Read-write
```

Mount options:
- :ro - Read-only
- :rw - Read-write (default)
- :z - SELinux shared
- :Z - SELinux private

#### 8.1.3 Temporary volumes (tmpfs)

Storage in RAM.

```yaml
services:
  app:
    image: node:alpine
    tmpfs:
      - /tmp:size=100M
      - /var/cache:uid=1000
```

### 8.2 Advanced volume configuration

#### 8.2.1 Custom drivers

```yaml
volumes:
  nfs_storage:
    driver: local
    driver_opts:
      type: nfs
      o: addr=192.168.1.100,rw
      device: ":/path/to/share"
```

#### 8.2.2 External volumes

```yaml
volumes:
  existing_volume:
    external: true
    name: my-existing-volume
```

---

## Chapter 9 - Environment Variables

### 9.1 Ways to define them

#### 9.1.1 Direct variables

```yaml
services:
  app:
    image: node:alpine
    environment:
      - NODE_ENV=production
      - PORT=3000
```

#### 9.1.2 Variables from the host

```yaml
services:
  app:
    environment:
      - NODE_ENV=${NODE_ENV:-development}  # Default value
      - DB_PASSWORD=${DB_PASSWORD}  # Required variable
```

#### 9.1.3 The .env file

Create a .env file in the same folder:

```
NODE_ENV=production
DB_PASSWORD=secret123
API_KEY=abc123
```

```yaml
services:
  app:
    environment:
      - NODE_ENV=${NODE_ENV}
      - DB_PASSWORD=${DB_PASSWORD}
```

### 9.2 env files

```yaml
services:
  app:
    env_file:
      - ./config/common.env
      - ./config/app.env
```

Variable priority (from highest to lowest):
1. Variables in environment
2. Host shell variables
3. Variables in env_file
4. Variables in .env

---

## Chapter 10 - Management Tools

### 10.1 Docker Desktop

The official graphical interface for Windows and macOS.

Main features:
- Overview of the containers
- Management of images and volumes
- Real-time logs
- Built-in terminal
- Extensions (Portainer, etc.)

### 10.2 Portainer

A web interface to manage Docker.

Quick installation:

```yaml
version: '3.8'
services:
  portainer:
    image: portainer/portainer-ce:latest
    ports:
      - "9000:9000"
    volumes:
      - /var/run/docker.sock:/var/run/docker.sock
      - portainer_data:/data

volumes:
  portainer_data:
```

### 10.3 Command-line tools

#### 10.3.1 Lazydocker

An interactive TUI for Docker.

Installing Lazydocker:

```bash
curl https://raw.githubusercontent.com/jesseduffield/lazydocker/master/scripts/install_update_linux.sh | bash

# Usage
lazydocker
```

#### 10.3.2 Docker Compose V2

The new version built into the Docker CLI.

```bash
# Installation (included with Docker Desktop)
sudo apt install docker-compose-plugin

# Usage
docker compose up  # Without a hyphen
docker compose down
```

---

## Chapter 11 - Advanced Use Cases

### 11.1 Multiple environments

#### 11.1.1 Overlay files

Structure:

```text
project/
| - docker-compose.yml  # Base configuration
| - docker-compose.dev.yml  # Development override
| - docker-compose.prod.yml  # Production override
| - .env
```

docker-compose.yml (base):

```yaml
version: '3.8'
services:
  web:
    image: nginx:alpine
    volumes:
      - ./html:/usr/share/nginx/html
  db:
    image: postgres:13
    environment:
      POSTGRES_PASSWORD: ${DB_PASSWORD}
```

docker-compose.dev.yml:

```yaml
version: '3.8'
services:
  web:
    ports:
      - "8080:80"
  db:
    ports:
      - "5432:5432"  # Expose for debugging
```

docker-compose.prod.yml:

```yaml
version: '3.8'
services:
  web:
    ports:
      - "80:80"
  deploy:
    resources:
      limits:
        memory: 512M
```

Usage:

```bash
# Development
docker-compose -f docker-compose.yml -f docker-compose.dev.yml up

# Production
docker-compose -f docker-compose.yml -f docker-compose.prod.yml up -d
```

### 11.2 Profiles

Conditional control of services (Docker Compose 1.28+).

```yaml
version: '3.8'

services:
  web:
    image: nginx
    # Starts by default

  api:
    image: node:alpine
    profiles: ["api"]

  debug:
    image: alpine
    profiles: ["debug"]
    command: sleep infinity

  monitoring:
    image: prometheus
    profiles: ["monitoring", "full"]
```

Usage:

```bash
docker-compose up  # Only web
docker-compose --profile api up  # web + api
docker-compose --profile full up  # web + api + monitoring
```

### 11.3 A complete application

Multi-service architecture:
- Nginx (reverse proxy)
- Frontend (React/Vue)
- API (Node.js/Python)
- Database (PostgreSQL)
- Cache (Redis)

Project structure:

```text
webapp/
| - docker-compose.yml
| - nginx/
| | - nginx.conf
| - frontend/
| | - Dockerfile
| - api/
| | - Dockerfile
| - .env
```

Complete docker-compose.yml:

```yaml
version: '3.8'

services:
  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf:ro
    depends_on:
      - frontend
      - api

  frontend:
    build: ./frontend
    volumes:
      - frontend_dist:/app/dist

  api:
    build: ./api
    environment:
      - DB_HOST=postgres
      - REDIS_URL=redis://redis:6379
    depends_on:
      - postgres
      - redis

  postgres:
    image: postgres:13-alpine
    environment:
      POSTGRES_DB: ${DB_NAME}
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    volumes:
      - redis_data:/data

volumes:
  postgres_data:
  redis_data:
  frontend_dist:

networks:
  default:
    driver: bridge
```

---

## Chapter 12 - Best Practices

### 12.1 Security

#### 12.1.1 Basic principles

- Use non-root users in the containers
- Isolate the services with private networks
- Limit the exposure of ports
- Use secrets for sensitive data
- Update the base images regularly

#### 12.1.2 Secure configuration

```yaml
services:
  app:
    image: node:alpine
    user: "1001:1001"  # Non-root user
    read_only: true  # Read-only file system
    tmpfs:
      - /tmp:noexec,nosuid  # Secure tmpfs
    cap_drop:
      - ALL  # Drop all capabilities
    security_opt:
      - no-new-privileges:true  # No new privileges
```

### 12.2 Performance

#### 12.2.1 Image optimization

```dockerfile
# Optimized Dockerfile (multi-stage build)
FROM node:16-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production

FROM node:16-alpine AS runtime
COPY --from=builder /app/node_modules ./node_modules
COPY . .
CMD ["npm", "start"]
```

#### 12.2.2 Resource limits

```yaml
services:
  app:
    deploy:
      resources:
        limits:
          cpus: '0.5'
          memory: 512M
        reservations:
          cpus: '0.25'
          memory: 256M
```

### 12.3 Maintenance

#### 12.3.1 Health checks

```yaml
services:
  web:
    healthcheck:
      test: ["CMD", "curl", "-f", "http://localhost/health"]
      interval: 30s
      timeout: 10s
      retries: 3
      start_period: 40s
```

#### 12.3.2 Logging

```yaml
services:
  app:
    logging:
      driver: "json-file"
      options:
        max-size: "10m"
        max-file: "3"
```

---

## Chapter 13 - Debugging and Troubleshooting

### 13.1 Common problems

#### 13.1.1 Port already in use

Error: Port 8080 is already in use

Solutions:

```bash
# Identify the process
sudo lsof -i :8080
sudo netstat -tulpn | grep :8080

# Change the port in docker-compose.yml
ports:
  - "8081:80"  # Use a different port
```

#### 13.1.2 Services that do not communicate

Diagnosis:

```bash
# Check the networks
docker network ls
docker network inspect <project>_default

# Test connectivity
docker-compose exec web ping api
docker-compose exec web nslookup api
```

#### 13.1.3 Volumes that do not persist

Checks:

```bash
# List the volumes
docker volume ls

# Inspect a volume
docker volume inspect <project>_<volume_name>

# Check the permissions
docker-compose exec service ls -la /path/to/volume
```

### 13.2 Diagnostic commands

```bash
# General state
docker-compose ps
docker-compose top

# Detailed logs
docker-compose logs -f
docker-compose logs --tail 100 service_name

# Configuration
docker-compose config
docker-compose config --services

# System resources
docker stats
docker system df
```

---

## Chapter 14 - Complete Examples

### 14.1 LAMP stack

```yaml
version: '3.8'

services:
  apache:
    image: php:8.1-apache
    ports:
      - "80:80"
    volumes:
      - ./src:/var/www/html
    depends_on:
      - mysql

  mysql:
    image: mysql:8.0
    environment:
      MYSQL_ROOT_PASSWORD: rootpass
      MYSQL_DATABASE: webapp
      MYSQL_USER: user
      MYSQL_PASSWORD: password
    volumes:
      - mysql_data:/var/lib/mysql

  phpmyadmin:
    image: phpmyadmin:latest
    ports:
      - "8080:80"
    environment:
      PMA_HOST: mysql
      PMA_USER: root
      PMA_PASSWORD: rootpass

volumes:
  mysql_data:
```

### 14.2 MEAN stack

```yaml
version: '3.8'

services:
  frontend:
    build: ./frontend
    ports:
      - "4200:4200"
    volumes:
      - ./frontend:/app
      - /app/node_modules

  backend:
    build: ./backend
    ports:
      - "3000:3000"
    environment:
      - MONGO_URL=mongodb://mongo:27017/meanapp
    depends_on:
      - mongo
    volumes:
      - ./backend:/app
      - /app/node_modules

  mongo:
    image: mongo:5.0
    ports:
      - "27017:27017"
    volumes:
      - mongo_data:/data/db

volumes:
  mongo_data:
```

---

## Chapter 15 - Conclusion

### 15.1 Recap

This complete guide covered all the essential aspects of Docker Compose. Docker Compose drastically simplifies the management of multi-container applications with a clear syntax and well-defined concepts.

Key points covered:

- Docker Compose architecture and workflow
- Complete YAML configuration and practical examples
- Essential commands for the life cycle
- Advanced management of networks and volumes
- Environment variables and multiple environments
- Management and monitoring tools
- Security and performance best practices
- Troubleshooting and problem solving
- Complete examples of modern applications

### 15.2 Final advice

To get started well:

- Start simple with a single service
- Experiment with the proposed exercises
- Use the examples as a base for your projects
- Increase complexity gradually

To go further:

- Explore Docker Swarm for cluster orchestration
- Discover Kubernetes for more advanced needs
- Integrate Docker Compose into your CI/CD pipelines
- Contribute to the open source community

Docker Compose is a solid foundation for approaching container orchestration. Mastering it is a valuable asset for any developer working with modern architectures.

Happy containerizing!
