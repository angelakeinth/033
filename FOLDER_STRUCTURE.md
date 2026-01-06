# Project Folder Structure

## Complete Directory Tree

```
03/
├── backend/
│   ├── config/
│   │   └── database.js              # MySQL connection pool configuration
│   ├── controllers/
│   │   ├── authController.js        # Authentication logic (login, register, profile)
│   │   ├── caseController.js        # Case CRUD operations and analytics
│   │   ├── notificationController.js # Notification management
│   │   └── userController.js        # User management (Admin only)
│   ├── middleware/
│   │   └── auth.js                  # JWT verification and admin check middleware
│   ├── routes/
│   │   ├── authRoutes.js            # Authentication routes
│   │   ├── caseRoutes.js            # Case management routes
│   │   ├── notificationRoutes.js    # Notification routes
│   │   └── userRoutes.js             # User management routes
│   ├── database/
│   │   ├── schema.sql               # Complete database schema with tables
│   │   └── seed.sql                 # Optional seed data
│   ├── scripts/
│   │   └── createAdmin.js           # Helper script to create/update admin user
│   ├── .env.example                 # Environment variables template
│   ├── .gitignore                   # Backend gitignore
│   ├── package.json                 # Backend dependencies and scripts
│   └── server.js                    # Express server entry point
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   │   ├── Layout.jsx           # Main layout component with sidebar
│   │   │   ├── Layout.css           # Layout styles
│   │   │   └── PrivateRoute.jsx     # Protected route wrapper
│   │   ├── context/
│   │   │   ├── AuthContext.jsx      # Authentication context provider
│   │   │   └── NotificationContext.jsx # Notification context provider
│   │   ├── pages/
│   │   │   ├── Login.jsx            # Login page
│   │   │   ├── Register.jsx         # Registration page
│   │   │   ├── Auth.css             # Shared auth page styles
│   │   │   ├── Dashboard.jsx        # Dashboard with stats and recent cases
│   │   │   ├── Dashboard.css       # Dashboard styles
│   │   │   ├── AllCases.jsx         # List all cases with search/filter
│   │   │   ├── AllCases.css         # All cases page styles
│   │   │   ├── NewCase.jsx          # Create new case form
│   │   │   ├── EditCase.jsx         # Edit existing case form
│   │   │   ├── CaseForm.css         # Case form styles
│   │   │   ├── Notifications.jsx    # Notifications page
│   │   │   ├── Notifications.css    # Notifications styles
│   │   │   ├── Analytics.jsx        # Analytics page with charts
│   │   │   ├── Analytics.css       # Analytics styles
│   │   │   ├── UserManagement.jsx   # User management (Admin only)
│   │   │   ├── UserManagement.css   # User management styles
│   │   │   ├── Profile.jsx          # User profile page
│   │   │   └── Profile.css          # Profile styles
│   │   ├── App.jsx                  # Main app component with routing
│   │   ├── main.jsx                 # React entry point
│   │   └── index.css                # Global styles
│   ├── index.html                   # HTML template
│   ├── vite.config.js               # Vite configuration
│   ├── package.json                 # Frontend dependencies
│   └── .gitignore                   # Frontend gitignore
│
├── database/
│   └── ERD.md                       # Entity Relationship Diagram documentation
│
├── .gitignore                        # Root gitignore
├── README.md                         # Complete setup and usage documentation
└── FOLDER_STRUCTURE.md               # This file

```

## Backend Structure Details

### `/backend/config/`
- **database.js**: MySQL connection pool using mysql2 with environment variables

### `/backend/controllers/`
- **authController.js**: Handles registration, login, profile management, password changes
- **caseController.js**: CRUD operations for cases, dashboard stats, analytics
- **notificationController.js**: Notification listing, marking as read, deletion
- **userController.js**: User CRUD operations (Admin only)

### `/backend/middleware/`
- **auth.js**: JWT token verification and admin role checking

### `/backend/routes/`
- RESTful API route definitions that connect to controllers
- All routes (except login/register) are protected with JWT middleware

### `/backend/database/`
- **schema.sql**: Complete SQL schema for users, cases, notifications tables
- **seed.sql**: Optional seed data for testing

### `/backend/scripts/`
- **createAdmin.js**: Utility script to create or update admin user

## Frontend Structure Details

### `/frontend/src/components/`
- **Layout.jsx**: Main application layout with sidebar navigation
- **PrivateRoute.jsx**: HOC for protecting routes that require authentication

### `/frontend/src/context/`
- **AuthContext.jsx**: Global authentication state management
- **NotificationContext.jsx**: Global notification state and polling

### `/frontend/src/pages/`
- All page components with their corresponding CSS files
- Each page is self-contained with its own styling

## Key Files

### Backend Entry Point
- `backend/server.js` - Express server setup and route mounting

### Frontend Entry Point
- `frontend/src/main.jsx` - React app initialization
- `frontend/src/App.jsx` - Main routing configuration

### Database
- `backend/database/schema.sql` - Complete database schema
- `database/ERD.md` - Entity relationship documentation

## Environment Files

- `backend/.env` - Backend environment variables (create from .env.example)
  - Database connection details
  - JWT secret and expiration
  - Server port

## Build Outputs

- `frontend/dist/` - Production build output (generated)
- `backend/uploads/` - File uploads directory (if needed)

