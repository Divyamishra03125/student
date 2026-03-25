package com.divyamishra.RestApi.controller;

import com.divyamishra.RestApi.dto.AddStudentRequestDto;
import com.divyamishra.RestApi.dto.StudentDto;
import com.divyamishra.RestApi.service.StudentService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;
import java.util.List;
import java.util.Collections;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/student")
public class StudentController {

    private final StudentService studentService;

    public StudentController(StudentService studentService) {
        this.studentService = studentService;
    }

    @GetMapping
    public ResponseEntity<List<StudentDto>> getAllStudents() {
        try {
            List<StudentDto> students = studentService.getAllStudents();
            if (students.isEmpty()) {
                return ResponseEntity.noContent().build();
            }
            return ResponseEntity.ok(students);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/{id}")
    public ResponseEntity<StudentDto> getStudentById(@PathVariable Long id) {
        try {
            if (id == null || id <= 0) {
                return ResponseEntity.badRequest().build();
            }
            StudentDto student = studentService.getStudentById(id);
            return ResponseEntity.ok(student);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    @PostMapping
    public ResponseEntity<StudentDto> createNewStudent(@Valid @RequestBody AddStudentRequestDto addStudentRequestDto) {
        try {
            if (addStudentRequestDto == null) {
                return ResponseEntity.badRequest().build();
            }
            StudentDto createdStudent = studentService.createNewStudent(addStudentRequestDto);
            return ResponseEntity.status(HttpStatus.CREATED).body(createdStudent);
        } catch (IllegalArgumentException e) {
            return ResponseEntity.badRequest().build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @PutMapping("/{id}")
    public ResponseEntity<StudentDto> updateStudent(@PathVariable Long id,
            @Valid @RequestBody AddStudentRequestDto addStudentRequestDto) {
        try {
            if (id == null || id <= 0) {
                return ResponseEntity.badRequest().build();
            }
            StudentDto updatedStudent = studentService.updateStudent(id, addStudentRequestDto);
            return ResponseEntity.ok(updatedStudent);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteStudent(@PathVariable Long id) {
        try {
            if (id == null || id <= 0) {
                return ResponseEntity.badRequest().build();
            }
            studentService.deleteStudent(id);
            return ResponseEntity.noContent().build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }

    @GetMapping("/search")
    public ResponseEntity<List<StudentDto>> searchStudents(@RequestParam String query) {
        try {
            List<StudentDto> students = studentService.searchStudents(query);
            return ResponseEntity.ok(students);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @PostMapping("/{id}/number")
    public ResponseEntity<StudentDto> setStudentNumber(@PathVariable Long id,
            @RequestBody(required = true) java.util.Map<String, String> body) {
        try {
            if (id == null || id <= 0) {
                return ResponseEntity.badRequest().build();
            }

            String number = body.get("studentNumber");
            if (number == null || number.trim().isEmpty()) {
                return ResponseEntity.badRequest().build();
            }

            StudentDto updated = studentService.setStudentNumber(id, number.trim());
            return ResponseEntity.ok(updated);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @PostMapping("/check-result")
    public ResponseEntity<?> checkResult(@RequestBody java.util.Map<String, String> body) {
        try {
            String name = body.get("name");
            String rollNo = body.get("rollNo");

            if (name == null || rollNo == null) {
                return ResponseEntity.badRequest().body(java.util.Map.of("message", "Name and Roll No are required"));
            }

            StudentDto student = studentService.checkResult(name, rollNo);
            if (student != null) {
                return ResponseEntity.ok(student);
            } else {
                return ResponseEntity.status(HttpStatus.NOT_FOUND)
                        .body(java.util.Collections.singletonMap("message", "Student not found with matching details"));
            }
        } catch (Exception e) {
            e.printStackTrace();
            String msg = e.getMessage() != null ? e.getMessage() : "Unknown error occurred";
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(java.util.Collections.singletonMap("message", msg));
        }
    }

    @GetMapping("/classes")
    public ResponseEntity<List<StudentDto>> getStudentsByClasses(@RequestParam List<String> classes) {
        try {
            if (classes == null || classes.isEmpty()) {
                return ResponseEntity.ok(Collections.emptyList());
            }
            List<StudentDto> students = studentService.getStudentsByClasses(classes);
            return ResponseEntity.ok(students);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/class/{studentClass}")
    public ResponseEntity<List<StudentDto>> getStudentsByClass(@PathVariable String studentClass) {
        try {
            if (studentClass == null || studentClass.trim().isEmpty()) {
                return ResponseEntity.badRequest().build();
            }
            List<StudentDto> students = studentService.getStudentsByClass(studentClass);
            return ResponseEntity.ok(students);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }
}
