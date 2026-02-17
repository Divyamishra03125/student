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

    @Override
    public List<StudentDto> getAllStudents() {
        try {
            List<Student> students = studentRepository.findAll();
            return students.stream()
                    .map(student -> modelMapper.map(student, StudentDto.class))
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
            return modelMapper.map(student, StudentDto.class);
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
            Student savedStudent = studentRepository.save(newStudent);
            return modelMapper.map(savedStudent, StudentDto.class);
        } catch (Exception e) {
            throw new RuntimeException("Error creating student", e);
        }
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

            Student updatedStudent = studentRepository.save(student);
            return modelMapper.map(updatedStudent, StudentDto.class);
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
                    .map(student -> modelMapper.map(student, StudentDto.class))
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
            return modelMapper.map(updatedStudent, StudentDto.class);
        } catch (Exception e) {
            throw new RuntimeException("Error setting student number", e);
        }
    }
}
