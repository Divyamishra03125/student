# Student Management System - Full Stack Application

A modern, full-stack application for managing students, built with **React + Vite** (frontend) and **Spring Boot 3.2.0** (backend). The system provides comprehensive student management with authentication, marks tracking, subject management, and role-based access control.

---

## 📋 Table of Contents

- [Project Overview](#project-overview)
- [Tech Stack](#tech-stack)
- [System Architecture](#system-architecture)
- [Features](#features)
- [Prerequisites](#prerequisites)
- [Installation & Setup](#installation--setup)
- [Running the Application](#running-the-application)
- [Project Structure](#project-structure)
- [API Documentation](#api-documentation)
- [Database Configuration](#database-configuration)
- [Authentication & Security](#authentication--security)
- [Frontend Components](#frontend-components)
- [Backend Services](#backend-services)
- [Build & Deployment](#build--deployment)
- [Troubleshooting](#troubleshooting)

---

## 🎯 Project Overview

This is a comprehensive Student Management System designed to handle:
- Student registration and management (CRUD operations)
- Teacher authentication and authorization
- Marks/Grades assignment and tracking
- Subject management and assignment
- Role-based access control (Student, Teacher, Admin)
- Real-time data synchronization between frontend and backend

---

## 💻 Tech Stack

### Frontend
| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 18.2.0 | UI Library |
| Vite | 5.0.8+ | Build tool & dev server |
| JavaScript | ES2022+ | Language |
| CSS | 3 | Styling |
| Node.js | 14.0.0+ | Runtime |

### Backend
| Technology | Version | Purpose |
|-----------|---------|---------|
| Java | 17+ | Programming Language |
| Spring Boot | 3.2.0 | Framework |
| Spring Security | 6.x | Authentication/Authorization |
| Spring Data JPA | 3.2.x | Database Access |
| Hibernate | 6.x | ORM Framework |
| H2 Database | Latest | In-memory/File Database |
| JWT (JJWT) | 0.12.3 | Token-based Auth |
| ModelMapper | 3.1.1 | Entity-DTO Mapping |
| Lombok | 1.18.26 | Boilerplate Reduction |
| Maven | 3.8.1+ | Build Tool |

---

## 🏗️ System Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    FRONTEND (Port 3000)                      │
│              React Application (SPA with Vite)               │
│                                                               │
│  ┌─────────────┬──────────────┬─────────────┬────────────┐  │
│  │  Home Page  │ Admin Portal │ T/S Portal  │  Profile   │  │
│  └─────────────┴──────────────┴─────────────┴────────────┘  │
│                          ↓ HTTP/REST ↓                       │
└─────────────────────────────────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────┐
│                    BACKEND (Port 8082)                       │
│           Spring Boot REST API with JWT Security             │
│                                                               │
│  ┌──────────────────────────────────────────────────────┐   │
│  │              REST API Endpoints                       │   │
│  │  • /api/auth/* - Authentication & Authorization      │   │
│  │  • /api/student/* - Student Management               │   │
│  │  • /api/marks/* - Marks/Grades Management            │   │
│  │  • /api/subject/* - Subject Management               │   │
│  └──────────────────────────────────────────────────────┘   │
│                          ↓                                    │
│  ┌─────────────────────────────────────────────────────┐    │
│  │         Spring Security (JWT Filter)                 │    │
│  │         Service Layer (Business Logic)               │    │
│  │         Repository Layer (Data Access - JPA)         │    │
│  └─────────────────────────────────────────────────────┘    │
│                          ↓                                    │
└─────────────────────────────────────────────────────────────┘
                             ↓
┌─────────────────────────────────────────────────────────────┐
│                   H2 DATABASE                                 │
│        (File-based: ./data/studentdb)                        │
│   Tables: users, students, marks, subjects, etc.             │
└─────────────────────────────────────────────────────────────┘
```

---

## ✨ Features

### General Features
- ✅ **User Authentication** - Secure login/registration with JWT tokens
- ✅ **Role-Based Access Control** - Different features for Students, Teachers, and Admins
- ✅ **Responsive Design** - Works seamlessly on desktop, tablet, and mobile
- ✅ **Dark/Light Theme** - Toggle between themes with localStorage persistence
- ✅ **Error Handling** - Comprehensive error messages and loading states
- ✅ **Real-time Updates** - Instant data synchronization

### Student Management
- ✅ **CRUD Operations** - Create, Read, Update, Delete students
- ✅ **Student Profiles** - View detailed student information
- ✅ **Class-wise Organization** - Filter students by class
- ✅ **Avatar Generation** - Dynamic avatars generated from student names

### Marks & Grades
- ✅ **Mark Assignment** - Teachers can assign marks to students
- ✅ **Subject-wise Marks** - Track marks for different subjects
- ✅ **Grade Calculation** - Automatic grade calculation based on marks

### Teacher Management
- ✅ **Teacher Registration** - Register new teachers with subjects and classes
- ✅ **Subject Assignment** - Assign subjects to teachers
- ✅ **Class Management** - Manage class teacher assignments

### Subject Management
- ✅ **Subject CRUD** - Create and manage subjects
- ✅ **Subject Assignment** - Assign subjects to students

---

## 📋 Prerequisites

### Required Software
- **Node.js** v14.0.0 or higher (for npm package manager)
- **Java 17+** (for Spring Boot backend)
- **Maven 3.8.1+** (for building the backend)
- **Git** (optional, for version control)

### Verify Installations
```bash
# Check Node.js
node --version

# Check Java
java -version

# Check Maven
mvn --version
```

---

## 🚀 Installation & Setup

### Step 1: Clone or Extract the Project
```bash
cd d:\Downloads\studentReact
```

### Step 2: Backend Setup

#### 2.1 Navigate to Backend Directory
```bash
cd backend
```

#### 2.2 Clean Build
```bash
mvn clean install -DskipTests
```

This command:
- Cleans previous builds
- Downloads dependencies from Maven Central Repository
- Compiles the Java code
- Packages the application as a JAR file
- Output: `target/RestApi-1.0.0.jar`

#### 2.3 Check Database Configuration
Edit `backend/src/main/resources/application.properties`:

**Current Configuration:**
```properties
# Server
server.port=8082

# Database (H2 - File-based)
spring.datasource.url=jdbc:h2:file:./data/studentdb;DB_CLOSE_ON_EXIT=FALSE
spring.datasource.username=sa
spring.datasource.password=
spring.datasource.driver-class-name=org.h2.Driver

# JPA/Hibernate
spring.jpa.hibernate.ddl-auto=update
spring.jpa.show-sql=true
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect

# H2 Console (Development)
spring.h2.console.enabled=true
spring.h2.console.path=/h2-console

# JWT
jwt.expiration=86400000 (24 hours)
jwt.secret=YourVeryLongAndSecureSecretKeyHere1234567890...
```

**H2 Console Access:** http://localhost:8082/h2-console

### Step 3: Frontend Setup

#### 3.1 Navigate to Frontend Directory
```bash
cd ..
```

#### 3.2 Install Node Dependencies
```bash
npm install
```

This installs all packages defined in `package.json`:
- react@18.2.0
- react-dom@18.2.0
- vite@5.0.8+
- @vitejs/plugin-react@4.2.1

#### 3.3 Check API Configuration
The frontend expects the backend API at: `http://localhost:8082/api`

This is configured in `src/services/api.js`

---

## 🎮 Running the Application

### Option 1: Run Both Servers (Recommended)

#### Terminal 1: Start Backend
```bash
cd backend
java -jar target/RestApi-1.0.0.jar
```

Expected output:
```
Started RestApiApplication in ... seconds
2026-03-25 15:49:44.123  INFO: Server started on port 8082
```

**Wait for:** "Tomcat started on port 8082 with context path '/'"

#### Terminal 2: Start Frontend
```bash
cd .
npm run dev
```

Expected output:
```
VITE v5.4.21 ready in 1985 ms

➜  Local:   http://localhost:3000/
```

### Option 2: Using Maven to Run Backend
```bash
cd backend
mvn spring-boot:run
```

### Application Access
- **Frontend:** http://localhost:3000
- **Backend API:** http://localhost:8082/api
- **H2 Database Console:** http://localhost:8082/h2-console
- **Swagger UI** (if available): http://localhost:8082/swagger-ui.html

---

## 📁 Project Structure

### Frontend Structure
```
src/
├── components/
│   ├── AdminPortal.jsx          - Admin management interface
│   ├── Home.jsx                 - Landing page
│   ├── StudentForm.jsx          - Form to add/edit students
│   ├── StudentList.jsx          - Display students in grid
│   ├── StudentPortal.jsx        - Student-specific features
│   ├── StudentProfile.jsx       - Individual student profile
│   ├── StudentRegistry.jsx      - Student registration
│   ├── TeacherPortal.jsx        - Teacher-specific features
│   ├── Results.jsx              - Display marks/results
│   ├── LoadingSkeleton.jsx      - Loading state UI
│   ├── Toast.jsx                - Notification component
│   └── ConfirmDialog.jsx        - Confirmation dialogs
├── services/
│   ├── api.js                   - HTTP client & API config
│   └── studentService.js        - Student API operations
├── App.jsx                      - Root component (routing)
├── main.jsx                     - React entry point
├── index.css                    - Global styles
└── vite.config.js               - Vite configuration

package.json                      - Dependencies & scripts
```

### Backend Structure
```
backend/
├── src/main/java/com/divyamishra/RestApi/
│   ├── RestApiApplication.java  - Spring Boot entry point
│   ├── config/
│   │   ├── ModelMapperConfig.java    - Entity-DTO mapping
│   │   └── SecurityConfig.java      - Spring Security config
│   ├── controller/
│   │   ├── AuthController.java      - /api/auth endpoints
│   │   ├── StudentController.java   - /api/student endpoints
│   │   ├── MarksController.java     - /api/marks endpoints
│   │   └── SubjectController.java   - /api/subject endpoints
│   ├── service/
│   │   ├── AuthService.java         - Auth business logic
│   │   ├── AuthServiceImpl.java
│   │   ├── StudentService.java      - Student business logic
│   │   ├── StudentServiceImpl.java
│   │   ├── MarksService.java
│   │   └── SubjectService.java
│   ├── repository/
│   │   ├── UserRepository.java      - User data access
│   │   ├── StudentRepository.java   - Student data access
│   │   ├── MarksRepository.java
│   │   └── SubjectRepository.java
│   ├── entity/
│   │   ├── User.java                - User (@Entity)
│   │   ├── Student.java             - Student (@Entity)
│   │   ├── Marks.java               - Marks (@Entity)
│   │   └── Subject.java             - Subject (@Entity)
│   ├── dto/
│   │   ├── LoginRequestDto.java
│   │   ├── RegisterRequestDto.java
│   │   ├── AuthResponseDto.java
│   │   ├── StudentDto.java
│   │   ├── AddStudentRequestDto.java
│   │   ├── MarksDto.java
│   │   ├── SubjectDto.java
│   │   └── UserDto.java
│   ├── security/
│   │   ├── JwtAuthenticationFilter.java    - JWT validation
│   │   └── CustomUserDetailsService.java   - User details provider
│   ├── util/
│   │   └── JwtUtil.java             - JWT token operations
│   ├── exception/
│   │   ├── GlobalExceptionHandler.java    - Exception management
│   │   └── ResourceNotFoundException.java
│   └── enums/                       - Role enums, etc.
├── src/main/resources/
│   └── application.properties       - Configuration
├── src/test/java/                  - Unit & Integration tests
├── pom.xml                         - Maven dependencies
├── target/                         - Compiled JAR & classes
└── README.md                       - Backend documentation
```

---

## 📡 API Documentation

### Base URL
```
http://localhost:8082/api
```

### Authentication Endpoints
| Method | Endpoint | Purpose | Auth Required |
|--------|----------|---------|---------------|
| POST | `/auth/register` | Register new user | ❌ |
| POST | `/auth/login` | User login | ❌ |
| POST | `/auth/validate` | Validate JWT token | ✅ |
| GET | `/auth/users` | Get all users | ✅ |
| GET | `/auth/teachers/exists` | Check if teachers exist | ❌ |

### Student Endpoints
| Method | Endpoint | Purpose | Auth Required |
|--------|----------|---------|---------------|
| GET | `/student` | Get all students | ✅ |
| GET | `/student/{id}` | Get student by ID | ✅ |
| GET | `/student/class/{class}` | Get students by class | ✅ |
| POST | `/student` | Create new student | ✅ |
| PUT | `/student/{id}` | Update student | ✅ |
| DELETE | `/student/{id}` | Delete student | ✅ |

### Marks Endpoints
| Method | Endpoint | Purpose | Auth Required |
|--------|----------|---------|---------------|
| GET | `/marks` | Get all marks records | ✅ |
| GET | `/marks/{id}` | Get marks by ID | ✅ |
| GET | `/marks/student/{studentId}` | Get student's marks | ✅ |
| POST | `/marks` | Create marks record | ✅ |
| PUT | `/marks/{id}` | Update marks | ✅ |

### Subject Endpoints
| Method | Endpoint | Purpose | Auth Required |
|--------|----------|---------|---------------|
| GET | `/subject` | Get all subjects | ✅ |
| GET | `/subject/{id}` | Get subject by ID | ✅ |
| POST | `/subject` | Create subject | ✅ |
| PUT | `/subject/{id}` | Update subject | ✅ |
| DELETE | `/subject/{id}` | Delete subject | ✅ |

### Request/Response Examples

#### Login Request
```json
POST /api/auth/login

{
  "username": "john_doe",
  "password": "password123"
}

Response (200 OK):
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "message": "Login successful",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "role": "STUDENT"
  }
}
```

#### Create Student Request
```json
POST /api/student
Authorization: Bearer <JWT_TOKEN>

{
  "name": "Ankit Kumar",
  "email": "ankit@example.com",
  "phone": "9876543210",
  "studentClass": "10th",
  "rollNumber": "001",
  "age": 15,
  "fatherName": "Ramon Kumar"
}

Response (201 Created):
{
  "id": 1,
  "name": "Ankit Kumar",
  "email": "ankit@example.com",
  "phone": "9876543210",
  "studentClass": "10th",
  "rollNumber": "001",
  "age": 15,
  "fatherName": "Ramon Kumar",
  "createdAt": "2026-03-25T15:49:44Z"
}
```

---

## 🗄️ Database Configuration

### H2 Database (Default)

**File-based Storage:**
- Location: `./data/studentdb` (created automatically)
- Provider: H2 Database Engine
- Console: http://localhost:8082/h2-console

**JDBC URL:** `jdbc:h2:file:./data/studentdb`
- **Username:** sa
- **Password:** (blank)

### Switching to MySQL (Optional)

Add MySQL dependency to `pom.xml`:
```xml
<dependency>
    <groupId>com.mysql</groupId>
    <artifactId>mysql-connector-java</artifactId>
    <version>8.0.33</version>
</dependency>
```

Update `application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/studentdb
spring.datasource.username=root
spring.datasource.password=your_password
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect
```

### Database Tables

**Users Table:**
```
┌─────────────────────────────────┐
│ USER                            │
├─────────────────────────────────┤
│ id (PK)                         │
│ username (UNIQUE)               │
│ email (UNIQUE)                  │
│ password (hashed)               │
│ role (STUDENT/TEACHER/ADMIN)    │
│ created_at                      │
└─────────────────────────────────┘
```

**Students Table:**
```
┌────────────────────────────────────┐
│ STUDENT                            │
├────────────────────────────────────┤
│ id (PK)                            │
│ name                               │
│ email                              │
│ phone                              │
│ class                              │
│ roll_number                        │
│ age                                │
│ father_name                        │
│ user_id (FK → USER)                │
│ created_at                         │
└────────────────────────────────────┘
```

**Marks Table:**
```
┌────────────────────────────────────┐
│ MARKS                              │
├────────────────────────────────────┤
│ id (PK)                            │
│ student_id (FK → STUDENT)          │
│ subject_id (FK → SUBJECT)          │
│ marks                              │
│ grade                              │
│ exam_date                          │
│ created_at                         │
└────────────────────────────────────┘
```

**Subjects Table:**
```
┌─────────────────────────────────┐
│ SUBJECT                         │
├─────────────────────────────────┤
│ id (PK)                         │
│ code (UNIQUE)                   │
│ name                            │
│ description                     │
│ created_at                      │
└─────────────────────────────────┘
```

---

## 🔐 Authentication & Security

### JWT (JSON Web Tokens)
- **Token Type:** Bearer Token
- **Expiration:** 24 hours (configurable)
- **Secret Key:** Configured in `application.properties`
- **Location:** HTTP Authorization header

### Authorization Flow

```
1. Register/Login Endpoint (No Auth Required)
         ↓
2. User submits credentials
         ↓
3. Backend validates & generates JWT
         ↓
4. JWT returned to client
         ↓
5. Client stores JWT (localStorage)
         ↓
6. Client includes JWT in Authorization header for subsequent requests
         ↓
7. JwtAuthenticationFilter validates token
         ↓
8. Request processed or rejected based on token validity
```

### Security Features
- ✅ **Password Hashing** - BCryptPasswordEncoder
- ✅ **JWT Validation** - Token signature & expiration check
- ✅ **CORS Enabled** - `@CrossOrigin(origins = "*")`
- ✅ **HTTPS Ready** - Can be configured for production
- ✅ **Role-Based Access Control** - Different permissions per role

### Token Structure
```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
eyJpc3MiOiJTdHVkZW50TW9kdWxlIiwiZXhwIjoxNjcwMzQxNzI0LCJpYXQiOjE2NzAyNTUzMjQsInVzZXJuYW1lIjoiam9obl9kb2UifQ.
fNgcUc-qf9Dj78h...
```

### How to Use JWT

**1. Login and get token:**
```bash
curl -X POST http://localhost:8082/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"john","password":"pass123"}'
```

**2. Use token in subsequent requests:**
```bash
curl -X GET http://localhost:8082/api/student \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

---

## 🎨 Frontend Components

### Component Hierarchy
```
App.jsx (Main Router)
│
├── Home.jsx (Landing Page)
├── AdminPortal.jsx
│   ├── StudentForm.jsx
│   ├── StudentList.jsx
│   └── LoadingSkeleton.jsx
├── StudentPortal.jsx
│   ├── StudentProfile.jsx
│   ├── Results.jsx
│   └── Toast.jsx
├── TeacherPortal.jsx
├── StudentRegistry.jsx
└── ConfirmDialog.jsx
```

### Key Components

**StudentForm.jsx**
- Collects student information
- Form validation
- Submits to `/api/student` endpoint
- Error handling with Toast notifications

**StudentList.jsx**
- Displays all students in responsive grid
- Edit/Delete functionality
- Search & filter capabilities
- Dynamic avatar generation (initials-based)

**AdminPortal.jsx**
- Dashboard for administrators
- Manage all students
- Manage teachers
- System settings

**StudentPortal.jsx**
- View personal profile
- Check marks/results
- View assigned subjects
- Edit personal information

**App.jsx (Routing)**
- Uses React Router for navigation
- Protected routes (JWT validation)
- Theme toggle (dark/light mode)
- Responsive layout

---

## 🔧 Backend Services

### Service Architecture

```
Controller Layer
      ↓
Service Layer (Business Logic)
      ↓
Repository Layer (Data Access)
      ↓
Database
```

### Key Services

**AuthService / AuthServiceImpl**
- User registration and validation
- Login with credential verification
- JWT token generation
- Token validation

**StudentService / StudentServiceImpl**
- CRUD operations for students
- Filter students by class
- Student profile management
- Data validation

**MarksService**
- Grade assignment
- Marks calculation
- Student performance tracking
- Grade statistics

**SubjectService**
- Subject management
- Subject assignment to students
- Subject filtering by teacher

### Exception Handling
- **GlobalExceptionHandler** - Centralized exception management
- **Custom Exceptions** - ResourceNotFoundException, ValidationException
- **HTTP Status Codes** - Proper HTTP responses
  - 200: OK
  - 201: Created
  - 400: Bad Request
  - 401: Unauthorized
  - 404: Not Found
  - 500: Internal Server Error

---

## 🔨 Build & Deployment

### Backend Build

#### Development Build (with Tests)
```bash
cd backend
mvn clean install
```

#### Production Build (Skip Tests)
```bash
cd backend
mvn clean install -DskipTests
```

#### Run Tests
```bash
cd backend
mvn test
```

#### JAR Output
- Location: `backend/target/RestApi-1.0.0.jar`
- Size: ~56 MB (includes all dependencies)

### Frontend Build

#### Development
```bash
npm run dev
```

#### Production Build
```bash
npm run build
```
- Output: `dist/` directory
- Optimized and minified code
- Ready to serve via HTTP server

#### Preview Production Build
```bash
npm run preview
```

### Deployment Checklist

**Backend:**
- [ ] Update JWT secret in `application.properties`
- [ ] Change database URL to production database
- [ ] Enable HTTPS
- [ ] Set `spring.profiles.active=prod`
- [ ] Disable H2 console (`spring.h2.console.enabled=false`)
- [ ] Configure CORS for production domain

**Frontend:**
- [ ] Update API base URL in `api.js` to production backend
- [ ] Build optimized production version
- [ ] Deploy to web server (Nginx, Apache, etc.)
- [ ] Configure proper caching headers
- [ ] Enable GZIP compression

---

## 🆘 Troubleshooting

### Backend Issues

**1. Port 8082 Already in Use**
```bash
# Linux/Mac: Find and kill process on port 8082
lsof -i :8082
kill -9 <PID>

# Windows: Find process and terminate
netstat -ano | findstr :8082
taskkill /PID <PID> /F
```

**2. Database Connection Error**
- Ensure H2 database file permissions are correct
- Check `application.properties` for correct JDBC URL
- Clear old database: Delete `./data/` folder and restart

**3. JAR File Not Found**
```bash
# Rebuild the project
cd backend
mvn clean install -DskipTests
```

**4. JWT Token Expired**
- Logout and login again to get new token
- Increase `jwt.expiration` in `application.properties` (in milliseconds)

### Frontend Issues

**1. API Connection Error**
- Verify backend is running on port 8082
- Check `src/services/api.js` for correct API base URL
- Open browser DevTools (F12) to see network requests

**2. Node Modules Issues**
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

**3. Port 3000 Already in Use**
```bash
# Kill Vite dev server or change port
npm run dev -- --port 3001
```

**4. CORS Error**
- Ensure backend has `@CrossOrigin(origins = "*")`
- If specific domain needed, update CORS configuration
- Clear browser cache

### Database Issues

**1. Data Persists When Not Expected**
- H2 database is file-based (`./data/studentdb`)
- Delete database file to reset: `rm -rf ./data/`

**2. Check H2 Database Console**
- URL: http://localhost:8082/h2-console
- Verify tables and data are correct

---

## 📝 Additional Notes

### Environment Variables (Optional)
Create `.env` file in backend root:
```
JWT_SECRET=your_secure_secret_key
JWT_EXPIRATION=86400000
DB_URL=jdbc:h2:file:./data/studentdb
DB_USERNAME=sa
DB_PASSWORD=
```

### Logs Location
- Frontend: Browser Console (F12)
- Backend: Console output + `logs/` directory (if configured)

### Performance Optimization
- **Frontend:** Lazy loading, code splitting, image optimization
- **Backend:** Connection pooling, query optimization, caching

### Version Information
- Application Version: 1.0.0
- Build Date: 2026-03-25
- Last Updated: 2026-03-25T15:49:44Z

---

## 📞 Support & Documentation

For more information:
- Backend README: `backend/README.md`
- Frontend Configuration: `vite.config.js`
- API Configuration: `src/services/api.js`
- Database Console: http://localhost:8082/h2-console

---

**Happy Coding! 🚀**

The app connects to a Spring Boot backend at `http://localhost:8081/api`. Make sure:

1. The backend is running on port 8081
2. CORS is enabled in the Spring Boot controller:
   ```java
   @CrossOrigin(origins = "*")
   @RestController
   @RequestMapping("/api")
   public class StudentController { ... }
   ```

## Project Structure

```
src/
├── components/
│   ├── StudentForm.jsx      # Form to add new students
│   └── StudentList.jsx      # Display list of students
├── services/
│   └── studentService.js    # API calls to backend
├── App.jsx                  # Main App component
├── main.jsx                 # React entry point
└── index.css                # Global styles
```

## API Endpoints Used

- `GET /api/student` - Get all students
- `GET /api/student/:id` - Get student by ID
- `POST /api/student` - Create new student

## Technologies

- React 18
- Vite
- JavaScript (ES6+)
- CSS3

## License

MIT

