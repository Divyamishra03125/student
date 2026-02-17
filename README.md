# Student Management React App

A React application for managing students, built with Vite and connected to a Spring Boot backend API.

## Features

- Display list of all students
- Add new students
- Dynamic avatar generation from student names
- Theme toggle (light/dark mode)
- Responsive design
- Error handling and loading states

## Prerequisites

- Node.js (v14.0.0 or higher)
- Spring Boot backend running on `http://localhost:8081`

## Installation

1. Install dependencies:
```bash
npm install
```

## Development

Start the development server:
```bash
npm run dev
```

The app will open at `http://localhost:3000`

## Build

Build for production:
```bash
npm run build
```

## Preview

Preview the production build:
```bash
npm run preview
```

## API Configuration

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
