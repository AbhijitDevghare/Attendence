# 🎓 Attendance Management System - Backend

A production-ready MERN Stack backend for managing student attendance, classes, subjects, and sessions with comprehensive role-based access control.

## Table of Contents
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Installation](#installation)
- [Environment Configuration](#environment-configuration)
- [Running the Server](#running-the-server)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Authentication](#authentication)
- [Error Handling](#error-handling)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## Features

### ✅ Authentication & Authorization
- User registration with email validation
- Secure login with JWT tokens
- Role-based access control (Admin, Teacher, Student)
- Token expiration and refresh mechanism
- Logout functionality

### ✅ User Management
- Create, read, update, and delete users
- User role management (Admin, Teacher, Student)
- User activation/deactivation
- User search and filtering
- Profile management

### ✅ Class Management
- Create and manage classes
- Assign class teachers
- Filter classes by semester, division, and academic year
- Track total students per class

### ✅ Subject Management
- Create and manage subjects
- Assign teachers to subjects
- Track subject credits
- Filter subjects by class and teacher

### ✅ Student Enrollment
- Enroll students into classes
- Assign subjects to students
- Manage enrollment status
- Track enrollment history

### ✅ Session Management
- Create lecture sessions
- Schedule sessions with date and time
- Track session status (scheduled, ongoing, completed, cancelled)
- Get daily, teacher, and class-specific sessions
- Manage session attendance counts

### ✅ Attendance Management
- Mark attendance for individual students
- Bulk mark attendance for multiple students
- Attendance status: Present, Absent, Late
- Update and delete attendance records
- Real-time attendance counting

### ✅ Attendance Reporting
- Calculate attendance percentage
- Generate monthly attendance reports
- Get absentee lists
- Class-wise attendance summaries
- Detailed attendance analytics

### ✅ Data Management
- Pagination support (configurable page size)
- Search and filtering capabilities
- Data sorting and organization
- Clean API responses with metadata

## Tech Stack

### Backend Technologies
- **Node.js** - JavaScript runtime
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - ODM for MongoDB

### Security & Authentication
- **JWT (jsonwebtoken)** - Token-based authentication
- **bcryptjs** - Password hashing and encryption
- **cookie-parser** - HTTP cookie parsing
- **CORS** - Cross-origin resource sharing

### Validation & Error Handling
- **express-validator** - Input validation
- **Custom error middleware** - Centralized error handling

### Development Tools
- **dotenv** - Environment variable management
- **nodemon** - Development auto-reload

## Project Structure

```
server/
├── config/
│   └── database.js                 # MongoDB connection setup
├── controllers/
│   ├── authController.js           # Authentication logic
│   ├── userController.js           # User management
│   ├── classController.js          # Class management
│   ├── subjectController.js        # Subject management
│   ├── enrollmentController.js     # Enrollment management
│   ├── sessionController.js        # Session management
│   └── attendanceController.js     # Attendance management
├── middleware/
│   ├── authMiddleware.js           # JWT verification
│   ├── authorizeRole.js            # Role-based authorization
│   ├── errorHandler.js             # Global error handling
│   └── validationErrorHandler.js   # Validation error handling
├── models/
│   ├── User.js                     # User schema
│   ├── Class.js                    # Class schema
│   ├── Subject.js                  # Subject schema
│   ├── Enrollment.js               # Enrollment schema
│   ├── Session.js                  # Session schema
│   └── Attendance.js               # Attendance schema
├── routes/
│   ├── authRoutes.js               # Auth endpoints
│   ├── userRoutes.js               # User endpoints
│   ├── classRoutes.js              # Class endpoints
│   ├── subjectRoutes.js            # Subject endpoints
│   ├── enrollmentRoutes.js         # Enrollment endpoints
│   ├── sessionRoutes.js            # Session endpoints
│   └── attendanceRoutes.js         # Attendance endpoints
├── services/
│   ├── authService.js              # Auth business logic
│   ├── userService.js              # User operations
│   ├── classService.js             # Class operations
│   ├── subjectService.js           # Subject operations
│   ├── enrollmentService.js        # Enrollment operations
│   ├── sessionService.js           # Session operations
│   └── attendanceService.js        # Attendance operations
├── utils/
│   ├── tokenUtils.js               # JWT token generation/verification
│   ├── responseUtils.js            # API response formatting
│   └── attendanceUtils.js          # Attendance calculations
├── validations/
│   ├── authValidation.js           # Auth validation rules
│   └── dataValidation.js           # Data validation rules
├── app.js                          # Express app setup
├── server.js                       # Server entry point
├── package.json                    # Dependencies
├── .env.example                    # Environment variables template
├── API_DOCUMENTATION.md            # Detailed API docs
└── README.md                       # This file
```

## Installation

### Prerequisites
- Node.js v14 or higher
- npm or yarn
- MongoDB Atlas account (or local MongoDB installation)

### Step-by-Step Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd AttendenceManagementSystem/server
```

2. **Install dependencies**
```bash
npm install
```

3. **Setup environment variables**
```bash
cp .env.example .env
```

Edit `.env` file with your configurations (see next section)

4. **Verify installation**
```bash
npm list
```

## Environment Configuration

Create a `.env` file in the root directory with the following variables:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# Database Configuration
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/attendance_db?retryWrites=true&w=majority
DB_NAME=attendance_db

# JWT Configuration
JWT_SECRET=your_ultra_secure_jwt_secret_key_min_32_chars_change_in_production
JWT_EXPIRE=7d
JWT_REFRESH_SECRET=your_ultra_secure_refresh_token_secret_min_32_chars
JWT_REFRESH_EXPIRE=30d

# CORS Configuration
CORS_ORIGIN=http://localhost:3000,http://localhost:3001

# Email Configuration (Optional)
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

### MongoDB Atlas Setup

1. Go to https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new project
4. Create a new cluster
5. Set up database user with username and password
6. Get connection string: `mongodb+srv://username:password@cluster.mongodb.net/attendance_db?retryWrites=true&w=majority`
7. Replace `username` and `password` with your credentials
8. Add your IP to the IP Whitelist

## Running the Server

### Development Mode (with auto-reload)
```bash
npm run dev
```

### Production Mode
```bash
npm start
```

Expected output:
```
╔════════════════════════════════════════╗
║                                        ║
║   🎓 Attendance Management System      ║
║   Backend Server Running               ║
║   Port: 5000                           ║
║   Environment: development             ║
║                                        ║
╚════════════════════════════════════════╝

✅ MongoDB Connected: cluster0-shard-00-00.xxxxx.mongodb.net
```

## API Endpoints

### Base URL
```
http://localhost:5000/api
```

### Authentication Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/auth/register` | Register new user | ❌ |
| POST | `/auth/login` | User login | ❌ |
| POST | `/auth/logout` | User logout | ✅ |
| GET | `/auth/me` | Get current user | ✅ |

### User Endpoints
| Method | Endpoint | Description | Auth Required | Role |
|--------|----------|-------------|---------------|------|
| GET | `/users` | Get all users | ✅ | Admin |
| GET | `/users/:userId` | Get user by ID | ✅ | All |
| GET | `/users/role/:role` | Get users by role | ✅ | Admin |
| PUT | `/users/:userId` | Update user | ✅ | User/Admin |
| PUT | `/users/:userId/deactivate` | Deactivate user | ✅ | Admin |
| PUT | `/users/:userId/activate` | Activate user | ✅ | Admin |
| DELETE | `/users/:userId` | Delete user | ✅ | Admin |

### Class Endpoints
| Method | Endpoint | Description | Auth Required | Role |
|--------|----------|-------------|---------------|------|
| POST | `/classes` | Create class | ✅ | Admin |
| GET | `/classes` | Get all classes | ✅ | All |
| GET | `/classes/:classId` | Get class by ID | ✅ | All |
| GET | `/classes/semester/:semester` | Get classes by semester | ✅ | All |
| PUT | `/classes/:classId` | Update class | ✅ | Admin |
| DELETE | `/classes/:classId` | Delete class | ✅ | Admin |

### Subject Endpoints
| Method | Endpoint | Description | Auth Required | Role |
|--------|----------|-------------|---------------|------|
| POST | `/subjects` | Create subject | ✅ | Admin |
| GET | `/subjects` | Get all subjects | ✅ | All |
| GET | `/subjects/:subjectId` | Get subject by ID | ✅ | All |
| GET | `/subjects/class/:classId` | Get subjects by class | ✅ | All |
| GET | `/subjects/teacher/:teacherId` | Get subjects by teacher | ✅ | All |
| PUT | `/subjects/:subjectId` | Update subject | ✅ | Admin/Teacher |
| PUT | `/subjects/:subjectId/assign-teacher` | Assign teacher | ✅ | Admin |
| DELETE | `/subjects/:subjectId` | Delete subject | ✅ | Admin |

### Enrollment Endpoints
| Method | Endpoint | Description | Auth Required | Role |
|--------|----------|-------------|---------------|------|
| POST | `/enrollments` | Create enrollment | ✅ | Admin |
| GET | `/enrollments` | Get all enrollments | ✅ | Admin |
| GET | `/enrollments/:enrollmentId` | Get enrollment by ID | ✅ | All |
| GET | `/enrollments/student/:studentId` | Get student enrollments | ✅ | All |
| GET | `/enrollments/class/:classId` | Get class enrollments | ✅ | Admin/Teacher |
| PUT | `/enrollments/:enrollmentId` | Update enrollment | ✅ | Admin |
| PUT | `/enrollments/:enrollmentId/assign-subjects` | Assign subjects | ✅ | Admin |
| DELETE | `/enrollments/:enrollmentId` | Delete enrollment | ✅ | Admin |

### Session Endpoints
| Method | Endpoint | Description | Auth Required | Role |
|--------|----------|-------------|---------------|------|
| POST | `/sessions` | Create session | ✅ | Admin/Teacher |
| GET | `/sessions` | Get all sessions | ✅ | All |
| GET | `/sessions/today` | Get today's sessions | ✅ | Teacher |
| GET | `/sessions/:sessionId` | Get session by ID | ✅ | All |
| GET | `/sessions/teacher/:teacherId` | Get teacher sessions | ✅ | All |
| GET | `/sessions/class/:classId` | Get class sessions | ✅ | All |
| PUT | `/sessions/:sessionId` | Update session | ✅ | Admin/Teacher |
| DELETE | `/sessions/:sessionId` | Delete session | ✅ | Admin |

### Attendance Endpoints
| Method | Endpoint | Description | Auth Required | Role |
|--------|----------|-------------|---------------|------|
| POST | `/attendance` | Mark attendance | ✅ | Teacher/Admin |
| POST | `/attendance/bulk` | Bulk mark attendance | ✅ | Teacher/Admin |
| GET | `/attendance/:attendanceId` | Get attendance | ✅ | All |
| GET | `/attendance/student/:studentId` | Get student attendance | ✅ | All |
| GET | `/attendance/student/:studentId/subject/:subjectId` | Get student-subject attendance | ✅ | All |
| GET | `/attendance/subject/:subjectId` | Get subject attendance | ✅ | Teacher/Admin |
| GET | `/attendance/session/:sessionId` | Get session attendance | ✅ | Teacher/Admin |
| GET | `/attendance/percentage/:studentId` | Get attendance percentage | ✅ | All |
| GET | `/attendance/monthly/:studentId/:subjectId` | Get monthly report | ✅ | All |
| GET | `/attendance/class/:classId/summary` | Get class attendance summary | ✅ | Teacher/Admin |
| GET | `/attendance/subject/:subjectId/absentees` | Get absentee list | ✅ | Teacher/Admin |
| PUT | `/attendance/:attendanceId` | Update attendance | ✅ | Teacher/Admin |
| DELETE | `/attendance/:attendanceId` | Delete attendance | ✅ | Teacher/Admin |

## Database Schema

### User Schema
```javascript
{
  fullName: String (required, 2-50 chars),
  email: String (required, unique, valid email),
  password: String (required, hashed with bcrypt),
  role: Enum['admin', 'teacher', 'student'] (required),
  profileImage: String (optional),
  phone: String (optional, 10 digits),
  isActive: Boolean (default: true),
  lastLogin: Date,
  refreshToken: String,
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

### Class Schema
```javascript
{
  className: String (required),
  semester: Number (required, 1-8),
  division: Enum['A', 'B', 'C', 'D'],
  academicYear: String (required, YYYY-YYYY format),
  classTeacher: ObjectId (ref: User),
  totalStudents: Number (default: 0),
  isActive: Boolean (default: true),
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

### Subject Schema
```javascript
{
  subjectName: String (required),
  subjectCode: String (required, unique),
  teacher: ObjectId (ref: User, required),
  class: ObjectId (ref: Class, required),
  credits: Number (1-6, default: 3),
  semester: Number (1-8, required),
  isActive: Boolean (default: true),
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

### Enrollment Schema
```javascript
{
  student: ObjectId (ref: User, required),
  class: ObjectId (ref: Class, required),
  subjects: [ObjectId] (ref: Subject),
  semester: Number (1-8, required),
  academicYear: String (required),
  isActive: Boolean (default: true),
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

### Session Schema
```javascript
{
  subject: ObjectId (ref: Subject, required),
  class: ObjectId (ref: Class, required),
  teacher: ObjectId (ref: User, required),
  date: Date (required),
  startTime: String (HH:MM format, required),
  endTime: String (HH:MM format, required),
  totalStudents: Number (default: 0),
  presentCount: Number (default: 0),
  absentCount: Number (default: 0),
  lateCount: Number (default: 0),
  remarks: String (optional),
  status: Enum['scheduled', 'ongoing', 'completed', 'cancelled'],
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

### Attendance Schema
```javascript
{
  student: ObjectId (ref: User, required),
  subject: ObjectId (ref: Subject, required),
  session: ObjectId (ref: Session, required),
  status: Enum['present', 'absent', 'late'] (required),
  markedBy: ObjectId (ref: User, required),
  remarks: String (optional),
  markedAt: Date (default: now),
  createdAt: Timestamp,
  updatedAt: Timestamp
}
```

## Authentication

### How It Works

1. **Registration**
   - User provides email, password, name, and role
   - Password is hashed using bcryptjs (salt rounds: 10)
   - New user is created in the database

2. **Login**
   - User provides email and password
   - Password is compared with stored hash
   - JWT access token is generated and returned
   - Refresh token is stored in database

3. **Protected Routes**
   - Access token is passed in Authorization header
   - Token is verified and decoded
   - User info is attached to request object

4. **Token Structure**
```javascript
{
  id: userId,
  role: userRole,
  iat: issuedAtTime,
  exp: expirationTime
}
```

### Example: Using Authorization Header
```javascript
// In frontend
const token = localStorage.getItem('accessToken');
const headers = {
  'Authorization': `Bearer ${token}`,
  'Content-Type': 'application/json'
};

// In axios
axios.get('/api/users', { headers });

// In fetch
fetch('/api/users', {
  headers: headers
});
```

## Error Handling

### Error Response Format
```json
{
  "success": false,
  "message": "Error message here",
  "errors": [
    {
      "field": "fieldName",
      "message": "Field-specific error message",
      "value": "provided value"
    }
  ]
}
```

### HTTP Status Codes
| Code | Meaning | Example |
|------|---------|---------|
| 200 | OK | Successful GET request |
| 201 | Created | Successful POST (resource created) |
| 400 | Bad Request | Validation error, missing fields |
| 401 | Unauthorized | Missing or invalid token |
| 403 | Forbidden | Insufficient permissions |
| 404 | Not Found | Resource doesn't exist |
| 409 | Conflict | Duplicate entry (unique constraint) |
| 500 | Server Error | Unexpected server error |

### Common Errors

**Validation Error (400)**
```json
{
  "success": false,
  "message": "Validation Error",
  "errors": [
    {
      "field": "email",
      "message": "Please provide a valid email address"
    }
  ]
}
```

**Authentication Error (401)**
```json
{
  "success": false,
  "message": "Access token is required. Please login first."
}
```

**Authorization Error (403)**
```json
{
  "success": false,
  "message": "Access denied. Required roles: admin"
}
```

**Duplicate Error (409)**
```json
{
  "success": false,
  "message": "email already exists"
}
```

## Deployment

### Preparation Checklist
- [ ] Set `NODE_ENV=production`
- [ ] Generate strong JWT secrets (min 32 characters)
- [ ] Use production MongoDB instance
- [ ] Enable MongoDB authentication
- [ ] Set appropriate CORS origins
- [ ] Configure all environment variables
- [ ] Test all endpoints in production environment
- [ ] Set up error logging and monitoring
- [ ] Configure HTTPS/SSL certificates
- [ ] Set up database backups

### Deployment Options

#### 1. Using Heroku
```bash
# Login to Heroku
heroku login

# Create new app
heroku create attendance-management-api

# Set environment variables
heroku config:set JWT_SECRET=your_secret_key
heroku config:set MONGODB_URI=your_mongo_uri

# Deploy
git push heroku main
```

#### 2. Using AWS EC2
```bash
# SSH into instance
ssh -i key.pem ec2-user@instance-ip

# Install Node.js
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 16

# Clone and setup
git clone <repo>
cd server
npm install

# Run with PM2
npm install -g pm2
pm2 start server.js --name "attendance-api"
pm2 startup
pm2 save
```

#### 3. Using Docker
Create `Dockerfile`:
```dockerfile
FROM node:16-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 5000

CMD ["npm", "start"]
```

Build and run:
```bash
docker build -t attendance-api .
docker run -p 5000:5000 --env-file .env attendance-api
```

## Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.

## Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Email: support@example.com
- Documentation: See `API_DOCUMENTATION.md`

---

**Made with ❤️ for educational institutions**
