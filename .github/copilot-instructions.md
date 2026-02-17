# Student Management React Application

## Project Overview
A modern React application for managing students, built with Vite and connected to a Spring Boot backend API running on port 8081.

## Key Features
- Real-time student management (CRUD operations via API)
- Dynamic avatar generation from student names
- Dark/Light theme toggle with localStorage persistence
- Responsive grid layout
- Error handling and loading states
- Form validation

## Setup Status
- [x] Project structure created with Vite + React
- [x] All components implemented (StudentForm, StudentList, App)
- [x] API service configured for backend communication
- [x] Styling with CSS (responsive design)
- [x] README with documentation

## Prerequisites
- Node.js v14+
- Spring Boot backend running on http://localhost:8081
- Backend CORS enabled: `@CrossOrigin(origins = "*")`

## Installation & Running

### Install Dependencies
```bash
npm install
```

### Development Server
```bash
npm run dev
```
Opens automatically at http://localhost:3000

### Production Build
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

## Important Notes
1. **Backend Required**: The app expects a Spring Boot API at `http://localhost:8081/api`
2. **CORS Configuration**: Ensure the backend controller has `@CrossOrigin(origins = "*")`
3. **API Endpoints Used**:
   - GET /api/student - Fetch all students
   - POST /api/student - Create new student
   - GET /api/student/:id - Fetch student by ID

## Project Structure
```
src/
├── components/
│   ├── StudentForm.jsx      - Form for adding students
│   └── StudentList.jsx      - Display and manage students
├── services/
│   └── studentService.js    - API integration layer
├── App.jsx                  - Root component
├── main.jsx                 - React entry point
└── index.css                - Global styling
```

## Dependencies
- react@18.2.0
- react-dom@18.2.0
- vite@5.0.8
- @vitejs/plugin-react@4.2.1

## Configuration Files
- `vite.config.js` - Vite configuration (port 3000)
- `package.json` - Dependencies and scripts
- `index.html` - HTML entry point
- `.gitignore` - Git ignore rules
