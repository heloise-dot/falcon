# 🦅 Falcon API

A feature-rich, production-ready NestJS REST API — built to be extended, not just started.

> **Different from nest-api?** Yes. Falcon API ships with a Products resource, 3-tier RBAC (admin / moderator / user), file upload with validation, transactional email on registration, and a dedicated upload endpoint — all wired together out of the box.

---

## ✨ Features

| Feature | Details |
|---|---|
| **JWT Authentication** | Register, login, `GET /auth/me` |
| **Role-Based Access Control** | Three roles: `admin`, `moderator`, `user` |
| **PostgreSQL + TypeORM** | Auto-sync in dev, migration-ready |
| **Swagger UI** | Auto-generated interactive docs |
| **File Upload** | Image upload with type & size validation (5 MB max) |
| **Email Service** | Welcome email on register via SMTP (Nodemailer) |
| **Products Resource** | Full CRUD with role-gated write access |
| **Docker** | One command to run app + database |

---

## 🚀 Quick Start

### With Docker (recommended)
```bash
docker-compose up
```

### Locally
```bash
npm install
cp .env.example .env   # fill in your DB & mail credentials
npm run start:dev
```

---

## 📚 API Endpoints

### Auth
| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/api/v1/auth/register` | Public | Register + welcome email |
| POST | `/api/v1/auth/login` | Public | Login & get JWT |
| GET | `/api/v1/auth/me` | JWT | Current user profile |

### Users
| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/v1/users` | JWT | List all users |
| GET | `/api/v1/users/:id` | JWT | Get user by ID |
| POST | `/api/v1/users` | Admin | Create user |
| PATCH | `/api/v1/users/:id` | JWT | Update user |
| DELETE | `/api/v1/users/:id` | Admin | Delete user |

### Products
| Method | Path | Auth | Description |
|---|---|---|---|
| GET | `/api/v1/products` | JWT | List all products |
| GET | `/api/v1/products/:id` | JWT | Get product by ID |
| POST | `/api/v1/products` | Admin / Moderator | Create product |
| PATCH | `/api/v1/products/:id` | Admin / Moderator | Update product |
| DELETE | `/api/v1/products/:id` | Admin | Delete product |

### Upload
| Method | Path | Auth | Description |
|---|---|---|---|
| POST | `/api/v1/upload/image` | JWT | Upload image (jpg/png/gif/webp, max 5MB) |

---

## 🔐 Roles

- `user` — read-only access to users and products
- `moderator` — can create and edit products
- `admin` — full access including delete and user management

---

## 🗂 Project Structure

```
src/
├── auth/
│   ├── dto/             # LoginDto, RegisterDto
│   ├── strategies/      # JWT Passport strategy
│   ├── auth.controller.ts
│   ├── auth.service.ts
│   └── auth.module.ts
├── users/
│   ├── dto/             # CreateUserDto, UpdateUserDto
│   ├── user.entity.ts   # User entity with roles + avatar
│   ├── users.controller.ts
│   ├── users.service.ts
│   └── users.module.ts
├── products/
│   ├── dto/             # CreateProductDto, UpdateProductDto
│   ├── product.entity.ts
│   ├── products.controller.ts
│   ├── products.service.ts
│   └── products.module.ts
├── mail/
│   ├── mail.service.ts  # sendWelcome, sendPasswordReset
│   └── mail.module.ts
├── upload/
│   ├── upload.controller.ts  # Image upload endpoint
│   └── upload.module.ts
├── common/
│   ├── guards/          # JwtAuthGuard, RolesGuard
│   ├── decorators/      # @CurrentUser, @Roles
│   └── filters/         # HttpExceptionFilter
├── app.module.ts
└── main.ts
```

---

## 🌍 Environment Variables

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USERNAME=postgres
DB_PASSWORD=password
DB_NAME=falcon_api
JWT_SECRET=your-secret
JWT_EXPIRES_IN=7d
MAIL_HOST=smtp.gmail.com
MAIL_PORT=587
MAIL_USER=you@gmail.com
MAIL_PASS=your-app-password
MAIL_FROM=Falcon API <you@gmail.com>
```

---

## 📖 Swagger Docs

Visit [`http://localhost:3000/api/docs`](http://localhost:3000/api/docs) after starting the server.

---

## 📦 Push to GitHub

```bash
cd falcon-api
git init
git add .
git commit -m "initial commit: falcon-api"
git remote add origin https://github.com/your-username/falcon-api.git
git push -u origin main
```
