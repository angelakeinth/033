# XAMPP Setup Guide

Since you're using XAMPP, here's a quick guide to ensure everything is configured correctly.

## XAMPP MySQL Default Settings

XAMPP MySQL typically uses:
- **Host**: `localhost` (or `127.0.0.1`)
- **Port**: `3306` (default)
- **Username**: `root`
- **Password**: (empty/blank by default)

## Step 1: Create the .env File

In the `backend` folder, create a `.env` file with these settings:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=barangay_blotter
JWT_SECRET=your_secret_key_change_this_in_production
JWT_EXPIRE=7d
```

**Note**: Leave `DB_PASSWORD` empty if you haven't set a password for MySQL root user in XAMPP.

## Step 2: Create the Database

1. Open XAMPP Control Panel
2. Start MySQL service
3. Open phpMyAdmin (click "Admin" next to MySQL) or use MySQL command line
4. Create the database:

**Option A: Using phpMyAdmin**
- Click "New" in the left sidebar
- Database name: `barangay_blotter`
- Collation: `utf8mb4_general_ci`
- Click "Create"

**Option B: Using SQL**
```sql
CREATE DATABASE barangay_blotter;
```

## Step 3: Import the Schema

**Option A: Using phpMyAdmin**
1. Select the `barangay_blotter` database
2. Click the "Import" tab
3. Choose file: `backend/database/schema.sql`
4. Click "Go"

**Option B: Using MySQL Command Line**
```bash
# Navigate to your project folder
cd backend/database
mysql -u root -p barangay_blotter < schema.sql
# (Press Enter when prompted for password, or enter your password if you set one)
```

**Option C: Copy and Paste**
1. Open `backend/database/schema.sql` in a text editor
2. Copy all the SQL code
3. In phpMyAdmin, select `barangay_blotter` database
4. Click "SQL" tab
5. Paste the SQL code
6. Click "Go"

## Step 4: Test the Connection

Run the test script to verify everything is working:

```bash
cd backend
npm install  # If you haven't already
npm run test-db
```

You should see:
- ✅ Database connection successful!
- List of tables (users, cases, notifications)

## Step 5: Create Admin User

After the database is set up, create an admin user:

```bash
cd backend
npm run create-admin
```

Or with custom credentials:
```bash
npm run create-admin admin mypassword admin@barangay.gov
```

## Step 6: Start the Backend Server

```bash
cd backend
npm run dev
```

You should see: `Server is running on port 5000`

## Troubleshooting

### Error: "Access denied for user 'root'@'localhost'"
- Check if MySQL password is set in XAMPP
- If password is set, update `DB_PASSWORD` in `.env` file
- Or reset MySQL password in XAMPP

### Error: "Unknown database 'barangay_blotter'"
- Make sure you created the database (Step 2)
- Check the database name matches in `.env` file

### Error: "Table doesn't exist"
- Make sure you imported the schema.sql file (Step 3)
- Check that all tables were created in phpMyAdmin

### MySQL Service Won't Start in XAMPP
- Check if port 3306 is already in use
- Stop other MySQL services
- Check XAMPP error logs

### Connection Timeout
- Make sure MySQL service is running in XAMPP
- Check firewall settings
- Verify `DB_HOST` is `localhost` or `127.0.0.1`

## Verify Tables Were Created

In phpMyAdmin, you should see these tables:
- ✅ `users`
- ✅ `cases`
- ✅ `notifications`

Each table should have the correct structure as defined in `schema.sql`.

## Next Steps

Once the database is connected:
1. ✅ Test connection: `npm run test-db`
2. ✅ Create admin: `npm run create-admin`
3. ✅ Start backend: `npm run dev`
4. ✅ Start frontend: `cd frontend && npm run dev`
5. ✅ Login with admin credentials

