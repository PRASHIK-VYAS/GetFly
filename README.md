# Backend Intern Task

Node.js + Express REST API for managing **Users, Projects, and Daily Progress Reports (DPR)** with **JWT authentication**, **role-based access control**, and **MySQL using Sequelize ORM**.

---

# Tech Stack

* Node.js 18+
* Express.js 4+
* MySQL
* Sequelize ORM
* JWT Authentication (`jsonwebtoken`)
* Password Hashing (`bcryptjs`)
* dotenv for configuration
* nodemon for development

---

#  Setup

### 1. Clone the repository

```bash
git clone <your-repo-link>
cd backend-intern-task
```

---

### 2. Configure Environment Variables

Copy the example file:

```bash
cp .env.example .env
```

Edit `.env` and set the values:

```
PORT=5000

DB_HOST=localhost
DB_USER=root
DB_PASSWORD=yourpassword
DB_NAME=construction_db

JWT_SECRET=your_jwt_secret
```

---

### 3. Install Dependencies

```bash
npm install
```

---

### 4. Create Database and Tables

Run the schema SQL file:

```bash
mysql -u <user> -p < database/schema.sql
```

This will create the required tables:

* users
* projects
* daily_reports

---

### 5. Run the Server

Development mode:

```bash
npm run dev
```

Production mode:

```bash
npm start
```

Server will run at:

```
http://localhost:5000
```

---

#  API Endpoints

## Authentication

### Register User

```
POST /auth/register
```

Body:

```json
{
  "name": "Alice",
  "email": "alice@example.com",
  "password": "pass123",
  "role": "manager"
}
```

---

### Login User

```
POST /auth/login
```

Body:

```json
{
  "email": "alice@example.com",
  "password": "pass123"
}
```

Response:

```json
{
  "token": "JWT_TOKEN"
}
```

---

## Health Check

```
GET /
```

Returns server status.

---

## Projects API

### Get All Projects

```
GET /projects
```

Authentication required.

---

### Create Project

```
POST /projects
```

Only **admin** or **manager** can create projects.

Example body:

```json
{
  "name": "Tower",
  "description": "10-story building",
  "status": "planned"
}
```

---

### Get Project by ID

```
GET /projects/:id
```

Authentication required.

---

### Update Project

```
PUT /projects/:id
```

Only **admin** or **manager** allowed.

---

### Delete Project

```
DELETE /projects/:id
```

Only **admin** allowed.

---

## Daily Progress Reports (DPR)

### Create DPR

```
POST /projects/:id/dpr
```

Example body:

```json
{
  "date": "2026-03-12",
  "work_description": "Concrete pour",
  "weather": "Clear",
  "worker_count": 25
}
```

---

### Get DPRs for Project

```
GET /projects/:id/dpr
```

Authentication required.

---

#  Authentication & Roles

Protected routes require a JWT token.

Send header:

```
Authorization: Bearer <token>
```

Role-based access control is implemented using **allowRoles middleware**.

Roles available:

* admin
* manager
* worker

Permissions:

| Action         | Role                |
| -------------- | ------------------- |
| Create Project | admin / manager     |
| Update Project | admin / manager     |
| Delete Project | admin               |
| Create DPR     | authenticated users |
| View Projects  | authenticated users |

---

#  Example Requests (cURL)

### Register User

```bash
curl -X POST http://localhost:5000/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice","email":"alice@example.com","password":"pass123","role":"manager"}'
```

---

### Login (Get Token)

```bash
curl -X POST http://localhost:5000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"alice@example.com","password":"pass123"}'
```

---

### Create Project

```bash
curl -X POST http://localhost:5000/projects \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"name":"Tower","description":"10-story build","status":"planned"}'
```

---

### Create DPR

```bash
curl -X POST http://localhost:5000/projects/1/dpr \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer <TOKEN>" \
  -d '{"date":"2026-03-12","work_description":"Concrete pour","weather":"Clear","worker_count":25}'
```

---

### List DPRs

```bash
curl -H "Authorization: Bearer <TOKEN>" http://localhost:5000/projects/1/dpr
```

---

# Database Schema

The full database schema is located in:

```
database/schema.sql
```

Foreign key relationships:

* `projects.created_by → users.id`
* `daily_reports.project_id → projects.id`
* `daily_reports.user_id → users.id`

---

#  Author

**Prashik Vyas**

Backend Developer Intern Task Submission
