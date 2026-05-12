# Attendance Management System - Backend API Documentation

## Table of Contents
1. [Authentication APIs](#authentication-apis)
2. [User APIs](#user-apis)
3. [Class APIs](#class-apis)
4. [Subject APIs](#subject-apis)
5. [Enrollment APIs](#enrollment-apis)
6. [Session APIs](#session-apis)
7. [Attendance APIs](#attendance-apis)
8. [Setup Instructions](#setup-instructions)

---

## Authentication APIs

### 1. Register User
**Endpoint:** `POST /api/auth/register`  
**Authentication:** Not required  
**Authorization:** Public

#### Request Body
```json
{
  "fullName": "Abhijit Devghare",
  "email": "abhijit@example.com",
  "password": "Abhi@123",
  "role": "student",
  "phone": "9876543210"
}
```

#### Request Fields
| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| fullName | String | Yes | Min 2, Max 50 characters |
| email | String | Yes | Valid email format |
| password | String | Yes | Min 6 chars, must contain uppercase, lowercase, numbers |
| role | String | Yes | Enum: 'admin', 'teacher', 'student' |
| phone | String | No | 10-digit number |

#### Success Response (201)
```json
{
  "success": true,
  "message": "User registered successfully",
  "data": {
    "user": {
      "_id": "6535c7f8a1b2c3d4e5f6g7h8",
      "fullName": "Abhijit Devghare",
      "email": "abhijit@example.com",
      "role": "student",
      "phone": "9876543210",
      "isActive": true,
      "createdAt": "2023-10-24T10:30:00.000Z"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Error Response (400)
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

#### Frontend Example (Axios)
```javascript
import axios from 'axios';

const registerUser = async () => {
  try {
    const response = await axios.post('http://localhost:5000/api/auth/register', {
      fullName: 'Abhijit Devghare',
      email: 'abhijit@example.com',
      password: 'Abhi@123',
      role: 'student',
      phone: '9876543210'
    }, {
      headers: {
        'Content-Type': 'application/json'
      }
    });
    console.log('Registration successful:', response.data);
  } catch (error) {
    console.error('Registration failed:', error.response.data);
  }
};

registerUser();
```

---

### 2. Login User
**Endpoint:** `POST /api/auth/login`  
**Authentication:** Not required  
**Authorization:** Public

#### Request Body
```json
{
  "email": "abhijit@example.com",
  "password": "Abhi@123"
}
```

#### Request Fields
| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| email | String | Yes | Valid email format |
| password | String | Yes | Non-empty string |

#### Success Response (200)
```json
{
  "success": true,
  "message": "Login successful",
  "data": {
    "user": {
      "_id": "6535c7f8a1b2c3d4e5f6g7h8",
      "fullName": "Abhijit Devghare",
      "email": "abhijit@example.com",
      "role": "student",
      "isActive": true,
      "lastLogin": "2023-10-24T10:35:00.000Z"
    },
    "accessToken": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
  }
}
```

#### Error Response (401)
```json
{
  "success": false,
  "message": "Invalid email or password"
}
```

#### Frontend Example (Fetch)
```javascript
const loginUser = async () => {
  try {
    const response = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        email: 'abhijit@example.com',
        password: 'Abhi@123'
      })
    });
    const data = await response.json();
    if (response.ok) {
      localStorage.setItem('accessToken', data.data.accessToken);
      console.log('Login successful');
    } else {
      console.error('Login failed:', data.message);
    }
  } catch (error) {
    console.error('Error:', error);
  }
};

loginUser();
```

---

### 3. Logout User
**Endpoint:** `POST /api/auth/logout`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Authenticated users only

#### Headers Required
```
Authorization: Bearer <accessToken>
```

#### Success Response (200)
```json
{
  "success": true,
  "message": "Logout successful"
}
```

#### Frontend Example
```javascript
const logoutUser = async () => {
  const token = localStorage.getItem('accessToken');
  try {
    const response = await axios.post(
      'http://localhost:5000/api/auth/logout',
      {},
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
    localStorage.removeItem('accessToken');
    console.log('Logout successful');
  } catch (error) {
    console.error('Logout failed:', error.response.data);
  }
};
```

---

### 4. Get Current User
**Endpoint:** `GET /api/auth/me`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Authenticated users only

#### Headers Required
```
Authorization: Bearer <accessToken>
```

#### Success Response (200)
```json
{
  "success": true,
  "message": "User fetched successfully",
  "data": {
    "_id": "6535c7f8a1b2c3d4e5f6g7h8",
    "fullName": "Abhijit Devghare",
    "email": "abhijit@example.com",
    "role": "student",
    "phone": "9876543210",
    "isActive": true,
    "lastLogin": "2023-10-24T10:35:00.000Z",
    "createdAt": "2023-10-24T10:30:00.000Z",
    "updatedAt": "2023-10-24T10:35:00.000Z"
  }
}
```

#### Frontend Example
```javascript
const getCurrentUser = async () => {
  const token = localStorage.getItem('accessToken');
  try {
    const response = await axios.get(
      'http://localhost:5000/api/auth/me',
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
    console.log('Current user:', response.data.data);
  } catch (error) {
    console.error('Error fetching user:', error.response.data);
  }
};
```

---

## User APIs

### 1. Get All Users
**Endpoint:** `GET /api/users`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Admin only

#### Query Parameters
| Parameter | Type | Default | Description |
|-----------|------|---------|-------------|
| page | Number | 1 | Page number for pagination |
| limit | Number | 10 | Records per page |
| role | String | - | Filter by role (admin/teacher/student) |
| search | String | - | Search by name or email |

#### Headers Required
```
Authorization: Bearer <adminToken>
```

#### Success Response (200)
```json
{
  "success": true,
  "message": "Users fetched successfully",
  "data": [
    {
      "_id": "6535c7f8a1b2c3d4e5f6g7h8",
      "fullName": "Abhijit Devghare",
      "email": "abhijit@example.com",
      "role": "student",
      "phone": "9876543210",
      "isActive": true,
      "createdAt": "2023-10-24T10:30:00.000Z"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 25,
    "pages": 3
  }
}
```

#### Frontend Example
```javascript
const getAllUsers = async (page = 1, role = null) => {
  const token = localStorage.getItem('accessToken');
  try {
    const params = new URLSearchParams({
      page: page,
      limit: 10
    });
    if (role) params.append('role', role);

    const response = await axios.get(
      `http://localhost:5000/api/users?${params}`,
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
    console.log('Users:', response.data.data);
    console.log('Pagination:', response.data.pagination);
  } catch (error) {
    console.error('Error fetching users:', error.response.data);
  }
};
```

---

### 2. Get User by ID
**Endpoint:** `GET /api/users/:userId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Authenticated users

#### Route Parameters
| Parameter | Type | Description |
|-----------|------|-------------|
| userId | String | MongoDB ObjectId of user |

#### Headers Required
```
Authorization: Bearer <accessToken>
```

#### Success Response (200)
```json
{
  "success": true,
  "message": "User fetched successfully",
  "data": {
    "_id": "6535c7f8a1b2c3d4e5f6g7h8",
    "fullName": "Abhijit Devghare",
    "email": "abhijit@example.com",
    "role": "student",
    "phone": "9876543210",
    "profileImage": null,
    "isActive": true,
    "lastLogin": "2023-10-24T10:35:00.000Z",
    "createdAt": "2023-10-24T10:30:00.000Z"
  }
}
```

---

### 3. Get Users by Role
**Endpoint:** `GET /api/users/role/:role`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Admin only

#### Route Parameters
| Parameter | Type | Description |
|-----------|------|-------------|
| role | String | admin, teacher, or student |

#### Success Response (200)
```json
{
  "success": true,
  "message": "teachers fetched successfully",
  "data": [
    {
      "_id": "6535c7f8a1b2c3d4e5f6g7h8",
      "fullName": "Mr. Sharma",
      "email": "sharma@example.com",
      "role": "teacher",
      "phone": "9876543210",
      "isActive": true
    }
  ]
}
```

---

### 4. Update User
**Endpoint:** `PUT /api/users/:userId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** User or Admin

#### Request Body
```json
{
  "fullName": "Abhijit Kumar Devghare",
  "phone": "9876543211",
  "profileImage": "https://example.com/image.jpg"
}
```

#### Request Fields (All Optional)
| Field | Type | Validation |
|-------|------|-----------|
| fullName | String | Min 2, Max 50 characters |
| phone | String | 10-digit number |
| profileImage | String | URL to image |

#### Success Response (200)
```json
{
  "success": true,
  "message": "User updated successfully",
  "data": {
    "_id": "6535c7f8a1b2c3d4e5f6g7h8",
    "fullName": "Abhijit Kumar Devghare",
    "email": "abhijit@example.com",
    "phone": "9876543211",
    "profileImage": "https://example.com/image.jpg",
    "updatedAt": "2023-10-24T11:00:00.000Z"
  }
}
```

---

### 5. Deactivate User
**Endpoint:** `PUT /api/users/:userId/deactivate`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Admin only

#### Success Response (200)
```json
{
  "success": true,
  "message": "User deactivated successfully",
  "data": {
    "_id": "6535c7f8a1b2c3d4e5f6g7h8",
    "fullName": "Abhijit Devghare",
    "email": "abhijit@example.com",
    "isActive": false
  }
}
```

---

### 6. Activate User
**Endpoint:** `PUT /api/users/:userId/activate`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Admin only

#### Success Response (200)
```json
{
  "success": true,
  "message": "User activated successfully",
  "data": {
    "_id": "6535c7f8a1b2c3d4e5f6g7h8",
    "isActive": true
  }
}
```

---

### 7. Delete User
**Endpoint:** `DELETE /api/users/:userId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Admin only

#### Success Response (200)
```json
{
  "success": true,
  "message": "User deleted successfully"
}
```

---

## Class APIs

### 1. Create Class
**Endpoint:** `POST /api/classes`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Admin only

#### Request Body
```json
{
  "className": "Computer Science - A",
  "semester": 4,
  "division": "A",
  "academicYear": "2023-2024"
}
```

#### Request Fields
| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| className | String | Yes | Min 2 characters |
| semester | Number | Yes | 1-8 |
| division | String | No | A, B, C, or D (default: A) |
| academicYear | String | Yes | Format: YYYY-YYYY |

#### Success Response (201)
```json
{
  "success": true,
  "message": "Class created successfully",
  "data": {
    "_id": "6535c7f8a1b2c3d4e5f6g7h8",
    "className": "Computer Science - A",
    "semester": 4,
    "division": "A",
    "academicYear": "2023-2024",
    "totalStudents": 0,
    "isActive": true,
    "classTeacher": null,
    "createdAt": "2023-10-24T10:30:00.000Z"
  }
}
```

#### Frontend Example
```javascript
const createClass = async () => {
  const token = localStorage.getItem('accessToken');
  try {
    const response = await axios.post(
      'http://localhost:5000/api/classes',
      {
        className: 'Computer Science - A',
        semester: 4,
        division: 'A',
        academicYear: '2023-2024'
      },
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
    console.log('Class created:', response.data.data);
  } catch (error) {
    console.error('Error creating class:', error.response.data);
  }
};
```

---

### 2. Get All Classes
**Endpoint:** `GET /api/classes`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Authenticated users

#### Query Parameters
| Parameter | Type | Description |
|-----------|------|-------------|
| page | Number | Page number (default: 1) |
| limit | Number | Records per page (default: 10) |
| semester | Number | Filter by semester |
| division | String | Filter by division |
| academicYear | String | Filter by academic year |

#### Success Response (200)
```json
{
  "success": true,
  "message": "Classes fetched successfully",
  "data": [
    {
      "_id": "6535c7f8a1b2c3d4e5f6g7h8",
      "className": "Computer Science - A",
      "semester": 4,
      "division": "A",
      "academicYear": "2023-2024",
      "totalStudents": 45,
      "isActive": true,
      "classTeacher": {
        "_id": "6535c7f8a1b2c3d4e5f6g7h9",
        "fullName": "Mr. Sharma",
        "email": "sharma@example.com"
      }
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 8,
    "pages": 1
  }
}
```

---

### 3. Get Class by ID
**Endpoint:** `GET /api/classes/:classId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Authenticated users

#### Success Response (200)
```json
{
  "success": true,
  "message": "Class fetched successfully",
  "data": {
    "_id": "6535c7f8a1b2c3d4e5f6g7h8",
    "className": "Computer Science - A",
    "semester": 4,
    "division": "A",
    "academicYear": "2023-2024",
    "totalStudents": 45,
    "isActive": true,
    "classTeacher": {
      "_id": "6535c7f8a1b2c3d4e5f6g7h9",
      "fullName": "Mr. Sharma",
      "email": "sharma@example.com",
      "phone": "9876543210"
    }
  }
}
```

---

### 4. Update Class
**Endpoint:** `PUT /api/classes/:classId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Admin only

#### Request Body
```json
{
  "className": "Computer Science - Section A",
  "classTeacher": "6535c7f8a1b2c3d4e5f6g7h9"
}
```

#### Success Response (200)
```json
{
  "success": true,
  "message": "Class updated successfully",
  "data": {
    "_id": "6535c7f8a1b2c3d4e5f6g7h8",
    "className": "Computer Science - Section A",
    "classTeacher": {
      "_id": "6535c7f8a1b2c3d4e5f6g7h9",
      "fullName": "Mr. Sharma",
      "email": "sharma@example.com"
    }
  }
}
```

---

### 5. Get Classes by Semester
**Endpoint:** `GET /api/classes/semester/:semester`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Authenticated users

#### Route Parameters
| Parameter | Type | Description |
|-----------|------|-------------|
| semester | Number | Semester number (1-8) |

#### Success Response (200)
```json
{
  "success": true,
  "message": "Classes fetched successfully",
  "data": [
    {
      "_id": "6535c7f8a1b2c3d4e5f6g7h8",
      "className": "Computer Science - A",
      "semester": 4,
      "division": "A",
      "academicYear": "2023-2024",
      "isActive": true
    }
  ]
}
```

---

### 6. Delete Class
**Endpoint:** `DELETE /api/classes/:classId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Admin only

#### Success Response (200)
```json
{
  "success": true,
  "message": "Class deleted successfully"
}
```

---

## Subject APIs

### 1. Create Subject
**Endpoint:** `POST /api/subjects`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Admin only

#### Request Body
```json
{
  "subjectName": "Data Structures",
  "subjectCode": "CS401",
  "teacher": "6535c7f8a1b2c3d4e5f6g7h9",
  "class": "6535c7f8a1b2c3d4e5f6g7h8",
  "credits": 4,
  "semester": 4
}
```

#### Request Fields
| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| subjectName | String | Yes | Min 2 characters |
| subjectCode | String | Yes | 3-10 characters, unique |
| teacher | String | Yes | Valid MongoDB ObjectId |
| class | String | Yes | Valid MongoDB ObjectId |
| credits | Number | No | 1-6 (default: 3) |
| semester | Number | Yes | 1-8 |

#### Success Response (201)
```json
{
  "success": true,
  "message": "Subject created successfully",
  "data": {
    "_id": "6535c7f8a1b2c3d4e5f6g7ha",
    "subjectName": "Data Structures",
    "subjectCode": "CS401",
    "teacher": {
      "_id": "6535c7f8a1b2c3d4e5f6g7h9",
      "fullName": "Mr. Sharma",
      "email": "sharma@example.com"
    },
    "class": {
      "_id": "6535c7f8a1b2c3d4e5f6g7h8",
      "className": "Computer Science - A",
      "semester": 4,
      "division": "A"
    },
    "credits": 4,
    "semester": 4,
    "isActive": true,
    "createdAt": "2023-10-24T10:30:00.000Z"
  }
}
```

#### Frontend Example
```javascript
const createSubject = async () => {
  const token = localStorage.getItem('accessToken');
  try {
    const response = await axios.post(
      'http://localhost:5000/api/subjects',
      {
        subjectName: 'Data Structures',
        subjectCode: 'CS401',
        teacher: '6535c7f8a1b2c3d4e5f6g7h9',
        class: '6535c7f8a1b2c3d4e5f6g7h8',
        credits: 4,
        semester: 4
      },
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
    console.log('Subject created:', response.data.data);
  } catch (error) {
    console.error('Error creating subject:', error.response.data);
  }
};
```

---

### 2. Get All Subjects
**Endpoint:** `GET /api/subjects`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Authenticated users

#### Query Parameters
| Parameter | Type | Description |
|-----------|------|-------------|
| page | Number | Page number (default: 1) |
| limit | Number | Records per page (default: 10) |
| class | String | Filter by class ID |
| teacher | String | Filter by teacher ID |
| semester | Number | Filter by semester |

#### Success Response (200)
```json
{
  "success": true,
  "message": "Subjects fetched successfully",
  "data": [
    {
      "_id": "6535c7f8a1b2c3d4e5f6g7ha",
      "subjectName": "Data Structures",
      "subjectCode": "CS401",
      "teacher": {
        "_id": "6535c7f8a1b2c3d4e5f6g7h9",
        "fullName": "Mr. Sharma",
        "email": "sharma@example.com"
      },
      "class": {
        "_id": "6535c7f8a1b2c3d4e5f6g7h8",
        "className": "Computer Science - A",
        "semester": 4,
        "division": "A"
      },
      "credits": 4,
      "isActive": true
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 6,
    "pages": 1
  }
}
```

---

### 3. Get Subject by ID
**Endpoint:** `GET /api/subjects/:subjectId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Authenticated users

#### Success Response (200)
```json
{
  "success": true,
  "message": "Subject fetched successfully",
  "data": {
    "_id": "6535c7f8a1b2c3d4e5f6g7ha",
    "subjectName": "Data Structures",
    "subjectCode": "CS401",
    "teacher": {
      "_id": "6535c7f8a1b2c3d4e5f6g7h9",
      "fullName": "Mr. Sharma",
      "email": "sharma@example.com",
      "phone": "9876543210"
    },
    "class": {
      "_id": "6535c7f8a1b2c3d4e5f6g7h8",
      "className": "Computer Science - A",
      "semester": 4,
      "division": "A",
      "academicYear": "2023-2024"
    },
    "credits": 4,
    "semester": 4,
    "isActive": true
  }
}
```

---

### 4. Get Subjects by Class
**Endpoint:** `GET /api/subjects/class/:classId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Authenticated users

#### Success Response (200)
```json
{
  "success": true,
  "message": "Subjects fetched successfully",
  "data": [
    {
      "_id": "6535c7f8a1b2c3d4e5f6g7ha",
      "subjectName": "Data Structures",
      "subjectCode": "CS401",
      "teacher": {
        "_id": "6535c7f8a1b2c3d4e5f6g7h9",
        "fullName": "Mr. Sharma"
      }
    }
  ]
}
```

---

### 5. Get Subjects by Teacher
**Endpoint:** `GET /api/subjects/teacher/:teacherId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Authenticated users

#### Success Response (200)
```json
{
  "success": true,
  "message": "Subjects fetched successfully",
  "data": [
    {
      "_id": "6535c7f8a1b2c3d4e5f6g7ha",
      "subjectName": "Data Structures",
      "subjectCode": "CS401",
      "class": {
        "_id": "6535c7f8a1b2c3d4e5f6g7h8",
        "className": "Computer Science - A"
      }
    }
  ]
}
```

---

### 6. Update Subject
**Endpoint:** `PUT /api/subjects/:subjectId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Admin or Teacher

#### Request Body
```json
{
  "subjectName": "Advanced Data Structures",
  "credits": 3
}
```

#### Success Response (200)
```json
{
  "success": true,
  "message": "Subject updated successfully",
  "data": {
    "_id": "6535c7f8a1b2c3d4e5f6g7ha",
    "subjectName": "Advanced Data Structures",
    "credits": 3,
    "updatedAt": "2023-10-24T11:00:00.000Z"
  }
}
```

---

### 7. Assign Teacher to Subject
**Endpoint:** `PUT /api/subjects/:subjectId/assign-teacher`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Admin only

#### Request Body
```json
{
  "teacherId": "6535c7f8a1b2c3d4e5f6g7hb"
}
```

#### Success Response (200)
```json
{
  "success": true,
  "message": "Teacher assigned successfully",
  "data": {
    "_id": "6535c7f8a1b2c3d4e5f6g7ha",
    "subjectName": "Data Structures",
    "teacher": {
      "_id": "6535c7f8a1b2c3d4e5f6g7hb",
      "fullName": "Dr. Patel",
      "email": "patel@example.com"
    }
  }
}
```

---

### 8. Delete Subject
**Endpoint:** `DELETE /api/subjects/:subjectId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Admin only

#### Success Response (200)
```json
{
  "success": true,
  "message": "Subject deleted successfully"
}
```

---

## Enrollment APIs

### 1. Create Enrollment
**Endpoint:** `POST /api/enrollments`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Admin only

#### Request Body
```json
{
  "student": "6535c7f8a1b2c3d4e5f6g7hc",
  "class": "6535c7f8a1b2c3d4e5f6g7h8",
  "subjects": ["6535c7f8a1b2c3d4e5f6g7ha", "6535c7f8a1b2c3d4e5f6g7hd"],
  "semester": 4,
  "academicYear": "2023-2024"
}
```

#### Request Fields
| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| student | String | Yes | Valid MongoDB ObjectId |
| class | String | Yes | Valid MongoDB ObjectId |
| subjects | Array | No | Array of subject IDs |
| semester | Number | Yes | 1-8 |
| academicYear | String | Yes | Format: YYYY-YYYY |

#### Success Response (201)
```json
{
  "success": true,
  "message": "Enrollment created successfully",
  "data": {
    "_id": "6535c7f8a1b2c3d4e5f6g7he",
    "student": {
      "_id": "6535c7f8a1b2c3d4e5f6g7hc",
      "fullName": "Abhijit Devghare",
      "email": "abhijit@example.com"
    },
    "class": {
      "_id": "6535c7f8a1b2c3d4e5f6g7h8",
      "className": "Computer Science - A",
      "semester": 4,
      "division": "A"
    },
    "subjects": [
      {
        "_id": "6535c7f8a1b2c3d4e5f6g7ha",
        "subjectName": "Data Structures",
        "subjectCode": "CS401"
      }
    ],
    "semester": 4,
    "academicYear": "2023-2024",
    "isActive": true,
    "createdAt": "2023-10-24T10:30:00.000Z"
  }
}
```

#### Frontend Example
```javascript
const enrollStudent = async () => {
  const token = localStorage.getItem('accessToken');
  try {
    const response = await axios.post(
      'http://localhost:5000/api/enrollments',
      {
        student: '6535c7f8a1b2c3d4e5f6g7hc',
        class: '6535c7f8a1b2c3d4e5f6g7h8',
        subjects: ['6535c7f8a1b2c3d4e5f6g7ha'],
        semester: 4,
        academicYear: '2023-2024'
      },
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
    console.log('Enrollment created:', response.data.data);
  } catch (error) {
    console.error('Error creating enrollment:', error.response.data);
  }
};
```

---

### 2. Get All Enrollments
**Endpoint:** `GET /api/enrollments`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Admin only

#### Query Parameters
| Parameter | Type | Description |
|-----------|------|-------------|
| page | Number | Page number (default: 1) |
| limit | Number | Records per page (default: 10) |
| student | String | Filter by student ID |
| class | String | Filter by class ID |
| semester | Number | Filter by semester |
| academicYear | String | Filter by academic year |

#### Success Response (200)
```json
{
  "success": true,
  "message": "Enrollments fetched successfully",
  "data": [
    {
      "_id": "6535c7f8a1b2c3d4e5f6g7he",
      "student": {
        "_id": "6535c7f8a1b2c3d4e5f6g7hc",
        "fullName": "Abhijit Devghare",
        "email": "abhijit@example.com"
      },
      "class": {
        "_id": "6535c7f8a1b2c3d4e5f6g7h8",
        "className": "Computer Science - A",
        "semester": 4,
        "division": "A"
      },
      "subjects": [
        {
          "_id": "6535c7f8a1b2c3d4e5f6g7ha",
          "subjectName": "Data Structures",
          "subjectCode": "CS401"
        }
      ],
      "semester": 4,
      "academicYear": "2023-2024",
      "isActive": true
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 45,
    "pages": 5
  }
}
```

---

### 3. Get Enrollment by ID
**Endpoint:** `GET /api/enrollments/:enrollmentId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Authenticated users

#### Success Response (200)
```json
{
  "success": true,
  "message": "Enrollment fetched successfully",
  "data": {
    "_id": "6535c7f8a1b2c3d4e5f6g7he",
    "student": {
      "_id": "6535c7f8a1b2c3d4e5f6g7hc",
      "fullName": "Abhijit Devghare",
      "email": "abhijit@example.com",
      "phone": "9876543210"
    },
    "class": {
      "_id": "6535c7f8a1b2c3d4e5f6g7h8",
      "className": "Computer Science - A",
      "semester": 4,
      "division": "A",
      "academicYear": "2023-2024"
    },
    "subjects": [
      {
        "_id": "6535c7f8a1b2c3d4e5f6g7ha",
        "subjectName": "Data Structures",
        "subjectCode": "CS401",
        "credits": 4
      }
    ],
    "semester": 4,
    "academicYear": "2023-2024",
    "isActive": true
  }
}
```

---

### 4. Get Student Enrollments
**Endpoint:** `GET /api/enrollments/student/:studentId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Authenticated users

#### Success Response (200)
```json
{
  "success": true,
  "message": "Student enrollments fetched successfully",
  "data": [
    {
      "_id": "6535c7f8a1b2c3d4e5f6g7he",
      "class": {
        "_id": "6535c7f8a1b2c3d4e5f6g7h8",
        "className": "Computer Science - A",
        "semester": 4,
        "division": "A",
        "academicYear": "2023-2024"
      },
      "subjects": [
        {
          "_id": "6535c7f8a1b2c3d4e5f6g7ha",
          "subjectName": "Data Structures",
          "subjectCode": "CS401"
        }
      ]
    }
  ]
}
```

---

### 5. Get Class Enrollments
**Endpoint:** `GET /api/enrollments/class/:classId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Admin or Teacher

#### Success Response (200)
```json
{
  "success": true,
  "message": "Class enrollments fetched successfully",
  "data": [
    {
      "_id": "6535c7f8a1b2c3d4e5f6g7he",
      "student": {
        "_id": "6535c7f8a1b2c3d4e5f6g7hc",
        "fullName": "Abhijit Devghare",
        "email": "abhijit@example.com"
      },
      "subjects": [
        {
          "_id": "6535c7f8a1b2c3d4e5f6g7ha",
          "subjectName": "Data Structures",
          "subjectCode": "CS401"
        }
      ]
    }
  ]
}
```

---

### 6. Update Enrollment
**Endpoint:** `PUT /api/enrollments/:enrollmentId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Admin only

#### Request Body
```json
{
  "isActive": true
}
```

#### Success Response (200)
```json
{
  "success": true,
  "message": "Enrollment updated successfully",
  "data": {
    "_id": "6535c7f8a1b2c3d4e5f6g7he",
    "isActive": true,
    "updatedAt": "2023-10-24T11:00:00.000Z"
  }
}
```

---

### 7. Assign Subjects to Enrollment
**Endpoint:** `PUT /api/enrollments/:enrollmentId/assign-subjects`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Admin only

#### Request Body
```json
{
  "subjects": ["6535c7f8a1b2c3d4e5f6g7ha", "6535c7f8a1b2c3d4e5f6g7hd", "6535c7f8a1b2c3d4e5f6g7hf"]
}
```

#### Success Response (200)
```json
{
  "success": true,
  "message": "Subjects assigned successfully",
  "data": {
    "_id": "6535c7f8a1b2c3d4e5f6g7he",
    "subjects": [
      {
        "_id": "6535c7f8a1b2c3d4e5f6g7ha",
        "subjectName": "Data Structures",
        "subjectCode": "CS401"
      }
    ]
  }
}
```

---

### 8. Delete Enrollment
**Endpoint:** `DELETE /api/enrollments/:enrollmentId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Admin only

#### Success Response (200)
```json
{
  "success": true,
  "message": "Enrollment deleted successfully"
}
```

---

## Session APIs

### 1. Create Session
**Endpoint:** `POST /api/sessions`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Admin or Teacher

#### Request Body
```json
{
  "subject": "6535c7f8a1b2c3d4e5f6g7ha",
  "class": "6535c7f8a1b2c3d4e5f6g7h8",
  "teacher": "6535c7f8a1b2c3d4e5f6g7h9",
  "date": "2023-10-25",
  "startTime": "09:00",
  "endTime": "10:30"
}
```

#### Request Fields
| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| subject | String | Yes | Valid MongoDB ObjectId |
| class | String | Yes | Valid MongoDB ObjectId |
| teacher | String | Yes | Valid MongoDB ObjectId |
| date | String | Yes | ISO 8601 format (YYYY-MM-DD) |
| startTime | String | Yes | Format HH:MM (24-hour) |
| endTime | String | Yes | Format HH:MM (24-hour) |

#### Success Response (201)
```json
{
  "success": true,
  "message": "Session created successfully",
  "data": {
    "_id": "6535c7f8a1b2c3d4e5f6g7hg",
    "subject": {
      "_id": "6535c7f8a1b2c3d4e5f6g7ha",
      "subjectName": "Data Structures",
      "subjectCode": "CS401"
    },
    "class": {
      "_id": "6535c7f8a1b2c3d4e5f6g7h8",
      "className": "Computer Science - A",
      "semester": 4,
      "division": "A"
    },
    "teacher": {
      "_id": "6535c7f8a1b2c3d4e5f6g7h9",
      "fullName": "Mr. Sharma",
      "email": "sharma@example.com"
    },
    "date": "2023-10-25T00:00:00.000Z",
    "startTime": "09:00",
    "endTime": "10:30",
    "totalStudents": 0,
    "presentCount": 0,
    "absentCount": 0,
    "lateCount": 0,
    "status": "scheduled",
    "createdAt": "2023-10-24T10:30:00.000Z"
  }
}
```

#### Frontend Example
```javascript
const createSession = async () => {
  const token = localStorage.getItem('accessToken');
  try {
    const response = await axios.post(
      'http://localhost:5000/api/sessions',
      {
        subject: '6535c7f8a1b2c3d4e5f6g7ha',
        class: '6535c7f8a1b2c3d4e5f6g7h8',
        teacher: '6535c7f8a1b2c3d4e5f6g7h9',
        date: '2023-10-25',
        startTime: '09:00',
        endTime: '10:30'
      },
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
    console.log('Session created:', response.data.data);
  } catch (error) {
    console.error('Error creating session:', error.response.data);
  }
};
```

---

### 2. Get All Sessions
**Endpoint:** `GET /api/sessions`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Authenticated users

#### Query Parameters
| Parameter | Type | Description |
|-----------|------|-------------|
| page | Number | Page number (default: 1) |
| limit | Number | Records per page (default: 10) |
| subject | String | Filter by subject ID |
| class | String | Filter by class ID |
| teacher | String | Filter by teacher ID |
| status | String | Filter by status (scheduled/ongoing/completed/cancelled) |
| date | String | Filter by date (YYYY-MM-DD) |

#### Success Response (200)
```json
{
  "success": true,
  "message": "Sessions fetched successfully",
  "data": [
    {
      "_id": "6535c7f8a1b2c3d4e5f6g7hg",
      "subject": {
        "_id": "6535c7f8a1b2c3d4e5f6g7ha",
        "subjectName": "Data Structures",
        "subjectCode": "CS401"
      },
      "class": {
        "_id": "6535c7f8a1b2c3d4e5f6g7h8",
        "className": "Computer Science - A",
        "semester": 4,
        "division": "A"
      },
      "teacher": {
        "_id": "6535c7f8a1b2c3d4e5f6g7h9",
        "fullName": "Mr. Sharma",
        "email": "sharma@example.com"
      },
      "date": "2023-10-25T00:00:00.000Z",
      "startTime": "09:00",
      "endTime": "10:30",
      "status": "scheduled",
      "presentCount": 35,
      "absentCount": 8,
      "lateCount": 2
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 50,
    "pages": 5
  }
}
```

---

### 3. Get Session by ID
**Endpoint:** `GET /api/sessions/:sessionId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Authenticated users

#### Success Response (200)
```json
{
  "success": true,
  "message": "Session fetched successfully",
  "data": {
    "_id": "6535c7f8a1b2c3d4e5f6g7hg",
    "subject": {
      "_id": "6535c7f8a1b2c3d4e5f6g7ha",
      "subjectName": "Data Structures",
      "subjectCode": "CS401",
      "credits": 4
    },
    "class": {
      "_id": "6535c7f8a1b2c3d4e5f6g7h8",
      "className": "Computer Science - A",
      "semester": 4,
      "division": "A",
      "academicYear": "2023-2024"
    },
    "teacher": {
      "_id": "6535c7f8a1b2c3d4e5f6g7h9",
      "fullName": "Mr. Sharma",
      "email": "sharma@example.com",
      "phone": "9876543210"
    },
    "date": "2023-10-25T00:00:00.000Z",
    "startTime": "09:00",
    "endTime": "10:30",
    "totalStudents": 45,
    "presentCount": 35,
    "absentCount": 8,
    "lateCount": 2,
    "status": "completed",
    "remarks": null
  }
}
```

---

### 4. Get Teacher Sessions
**Endpoint:** `GET /api/sessions/teacher/:teacherId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Authenticated users

#### Query Parameters
| Parameter | Type | Description |
|-----------|------|-------------|
| page | Number | Page number (default: 1) |
| limit | Number | Records per page (default: 10) |

#### Success Response (200)
```json
{
  "success": true,
  "message": "Teacher sessions fetched successfully",
  "data": [
    {
      "_id": "6535c7f8a1b2c3d4e5f6g7hg",
      "subject": {
        "_id": "6535c7f8a1b2c3d4e5f6g7ha",
        "subjectName": "Data Structures",
        "subjectCode": "CS401"
      },
      "class": {
        "_id": "6535c7f8a1b2c3d4e5f6g7h8",
        "className": "Computer Science - A"
      },
      "date": "2023-10-25T00:00:00.000Z",
      "startTime": "09:00",
      "endTime": "10:30"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 20,
    "pages": 2
  }
}
```

---

### 5. Get Class Sessions
**Endpoint:** `GET /api/sessions/class/:classId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Authenticated users

#### Query Parameters
| Parameter | Type | Description |
|-----------|------|-------------|
| date | String | Filter by date (YYYY-MM-DD) |

#### Success Response (200)
```json
{
  "success": true,
  "message": "Class sessions fetched successfully",
  "data": [
    {
      "_id": "6535c7f8a1b2c3d4e5f6g7hg",
      "subject": {
        "_id": "6535c7f8a1b2c3d4e5f6g7ha",
        "subjectName": "Data Structures",
        "subjectCode": "CS401"
      },
      "teacher": {
        "_id": "6535c7f8a1b2c3d4e5f6g7h9",
        "fullName": "Mr. Sharma",
        "email": "sharma@example.com"
      },
      "date": "2023-10-25T00:00:00.000Z",
      "startTime": "09:00",
      "endTime": "10:30",
      "status": "completed"
    }
  ]
}
```

---

### 6. Get Today's Sessions
**Endpoint:** `GET /api/sessions/today`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Teacher only

#### Success Response (200)
```json
{
  "success": true,
  "message": "Today's sessions fetched successfully",
  "data": [
    {
      "_id": "6535c7f8a1b2c3d4e5f6g7hg",
      "subject": {
        "_id": "6535c7f8a1b2c3d4e5f6g7ha",
        "subjectName": "Data Structures",
        "subjectCode": "CS401"
      },
      "class": {
        "_id": "6535c7f8a1b2c3d4e5f6g7h8",
        "className": "Computer Science - A"
      },
      "teacher": {
        "_id": "6535c7f8a1b2c3d4e5f6g7h9",
        "fullName": "Mr. Sharma"
      },
      "startTime": "09:00",
      "endTime": "10:30"
    }
  ]
}
```

---

### 7. Update Session
**Endpoint:** `PUT /api/sessions/:sessionId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Admin or Teacher

#### Request Body
```json
{
  "status": "ongoing",
  "totalStudents": 45,
  "remarks": "Session in progress"
}
```

#### Success Response (200)
```json
{
  "success": true,
  "message": "Session updated successfully",
  "data": {
    "_id": "6535c7f8a1b2c3d4e5f6g7hg",
    "status": "ongoing",
    "totalStudents": 45,
    "remarks": "Session in progress",
    "updatedAt": "2023-10-25T09:05:00.000Z"
  }
}
```

---

### 8. Delete Session
**Endpoint:** `DELETE /api/sessions/:sessionId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Admin only

#### Success Response (200)
```json
{
  "success": true,
  "message": "Session deleted successfully"
}
```

---

## Attendance APIs

### 1. Mark Attendance
**Endpoint:** `POST /api/attendance`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Teacher or Admin

#### Request Body
```json
{
  "student": "6535c7f8a1b2c3d4e5f6g7hc",
  "subject": "6535c7f8a1b2c3d4e5f6g7ha",
  "session": "6535c7f8a1b2c3d4e5f6g7hg",
  "status": "present",
  "markedBy": "6535c7f8a1b2c3d4e5f6g7h9",
  "remarks": null
}
```

#### Request Fields
| Field | Type | Required | Validation |
|-------|------|----------|-----------|
| student | String | Yes | Valid MongoDB ObjectId |
| subject | String | Yes | Valid MongoDB ObjectId |
| session | String | Yes | Valid MongoDB ObjectId |
| status | String | Yes | Enum: 'present', 'absent', 'late' |
| markedBy | String | Yes | Valid MongoDB ObjectId (Teacher/Admin) |
| remarks | String | No | Any text |

#### Success Response (201)
```json
{
  "success": true,
  "message": "Attendance marked successfully",
  "data": {
    "_id": "6535c7f8a1b2c3d4e5f6g7hh",
    "student": {
      "_id": "6535c7f8a1b2c3d4e5f6g7hc",
      "fullName": "Abhijit Devghare",
      "email": "abhijit@example.com"
    },
    "subject": {
      "_id": "6535c7f8a1b2c3d4e5f6g7ha",
      "subjectName": "Data Structures",
      "subjectCode": "CS401"
    },
    "session": {
      "_id": "6535c7f8a1b2c3d4e5f6g7hg",
      "date": "2023-10-25T00:00:00.000Z",
      "startTime": "09:00",
      "endTime": "10:30"
    },
    "status": "present",
    "markedBy": {
      "_id": "6535c7f8a1b2c3d4e5f6g7h9",
      "fullName": "Mr. Sharma",
      "email": "sharma@example.com"
    },
    "markedAt": "2023-10-25T10:35:00.000Z",
    "createdAt": "2023-10-25T10:35:00.000Z"
  }
}
```

#### Frontend Example
```javascript
const markAttendance = async () => {
  const token = localStorage.getItem('accessToken');
  try {
    const response = await axios.post(
      'http://localhost:5000/api/attendance',
      {
        student: '6535c7f8a1b2c3d4e5f6g7hc',
        subject: '6535c7f8a1b2c3d4e5f6g7ha',
        session: '6535c7f8a1b2c3d4e5f6g7hg',
        status: 'present',
        markedBy: '6535c7f8a1b2c3d4e5f6g7h9'
      },
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
    console.log('Attendance marked:', response.data.data);
  } catch (error) {
    console.error('Error marking attendance:', error.response.data);
  }
};
```

---

### 2. Bulk Mark Attendance
**Endpoint:** `POST /api/attendance/bulk`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Teacher or Admin

#### Request Body
```json
{
  "attendanceList": [
    {
      "student": "6535c7f8a1b2c3d4e5f6g7hc",
      "subject": "6535c7f8a1b2c3d4e5f6g7ha",
      "session": "6535c7f8a1b2c3d4e5f6g7hg",
      "status": "present",
      "markedBy": "6535c7f8a1b2c3d4e5f6g7h9"
    },
    {
      "student": "6535c7f8a1b2c3d4e5f6g7hi",
      "subject": "6535c7f8a1b2c3d4e5f6g7ha",
      "session": "6535c7f8a1b2c3d4e5f6g7hg",
      "status": "absent",
      "markedBy": "6535c7f8a1b2c3d4e5f6g7h9"
    }
  ]
}
```

#### Success Response (201)
```json
{
  "success": true,
  "message": "2 attendance records created successfully",
  "data": [
    {
      "_id": "6535c7f8a1b2c3d4e5f6g7hh",
      "student": "6535c7f8a1b2c3d4e5f6g7hc",
      "status": "present"
    },
    {
      "_id": "6535c7f8a1b2c3d4e5f6g7hj",
      "student": "6535c7f8a1b2c3d4e5f6g7hi",
      "status": "absent"
    }
  ]
}
```

---

### 3. Get Attendance by ID
**Endpoint:** `GET /api/attendance/:attendanceId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Authenticated users

#### Success Response (200)
```json
{
  "success": true,
  "message": "Attendance fetched successfully",
  "data": {
    "_id": "6535c7f8a1b2c3d4e5f6g7hh",
    "student": {
      "_id": "6535c7f8a1b2c3d4e5f6g7hc",
      "fullName": "Abhijit Devghare",
      "email": "abhijit@example.com"
    },
    "subject": {
      "_id": "6535c7f8a1b2c3d4e5f6g7ha",
      "subjectName": "Data Structures",
      "subjectCode": "CS401"
    },
    "session": {
      "_id": "6535c7f8a1b2c3d4e5f6g7hg",
      "date": "2023-10-25T00:00:00.000Z",
      "startTime": "09:00",
      "endTime": "10:30"
    },
    "status": "present",
    "markedBy": {
      "_id": "6535c7f8a1b2c3d4e5f6g7h9",
      "fullName": "Mr. Sharma",
      "email": "sharma@example.com"
    },
    "markedAt": "2023-10-25T10:35:00.000Z"
  }
}
```

---

### 4. Get Student Subject Attendance
**Endpoint:** `GET /api/attendance/student/:studentId/subject/:subjectId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Authenticated users

#### Success Response (200)
```json
{
  "success": true,
  "message": "Student attendance fetched successfully",
  "data": {
    "studentId": "6535c7f8a1b2c3d4e5f6g7hc",
    "subjectId": "6535c7f8a1b2c3d4e5f6g7ha",
    "totalSessions": 20,
    "presentCount": 18,
    "lateCount": 1,
    "absentCount": 1,
    "percentage": 90.50,
    "records": [
      {
        "_id": "6535c7f8a1b2c3d4e5f6g7hh",
        "status": "present",
        "session": {
          "_id": "6535c7f8a1b2c3d4e5f6g7hg",
          "date": "2023-10-25T00:00:00.000Z",
          "startTime": "09:00"
        },
        "markedAt": "2023-10-25T10:35:00.000Z"
      }
    ]
  }
}
```

#### Frontend Example
```javascript
const getStudentSubjectAttendance = async (studentId, subjectId) => {
  const token = localStorage.getItem('accessToken');
  try {
    const response = await axios.get(
      `http://localhost:5000/api/attendance/student/${studentId}/subject/${subjectId}`,
      {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
    console.log('Attendance details:', response.data.data);
    console.log('Percentage:', response.data.data.percentage);
  } catch (error) {
    console.error('Error fetching attendance:', error.response.data);
  }
};
```

---

### 5. Get Student Attendance (Paginated)
**Endpoint:** `GET /api/attendance/student/:studentId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Authenticated users

#### Query Parameters
| Parameter | Type | Description |
|-----------|------|-------------|
| page | Number | Page number (default: 1) |
| limit | Number | Records per page (default: 10) |

#### Success Response (200)
```json
{
  "success": true,
  "message": "Student attendance fetched successfully",
  "data": [
    {
      "_id": "6535c7f8a1b2c3d4e5f6g7hh",
      "subject": {
        "_id": "6535c7f8a1b2c3d4e5f6g7ha",
        "subjectName": "Data Structures",
        "subjectCode": "CS401"
      },
      "session": {
        "_id": "6535c7f8a1b2c3d4e5f6g7hg",
        "date": "2023-10-25T00:00:00.000Z",
        "startTime": "09:00"
      },
      "status": "present"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 45,
    "pages": 5
  }
}
```

---

### 6. Get Subject Attendance
**Endpoint:** `GET /api/attendance/subject/:subjectId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Teacher or Admin

#### Query Parameters
| Parameter | Type | Description |
|-----------|------|-------------|
| page | Number | Page number (default: 1) |
| limit | Number | Records per page (default: 10) |

#### Success Response (200)
```json
{
  "success": true,
  "message": "Subject attendance fetched successfully",
  "data": [
    {
      "_id": "6535c7f8a1b2c3d4e5f6g7hh",
      "student": {
        "_id": "6535c7f8a1b2c3d4e5f6g7hc",
        "fullName": "Abhijit Devghare",
        "email": "abhijit@example.com"
      },
      "session": {
        "_id": "6535c7f8a1b2c3d4e5f6g7hg",
        "date": "2023-10-25T00:00:00.000Z",
        "startTime": "09:00"
      },
      "status": "present"
    }
  ],
  "pagination": {
    "page": 1,
    "limit": 10,
    "total": 90,
    "pages": 9
  }
}
```

---

### 7. Get Session Attendance
**Endpoint:** `GET /api/attendance/session/:sessionId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Teacher or Admin

#### Success Response (200)
```json
{
  "success": true,
  "message": "Session attendance fetched successfully",
  "data": {
    "sessionId": "6535c7f8a1b2c3d4e5f6g7hg",
    "totalMarked": 45,
    "presentCount": 38,
    "absentCount": 5,
    "lateCount": 2,
    "records": [
      {
        "_id": "6535c7f8a1b2c3d4e5f6g7hh",
        "student": {
          "_id": "6535c7f8a1b2c3d4e5f6g7hc",
          "fullName": "Abhijit Devghare",
          "email": "abhijit@example.com"
        },
        "status": "present",
        "markedBy": {
          "_id": "6535c7f8a1b2c3d4e5f6g7h9",
          "fullName": "Mr. Sharma"
        }
      }
    ]
  }
}
```

---

### 8. Get Attendance Percentage
**Endpoint:** `GET /api/attendance/percentage/:studentId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Authenticated users

#### Query Parameters
| Parameter | Type | Description |
|-----------|------|-------------|
| subjectId | String | Filter by subject (optional) |

#### Success Response (200)
```json
{
  "success": true,
  "message": "Attendance percentage calculated",
  "data": {
    "studentId": "6535c7f8a1b2c3d4e5f6g7hc",
    "subjectId": "all",
    "totalSessions": 120,
    "presentCount": 110,
    "lateCount": 5,
    "absentCount": 5,
    "percentage": 92.50
  }
}
```

---

### 9. Get Monthly Attendance Report
**Endpoint:** `GET /api/attendance/monthly/:studentId/:subjectId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Authenticated users

#### Query Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| month | Number | Yes | Month number (1-12) |
| year | Number | Yes | Year (e.g., 2023) |

#### Success Response (200)
```json
{
  "success": true,
  "message": "Monthly report generated successfully",
  "data": {
    "month": 10,
    "year": 2023,
    "totalSessions": 15,
    "presentCount": 13,
    "lateCount": 1,
    "absentCount": 1,
    "percentage": 86.67,
    "records": [
      {
        "_id": "6535c7f8a1b2c3d4e5f6g7hh",
        "status": "present",
        "session": {
          "_id": "6535c7f8a1b2c3d4e5f6g7hg",
          "date": "2023-10-25T00:00:00.000Z",
          "startTime": "09:00"
        }
      }
    ]
  }
}
```

#### Frontend Example
```javascript
const getMonthlyReport = async (studentId, subjectId, month, year) => {
  const token = localStorage.getItem('accessToken');
  try {
    const response = await axios.get(
      `http://localhost:5000/api/attendance/monthly/${studentId}/${subjectId}`,
      {
        params: { month, year },
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );
    console.log('Monthly report:', response.data.data);
  } catch (error) {
    console.error('Error generating report:', error.response.data);
  }
};
```

---

### 10. Get Class Attendance Summary
**Endpoint:** `GET /api/attendance/class/:classId/summary`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Teacher or Admin

#### Query Parameters
| Parameter | Type | Required | Description |
|-----------|------|----------|-------------|
| date | String | Yes | Date (YYYY-MM-DD) |

#### Success Response (200)
```json
{
  "success": true,
  "message": "Class attendance summary fetched successfully",
  "data": [
    {
      "session": {
        "_id": "6535c7f8a1b2c3d4e5f6g7hg",
        "subject": {
          "_id": "6535c7f8a1b2c3d4e5f6g7ha",
          "subjectName": "Data Structures"
        },
        "startTime": "09:00",
        "endTime": "10:30"
      },
      "attendance": {
        "sessionId": "6535c7f8a1b2c3d4e5f6g7hg",
        "totalMarked": 45,
        "presentCount": 38,
        "absentCount": 5,
        "lateCount": 2
      }
    }
  ]
}
```

---

### 11. Get Absentee List
**Endpoint:** `GET /api/attendance/subject/:subjectId/absentees`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Teacher or Admin

#### Query Parameters
| Parameter | Type | Description |
|-----------|------|-------------|
| limit | Number | Number of top absentees to fetch (default: 10) |

#### Success Response (200)
```json
{
  "success": true,
  "message": "Absentee list fetched successfully",
  "data": [
    {
      "_id": "6535c7f8a1b2c3d4e5f6g7hi",
      "absentCount": 8,
      "student": [
        {
          "_id": "6535c7f8a1b2c3d4e5f6g7hi",
          "fullName": "Student Name",
          "email": "student@example.com"
        }
      ]
    }
  ]
}
```

---

### 12. Update Attendance
**Endpoint:** `PUT /api/attendance/:attendanceId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Teacher or Admin

#### Request Body
```json
{
  "status": "late",
  "remarks": "Late due to traffic"
}
```

#### Success Response (200)
```json
{
  "success": true,
  "message": "Attendance updated successfully",
  "data": {
    "_id": "6535c7f8a1b2c3d4e5f6g7hh",
    "status": "late",
    "remarks": "Late due to traffic",
    "updatedAt": "2023-10-25T11:00:00.000Z"
  }
}
```

---

### 13. Delete Attendance
**Endpoint:** `DELETE /api/attendance/:attendanceId`  
**Authentication:** Required (Bearer Token)  
**Authorization:** Teacher or Admin

#### Success Response (200)
```json
{
  "success": true,
  "message": "Attendance deleted successfully"
}
```

---

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB Atlas account
- npm or yarn

### Installation Steps

1. **Clone the repository**
```bash
git clone <repository-url>
cd server
```

2. **Install dependencies**
```bash
npm install
```

3. **Create .env file**
Create a `.env` file in the root directory with the following configuration:
```
PORT=5000
NODE_ENV=development

MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/attendance_db?retryWrites=true&w=majority
DB_NAME=attendance_db

JWT_SECRET=your_secure_jwt_secret_key_here_change_in_production
JWT_EXPIRE=7d
JWT_REFRESH_SECRET=your_secure_refresh_token_secret_key_here
JWT_REFRESH_EXPIRE=30d

CORS_ORIGIN=http://localhost:3000,http://localhost:3001

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password

MAX_FILE_SIZE=5242880
ALLOWED_EXTENSIONS=jpg,jpeg,png,pdf

DEFAULT_PAGE_SIZE=10
MAX_PAGE_SIZE=100
```

4. **Start the server**
```bash
npm run dev
```

The server will start at `http://localhost:5000`

### Database Setup

1. Create a MongoDB Atlas account at https://www.mongodb.com/cloud/atlas
2. Create a new cluster
3. Get your connection string
4. Replace `username` and `password` in `MONGODB_URI` with your credentials
5. The database will auto-create collections when you create the first document

### Testing the API

1. Open Postman or any API client
2. Import the Postman collection (provided separately)
3. Set the environment variables (baseUrl, token, etc.)
4. Start testing the endpoints

### Running Tests
```bash
npm test
```

### Production Deployment

1. Set `NODE_ENV=production` in .env
2. Use a production MongoDB instance
3. Generate strong JWT secrets
4. Deploy using PM2, Docker, or your preferred hosting provider

---

## Error Handling

All errors follow a consistent format:

```json
{
  "success": false,
  "message": "Error message",
  "errors": [
    {
      "field": "fieldName",
      "message": "Field-specific error message"
    }
  ]
}
```

### Common HTTP Status Codes
- **200**: OK - Request successful
- **201**: Created - Resource successfully created
- **400**: Bad Request - Validation error
- **401**: Unauthorized - Authentication required
- **403**: Forbidden - Authorization failed (insufficient permissions)
- **404**: Not Found - Resource not found
- **409**: Conflict - Duplicate entry (unique constraint violation)
- **500**: Internal Server Error - Server error

---

## Security Best Practices

1. **Always use HTTPS** in production
2. **Keep JWT secrets secure** and never expose them
3. **Use strong passwords** with uppercase, lowercase, numbers, and special characters
4. **Implement rate limiting** on production servers
5. **Validate and sanitize** all user inputs
6. **Use environment variables** for sensitive configuration
7. **Enable CORS** only for trusted domains
8. **Regularly update dependencies** for security patches

---

## Support & Documentation

For more information and support:
- GitHub Issues: [Create an issue](link-to-github)
- Email: support@example.com
- Documentation: [Full Documentation](link-to-docs)

