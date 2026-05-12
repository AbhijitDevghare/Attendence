# 🚀 Complete Setup Guide - Attendance Management System Backend

## Prerequisites

Before you begin, ensure you have the following installed:

1. **Node.js** (v14 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node -v` and `npm -v`

2. **MongoDB Atlas Account**
   - Create account at: https://www.mongodb.com/cloud/atlas
   - (Or use local MongoDB if preferred)

3. **Git**
   - Download from: https://git-scm.com/
   - Verify installation: `git --version`

4. **Code Editor** (recommended)
   - VS Code: https://code.visualstudio.com/
   - Postman: https://www.postman.com/ (for API testing)

## Step-by-Step Installation

### Step 1: Clone the Repository

```bash
# Navigate to your desired directory
cd ~/projects

# Clone the repository
git clone <repository-url>

# Navigate to server directory
cd AttendenceManagementSystem/server
```

### Step 2: Install Dependencies

```bash
# Install all required packages
npm install

# Verify installation
npm list
```

Expected packages:
- express
- mongoose
- jsonwebtoken
- bcryptjs
- cors
- express-validator
- cookie-parser
- dotenv

### Step 3: Setup MongoDB Atlas

1. **Create MongoDB Atlas Account**
   - Go to https://www.mongodb.com/cloud/atlas
   - Sign up with your email
   - Verify your email

2. **Create a Project**
   - Click "Create New Project"
   - Enter project name: `attendance-management`
   - Click "Create Project"

3. **Create a Cluster**
   - Click "Create a Deployment"
   - Select "M0 Shared" (Free tier)
   - Select region closest to you
   - Click "Create Deployment"
   - Wait for cluster to be created (usually 2-3 minutes)

4. **Create Database User**
   - Go to "Database Access"
   - Click "Add New Database User"
   - Username: `attendance_user`
   - Password: Create a strong password (save it!)
   - Click "Add User"

5. **Configure Network Access**
   - Go to "Network Access"
   - Click "Add IP Address"
   - Select "Allow Access from Anywhere" (for development)
   - Click "Confirm"

6. **Get Connection String**
   - Click "Connect" next to your cluster
   - Select "Drivers"
   - Copy the connection string
   - It should look like:
     ```
     mongodb+srv://attendance_user:password@cluster0.xxxxx.mongodb.net/attendance_db?retryWrites=true&w=majority
     ```

### Step 4: Configure Environment Variables

1. **Create .env file**
   ```bash
   # Copy the example file
   cp .env.example .env
   ```

2. **Edit .env file** with your configuration:
   ```env
   # Server Configuration
   PORT=5000
   NODE_ENV=development

   # Database Configuration
   MONGODB_URI=mongodb+srv://attendance_user:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/attendance_db?retryWrites=true&w=majority
   DB_NAME=attendance_db

   # JWT Configuration (Generate strong keys)
   JWT_SECRET=your_ultra_secure_jwt_secret_key_change_this_in_production_min_32_chars
   JWT_EXPIRE=7d
   JWT_REFRESH_SECRET=your_ultra_secure_refresh_token_secret_change_this_min_32_chars
   JWT_REFRESH_EXPIRE=30d

   # CORS Configuration
   CORS_ORIGIN=http://localhost:3000,http://localhost:3001

   # Email Configuration (Optional - for future use)
   SMTP_HOST=smtp.gmail.com
   SMTP_PORT=587
   SMTP_USER=your_email@gmail.com
   SMTP_PASS=your_app_password

   # File Upload Configuration
   MAX_FILE_SIZE=5242880
   ALLOWED_EXTENSIONS=jpg,jpeg,png,pdf

   # Pagination
   DEFAULT_PAGE_SIZE=10
   MAX_PAGE_SIZE=100
   ```

3. **Generate Strong JWT Secrets**
   ```bash
   # Using Node.js to generate random strings
   node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
   ```
   Run this command twice to get two unique secrets and paste them in JWT_SECRET and JWT_REFRESH_SECRET

### Step 5: Verify MongoDB Connection

```bash
# Start the server
npm run dev

# You should see:
# ✅ MongoDB Connected: cluster0-shard-00-00.xxxxx.mongodb.net
# 🎓 Attendance Management System
# Backend Server Running
# Port: 5000
# Environment: development
```

### Step 6: Test Basic Endpoint

Open Postman and test:
```
GET http://localhost:5000/health
```

Expected response:
```json
{
  "status": "Server is running",
  "timestamp": "2023-10-24T10:30:00.000Z"
}
```

## API Testing with Postman

### Import Postman Collection

1. Open Postman
2. Click "Import"
3. Select "Postman_Collection.json" from the server directory
4. Collection will be imported

### Setup Environment Variables

1. Click "Environments" (bottom left)
2. Click "Globals" or create new environment
3. Set variables:
   ```
   baseUrl: http://localhost:5000/api
   accessToken: (will be filled after login)
   ```

### Test Registration Endpoint

1. Navigate to: Authentication → Register User
2. Click "Send"
3. You should get:
   ```json
   {
     "success": true,
     "message": "User registered successfully",
     "data": {
       "user": {...},
       "accessToken": "..."
     }
   }
   ```

### Test Login Endpoint

1. Navigate to: Authentication → Login User
2. Update email/password if needed
3. Click "Send"
4. Copy the `accessToken` from response
5. Go to "Globals" and paste it in `accessToken` variable

### Test Protected Endpoints

1. Navigate to: Authentication → Get Current User
2. Verify `Authorization` header has `Bearer {{accessToken}}`
3. Click "Send"
4. You should get current user data

## Development Workflow

### Running the Server

**Development mode (with auto-reload):**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

### Project Structure Review

```
server/
├── config/          # Configuration files
├── controllers/     # Business logic
├── middleware/      # Custom middleware
├── models/         # Database schemas
├── routes/         # API routes
├── services/       # Service layer
├── utils/          # Utility functions
├── validations/    # Input validation rules
├── app.js          # Express app
├── server.js       # Entry point
└── package.json    # Dependencies
```

### Common Development Tasks

**Create a new user (Admin):**
```bash
# Use Postman to register with role: "admin"
```

**Create a class:**
1. Login as admin
2. Use POST /api/classes
3. Provide className, semester, division, academicYear

**Enroll a student:**
1. Login as admin
2. Use POST /api/enrollments
3. Provide student ID, class ID, subjects array

**Create a session:**
1. Login as teacher/admin
2. Use POST /api/sessions
3. Provide subject, class, teacher, date, startTime, endTime

**Mark attendance:**
1. Login as teacher
2. Use POST /api/attendance
3. Provide student, subject, session, status

## Troubleshooting

### Issue: Cannot connect to MongoDB

**Solution:**
1. Check MongoDB URI in .env
2. Verify IP is whitelisted in MongoDB Atlas
3. Check username and password
4. Ensure network connection is active

```bash
# Test connection
mongosh "mongodb+srv://user:password@cluster.mongodb.net/test"
```

### Issue: Port 5000 already in use

**Solution:**
```bash
# Change port in .env
PORT=5001

# Or kill the process using port 5000
# On Windows:
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# On Mac/Linux:
lsof -i :5000
kill -9 <PID>
```

### Issue: JWT token errors

**Solution:**
1. Regenerate JWT secrets in .env
2. Clear all stored tokens
3. Login again to get new tokens

### Issue: Validation errors

**Solution:**
1. Check request body format
2. Verify all required fields are provided
3. Check data types (string, number, array, etc.)
4. Review validation rules in `validations/` folder

## Database Backup & Recovery

### Backup Data

```bash
# Using MongoDB Atlas backup feature
# 1. Go to MongoDB Atlas
# 2. Select your cluster
# 3. Go to "Backup" tab
# 4. Click "Back Up Now"
```

### Restore Data

```bash
# 1. Go to MongoDB Atlas
# 2. Select your cluster
# 3. Go to "Backup" tab
# 4. Select a backup snapshot
# 5. Click "Restore" and follow prompts
```

## Performance Optimization

### Enable Indexing

Indexes are already created in models:
- User: email, role
- Class: className, semester, division, academicYear
- Subject: subjectCode, teacher, class
- Enrollment: student, class (unique combination)
- Session: subject/date, teacher/date, class/date
- Attendance: student/session (unique), student/subject, session, subject/date

### Query Optimization

```javascript
// Use projection to limit fields
User.find({}, 'fullName email role')

// Use populate efficiently
Subject.find().populate('teacher', 'fullName email')

// Use pagination
const skip = (page - 1) * limit;
const records = await Model.find().skip(skip).limit(limit);
```

## Security Checklist

Before deploying to production:

- [ ] Change JWT secrets to strong, random values
- [ ] Set `NODE_ENV=production`
- [ ] Use production MongoDB instance with authentication
- [ ] Enable HTTPS/SSL certificates
- [ ] Configure CORS for specific domains only
- [ ] Implement rate limiting
- [ ] Add input sanitization
- [ ] Set up error logging
- [ ] Configure firewall rules
- [ ] Regular security updates for dependencies

## Deployment Options

### Option 1: Heroku

```bash
# Login
heroku login

# Create app
heroku create attendance-api

# Set environment variables
heroku config:set PORT=5000
heroku config:set MONGODB_URI=your_mongo_uri
heroku config:set JWT_SECRET=your_secret

# Deploy
git push heroku main

# Check logs
heroku logs --tail
```

### Option 2: AWS EC2

```bash
# SSH into instance
ssh -i key.pem ec2-user@instance-ip

# Install Node.js
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 16

# Clone repo and install
git clone <repo>
cd server
npm install

# Run with PM2
npm install -g pm2
pm2 start server.js
pm2 startup
pm2 save
```

### Option 3: Docker

```bash
# Build image
docker build -t attendance-api .

# Run container
docker run -p 5000:5000 --env-file .env attendance-api
```

## Monitoring & Logging

### Console Logs

The application logs important events:
```
✅ MongoDB Connected
🎓 Server Running
❌ Errors and warnings
```

### Set Up External Logging (Optional)

```bash
# Install Winston or Morgan
npm install winston morgan

# Configure in app.js
const winston = require('winston');
```

## Documentation Files

- **API_DOCUMENTATION.md** - Complete API reference
- **README.md** - Project overview and features
- **Postman_Collection.json** - API testing collection
- **SETUP_GUIDE.md** - This file

## Support & Resources

- **API Documentation**: See `API_DOCUMENTATION.md`
- **Backend Setup**: See `README.md`
- **MongoDB Docs**: https://docs.mongodb.com/
- **Express Docs**: https://expressjs.com/
- **JWT Guide**: https://jwt.io/
- **Node.js Guide**: https://nodejs.org/en/docs/

## Next Steps

1. ✅ Complete installation
2. ✅ Test APIs with Postman
3. ✅ Create test data
4. ✅ Test all workflows
5. ✅ Set up frontend application
6. ✅ Deploy to production

---

**Happy Coding! 🎓📚**
