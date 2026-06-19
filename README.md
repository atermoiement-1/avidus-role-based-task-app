# Avidus Role-Based Task Management App

<p align="center">
  <img src="https://img.shields.io/badge/Frontend-React-2563eb?style=for-the-badge&logo=react&logoColor=white" alt="React" />
  <img src="https://img.shields.io/badge/Backend-Node.js-16a34a?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Database-MongoDB-15803d?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Auth-JWT-0f172a?style=for-the-badge" alt="JWT" />
</p>

A full-stack role-based task management application built with React, Node.js, Express, and MongoDB. The app supports user registration, authentication, Admin/User roles, task ownership, activity logs, and admin analytics.

## Highlights

- Role-based access control for Admin and User workflows
- JWT authentication and protected API routes
- Admin dashboard for user management, task monitoring, analytics, and activity logs
- User task management with ownership-based access
- MongoDB data models for users, tasks, and activity history
- Vite React frontend with reusable layout and auth context

## Tech Stack

| Layer | Tools |
| --- | --- |
| Frontend | React, Vite, React Router, Axios, Lucide React |
| Backend | Node.js, Express.js |
| Database | MongoDB, Mongoose |
| Authentication | JWT, bcryptjs |
| Tooling | npm workspaces, concurrently, nodemon |

## Project Structure

```text
avidus-role-based-task-app/
|-- client/
|   |-- src/
|   |   |-- pages/
|   |   |-- components/
|   |   |-- context/
|   |   |-- services/
|-- server/
|   |-- src/
|   |   |-- models/
|   |   |-- routes/
|   |   |-- middleware/
|   |   |-- config/
|-- package.json
```

## Getting Started

1. Install dependencies:

```bash
npm install
```

2. Create the server environment file:

```bash
cp server/.env.example server/.env
```

3. Add your MongoDB connection string and JWT secret in `server/.env`.

4. Run the frontend and backend together:

```bash
npm run dev
```

The API runs on `http://localhost:5000` and the React app runs on `http://localhost:5173`.

## Demo Flow

1. Register a user from `/register`.
2. Promote a user to `Admin` in MongoDB, or seed an admin record.
3. Admin users can access `/admin` for analytics, users, tasks, and activity logs.
4. Regular users can create and manage only their own tasks.

## Interview Talking Points

- How JWT-based protected routes are implemented
- How role-based access control separates Admin and User capabilities
- How activity logs can help with auditability and admin monitoring
- How frontend auth state is managed through React context
- How MongoDB schemas model users, tasks, and activity history
