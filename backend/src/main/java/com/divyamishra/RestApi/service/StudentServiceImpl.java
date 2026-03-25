package com.divyamishra.RestApi.service;

import com.divyamishra.RestApi.dto.AddStudentRequestDto;
import com.divyamishra.RestApi.dto.StudentDto;
import com.divyamishra.RestApi.entity.Student;
import com.divyamishra.RestApi.exception.ResourceNotFoundException;
import com.divyamishra.RestApi.repository.StudentRepository;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class StudentServiceImpl implements StudentService {

    private final StudentRepository studentRepository;
    private final ModelMapper modelMapper;

    public StudentServiceImpl(StudentRepository studentRepository, ModelMapper modelMapper) {
        this.studentRepository = studentRepository;
        this.modelMapper = modelMapper;
    }

    public List<StudentDto> getStudentsByClass(String studentClass) {
        if (studentClass == null || studentClass.isBlank()) {
            return getAllStudents();
        }
        String searchClass = studentClass.trim();
        System.out.println("DEBUG: Searching for Class: [" + searchClass + "]");
        try {
            List<Student> students = studentRepository.findByStudentClass(searchClass);
            System.out.println("DEBUG: Exact match results: " + students.size());

            if (students.isEmpty() && !searchClass.startsWith("Class")) {
                String altClass = "Class " + searchClass;
                System.out.println("DEBUG: Trying alternate prefix: [" + altClass + "]");
                students = studentRepository.findByStudentClass(altClass);
                System.out.println("DEBUG: Alternate match results: " + students.size());
            }

            return students.stream()
                    .map(this::mapToDto)
                    .collect(Collectors.toList());
        } catch (Exception e) {
            e.printStackTrace(); // Show full stack trace in logs
            throw e; // Bubble up for 500 visibility
        }
    }

    @Override
    public List<StudentDto> getStudentsByClasses(List<String> studentClasses) {
        if (studentClasses == null || studentClasses.isEmpty()) {
            // If no classes assigned, maybe return empty list instead of all?
            // "if teachers teach 5 the only ... sees his class".
            // So default should be NOTHING if restricted but no classes.
            // But if it's Admin or generic?
            // Let's assume empty list is better default for restricted access.
            return List.of();
        }
        try {
            List<Student> students = studentRepository.findByStudentClassIn(studentClasses);
            return students.stream()
                    .map(this::mapToDto)
                    .collect(Collectors.toList());
        } catch (Exception e) {
            throw new RuntimeException("Error fetching students by class list", e);
        }
    }

    @Override
    public List<StudentDto> getAllStudents() {
        try {
            List<Student> students = studentRepository.findAll();
            return students.stream()
                    .map(this::mapToDto)
                    .collect(Collectors.toList());
        } catch (Exception e) {
            throw new RuntimeException("Error fetching students", e);
        }
    }

    @Override
    public StudentDto getStudentById(Long id) {
        if (id == null || id <= 0) {
            throw new IllegalArgumentException("Invalid student ID");
        }

        try {
            Student student = studentRepository.findById(id)
                    .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + id));
            return mapToDto(student);
        } catch (Exception e) {
            throw new RuntimeException("Error fetching student", e);
        }
    }

    @Override
    public StudentDto createNewStudent(AddStudentRequestDto addStudentRequestDto) {
        if (addStudentRequestDto == null) {
            throw new IllegalArgumentException("Student request cannot be null");
        }

        if (addStudentRequestDto.getName() == null || addStudentRequestDto.getName().trim().isEmpty()) {
            throw new IllegalArgumentException("Student name cannot be empty");
        }

        if (addStudentRequestDto.getEmail() == null || addStudentRequestDto.getEmail().trim().isEmpty()) {
            throw new IllegalArgumentException("Student email cannot be empty");
        }

        // Check if email already exists
        if (studentRepository.findByEmail(addStudentRequestDto.getEmail()).isPresent()) {
            throw new IllegalArgumentException("Email already exists");
        }

        try {
            Student newStudent = modelMapper.map(addStudentRequestDto, Student.class);

            if (addStudentRequestDto.getStudentClass() != null) {
                newStudent.setStudentClass(addStudentRequestDto.getStudentClass().trim());
            }
            if (addStudentRequestDto.getStudentNumber() != null) {
                newStudent.setStudentNumber(addStudentRequestDto.getStudentNumber().trim());
            }
            if (addStudentRequestDto.getAdmissionNumber() != null) {
                newStudent.setAdmissionNumber(addStudentRequestDto.getAdmissionNumber().trim());
            }
            if (addStudentRequestDto.getName() != null) {
                newStudent.setName(addStudentRequestDto.getName().trim());
            }

            Student savedStudent = studentRepository.save(newStudent);
            return mapToDto(savedStudent);
        } catch (Exception e) {
            e.printStackTrace();
            throw new RuntimeException("Error creating student: " + e.getMessage(), e);
        }
    }

    private StudentDto mapToDto(Student student) {
        StudentDto dto = new StudentDto();
        dto.setId(student.getId());
        dto.setName(student.getName());
        dto.setEmail(student.getEmail());
        dto.setStudentClass(student.getStudentClass());
        dto.setStudentNumber(student.getStudentNumber());
        dto.setAdmissionNumber(student.getAdmissionNumber());
        dto.setPhone(student.getPhone());
        dto.setAddress(student.getAddress());
        dto.setDob(student.getDob());
        dto.setGender(student.getGender());
        dto.setParentName(student.getParentName());
        return dto;
    }

    @Override
    public StudentDto updateStudent(Long id, AddStudentRequestDto addStudentRequestDto) {
        if (id == null || id <= 0) {
            throw new IllegalArgumentException("Invalid student ID");
        }

        try {
            Student student = studentRepository.findById(id)
                    .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + id));

            if (addStudentRequestDto.getName() != null && !addStudentRequestDto.getName().trim().isEmpty()) {
                student.setName(addStudentRequestDto.getName());
            }

            if (addStudentRequestDto.getEmail() != null && !addStudentRequestDto.getEmail().trim().isEmpty()) {
                student.setEmail(addStudentRequestDto.getEmail());
            }

            if (addStudentRequestDto.getPhone() != null) {
                student.setPhone(addStudentRequestDto.getPhone());
            }

            if (addStudentRequestDto.getAddress() != null) {
                student.setAddress(addStudentRequestDto.getAddress());
            }

            if (addStudentRequestDto.getStudentClass() != null) {
                student.setStudentClass(addStudentRequestDto.getStudentClass());
            }

            if (addStudentRequestDto.getStudentNumber() != null) {
                student.setStudentNumber(addStudentRequestDto.getStudentNumber());
            }

            if (addStudentRequestDto.getAdmissionNumber() != null) {
                student.setAdmissionNumber(addStudentRequestDto.getAdmissionNumber());
            }
            if (addStudentRequestDto.getParentName() != null) {
                student.setParentName(addStudentRequestDto.getParentName());
            }
            if (addStudentRequestDto.getDob() != null) {
                student.setDob(addStudentRequestDto.getDob());
            }
            if (addStudentRequestDto.getGender() != null) {
                student.setGender(addStudentRequestDto.getGender());
            }

            Student updatedStudent = studentRepository.save(student);
            return mapToDto(updatedStudent);
        } catch (Exception e) {
            throw new RuntimeException("Error updating student", e);
        }
    }

    @Override
    public void deleteStudent(Long id) {
        if (id == null || id <= 0) {
            throw new IllegalArgumentException("Invalid student ID");
        }

        try {
            Student student = studentRepository.findById(id)
                    .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + id));
            studentRepository.delete(student);
        } catch (Exception e) {
            throw new RuntimeException("Error deleting student", e);
        }
    }

    @Override
    public List<StudentDto> searchStudents(String query) {
        if (query == null || query.trim().isEmpty()) {
            return getAllStudents();
        }

        try {
            List<Student> students = studentRepository.findByNameContainingIgnoreCase(query);
            return students.stream()
                    .map(this::mapToDto)
                    .collect(Collectors.toList());
        } catch (Exception e) {
            throw new RuntimeException("Error searching students", e);
        }
    }

    @Override
    public StudentDto setStudentNumber(Long id, String studentNumber) {
        if (id == null || id <= 0) {
            throw new IllegalArgumentException("Invalid student ID");
        }

        try {
            Student student = studentRepository.findById(id)
                    .orElseThrow(() -> new ResourceNotFoundException("Student not found with ID: " + id));

            if (studentNumber == null || studentNumber.trim().isEmpty()) {
                throw new IllegalArgumentException("Student number cannot be empty");
            }

            student.setStudentNumber(studentNumber.trim());
            Student updatedStudent = studentRepository.save(student);
            return mapToDto(updatedStudent);
        } catch (Exception e) {
            throw new RuntimeException("Error setting student number", e);
        }
    }

    @Override
    public StudentDto checkResult(String name, String rollNo) {
        if (name == null || rollNo == null) {
            throw new IllegalArgumentException("Name and Roll No are required");
        }
        try {
            Student student = studentRepository.findByNameIgnoreCaseAndStudentNumber(name.trim(), rollNo.trim())
                    .orElse(null);

            if (student != null) {
                return modelMapper.map(student, StudentDto.class);
            }
            return null;
        } catch (Exception e) {
            throw new RuntimeException("Error checking result", e);
        }
    }
}
