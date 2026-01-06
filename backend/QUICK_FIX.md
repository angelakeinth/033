# Quick Fix: Registration Error

## Problem
You're getting this error:
```
Error: secretOrPrivateKey must have a value
```

## Solution
You need to create a `.env` file in the `backend` folder with a `JWT_SECRET` value.

## Steps to Fix

### 1. Create `.env` file
In the `backend` folder, create a file named `.env` (no extension, just `.env`)

### 2. Add this content to `.env`:
```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=barangay_blotter
JWT_SECRET=my_super_secret_jwt_key_12345_change_this
JWT_EXPIRE=7d
```

**Important**: 
- Replace `my_super_secret_jwt_key_12345_change_this` with any random string you want
- It can be any text, for example: `JWT_SECRET=barangay_blotter_secret_2024`
- Leave `DB_PASSWORD` empty if XAMPP MySQL has no password

### 3. Restart your backend server
Stop the server (Ctrl+C) and start it again:
```bash
npm run dev
```

### 4. Try registering again
The registration should work now!

## Example `.env` file location:
```
03/
└── backend/
    ├── .env          ← Create this file here
    ├── server.js
    ├── package.json
    └── ...
```

## Why this happened
The JWT (JSON Web Token) library needs a secret key to sign tokens. Without it, authentication can't work. The `.env` file stores this secret securely.

