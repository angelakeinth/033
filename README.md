# Barangay Blotter Management System

A complete web application for managing barangay blotter cases with authentication, case management, notifications, analytics, and user management features.

## Tech Stack

- **Frontend**: React 18 + Vite
- **Backend**: Node.js + Express
- **Database**: MySQL
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcrypt
- **Charts**: Recharts

## Features

### 1. Authentication
- User login with JWT token
- User registration
- Logout functionality
- Password hashing using bcrypt

### 2. User Profile
- View profile information
- Edit profile details
- Change password

### 3. Dashboard
- Summary counts (Total, Pending, Open, Closed cases)
- Recent activity list
- Analytics charts

### 4. Blotter Case Management
- List all cases with search and filter
- Create new cases with auto-generated case numbers
- Edit existing cases
- Delete cases
- Case status management (Pending, Open, Closed)

### 5. Notifications
- In-app notification system
- Notifications stored in MySQL
- Real-time unread count
- Mark as read functionality

### 6. Analytics
- Case status distribution chart
- Monthly case statistics

### 7. User Management (Admin Only)
- Add new users
- Edit existing users
- Delete users
- Assign roles (Admin, Staff, Viewer)

## Project Structure

```
.
├── backend/
│   ├── config/
│   │   └── database.js          # MySQL connection pool
│   ├── controllers/
│   │   ├── authController.js    # Authentication logic
│   │   ├── caseController.js    # Case CRUD operations
│   │   ├── notificationController.js
│   │   └── userController.js    # User management
│   ├── middleware/
│   │   └── auth.js              # JWT verification middleware
│   ├── routes/
│   │   ├── authRoutes.js
│   │   ├── caseRoutes.js
│   │   ├── notificationRoutes.js
│   │   └── userRoutes.js
│   ├── database/
│   │   ├── schema.sql          # Database schema
│   │   └── seed.sql            # Seed data (optional)
│   ├── server.js               # Express server
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/
    │   │   ├── Layout.jsx      # Main layout with sidebar
    │   │   └── PrivateRoute.jsx
    │   ├── context/
    │   │   ├── AuthContext.jsx
    │   │   └── NotificationContext.jsx
    │   ├── pages/
    │   │   ├── Login.jsx
    │   │   ├── Register.jsx
    │   │   ├── Dashboard.jsx
    │   │   ├── AllCases.jsx
    │   │   ├── NewCase.jsx
    │   │   ├── EditCase.jsx
    │   │   ├── Notifications.jsx
    │   │   ├── Analytics.jsx
    │   │   ├── UserManagement.jsx
    │   │   └── Profile.jsx
    │   ├── App.jsx
    │   └── main.jsx
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## Database Schema

### Tables

1. **users**
   - id, username, email, password, first_name, last_name, role, created_at, updated_at

2. **cases**
   - id, case_number, complainant_name, complainant_address, complainant_contact,
   - accused_name, accused_address, accused_contact, incident_date, incident_location,
   - incident_description, evidence, status, created_by, created_at, updated_at

3. **notifications**
   - id, user_id, type, title, message, related_id, is_read, created_at

## Setup Instructions

### Prerequisites

- Node.js (v16 or higher)
- MySQL (v8.0 or higher)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory (copy from `.env.example`):
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=barangay_blotter
JWT_SECRET=your_secret_key_change_this_in_production
JWT_EXPIRE=7d
```

**Note for XAMPP users**: 
- Leave `DB_PASSWORD` empty if you haven't set a MySQL password
- If you set a MySQL password, enter it in `DB_PASSWORD`
- Make sure MySQL service is running in XAMPP Control Panel

4. Create the database and tables:
   
   **For XAMPP users:**
   - Open phpMyAdmin (click "Admin" next to MySQL in XAMPP)
   - Create database: `barangay_blotter`
   - Select the database, go to "Import" tab
   - Choose file: `backend/database/schema.sql` and click "Go"
   
   **Or using MySQL command line:**
   ```bash
   mysql -u root -p < backend/database/schema.sql
   ```
   (Leave password blank if using XAMPP default, or enter your MySQL password)
   
   **Or copy-paste SQL:**
   - Open `backend/database/schema.sql`
   - Copy all SQL code
   - In phpMyAdmin, select `barangay_blotter` database
   - Click "SQL" tab, paste, and click "Go"

5. Test the database connection:
   ```bash
   npm run test-db
   ```
   This will verify your database connection and show existing tables.

6. **Important**: Create an admin user:
   ```bash
   npm run create-admin
   ```
   This creates/updates the admin user (default: username `admin`, password `admin123`)
   
   Or with custom credentials:
   ```bash
   npm run create-admin admin mypassword admin@barangay.gov
   ```

7. Start the backend server:
```bash
npm run dev
```

The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:3000`

## Creating Admin User

The database schema includes a default admin user with:
- **Username**: `admin`
- **Password**: `admin123`
- **Email**: `admin@barangay.gov`

### Option 1: Use the Admin Creation Script (Recommended)
After setting up the database, you can create or update the admin user:

```bash
cd backend
npm run create-admin [username] [password] [email]
```

Example:
```bash
npm run create-admin admin mySecurePassword admin@barangay.gov
```

If no arguments are provided, it defaults to:
- Username: `admin`
- Password: `admin123`
- Email: `admin@barangay.gov`

### Option 2: Register through the UI
1. Start both frontend and backend
2. Go to the registration page
3. Register a new user (it will default to Staff role)
4. Manually update the role in the database to 'Admin' using:
   ```sql
   UPDATE users SET role = 'Admin' WHERE username = 'your_username';
   ```

### Option 3: Manual SQL Insert
Generate a bcrypt hash for your password using Node.js:
```javascript
const bcrypt = require('bcrypt');
const hash = bcrypt.hashSync('your_password', 10);
console.log(hash);
```

Then insert into the database:
```sql
INSERT INTO users (username, email, password, first_name, last_name, role)
VALUES ('admin', 'admin@barangay.gov', 'generated_hash_here', 'Admin', 'User', 'Admin');
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login
- `GET /api/auth/profile` - Get user profile
- `PUT /api/auth/profile` - Update profile
- `PUT /api/auth/change-password` - Change password

### Cases
- `GET /api/cases` - Get all cases (with search and filter)
- `GET /api/cases/:id` - Get case by ID
- `POST /api/cases` - Create new case
- `PUT /api/cases/:id` - Update case
- `DELETE /api/cases/:id` - Delete case
- `GET /api/cases/dashboard/stats` - Get dashboard statistics
- `GET /api/cases/analytics` - Get analytics data

### Notifications
- `GET /api/notifications` - Get all notifications
- `GET /api/notifications/unread-count` - Get unread count
- `PUT /api/notifications/:id/read` - Mark as read
- `PUT /api/notifications/read-all` - Mark all as read
- `DELETE /api/notifications/:id` - Delete notification

### Users (Admin Only)
- `GET /api/users` - Get all users
- `GET /api/users/:id` - Get user by ID
- `POST /api/users` - Create user
- `PUT /api/users/:id` - Update user
- `DELETE /api/users/:id` - Delete user

## Default Roles

- **Admin**: Full access including user management
- **Staff**: Can create, edit, and manage cases
- **Viewer**: Read-only access

## Environment Variables

### Backend (.env)
- `PORT` - Server port (default: 5000)
- `DB_HOST` - MySQL host
- `DB_USER` - MySQL username
- `DB_PASSWORD` - MySQL password
- `DB_NAME` - Database name
- `JWT_SECRET` - Secret key for JWT tokens
- `JWT_EXPIRE` - JWT expiration time

## Development

### Backend
```bash
cd backend
npm run dev  # Uses nodemon for auto-reload
```

### Frontend
```bash
cd frontend
npm run dev  # Vite dev server with hot reload
```

## Production Build

### Frontend
```bash
cd frontend
npm run build
```

The built files will be in `frontend/dist/`

## Security Notes

1. **Change JWT_SECRET** in production
2. **Use strong passwords** for database
3. **Enable HTTPS** in production
4. **Validate all inputs** on both frontend and backend
5. **Implement rate limiting** for API endpoints
6. **Use environment variables** for sensitive data

## License

This project is for educational/demonstration purposes.

## Support

For issues or questions, please check the code comments or create an issue in the repository.

