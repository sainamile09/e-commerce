# Quick Start Guide - Microservices Application

## 🚀 Starting the Application

### Step 1: Start Users Backend Service
Open a new terminal and run:
```bash
cd backend/Users
npm run dev
```
✅ You should see:
- "Database connected successfully"
- "server is running on port 5000"

### Step 2: Start Support Backend Service
Open another terminal and run:
```bash
cd backend/support
npm run dev
```
✅ You should see:
- "db connection successful"
- "Socket.IO server running on port 5001"

### Step 3: Start Frontend
Open another terminal and run:
```bash
cd frontend/my-app
npm run dev
```
✅ You should see:
- "VITE v... ready in ... ms"
- "Local: http://localhost:3000/"

### Step 4: Test Registration
1. Open your browser to `http://localhost:3000`
2. You should see the registration form
3. Fill in all required fields:
   - First Name *
   - Last Name *
   - Email
   - Mobile Number
   - Date of Birth
   - Age
   - Password *
   - Confirm Password *
   - Profile Image (optional)
4. Click "Create Account"
5. You should see "Account created successfully!" alert

## 🔧 All Fixes Applied

### 1. Field Name Mismatches ✅
- Changed `phonenumber` → `mobile` in backend schema
- Changed `profileimage` → `profileImage` in backend schema

### 2. Socket.IO Server Configuration ✅
- Fixed `app.listen()` → `server.listen()` in support service
- Added CORS configuration for Socket.IO
- Changed port from 3000 to 5001

### 3. Environment Variables ✅
- Added dotenv configuration to Users service
- Fixed .env file format (removed spaces)

### 4. Error Handling ✅
- Fixed error responses to send error messages instead of objects
- Added console.error for debugging

### 5. Password Validation ✅
- Added password confirmation check in controller
- Removed problematic validator from schema
- Both password fields are now hashed before saving

### 6. DeleteUser Bug ✅
- Fixed inverted logic in deleteUser controller

### 7. Frontend Configuration ✅
- Set SignUp as default component for testing
- Cleaned up unused imports

## 📁 Project Structure

```
microservices/
├── backend/
│   ├── Users/              # User management service (Port 5000)
│   │   ├── congif/
│   │   │   └── db.js       # MongoDB connection
│   │   ├── controller/
│   │   │   └── userController.js
│   │   ├── model/
│   │   │   └── userModel.js
│   │   ├── routes/
│   │   │   └── userRouter.js
│   │   ├── .env            # Environment variables
│   │   └── server.js       # Express server
│   │
│   └── support/            # Real-time messaging service (Port 5001)
│       ├── db/
│       │   └── supportDb.js
│       ├── .env
│       └── server.js       # Socket.IO server
│
└── frontend/
    └── my-app/             # React frontend (Port 3000)
        ├── src/
        │   ├── pages/
        │   │   ├── signup/
        │   │   │   └── signup.jsx
        │   │   ├── login/
        │   │   │   └── login.jsx
        │   │   └── Message.jsx
        │   ├── App.jsx
        │   └── main.jsx
        └── vite.config.js  # Proxy: /v1/api → localhost:5000
```

## 🔌 API Endpoints

### Users Service (http://localhost:5000)
- `POST /v1/api/register` - Register new user
- `POST /v1/api/login` - User login
- `GET /v1/api/users` - Get all users
- `GET /v1/api/users/:id` - Get single user
- `PUT /v1/api/users/:id` - Update user
- `DELETE /v1/api/users/:id` - Delete user

### Support Service (http://localhost:5001)
- WebSocket connection for real-time messaging
- Events: `connection`, `message`, `disconnect`

## 🧪 Testing the Registration

### Using the UI:
1. Navigate to `http://localhost:3000`
2. Fill the registration form
3. Submit and check for success message

### Using Postman/cURL:
```bash
curl -X POST http://localhost:5000/v1/api/register \
  -H "Content-Type: application/json" \
  -d '{
    "firstname": "John",
    "lastname": "Doe",
    "email": "john@example.com",
    "mobile": "1234567890",
    "dob": "1990-01-01",
    "age": 34,
    "password": "password123",
    "confirmpassword": "password123"
  }'
```

## 🐛 Troubleshooting

### Backend won't start
- Check if MongoDB connection string is correct in `.env` files
- Ensure ports 5000 and 5001 are not in use

### Frontend can't connect to backend
- Verify both backend services are running
- Check browser console for CORS errors
- Ensure proxy is configured in `vite.config.js`

### Registration fails
- Check backend terminal for error messages
- Verify all required fields are filled
- Ensure passwords match
- Check MongoDB connection

## 📝 Next Steps

To switch to the Message component:
1. Open `frontend/my-app/src/App.jsx`
2. Comment out `<SignUp/>` and uncomment `<Message/>`
3. The page will hot-reload automatically

