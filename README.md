# Avidus Interactive Role-Based Task App

Full-stack Node.js, MongoDB, and React implementation for role-based access, admin dashboards, and activity tracking.

## Setup

1. Copy the environment template:

```bash
cp server/.env.example server/.env
```

2. Update `server/.env` with your MongoDB connection string and JWT secret.

3. Install dependencies:

```bash
npm install
```

4. Run both apps:

```bash
npm run dev
```

The API runs on `http://localhost:5000` and the React app runs on `http://localhost:5173`.

## Demo Flow

- Register a user at `/register`.
- Promote a user by setting `role: "Admin"` in MongoDB, or create an admin record directly.
- Admin users can open `/admin` for analytics, user management, task monitoring, and activity logs.
- Regular users can manage only their own tasks.

