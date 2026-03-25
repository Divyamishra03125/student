# Spring Boot Backend - Student Management REST API

A comprehensive REST API for managing students, built with **Spring Boot 3.2.0**, **Spring Security**, **JWT authentication**, and **JPA/Hibernate** ORM.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Tech Stack](#tech-stack)
- [Architecture](#architecture)
- [Project Structure](#project-structure)
- [API Endpoints](#api-endpoints)
- [Database Schema](#database-schema)
- [Configuration](#configuration)
- [Building & Running](#building--running)
- [Authentication & Security](#authentication--security)
- [Services & Business Logic](#services--business-logic)
- [Error Handling](#error-handling)
- [Development Tips](#development-tips)

---

## 🎯 Overview

This backend application provides:
- **User Authentication** with JWT tokens
- **Student Management** (CRUD operations)
- **Marks & Results** management
- **Subject** management and assignment
- **Teacher** management with role-based access
- **Database Persistence** with H2 (development) or MySQL (production)
- **REST API** with JSON request/response format
- **Security** with Spring Security and password hashing

---

## 💻 Tech Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| Java | 17 | Programming Language |
| Spring Boot | 3.2.0 | Framework |
| Spring Security | 6.x | Authentication/Authorization |
| Spring Data JPA | 3.2.x | Database Access |
| Hibernate | 6.x | ORM |
| H2 Database | Latest | Development Database |
| JWT (JJWT) | 0.12.3 | Token-based Authentication |
| ModelMapper | 3.1.1 | Entity-DTO Mapping |
| Lombok | 1.18.26 | Boilerplate Reduction |
| Jakarta Validation | Latest | Input Validation |
| Maven | 3.8.1+ | Build Tool |

---

## 🏗️ Architecture

### Layered Architecture Pattern

```
┌─────────────────────────────────────┐
│     REST API Layer                  │
│  (Controllers - HTTP Endpoints)     │
├─────────────────────────────────────┤
│  Spring Security & JWT Filter       │
│  (Authentication & Authorization)   │
├─────────────────────────────────────┤
│     Service Layer                   │
│  (Business Logic & Validation)      │
├─────────────────────────────────────┤
│     Repository Layer                │
│  (Data Access with JPA/Hibernate)   │
├─────────────────────────────────────┤
│     Entity Layer                    │
│  (@Entity classes mapped to DB)     │
├─────────────────────────────────────┤
│     Database Layer                  │
│  (H2 or MySQL)                      │
└─────────────────────────────────────┘
```

### Request Flow

```
HTTP Request
    ↓
Spring DispatcherServlet
    ↓
JwtAuthenticationFilter (validates JWT)
    ↓
Controller (parses request, validates input)
    ↓
Service Layer (business logic, validation)
    ↓
Repository Layer (database queries)
    ↓
Database (read/write data)
    ↓
Response constructed and returned to client
```

---

## 📁 Project Structure Overview

```
backend/
├── src/main/java/com/divyamishra/RestApi/
│   │
│   ├── RestApiApplication.java
│   │   └── Main entry point (contains @SpringBootApplication)
│   │
│   ├── config/
│   │   ├── ModelMapperConfig.java          ← Entity-DTO mapping configuration
│   │   └── SecurityConfig.java             ← Spring Security & JWT filter configuration
│   │
│   ├── controller/
│   │   ├── AuthController.java             ← /api/auth/* endpoints
│   │   ├── StudentController.java          ← /api/student/* endpoints
│   │   ├── MarksController.java            ← /api/marks/* endpoints
│   │   └── SubjectController.java          ← /api/subject/* endpoints
│   │
│   ├── service/
│   │   ├── AuthService.java                ← Auth service interface
│   │   ├── AuthServiceImpl.java             ← Auth service implementation
│   │   ├── StudentService.java             ← Student service interface
│   │   ├── StudentServiceImpl.java          ← Student service implementation
│   │   ├── MarksService.java               ← Marks service interface
│   │   ├── MarksServiceImpl.java            ← Marks service implementation
│   │   ├── SubjectService.java             ← Subject service interface
│   │   └── SubjectServiceImpl.java          ← Subject service implementation
│   │
│   ├── repository/
│   │   ├── UserRepository.java             ← JPA repository for users
│   │   ├── StudentRepository.java          ← JPA repository for students
│   │   ├── MarksRepository.java            ← JPA repository for marks
│   │   └── SubjectRepository.java          ← JPA repository for subjects
│   │
│   ├── entity/
│   │   ├── User.java                       ← @Entity User (authentication)
│   │   ├── Student.java                    ← @Entity Student
│   │   ├── Marks.java                      ← @Entity Marks/Grades
│   │   ├── Subject.java                    ← @Entity Subject
│   │   └── BaseEntity.java                 ← Common fields (id, timestamps)
│   │
│   ├── dto/
│   │   ├── LoginRequestDto.java            ← Login request payload
│   │   ├── RegisterRequestDto.java         ← Registration request payload
│   │   ├── AuthResponseDto.java            ← Auth response payload
│   │   ├── StudentDto.java                 ← Student response DTO
│   │   ├── AddStudentRequestDto.java       ← Create/update student request
│   │   ├── MarksDto.java                   ← Marks response DTO
│   │   ├── SubjectDto.java                 ← Subject response DTO
│   │   └── UserDto.java                    ← User response DTO
│   │
│   ├── security/
│   │   ├── JwtAuthenticationFilter.java    ← JWT validation filter
│   │   ├── CustomUserDetailsService.java   ← User details provider for Spring Security
│   │   └── JwtAuthenticationEntryPoint.java ← Unauthorized error handler
│   │
│   ├── util/
│   │   └── JwtUtil.java                    ← JWT token generation/validation
│   │
│   ├── exception/
│   │   ├── GlobalExceptionHandler.java     ← Centralized exception handling
│   │   ├── ResourceNotFoundException.java  ← Custom exception for 404 errors
│   │   ├── InvalidCredentialsException.java ← Custom auth exception
│   │   └── ValidationException.java        ← Custom validation exception
│   │
│   ├── enums/
│   │   └── Role.java                       ← User roles (ADMIN, STUDENT, TEACHER)
│   │
│   └── loader/
│       └── DataLoader.java                 ← Initialize sample data on startup
│
├── src/main/resources/
│   └── application.properties               ← Configuration file
│
├── src/test/java/
│   └── AuthControllerTest.java              ← Unit & integration tests
│
├── target/
│   ├── RestApi-1.0.0.jar                   ← Compiled JAR (runnable)
│   └── classes/                            ← Compiled classes
│
├── .mvn/wrapper/
│   └── maven-wrapper.properties             ← Maven version configuration
│
├── pom.xml                                  ← Maven dependencies & build config
├── README.md                                ← This file
└── data/
    └── studentdb.*                          ← H2 database files (auto-created)
```

---

## 📡 API Endpoints

### Base URL
```
http://localhost:8082/api
```

### Authentication Endpoints

#### 1. Register User
```
POST /auth/register

Request:
{
  "username": "john_doe",
  "email": "john@example.com",
  "password": "password123",
  "confirmPassword": "password123",
  "role": "STUDENT",
  "subjectCode": "MATH",
  "classTeacherOf": null,
  "assignedClasses": []
}

Response (201 Created):
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "message": "User registered successfully",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "role": "STUDENT"
  }
}

Errors:
400 Bad Request - Invalid input
400 Conflict - Username/email already exists
```

#### 2. Login
```
POST /auth/login

Request:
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

Errors:
401 Unauthorized - Invalid credentials
```

#### 3. Validate Token
```
POST /auth/validate

Headers:
Authorization: Bearer <JWT_TOKEN>

Response (200 OK):
{
  "message": "Token is valid",
  "user": {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "role": "STUDENT"
  }
}

Errors:
401 Unauthorized - Invalid or expired token
```

#### 4. Check If Teachers Exist
```
GET /auth/teachers/exists

Response (200 OK):
{
  "exists": true
}
```

#### 5. Get All Users
```
GET /auth/users

Headers:
Authorization: Bearer <JWT_TOKEN>

Response (200 OK):
[
  {
    "id": 1,
    "username": "john_doe",
    "email": "john@example.com",
    "role": "STUDENT"
  },
  ...
]

Empty Response:
204 No Content (if no users exist)
```

### Student Endpoints

#### 1. Get All Students
```
GET /student

Headers:
Authorization: Bearer <JWT_TOKEN>

Response (200 OK):
[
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
  },
  ...
]

Errors:
204 No Content - No students exist
500 Internal Server Error
```

#### 2. Get Student by ID
```
GET /student/{id}

Headers:
Authorization: Bearer <JWT_TOKEN>

Response (200 OK):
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

Errors:
400 Bad Request - Invalid ID
404 Not Found - Student not found
```

#### 3. Get Students by Class
```
GET /student/class/{class}

Headers:
Authorization: Bearer <JWT_TOKEN>

Example: GET /student/class/10th

Response (200 OK):
[
  { student objects... }
]

Errors:
204 No Content - No students in that class
```

#### 4. Create New Student
```
POST /student

Headers:
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json

Request:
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

Errors:
400 Bad Request - Invalid input
409 Conflict - Email already exists
```

#### 5. Update Student
```
PUT /student/{id}

Headers:
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json

Request:
{
  "name": "Ankit Kumar (Updated)",
  "email": "ankit.new@example.com",
  ...
}

Response (200 OK):
{ updated student object }

Errors:
400 Bad Request - Invalid input/ID
404 Not Found - Student not found
```

#### 6. Delete Student
```
DELETE /student/{id}

Headers:
Authorization: Bearer <JWT_TOKEN>

Response (200 OK):
{
  "message": "Student deleted successfully"
}

Errors:
400 Bad Request - Invalid ID
404 Not Found - Student not found
```

### Marks Endpoints

#### 1. Get All Marks
```
GET /marks

Headers:
Authorization: Bearer <JWT_TOKEN>

Response (200 OK):
[
  {
    "id": 1,
    "studentId": 1,
    "subjectId": 1,
    "marks": 85,
    "grade": "A",
    "examDate": "2026-03-20"
  },
  ...
]
```

#### 2. Get Marks by Student
```
GET /marks/student/{studentId}

Headers:
Authorization: Bearer <JWT_TOKEN>

Response (200 OK):
[
  { marks objects for the student }
]
```

#### 3. Create Marks Record
```
POST /marks

Headers:
Authorization: Bearer <JWT_TOKEN>

Request:
{
  "studentId": 1,
  "subjectId": 1,
  "marks": 85
}

Response (201 Created):
{
  "id": 1,
  "studentId": 1,
  "subjectId": 1,
  "marks": 85,
  "grade": "A",
  "examDate": "2026-03-25"
}
```

### Subject Endpoints

#### 1. Get All Subjects
```
GET /subject

Headers:
Authorization: Bearer <JWT_TOKEN>

Response (200 OK):
[
  {
    "id": 1,
    "code": "MATH101",
    "name": "Mathematics",
    "description": "Basic Mathematics"
  },
  ...
]
```

#### 2. Get Subject by ID
```
GET /subject/{id}

Headers:
Authorization: Bearer <JWT_TOKEN>

Response (200 OK):
{
  "id": 1,
  "code": "MATH101",
  "name": "Mathematics",
  "description": "Basic Mathematics"
}
```

#### 3. Create Subject
```
POST /subject

Headers:
Authorization: Bearer <JWT_TOKEN>

Request:
{
  "code": "ENG101",
  "name": "English",
  "description": "English Literature and Communication"
}

Response (201 Created):
{ subject object }
```

---

## 🗄️ Database Schema

### Users Table
```sql
CREATE TABLE users (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  username VARCHAR(50) UNIQUE NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);
```

**Columns:**
- `id` - User ID (auto-incremented)
- `username` - Unique username for login
- `email` - Unique email address
- `password` - BCrypt hashed password
- `role` - ADMIN, STUDENT, or TEACHER
- `created_at` & `updated_at` - Timestamps

### Students Table
```sql
CREATE TABLE students (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  name VARCHAR(100) NOT NULL,
  email VARCHAR(100) UNIQUE NOT NULL,
  phone VARCHAR(20),
  student_class VARCHAR(50),
  roll_number VARCHAR(50),
  age INT,
  father_name VARCHAR(100),
  user_id BIGINT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id)
);
```

### Marks Table
```sql
CREATE TABLE marks (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  student_id BIGINT NOT NULL,
  subject_id BIGINT NOT NULL,
  marks DECIMAL(5,2),
  grade VARCHAR(2),
  exam_date DATE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (student_id) REFERENCES students(id),
  FOREIGN KEY (subject_id) REFERENCES subjects(id)
);
```

### Subjects Table
```sql
CREATE TABLE subjects (
  id BIGINT PRIMARY KEY AUTO_INCREMENT,
  code VARCHAR(50) UNIQUE NOT NULL,
  name VARCHAR(100) NOT NULL,
  description TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### Entity Relationships
```
User (1) ──────── (Many) Student
Subject (1) ────── (Many) Marks
Student (1) ────── (Many) Marks
```

---

## ⚙️ Configuration

### application.properties

Located at: `src/main/resources/application.properties`

#### Server Configuration
```properties
server.port=8082
spring.application.name=StudentManagement
spring.application.version=1.0.0
```

#### Database Configuration (H2)
```properties
# H2 Database - File-based (Persistent)
spring.datasource.url=jdbc:h2:file:./data/studentdb;DB_CLOSE_ON_EXIT=FALSE
spring.datasource.username=sa
spring.datasource.password=
spring.datasource.driver-class-name=org.h2.Driver

# H2 Console (for debugging)
spring.h2.console.enabled=true
spring.h2.console.path=/h2-console
```

#### JPA/Hibernate Configuration
```properties
# Auto DDL (update, create, create-drop, validate)
spring.jpa.hibernate.ddl-auto=update

# Show SQL in logs
spring.jpa.show-sql=true
spring.jpa.database-platform=org.hibernate.dialect.H2Dialect
spring.jpa.properties.hibernate.format_sql=true
```

#### JWT Configuration
```properties
# Token expiration: 24 hours in milliseconds
jwt.expiration=86400000

# Secret key (change this in production!)
jwt.secret=YourVeryLongAndSecureSecretKeyHere1234567890YourVeryLongAndSecureSecretKeyHere
```

#### Logging Configuration
```properties
logging.level.root=INFO
logging.level.com.divyamishra.RestApi=DEBUG
```

### Switching to MySQL (Production)

**1. Add MySQL dependency to pom.xml:**
```xml
<dependency>
    <groupId>com.mysql</groupId>
    <artifactId>mysql-connector-java</artifactId>
    <version>8.0.33</version>
</dependency>
```

**2. Update application.properties:**
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/studentdb?createDatabaseIfNotExist=true
spring.datasource.username=root
spring.datasource.password=your_mysql_password
spring.datasource.driver-class-name=com.mysql.cj.jdbc.Driver
spring.jpa.database-platform=org.hibernate.dialect.MySQL8Dialect
```

**3. Create database (optional):**
```sql
CREATE DATABASE studentdb CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

---

## 🔨 Building & Running

### Build from Source

**Using Maven Wrapper (Recommended):**
```bash
cd backend
mvnw clean install -DskipTests
```

**Using System Maven:**
```bash
cd backend
mvn clean install -DskipTests
```

**With Tests:**
```bash
mvn clean install
```

### Running the Application

**Option 1: Using JAR**
```bash
java -jar target/RestApi-1.0.0.jar
```

**Option 2: Using Maven**
```bash
mvn spring-boot:run
```

**Option 3: Using IDE**
- Right-click `RestApiApplication.java`
- Select "Run As" → "Java Application"

### Expected Startup Output
```
Started RestApiApplication in X.XXX seconds (PID: 12345)
2026-03-25 15:49:44.123  INFO: Tomcat started on port 8082 with context path ''
2026-03-25 15:49:44.456  INFO: Started RestApiApplication in 8.901 seconds
```

---

## 🔐 Authentication & Security

### JWT Authentication Flow

```
1. User registers/logs in
        ↓
2. Backend validates credentials
        ↓
3. Backend generates JWT token
        ↓
4. Token sent to client in response
        ↓
5. Client stores token (localStorage/sessionStorage)
        ↓
6. Client includes token in Authorization header for API calls
        ↓
7. JwtAuthenticationFilter intercepts request
        ↓
8. Validates token signature and expiration
        ↓
9. If valid, sets user in security context
        ↓
10. Request proceeds to controller
        ↓
11. If invalid, returns 401 Unauthorized
```

### Token Structure

JWT consists of 3 parts separated by dots:

```
eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.
eyJpc3MiOiJTdHVkZW50TW9kdWxlIiwiZXhwIjoxNjcwMzQxNzI0LCJpYXQiOjE2NzAyNTUzMjQsInVzZXJuYW1lIjoiam9obl9kb2UifQ.
fNgcUc-qf9Dj78h3...
```

**Header:** Algorithm (HS256) & Token Type (JWT)
**Payload:** Claims (issued at, expiration, username, etc.)
**Signature:** Cryptographic signature using secret key

### Security Features

✅ **Password Hashing** - BCryptPasswordEncoder (Spring Security)
✅ **JWT Validation** - Signature & expiration check
✅ **CORS Enabled** - `@CrossOrigin(origins = "*")`
✅ **Stateless Authentication** - JWT-based, no sessions
✅ **Input Validation** - @Valid annotations
✅ **Exception Handling** - Centralized with custom exceptions
✅ **Role-Based Access** - User roles (ADMIN, STUDENT, TEACHER)

### Using JWT in API Calls

**cURL Example:**
```bash
# Login to get token
curl -X POST http://localhost:8082/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"john_doe","password":"password123"}'

# Use token in subsequent requests
curl -X GET http://localhost:8082/api/student \
  -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
```

**JavaScript/Fetch Example:**
```javascript
// Store token from login
const token = response.data.token;
localStorage.setItem('authToken', token);

// Use token in API calls
const headers = {
  'Authorization': `Bearer ${token}`,
  'Content-Type': 'application/json'
};

fetch('/api/student', { headers })
  .then(res => res.json());
```

---

## 🔧 Services & Business Logic

### AuthService
- User registration with validation
- User login with credential verification
- JWT token generation and validation
- User details retrieval

**Key Methods:**
```java
AuthResponseDto login(LoginRequestDto request)
AuthResponseDto register(RegisterRequestDto request)
boolean validateToken(String token)
UserDetails getUserDetails(String username)
```

### StudentService
- CRUD operations for students
- Filter students by class
- Student data validation
- Duplicate email check

**Key Methods:**
```java
List<StudentDto> getAllStudents()
StudentDto getStudentById(Long id)
List<StudentDto> getStudentsByClass(String studentClass)
StudentDto createNewStudent(AddStudentRequestDto request)
StudentDto updateStudent(Long id, AddStudentRequestDto request)
void deleteStudent(Long id)
```

### MarksService
- Grade assignment to students
- Marks calculation
- Grade determination (A, B, C, etc.)
- Student performance tracking

### SubjectService
- Subject management (CRUD)
- Subject assignment
- Subject filtering

---

## ❌ Error Handling

### Exception Hierarchy

```
RuntimeException
    ├── ResourceNotFoundException
    │   └── Used when entity not found (404)
    ├── InvalidCredentialsException
    │   └── Used for authentication failures (401)
    └── ValidationException
        └── Used for input validation errors (400)
```

### HTTP Status Codes

| Code | Meaning | Example |
|------|---------|---------|
| 200 | OK | Successful GET/PUT/DELETE |
| 201 | Created | Successful POST |
| 204 | No Content | Empty list response |
| 400 | Bad Request | Invalid input, validation error |
| 401 | Unauthorized | Invalid token, invalid credentials |
| 404 | Not Found | Resource doesn't exist |
| 409 | Conflict | Duplicate username/email |
| 500 | Internal Server Error | Unexpected server error |

### GlobalExceptionHandler

Centralized exception handling in:
```java
com.divyamishra.RestApi.exception.GlobalExceptionHandler
```

Maps exceptions to appropriate HTTP responses with error messages.

---

## 💡 Development Tips

### Debugging

**Enable Debug Logging:**
```properties
logging.level.com.divyamishra.RestApi=DEBUG
logging.level.org.springframework.security=DEBUG
```

**H2 Console:**
- URL: http://localhost:8082/h2-console
- No authentication needed
- Useful for viewing database tables and executing SQL

### Testing API Endpoints

**Using Postman:**
1. Create POST request to `/api/auth/login`
2. Get JWT token from response
3. Copy token
4. In Authorization tab, select "Bearer Token"
5. Paste token
6. Make requests to other endpoints

**Using cURL:**
```bash
TOKEN=$(curl -X POST http://localhost:8082/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"john","password":"pass"}' | grep -o '"token":"[^"]*' | cut -d'"' -f4)

curl -H "Authorization: Bearer $TOKEN" http://localhost:8082/api/student
```

### Common Issues

**1. Database Lock Error**
```
H2 database is locked
Solution: Delete ./data/ folder and restart
```

**2. JWT Expired Error**
```
Token is invalid or expired
Solution: Login again to get new token, or increase jwt.expiration
```

**3. Port Already in Use**
```bash
# Linux/Mac
lsof -i :8082 | grep -v COMMAND | awk '{print $2}' | xargs kill -9

# Windows
netstat -ano | findstr :8082
taskkill /PID <PID> /F
```

**4. Maven Dependency Issues**
```bash
mvn clean
mvn dependency:purge-local-repository
mvn install
```

---

## 📚 Additional Resources

- [Spring Boot Documentation](https://spring.io/projects/spring-boot)
- [Spring Security Documentation](https://spring.io/projects/spring-security)
- [JWT (JJWT) Documentation](https://github.com/jwtk/jjwt)
- [JPA/Hibernate Documentation](https://hibernate.org/)

---

**Backend Version:** 1.0.0
**Java Version:** 17+
**Spring Boot Version:** 3.2.0
**Last Updated:** 2026-03-25

```bash
# Using Maven
mvn spring-boot:run

# Or build and run JAR
mvn clean package
java -jar target/RestApi-1.0.0.jar
```

Server runs on `http://localhost:8081`

## Test Credentials

- Username: `admin`
- Password: `password`

## Dependencies

- Spring Boot 3.2.0
- Spring Security
- Spring Data JPA
- MySQL
- JWT (JJWT)
- ModelMapper
- Lombok
