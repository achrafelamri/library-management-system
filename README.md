# 📚 Library Management System — Moroccan Parliament

A full-stack web application for managing the internal library of the **Moroccan Parliament (Chambre des Représentants)**: book catalog, authors, users and borrow tracking.

> Built during my Full-Stack Developer internship at the Moroccan Parliament (Chambre des Représentants), May–June 2025.

![Welcome page](docs/screenshots/welcome.png)

---

## ✨ Features

- 📖 **Books management:** add, edit and delete books with category and author
- ✍️ **Authors management:** maintain the list of authors
- 👥 **Users management:** create and manage library users and their roles (Admin, Librarian, User)
- 🔄 **Borrow tracking:** record borrows and returns, with live stats (active, returned, total)
- 🌍 **Internationalization:** UI built with i18next, with right-to-left (Arabic) layout support

## 🛠️ Tech Stack

| Layer | Technologies |
|-------|--------------|
| **Frontend** | React 18, Material UI, React Bootstrap, React Router, Axios, i18next |
| **Backend** | Java 17, Spring Boot 3, Spring Data JPA (Hibernate), Bean Validation, ModelMapper, Lombok |
| **Database** | MySQL |
| **Build tools** | Maven, npm |
| **Methodology** | Agile / Scrum |

## 📸 Screenshots

| Books | Borrows |
|-------|---------|
| ![Books](docs/screenshots/books.png) | ![Borrows](docs/screenshots/borrows.png) |

| Users | Authors |
|-------|---------|
| ![Users](docs/screenshots/users.png) | ![Authors](docs/screenshots/authors.png) |

## 📁 Project Structure

```
library-management-system/
├── library-backend/     # Spring Boot REST API (controllers, services, repositories, DTOs, entities)
├── library-frontend/    # React application
└── docs/screenshots/    # Application screenshots
```

## ⚙️ Getting Started

### Prerequisites
- Java 17+
- Node.js 18+
- MySQL 8+

### 1. Database
```sql
CREATE DATABASE library_db;
```

### 2. Backend
Database credentials are read from environment variables:

```bash
cd library-backend
export DB_URL="jdbc:mysql://localhost:3306/library_db"
export DB_USERNAME="root"
export DB_PASSWORD="your_password"
./mvnw spring-boot:run
```
The API runs on `http://localhost:8082`.

### 3. Frontend
```bash
cd library-frontend
npm install --legacy-peer-deps
npm start
```
The app runs on `http://localhost:3000`.

## 🔌 Main API Endpoints

| Resource | Endpoints |
|----------|-----------|
| Books | `GET/POST /api/books` · `GET/PUT/DELETE /api/books/{id}` |
| Authors | `GET/POST /api/authors` · `GET/PUT/DELETE /api/authors/{id}` |
| Users | `GET/POST /api/users` · `GET/PUT/DELETE /api/users/{id}` |
| Borrows | `GET/POST /api/borrows` · `GET/PUT/DELETE /api/borrows/{id}` · `GET /api/borrows/user/{userId}` |

## 👤 Author

Developed by **ELAMRI Achraf**
[LinkedIn](https://www.linkedin.com/in/achrafelamri) · [GitHub](https://github.com/achrafelamri)
