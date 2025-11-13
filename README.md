# OneFlow – Plan to Bill

A modern, full‑stack project management and operations app. It helps teams manage projects, tasks, time, products and financial documents (Sales Orders, Purchase Orders, Customer Invoices, Vendor Bills, Expenses) from planning to billing. Built with React 19 + Vite on the frontend and Firebase (Firestore + Authentication) as the backend.

## Key features
- Modern UI/UX with glass/gradient styling and responsive layout (mobile hamburger sidebar)
- Projects with status, priority, tags, progress and budget metrics
- Kanban tasks with multi‑assignees and timesheets
- Products and inventory management
- Financial entities (SO/PO/Invoice/Bill/Expense)
- Role‑based access (Admin, Project Manager, Team Member, Sales/Finance)
- Firebase Authentication for secure user management
- Real-time data sync with Firestore

## Tech Stack
- **Frontend**: React 19, Vite, React Router (HashRouter), Recharts, Lucide Icons
- **Backend**: Firebase Firestore (NoSQL database) + Firebase Authentication
- **Styling**: Custom CSS with glass/gradient effects

## Prerequisites
- Node.js 18+
- Firebase project (create one at https://console.firebase.google.com)

## Setup

### 1. Create Firebase Project
1. Go to [Firebase Console](https://console.firebase.google.com)
2. Create a new project or use existing one
3. Enable **Authentication** > Sign-in method > Email/Password
4. Enable **Firestore Database** > Create database (start in test mode, we'll add rules later)
5. Go to Project Settings > General > Your apps > Web app
6. Copy your Firebase configuration

### 2. Configure Environment
Create `.env.local` in the project root with your Firebase config:

```env
VITE_FIREBASE_API_KEY=your_api_key_here
VITE_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

### 3. Install Dependencies
```powershell
npm install
```

### 4. Deploy Firestore Security Rules
Install Firebase CLI if you haven't:
```powershell
npm install -g firebase-tools
```

Login and initialize:
```powershell
firebase login
firebase init firestore
```

Select your project and use the existing `firestore.rules` and `firestore.indexes.json` files.

Deploy the rules:
```powershell
firebase deploy --only firestore:rules
```

### 5. Run Development Server
```powershell
npm run dev
```

App runs on http://localhost:3000

## Project Structure
```
├── contexts/              # React contexts
│   ├── AuthContext.jsx   # Firebase Auth integration
│   └── DataContext.jsx   # Firestore data management
├── services/             
│   └── firestore.js      # Firestore CRUD operations
├── pages/                # Route components
├── components/           # Reusable UI components
├── firebase.config.js    # Firebase initialization
├── firestore.rules       # Security rules
└── App.jsx              # Main app component
```

## Firebase Collections
The app uses the following Firestore collections:
- `users` - User profiles (created on signup)
- `projects` - Project management
- `tasks` - Task tracking with assignees
- `products` - Product/inventory management
- `partners` - Vendors and customers
- `salesOrders` - Sales order documents
- `purchaseOrders` - Purchase order documents
- `invoices` - Customer invoices
- `vendorBills` - Vendor bills
- `expenses` - Expense tracking
- `timeEntries` - Time tracking for tasks

## Security Rules
The `firestore.rules` file implements role-based access control:
- All authenticated users can read most collections
- Project managers and admins can modify projects
- Users can update their own tasks and expenses
- Finance/sales roles can manage financial documents

## Default User Flow
1. **Sign Up**: Create account with email/password, user document created in Firestore
2. **Login**: Firebase Authentication, automatic session management
3. **Projects/Tasks**: Real-time data fetched from Firestore
4. **Role Gates**: 
   - Project Manager/Admin can create projects and tasks
   - Team Member updates own tasks and logs time
   - Sales/Finance manages financial documents

## Scripts
- `npm run dev` – Vite dev server (port 3000)
- `npm run build` – Production build
- `npm run preview` – Preview production build
- `firebase deploy --only firestore:rules` – Deploy security rules

## Migration from Express Backend
The `backend/` folder contains the old Express/PostgreSQL implementation and can be removed. The app now runs entirely on Firebase with no separate backend server needed.

## Quick start (frontend only)
1. Install deps
   
   npm install
2. Start dev server
   
   npm run dev

## Full stack setup
1. Backend env
   Create `backend/.env` with:
   
   DB_HOST=localhost
   DB_PORT=5432
   DB_NAME=oneflow
   DB_USER=postgres
   DB_PASS=postgres
   JWT_SECRET=change_this_secret
   FRONTEND_ORIGIN=http://localhost:5173

2. Create database (example)
   
   createdb oneflow
   # Or via psql: CREATE DATABASE oneflow;

3. Install backend deps
   
   cd backend
   npm install

4. Initialize DB schema (Sequelize sync)
   In dev this project syncs models at runtime (no migrations provided). On first run, tables will be created automatically by Sequelize when models are used. You can also add migrations later.

5. Run backend API
   
   npm start
   # API runs on http://localhost:3000

6. Frontend env
   In project root, create `.env.local` (or `.env`) with:
   
   VITE_API_URL=http://localhost:3000/api

7. Install and run frontend
   
   cd ..   # back to project root if needed
   npm install
   npm run dev
   # App runs on http://localhost:5173

## Docker: PostgreSQL quick setup (Linux bash)
If you prefer not to install PostgreSQL locally, run it with Docker.

Run Postgres 15 (with healthcheck and persistent volume):

```
docker run --name oneflow-postgres \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=postgres \
  -e POSTGRES_DB=oneflow \
  -e TZ=UTC \
  -p 5432:5432 \
  -v oneflow_pgdata:/var/lib/postgresql/data \
  --health-cmd="pg_isready -U postgres" --health-interval=10s --health-timeout=5s --health-retries=5 \
  -d postgres:15-alpine
```

Match backend `backend/.env`:

```
DB_HOST=127.0.0.1
DB_PORT=5432
DB_NAME=oneflow
DB_USER=postgres
DB_PASS=postgres
JWT_SECRET=change_this_secret
FRONTEND_ORIGIN=http://localhost:5173
```

Verify container:

```
docker ps
# Logs
docker logs -f oneflow-postgres
# psql from host (requires psql client)
psql -h 127.0.0.1 -U postgres -d oneflow -c "SELECT 1;"
```

Common operations:

```
# Stop / start / restart
docker stop oneflow-postgres
docker start oneflow-postgres
docker restart oneflow-postgres

# Open a psql shell inside the container
docker exec -it oneflow-postgres psql -U postgres -d oneflow
```

Notes:
- If port 5432 is in use, change `-p 5432:5432` to another host port (e.g., `-p 5433:5432`) and update `DB_PORT` accordingly.
- Use `DB_HOST=127.0.0.1` (not `localhost`) on some Linux setups to avoid socket issues.

## Cleanup / uninstall Docker resources (free disk space)
Warning: removing volumes deletes your database files. Backup if needed before removing.

Backup (optional):
```
docker exec -t oneflow-postgres pg_dumpall -U postgres > oneflow-backup.sql
```

Remove container:
```
docker stop oneflow-postgres
docker rm oneflow-postgres
```

Remove data volume (permanent data deletion):
```
docker volume rm oneflow_pgdata
```

Remove the Postgres image (optional):
```
docker image rm postgres:15-alpine
```

Aggressive cleanup (prune stopped containers, unused images, networks, and volumes):
```
# Review what will be removed first
docker system df
# Then prune (this can remove a lot; read prompts carefully)
docker system prune -a --volumes
```

## Default flows (after wiring auth)
- Sign Up/Login: JWT stored in localStorage; role selected on signup
- Projects/Tasks: fetched from API when logged in
- Role gates (examples):
  - Project Manager/Admin can create projects and tasks
  - Team Member updates own tasks and logs time
  - Sales/Finance manages financial docs

## Scripts
Frontend (root)
- `npm run dev` – Vite dev server
- `npm run build` – Production build

Backend (`backend/`)
- `npm start` – Start Express API
- `npm test` – Run backend tests (if any)

