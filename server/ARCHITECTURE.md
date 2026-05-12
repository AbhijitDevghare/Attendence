# 🏗️ Architecture & Design Documentation

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                        Frontend (React)                          │
│              (Running on http://localhost:3000)                 │
└────────────────────────────┬────────────────────────────────────┘
                             │
                    HTTP/HTTPS Requests
                             │
                             ▼
┌─────────────────────────────────────────────────────────────────┐
│                   Express.js Server (Backend)                    │
│              (Running on http://localhost:5000)                 │
├─────────────────────────────────────────────────────────────────┤
│ ┌──────────────┐  ┌──────────────┐  ┌──────────────┐           │
│ │   Routing    │  │ Middleware   │  │ Controllers  │           │
│ │   /api/*     │  │ - Auth       │  │ - Business   │           │
│ │              │  │ - CORS       │  │   Logic      │           │
│ │              │  │ - Error      │  │              │           │
│ └──────────────┘  └──────────────┘  └──────────────┘           │
├─────────────────────────────────────────────────────────────────┤
│ ┌──────────────┐  ┌──────────────┐  ┌──────────────┐           │
│ │  Services    │  │ Validations  │  │  Utilities   │           │
│ │ - User Ops   │  │ - Auth Rules │  │ - Attendance │           │
│ │ - Class Ops  │  │ - Data Rules │  │   Utils      │           │
│ │ - Attendance │  │              │  │ - Token      │           │
│ └──────────────┘  └──────────────┘  └──────────────┘           │
├─────────────────────────────────────────────────────────────────┤
│              ┌────────────────────────────────────┐             │
│              │     Mongoose Models (ODM)         │             │
│              │  - User, Class, Subject, etc.     │             │
│              └────────────────────────────────────┘             │
└─────────────────────────────────┬──────────────────────────────┘
                                  │
                         MongoDB Connection
                                  │
                                  ▼
        ┌─────────────────────────────────────────────┐
        │      MongoDB Atlas (Cloud Database)         │
        │  ┌─────────────────────────────────────┐   │
        │  │ Collections:                        │   │
        │  │ - users                             │   │
        │  │ - classes                           │   │
        │  │ - subjects                          │   │
        │  │ - enrollments                       │   │
        │  │ - sessions                          │   │
        │  │ - attendances                       │   │
        │  └─────────────────────────────────────┘   │
        └─────────────────────────────────────────────┘
```

## Layered Architecture

### 1. Presentation Layer (Routes)
Handles HTTP requests and responses.

```
Routes (authRoutes.js, userRoutes.js, etc.)
├── Validate inputs (validationErrorHandler)
├── Authenticate user (authMiddleware)
├── Authorize user (authorizeRole)
└── Call controller
```

### 2. Controller Layer
Receives request, calls service, sends response.

```
Controllers (authController.js, userController.js, etc.)
├── Extract request data
├── Call service method
├── Handle response
└── Return formatted response
```

### 3. Service Layer
Contains business logic and database operations.

```
Services (authService.js, userService.js, etc.)
├── Implement business rules
├── Execute database queries
├── Handle data transformation
└── Return processed data
```

### 4. Model Layer
Defines database schemas and structure.

```
Models (User.js, Class.js, Subject.js, etc.)
├── Define schema
├── Add indexes
├── Add methods (middleware, virtuals)
└── Export model
```

### 5. Data Layer
MongoDB database storing all data.

## Data Flow Example: User Registration

```
1. Frontend sends registration request
   POST /api/auth/register
   Body: { fullName, email, password, role, phone }

2. Express Server receives request
   app.post('/register', validateRegister, validationErrorHandler, register)

3. Validation occurs
   - Check fullName (2-50 chars)
   - Check email (valid format)
   - Check password (min 6, uppercase, lowercase, number)

4. Controller is called
   AuthController.register(req, res, next)
   - Extracts data from req.body
   - Calls AuthService.register(userData)

5. Service processes registration
   AuthService.register()
   - Checks if user exists
   - Hashes password with bcryptjs
   - Creates new user in database
   - Generates JWT tokens
   - Returns user and tokens

6. Database operation
   User.save() -> MongoDB stores document

7. Response sent to frontend
   {
     success: true,
     message: "User registered successfully",
     data: { user, accessToken }
   }

8. Frontend receives and processes response
   - Stores token in localStorage
   - Redirects to dashboard
```

## Authentication Flow

```
┌──────────────────────────────────┐
│   User Login Request             │
│ { email, password }              │
└───────────────┬──────────────────┘
                │
                ▼
        ┌─────────────────┐
        │ Find user by    │
        │ email in DB     │
        └────────┬────────┘
                 │
         ┌───────▼──────────┐
         │  User found?     │
         └───────┬──────────┘
                 │
      ┌──────────┴──────────┐
      │ No                  │ Yes
      ▼                     ▼
   ┌─────────────┐   ┌──────────────────┐
   │ Return 401  │   │ Compare password │
   │ Unauthorized    │ with bcrypt      │
   └─────────────┘   └────────┬─────────┘
                              │
                      ┌───────▼──────────┐
                      │ Password valid?  │
                      └───────┬──────────┘
                              │
                   ┌──────────┴──────────┐
                   │ No                  │ Yes
                   ▼                     ▼
                ┌─────────────┐   ┌──────────────────┐
                │ Return 401  │   │ Generate tokens  │
                │ Unauthorized    │ - accessToken    │
                └─────────────┘   │ - refreshToken   │
                                  └────────┬─────────┘
                                           │
                                   ┌───────▼──────────┐
                                   │ Update last login│
                                   │ Save refresh     │
                                   │ token to DB      │
                                   └────────┬─────────┘
                                            │
                                   ┌────────▼────────┐
                                   │ Return 200 OK   │
                                   │ + accessToken   │
                                   └─────────────────┘
```

## Role-Based Access Control (RBAC)

```
┌─────────────────────────────────────────────────────────┐
│                     User Roles                          │
├─────────────────────────────────────────────────────────┤
│                                                         │
│ ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │
│ │    ADMIN     │  │   TEACHER    │  │   STUDENT    │  │
│ ├──────────────┤  ├──────────────┤  ├──────────────┤  │
│ │ • Manage all │  │ • View       │  │ • View own   │  │
│ │   users      │  │   classes    │  │   profile    │  │
│ │ • Create     │  │ • Mark       │  │ • View       │  │
│ │   classes    │  │   attendance │  │   attendance │  │
│ │ • Manage     │  │ • View       │  │ • View       │  │
│ │   subjects   │  │   reports    │  │   results    │  │
│ │ • Create     │  │ • Create     │  │             │  │
│ │   sessions   │  │   sessions   │  │             │  │
│ │ • View       │  │             │  │             │  │
│ │   reports    │  │             │  │             │  │
│ └──────────────┘  └──────────────┘  └──────────────┘  │
│                                                         │
└─────────────────────────────────────────────────────────┘
```

## Database Relationships

```
User (1) ──────────> (Many) Session
  │                      │
  │                      └─ marks attendance
  │
  ├──────────────────────> (Many) Class
  │                           │
  │                           └──> (Many) Subject
  │
  ├──────────────────────> (Many) Subject (Teacher)
  │
  ├──────────────────────> (Many) Enrollment
  │                           │
  │                           └──> (Many) Class
  │                           └──> (Many) Subject
  │
  └──────────────────────> (Many) Attendance


Subject (1) ────────────> (Many) Session
   │                         │
   └──────────────────────> (Many) Attendance


Class (1) ─────────────> (Many) Session
   │                        │
   ├─────────────────────> (Many) Subject
   │
   └─────────────────────> (Many) Enrollment
```

## Attendance Calculation Logic

```
Attendance Percentage Calculation:

totalSessions = Count of all sessions for subject
presentCount = Count of 'present' attendance records
lateCount = Count of 'late' attendance records

effectivePresent = presentCount + (lateCount × 0.5)

percentage = (effectivePresent / totalSessions) × 100

Example:
- Total Sessions: 20
- Present: 18
- Late: 2
- Absent: 0

effectivePresent = 18 + (2 × 0.5) = 19
percentage = (19 / 20) × 100 = 95%

Attendance Status:
- Excellent: >= 95%
- Good: >= 75%
- Average: >= 60%
- Warning: >= 50%
- Critical: < 50%
```

## API Response Structure

```javascript
// Success Response
{
  "success": true,
  "message": "Operation successful",
  "data": {
    // Response data
  },
  "pagination": {  // Only for list endpoints
    "page": 1,
    "limit": 10,
    "total": 45,
    "pages": 5
  }
}

// Error Response
{
  "success": false,
  "message": "Error description",
  "errors": [
    {
      "field": "fieldName",
      "message": "Field-specific error",
      "value": "provided value"
    }
  ]
}
```

## Session Management

```
Session Lifecycle:

1. SCHEDULED
   - Session created
   - Date and time set
   - Waiting to begin

2. ONGOING
   - Session has started
   - Attendance being marked
   - Teacher can update counts

3. COMPLETED
   - Session ended
   - All attendance marked
   - Final counts recorded

4. CANCELLED
   - Session cancelled
   - No attendance marked
   - Can be archived
```

## Enrollment Process

```
Student Enrollment Flow:

┌──────────────┐
│ Select Class │
└──────┬───────┘
       │
       ▼
┌──────────────────────┐
│ Select Subjects from │
│ available subjects   │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│ Create Enrollment    │
│ Record:              │
│ - Student ID         │
│ - Class ID           │
│ - Subject IDs        │
│ - Semester           │
│ - Academic Year      │
└──────┬───────────────┘
       │
       ▼
┌──────────────────────┐
│ Enrollment Active    │
│ Student can view:    │
│ - Class details      │
│ - Subject details    │
│ - Session schedule   │
│ - Attendance records │
└──────────────────────┘
```

## Error Handling Strategy

```
Request → Validation
           │
           ├─ Invalid Input → 400 Bad Request
           │
           ▼
Request → Authentication
           │
           ├─ No Token → 401 Unauthorized
           ├─ Invalid Token → 401 Unauthorized
           │
           ▼
Request → Authorization
           │
           ├─ Insufficient Permission → 403 Forbidden
           │
           ▼
Request → Execute Operation
           │
           ├─ Resource Not Found → 404 Not Found
           ├─ Duplicate Entry → 409 Conflict
           ├─ Server Error → 500 Internal Server Error
           │
           ▼
Success Response
```

## Scalability Considerations

### Indexing Strategy
```javascript
// Primary indexes
User: email (unique), role
Class: academicYear + semester + division
Subject: subjectCode (unique), teacher, class
Enrollment: student + class + academicYear (unique)
Session: subject + date, teacher + date
Attendance: student + session (unique), subject + markedAt
```

### Pagination
```javascript
// Default: 10 items per page
// Max: 100 items per page
// Implementation: skip + limit pattern

const skip = (page - 1) * limit;
const records = await Model.find().skip(skip).limit(limit);
```

### Caching Opportunities
```
- User profiles (Cache for 1 hour)
- Class information (Cache for 1 day)
- Subject lists (Cache for 1 day)
- Attendance statistics (Cache for 30 minutes)
```

## Security Best Practices

### Password Security
```
- Hashed with bcrypt (10 salt rounds)
- Never stored in plain text
- Never returned in API responses
- Validated for complexity:
  - Min 6 characters
  - Contains uppercase
  - Contains lowercase
  - Contains numbers
```

### Token Security
```
- JWT tokens with 7-day expiration
- Refresh tokens with 30-day expiration
- Tokens signed with strong secret
- HttpOnly cookies (frontend)
- CORS enabled for specific origins
```

### Data Validation
```
- Input validation on all endpoints
- Type checking with Mongoose schema
- Email validation
- Phone number validation
- Enum validation for roles and statuses
```

### Database Security
```
- MongoDB Atlas authentication enabled
- IP whitelisting
- Encrypted connections (TLS)
- Regular backups
- Principle of least privilege (database user)
```

## Performance Metrics

### Query Optimization
```
- Average query time: < 100ms
- Pagination reduces data transfer
- Indexes improve search performance
- Lean queries when full data not needed
```

### Load Handling
```
- Stateless architecture (scales horizontally)
- Connection pooling with MongoDB
- Request compression (gzip)
- Rate limiting recommended
```

## Deployment Checklist

- [ ] Environment variables configured
- [ ] MongoDB Atlas production instance setup
- [ ] HTTPS/SSL certificates obtained
- [ ] CORS configured for production domain
- [ ] Error logging setup
- [ ] Database backups configured
- [ ] Monitoring setup
- [ ] Rate limiting enabled
- [ ] Security headers configured
- [ ] Load balancer configured (if needed)

## Future Enhancement Opportunities

1. **Email Notifications**
   - Attendance alerts
   - Session reminders
   - Report generation

2. **Advanced Reporting**
   - Graphical analytics
   - PDF reports
   - Custom date ranges

3. **Mobile Application**
   - React Native app
   - Offline functionality
   - Push notifications

4. **Real-time Updates**
   - WebSocket integration
   - Live attendance marking
   - Instant notifications

5. **Machine Learning**
   - Attendance pattern analysis
   - Performance predictions
   - Anomaly detection

---

**System designed with scalability, security, and maintainability in mind.**
