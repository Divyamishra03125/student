# Contributing to Student Management System

Thank you for your interest in contributing! This document provides guidelines and instructions for contributing to this project.

---

## 📋 Table of Contents

- [Code of Conduct](#code-of-conduct)
- [Getting Started](#getting-started)
- [Development Workflow](#development-workflow)
- [Coding Standards](#coding-standards)
- [Commit Guidelines](#commit-guidelines)
- [Pull Request Process](#pull-request-process)
- [Testing](#testing)
- [Reporting Issues](#reporting-issues)
- [Feature Requests](#feature-requests)

---

## 🤝 Code of Conduct

This project is committed to providing a welcoming and inclusive environment for all contributors. We expect all participants to:

- Be respectful and inclusive
- Welcome constructive criticism
- Focus on impact, not individuals
- Show empathy to other contributors

---

## 🚀 Getting Started

### 1. Fork the Repository
```bash
# Go to https://github.com/Divyamishra03125/Student-form
# Click "Fork" button in top-right
```

### 2. Clone Your Fork
```bash
git clone https://github.com/YOUR-USERNAME/Student-form.git
cd Student-form
```

### 3. Add Upstream Remote
```bash
git remote add upstream https://github.com/Divyamishra03125/Student-form.git
git fetch upstream
```

### 4. Create a Development Branch
```bash
# Update main branch
git checkout main
git pull upstream main

# Create feature branch
git checkout -b feature/your-feature-name
```

### 5. Install Dependencies

**Frontend:**
```bash
npm install
```

**Backend:**
```bash
cd backend
mvn clean install
```

### 6. Start Development

**Frontend:**
```bash
npm run dev
# Opens at http://localhost:3000
```

**Backend:**
```bash
cd backend
mvn spring-boot:run
# Runs on http://localhost:8082
```

---

## 💻 Development Workflow

### Frontend Development (React)

**Structure:**
- Components: `src/components/`
- Services: `src/services/`
- Styles: `src/` (CSS files)

**Best Practices:**
- Use functional components with hooks
- Keep components modular and reusable
- Use meaningful component names
- Add PropTypes or TypeScript types
- Handle errors gracefully with try-catch

**Example Component:**
```jsx
import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

function StudentList() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const data = await api.studentService.getAllStudents();
        setStudents(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    fetchStudents();
  }, []);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div className="student-list">
      {students.map(student => (
        <div key={student.id}>{student.name}</div>
      ))}
    </div>
  );
}

export default StudentList;
```

### Backend Development (Java/Spring Boot)

**Structure:**
- Controllers: `src/main/java/com/divyamishra/RestApi/controller/`
- Services: `src/main/java/com/divyamishra/RestApi/service/`
- Entities: `src/main/java/com/divyamishra/RestApi/entity/`
- DTOs: `src/main/java/com/divyamishra/RestApi/dto/`

**Best Practices:**
- Follow MVC pattern (Model-View-Controller)
- Use dependency injection (@Autowired)
- Add validation annotations (@Valid, @NotNull)
- Use proper exception handling
- Write Javadoc comments

**Example Controller:**
```java
@RestController
@RequestMapping("/api/student")
@CrossOrigin(origins = "*")
public class StudentController {

    @Autowired
    private StudentService studentService;

    /**
     * Retrieve all students
     * @return List of all students
     */
    @GetMapping
    public ResponseEntity<List<StudentDto>> getAllStudents() {
        List<StudentDto> students = studentService.getAllStudents();
        return ResponseEntity.ok(students);
    }

    /**
     * Create a new student
     * @param request Student creation request
     * @return Created student
     */
    @PostMapping
    public ResponseEntity<StudentDto> createStudent(@Valid @RequestBody AddStudentRequestDto request) {
        StudentDto created = studentService.createNewStudent(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }
}
```

---

## 📝 Coding Standards

### Frontend (JavaScript/React)

```javascript
// ✅ GOOD: Clear, descriptive names
const fetchStudentData = async () => {
  const response = await fetch('/api/student');
  return response.json();
};

// ❌ BAD: Unclear names
const getS = async () => {
  const r = await fetch('/api/student');
  return r.json();
};
```

```javascript
// ✅ GOOD: Error handling
try {
  const data = await api.getData();
  setData(data);
} catch (error) {
  setError('Failed to load data');
  console.error(error);
}

// ❌ BAD: No error handling
const data = await api.getData();
setData(data);
```

```javascript
// ✅ GOOD: Comments for complex logic
// Filter active students and sort by name
const activeStudents = students
  .filter(s => s.active)
  .sort((a, b) => a.name.localeCompare(b.name));

// ❌ BAD: No explanation
const as = students.filter(s => s.active).sort();
```

### Backend (Java)

```java
// ✅ GOOD: Javadoc and meaningful names
/**
 * Retrieves a student by their ID
 * @param id The student ID
 * @return StudentDto with student information
 * @throws ResourceNotFoundException if student not found
 */
public StudentDto getStudentById(Long id) {
    return studentRepository.findById(id)
        .map(mapper::convertToDto)
        .orElseThrow(() -> new ResourceNotFoundException("Student not found"));
}

// ❌ BAD: No documentation
public StudentDto getS(Long i) {
    return studentRepository.findById(i).get();
}
```

```java
// ✅ GOOD: Proper exception handling
@PostMapping
public ResponseEntity<StudentDto> createStudent(@Valid @RequestBody AddStudentRequestDto request) {
    try {
        StudentDto created = studentService.createNewStudent(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    } catch (IllegalArgumentException e) {
        return ResponseEntity.badRequest().build();
    }
}

// ❌ BAD: No error handling
@PostMapping
public StudentDto createStudent(@RequestBody AddStudentRequestDto request) {
    return studentService.createNewStudent(request);
}
```

---

## 📤 Commit Guidelines

### Commit Message Format

```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat:` - New feature
- `fix:` - Bug fix
- `docs:` - Documentation changes
- `style:` - Code formatting (no logic changes)
- `refactor:` - Code refactoring
- `perf:` - Performance improvements
- `test:` - Adding/updating tests
- `chore:` - Build, dependencies, tooling

**Example:**
```
feat(student): add student search functionality

- Implement search endpoint in StudentController
- Add search service method in StudentServiceImpl
- Update StudentList component with search UI
- Add validation for search parameters

Closes #42
```

### Commit Best Practices

✅ **DO:**
- Write clear, descriptive commit messages
- Commit frequently with focused changes
- Reference issues in commits: `Closes #123`
- Test before committing
- Keep commits atomic (one feature per commit)

❌ **DON'T:**
- Mix multiple features in one commit
- Write generic messages like "fix" or "update"
- Commit large amounts of unrelated changes
- Include build artifacts or node_modules

---

## 🔀 Pull Request Process

### Before Creating a PR

1. **Update your branch:**
   ```bash
   git fetch upstream
   git rebase upstream/main
   ```

2. **Test your changes:**
   ```bash
   # Frontend
   npm run build
   
   # Backend
   mvn clean test
   ```

3. **Check code quality:**
   - No console errors/warnings
   - Proper error handling
   - Code follows standards
   - Comments for complex logic

### Creating a Pull Request

1. **Push to your fork:**
   ```bash
   git push origin feature/your-feature
   ```

2. **Go to GitHub repository**
   - Click "Compare & pull request"
   - Or click "Pull requests" tab and "New pull request"

3. **Fill PR template:**

   ```markdown
   ## Description
   Brief description of changes
   
   ## Related Issues
   Closes #123
   
   ## Type of Change
   - [ ] Bug fix
   - [ ] New feature
   - [ ] Breaking change
   
   ## Testing
   - [ ] Tested on Windows
   - [ ] Tested on Chrome/Firefox
   - [ ] All tests pass
   
   ## Screenshots (if applicable)
   [Add screenshots of UI changes]
   
   ## Checklist
   - [ ] Code follows style guidelines
   - [ ] Documentation updated
   - [ ] No breaking changes
   - [ ] Tests added/updated
   ```

4. **Address review comments:**
   ```bash
   # Make requested changes
   git add .
   git commit -m "Address PR review comments"
   git push origin feature/your-feature
   ```

---

## 🧪 Testing

### Frontend Testing

```bash
# Run frontend build
npm run build

# Check for errors in browser console
npm run dev
# Open Developer Tools (F12) → Console
```

### Backend Testing

```bash
# Run all tests
cd backend
mvn test

# Run specific test
mvn test -Dtest=StudentControllerTest

# Run with coverage
mvn test jacoco:report
```

### Manual Testing Checklist

**Frontend:**
- [ ] Page loads without errors
- [ ] All components render correctly
- [ ] Forms submit successfully
- [ ] Error messages display properly
- [ ] Responsive design works (mobile, tablet, desktop)
- [ ] Dark/light theme toggle works

**Backend:**
- [ ] API endpoints respond correctly
- [ ] Authentication works
- [ ] CRUD operations function
- [ ] Input validation works
- [ ] Error responses are proper
- [ ] Database operations persist

---

## 🐛 Reporting Issues

### Issue Template

**Title:** Concise description
```
[Component] Issue title
```

**Description:**
```markdown
## Description
Brief description of the issue

## Steps to Reproduce
1. Step 1
2. Step 2
3. Step 3

## Expected Behavior
What should happen

## Actual Behavior
What actually happens

## Environment
- OS: Windows/Mac/Linux
- Browser: Chrome/Firefox
- Node version: 14.x
- Java version: 17

## Screenshots
[If applicable]

## Additional Context
[Any other relevant info]
```

---

## 💡 Feature Requests

### Feature Request Template

```markdown
## Feature Description
What would you like to see?

## Use Case
Why do you need this feature?

## Proposed Solution
How should it work?

## Alternative Solutions
Any other approaches?

## Additional Context
What's the current workaround (if any)?
```

---

## 📚 Resources

- **React Documentation:** https://react.dev
- **Spring Boot Documentation:** https://spring.io/projects/spring-boot
- **Git Documentation:** https://git-scm.com/doc
- **GitHub Guides:** https://guides.github.com/

---

## 🙏 Thank You!

Your contributions are valuable! Whether it's code, documentation, or bug reports, thank you for helping improve this project.

---

**Last Updated:** March 25, 2026

