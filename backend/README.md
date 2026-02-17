# Spring Boot Backend - Student Management REST API

## Project Structure Overview

```
com.divyamishra.RestApi
│
├── RestApiApplication.java
│
├── config/
│   ├── ModelMapperConfig.java           - Entity/DTO mapping
│   └── SecurityConfig.java               - Password encoding, security filters
│
├── controller/
│   ├── StudentController.java            - Student CRUD endpoints
│   └── AuthController.java               - Authentication endpoints
│
├── service/
│   ├── StudentService.java               - Service interface
│   ├── StudentServiceImpl.java            - Service implementation
│   ├── AuthService.java                  - Auth service interface
│   └── AuthServiceImpl.java               - Auth service implementation
│
├── repository/
│   ├── StudentRepository.java            - Student data access
│   └── UserRepository.java               - User data access
│
├── entity/
│   ├── Student.java                      - Student entity
│   └── User.java                         - User entity
│
├── dto/
│   ├── StudentDto.java                   - Student response DTO
│   ├── AddStudentRequestDto.java         - Create/update student DTO
│   ├── LoginRequestDto.java              - Login request DTO
│   ├── RegisterRequestDto.java           - Register request DTO
│   └── AuthResponseDto.java              - Auth response DTO
│
├── security/
│   ├── JwtAuthenticationFilter.java      - JWT validation filter
│   └── CustomUserDetailsService.java     - User details provider
│
├── util/
│   └── JwtUtil.java                      - JWT generation/validation
│
├── exception/
│   ├── GlobalExceptionHandler.java       - Centralized exception handling
│   └── ResourceNotFoundException.java     - Custom exception
│
└── enums/
    └── Role.java                         - User roles (ADMIN, USER, TEACHER)
```

## API Endpoints

### Authentication Endpoints
- `POST /api/auth/login` - Login with username/password
- `POST /api/auth/register` - Register new user
- `POST /api/auth/validate` - Validate JWT token
- `POST /api/auth/logout` - Logout user

### Student Endpoints
- `GET /api/student` - Get all students
- `GET /api/student/{id}` - Get student by ID
- `POST /api/student` - Create new student
- `PUT /api/student/{id}` - Update student
- `DELETE /api/student/{id}` - Delete student
- `GET /api/student/search?query=name` - Search students

## Database Schema

### users table
- id (PK)
- username (UNIQUE, NOT NULL)
- password (NOT NULL)
- email (UNIQUE, NOT NULL)
- role (ADMIN, USER, TEACHER)
- enabled (default: true)

### students table
- id (PK)
- name (NOT NULL)
- email (UNIQUE, NOT NULL)
- phone
- address
- user_id (FK to users)

## Configuration

Edit `application.properties`:
```properties
spring.datasource.url=jdbc:mysql://localhost:3306/student_db
spring.datasource.username=root
spring.datasource.password=your_password
jwt.secret=YourSecretKey
jwt.expiration=86400000
```

## Running the Backend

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
