# Backend Intern Task - GetFly

This is a Node.js backend application designed for project management and Daily Progress Report (DPR) tracking. It uses Express for the server framework and Sequelize as the ORM to interact with a MySQL database (configured for Supabase).

## Features

- **Authentication**: User registration and login with role-based access control (Admin, Manager).
- **Project Management**: CRUD operations for projects.
- **DPR Tracking**: Management of Daily Progress Reports associated with projects.
- **Role-Based Access**: Restricted access to sensitive endpoints based on user roles.

## Technlogies Used

- **Node.js**: Runtime environment.
- **Express**: Web framework.
- **Sequelize**: ORM for database management.
- **MySQL/Supabase**: Database system.
- **JWT**: For secure authentication.
- **BcryptJS**: For password hashing.

## Getting Started

### Prerequisites

- Node.js installed on your machine.
- A MySQL or Supabase database instance.

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/PRASHIK-VYAS/GetFly.git
   ```
2. Navigate to the project directory:
   ```bash
   cd backend-intern-task
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

### Configuration

Create a `.env` file in the root directory and add the following environment variables:

```env
PORT=3000
DB_NAME=your_db_name
DB_USER=your_db_user
DB_PASSWORD=your_db_password
DB_HOST=your_db_host
JWT_SECRET=your_jwt_secret
```

### Running the Application

To start the server in development mode with nodemon:
```bash
npm run dev
```

To start the server in production mode:
```bash
npm start
```

## API Documentation

- **Auth**:
  - `POST /auth/register`: Register a new user.
  - `POST /auth/login`: Login and receive a JWT.
- **Projects**:
  - `GET /projects`: Get all projects (Authenticated).
  - `POST /projects`: Create a new project (Admin/Manager).
  - `GET /projects/:id`: Get project by ID.
  - `PUT /projects/:id`: Update project (Admin/Manager).
  - `DELETE /projects/:id`: Delete project (Admin).
- **DPR**:
  - `POST /projects/:id/dpr`: Create a DPR for a project.
  - `GET /projects/:id/dpr`: Get all DPRs for a project.
