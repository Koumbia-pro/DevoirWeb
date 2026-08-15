# 🎓 DevoirWeb — Plateforme de Gestion de Datasets et Modèles ML

> **Master Intelligence Artificielle — Développement Full-Stack**  
> Devoir pratique : Spring Boot & Angular (PrimeNG 17)

Application web **full-stack** permettant à un laboratoire de recherche de cataloguer ses **datasets**, ses **modèles de Machine Learning**, ainsi que les **expérimentations** associées avec leurs métriques de performance.

---

## 📸 Aperçu

L'application propose :
- 🏠 Un **Dashboard** avec statistiques en temps réel et visualisations
- 📦 La gestion complète des **Datasets** (CRUD)
- 🤖 La gestion complète des **Modèles ML** (CRUD)
- 🧪 La gestion complète des **Expérimentations** avec métriques (CRUD)

*Captures d'écran disponibles dans le dossier \`docs/screenshots/\`*

---

## 📋 Table des matières

- [Architecture](#-architecture)
- [Stack technique](#-stack-technique)
- [Modèle de données](#-modèle-de-données)
- [Prérequis](#-prérequis)
- [Installation](#-installation)
- [Lancement](#-lancement)
- [Documentation API](#-documentation-api)
- [Structure du projet](#-structure-du-projet)
- [Fonctionnalités](#-fonctionnalités)

---

## 🏗️ Architecture

### Vue d'ensemble

\`\`\`
┌─────────────────────────┐         HTTP/REST         ┌────────────────────────┐
│   Frontend Angular 17   │ ────────────────────────► │  Backend Spring Boot   │
│   + PrimeNG 17          │ ◄──────── JSON ────────── │       3.3.5            │
└─────────────────────────┘                           └────────────────────────┘
         Port 4200                                            Port 8080
                                                                  │
                                                                  ▼
                                                          ┌───────────────┐
                                                          │  PostgreSQL   │
                                                          │  devoirweb_db │
                                                          └───────────────┘
\`\`\`

### Architecture Backend en couches

\`\`\`
Controller → Service → Repository → Entity (JPA) → PostgreSQL
       ▲
   ┌───┴────┐
   │  DTOs  │  (Request / Response)
   └────────┘
\`\`\`

### Architecture Frontend

\`\`\`
Component (View + Logic)
       │
       ▼
   Service (HttpClient)
       │
       ▼
    Backend API
\`\`\`

### Bonnes pratiques appliquées

**Backend** :
- ✅ Séparation stricte entre les couches
- ✅ DTOs pour ne pas exposer les entités JPA
- ✅ Validation avec \`jakarta.validation\`
- ✅ Gestion centralisée des exceptions (\`@RestControllerAdvice\`)
- ✅ Transactions déclaratives (\`@Transactional\`)
- ✅ Documentation Swagger / OpenAPI 3
- ✅ Configuration CORS
- ✅ Injection par constructeur (Lombok)

**Frontend** :
- ✅ Architecture modulaire (models / services / components)
- ✅ Formulaires réactifs (\`ReactiveFormsModule\`) avec validation
- ✅ Services HTTP typés avec \`Observable\`
- ✅ Notifications toast et dialogues de confirmation
- ✅ Composants PrimeNG riches (Table, Dialog, Dropdown, ProgressBar…)
- ✅ Routing avec navigation entre vues
- ✅ Design responsive avec PrimeFlex

---

## 🛠️ Stack technique

### Backend

| Technologie | Version | Rôle |
|-------------|---------|------|
| **Java** | 17 | Langage |
| **Spring Boot** | 3.3.5 | Framework |
| **Spring Data JPA** | 3.3.x | Persistance (Hibernate) |
| **Spring Validation** | 3.3.x | Validation |
| **PostgreSQL** | 14+ | Base de données |
| **Lombok** | 1.18.x | Réduction du boilerplate |
| **springdoc-openapi** | 2.6.0 | Swagger UI |
| **Maven** | 3.8+ | Build |

### Frontend

| Technologie | Version | Rôle |
|-------------|---------|------|
| **Angular** | 17 | Framework SPA |
| **PrimeNG** | 17 | Composants UI |
| **PrimeIcons** | Latest | Icônes |
| **PrimeFlex** | Latest | Grille CSS responsive |
| **RxJS** | 7.x | Programmation réactive |
| **TypeScript** | 5.x | Langage |

---

## 🗄️ Modèle de données

### Entités et relations

| Entité | Attributs principaux | Relations |
|--------|---------------------|-----------|
| **Dataset** | id, nom, description, source, nombreObservations, format, dateAjout | \`@OneToMany\` → Experimentation |
| **ModeleML** | id, nom, type, algorithme, version, dateCreation | \`@OneToMany\` → Experimentation |
| **Experimentation** | id, accuracy, f1Score, dureeEntrainement, dateExecution | \`@ManyToOne\` → Dataset<br/>\`@ManyToOne\` → ModeleML |

### Contraintes de validation

- \`Dataset.nom\` : obligatoire, max 150 caractères
- \`Dataset.format\` : obligatoire
- \`Dataset.nombreObservations\` : ≥ 0
- \`ModeleML.nom\`, \`type\`, \`algorithme\` : obligatoires
- \`ModeleML.type\` : classification, regression, clustering ou autre
- \`Experimentation.accuracy\`, \`f1Score\` : obligatoires, entre 0 et 1
- \`Experimentation.dureeEntrainement\` : ≥ 0

---

## ✅ Prérequis

Avant l'installation, assurez-vous d'avoir :

| Outil | Version | Vérification |
|-------|---------|--------------|
| **Java JDK** | 17+ | \`java -version\` |
| **Maven** | 3.8+ | \`mvn -version\` |
| **Node.js** | 18 ou 20 LTS | \`node -v\` |
| **npm** | 9+ | \`npm -v\` |
| **Angular CLI** | 17 | \`ng version\` |
| **PostgreSQL** | 14+ | \`psql --version\` |
| **Git** | 2.x | \`git --version\` |

---

## 🚀 Installation

### 1. Cloner le projet

\`\`\`bash
git clone https://github.com/TON_USERNAME/DevoirWeb.git
cd DevoirWeb
\`\`\`

### 2. Configurer la base de données PostgreSQL

Se connecter à PostgreSQL :

\`\`\`bash
sudo -u postgres psql
\`\`\`

Créer la base et l'utilisateur :

\`\`\`sql
CREATE USER devoirweb WITH PASSWORD 'devoirweb';
CREATE DATABASE devoirweb_db OWNER devoirweb;
GRANT ALL PRIVILEGES ON DATABASE devoirweb_db TO devoirweb;
\c devoirweb_db
GRANT ALL ON SCHEMA public TO devoirweb;
ALTER SCHEMA public OWNER TO devoirweb;
\q
\`\`\`

### 3. Installer les dépendances frontend

\`\`\`bash
cd frontend
npm install
cd ..
\`\`\`

---

## ▶️ Lancement

### Backend Spring Boot

\`\`\`bash
cd backend
./mvnw spring-boot:run
\`\`\`

➡️ Backend disponible sur **http://localhost:8080**

Les tables sont créées automatiquement au premier démarrage.

### Frontend Angular

Dans un **autre terminal** :

\`\`\`bash
cd frontend
ng serve --open
\`\`\`

➡️ Frontend disponible sur **http://localhost:4200**

**Arrêter les serveurs** : \`Ctrl+C\`

---

## 📚 Documentation API

Une fois le backend lancé :

- 🎯 **Swagger UI** : http://localhost:8080/swagger-ui.html
- 📄 **OpenAPI JSON** : http://localhost:8080/v3/api-docs

---

## 📁 Structure du projet

\`\`\`
DevoirWeb/
├── backend/                                    # API REST Spring Boot
│   ├── src/main/java/com/devoirweb/
│   │   ├── BackendApplication.java
│   │   ├── config/
│   │   │   ├── CorsConfig.java
│   │   │   └── OpenApiConfig.java
│   │   ├── controller/
│   │   │   ├── DatasetController.java
│   │   │   ├── ModeleMLController.java
│   │   │   └── ExperimentationController.java
│   │   ├── dto/
│   │   │   ├── request/
│   │   │   └── response/
│   │   ├── entity/
│   │   │   ├── Dataset.java
│   │   │   ├── ModeleML.java
│   │   │   └── Experimentation.java
│   │   ├── exception/
│   │   │   ├── ErrorResponse.java
│   │   │   ├── ResourceNotFoundException.java
│   │   │   ├── DuplicateResourceException.java
│   │   │   └── GlobalExceptionHandler.java
│   │   ├── repository/
│   │   └── service/
│   ├── src/main/resources/
│   │   └── application.properties
│   └── pom.xml
│
├── frontend/                                   # Angular + PrimeNG 17
│   ├── src/app/
│   │   ├── models/
│   │   │   ├── dataset.model.ts
│   │   │   ├── modele-ml.model.ts
│   │   │   └── experimentation.model.ts
│   │   ├── services/
│   │   │   ├── dataset.service.ts
│   │   │   ├── modele-ml.service.ts
│   │   │   └── experimentation.service.ts
│   │   ├── components/
│   │   │   ├── layout/
│   │   │   ├── dashboard/
│   │   │   ├── datasets/
│   │   │   ├── modeles/
│   │   │   └── experimentations/
│   │   ├── app.module.ts
│   │   ├── app-routing.module.ts
│   │   └── app.component.*
│   ├── src/styles.scss
│   ├── angular.json
│   └── package.json
│
├── docs/
│   └── screenshots/                            # Captures d'écran
│
├── .gitignore
└── README.md
\`\`\`

---

## 🌐 Endpoints API

### 📦 Datasets

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| \`GET\` | \`/api/datasets\` | Lister tous les datasets |
| \`GET\` | \`/api/datasets/{id}\` | Récupérer un dataset |
| \`POST\` | \`/api/datasets\` | Créer un dataset |
| \`PUT\` | \`/api/datasets/{id}\` | Modifier un dataset |
| \`DELETE\` | \`/api/datasets/{id}\` | Supprimer un dataset |

### 🤖 Modèles ML

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| \`GET\` | \`/api/modeles\` | Lister tous les modèles |
| \`GET\` | \`/api/modeles/{id}\` | Récupérer un modèle |
| \`POST\` | \`/api/modeles\` | Créer un modèle |
| \`PUT\` | \`/api/modeles/{id}\` | Modifier un modèle |
| \`DELETE\` | \`/api/modeles/{id}\` | Supprimer un modèle |

### 🧪 Expérimentations

| Méthode | Endpoint | Description |
|---------|----------|-------------|
| \`GET\` | \`/api/experimentations\` | Lister toutes les expérimentations |
| \`GET\` | \`/api/experimentations/{id}\` | Récupérer une expérimentation |
| \`POST\` | \`/api/experimentations\` | Créer une expérimentation |
| \`PUT\` | \`/api/experimentations/{id}\` | Modifier une expérimentation |
| \`DELETE\` | \`/api/experimentations/{id}\` | Supprimer une expérimentation |

---

## ✨ Fonctionnalités

### Backend ✅

- [x] API REST CRUD complète pour les 3 entités (15 endpoints)
- [x] Persistance PostgreSQL avec Spring Data JPA
- [x] Validation métier (\`@NotBlank\`, \`@Min\`, \`@Max\`, \`@DecimalMin/Max\`, \`@Pattern\`)
- [x] Gestion centralisée des exceptions avec réponses structurées
- [x] Documentation Swagger interactive
- [x] Configuration CORS pour Angular
- [x] Architecture en couches propre
- [x] Transactions déclaratives
- [x] Horodatage automatique (\`@PrePersist\`)

### Frontend ✅

- [x] **Dashboard** avec statistiques globales et cartes visuelles
- [x] Menu de navigation entre les vues
- [x] Tableaux PrimeNG (\`p-table\`) avec :
  - Pagination configurable
  - Tri sur toutes les colonnes
  - Recherche globale
  - Filtres par colonne
  - Mode responsive
- [x] Formulaires réactifs avec validation côté client
- [x] Dialogues modaux (\`p-dialog\`) pour création/édition
- [x] Confirmation de suppression (\`p-confirmDialog\`)
- [x] Notifications toast pour toutes les actions
- [x] Dropdowns filtrables (Dataset/Modèle dans Expérimentations)
- [x] **Barres de progression colorées** pour les métriques
- [x] **Tags colorés** par type de modèle
- [x] Formatage intelligent (dates, durées, pourcentages)
- [x] Gestion des erreurs API avec messages explicites

---

## 🎯 Barème d'évaluation

| Critère | Pondération | État |
|---------|-------------|------|
| API Spring Boot (CRUD, JPA, validation, gestion d'erreurs, Swagger) | 35 % | ✅ |
| Interface Angular / PrimeNG (tableaux, formulaires, dialogues) | 35 % | ✅ |
| Qualité et organisation du code (architecture, nommage, commits) | 15 % | ✅ |
| Rapport et documentation (README, clarté, démo) | 15 % | ✅ |

---

## 👨‍🎓 Auteurs

Projet réalisé dans le cadre du **Master Intelligence Artificielle**  
Année universitaire **2026/2027**

---

## 📄 Licence

Projet à usage **académique** uniquement.
