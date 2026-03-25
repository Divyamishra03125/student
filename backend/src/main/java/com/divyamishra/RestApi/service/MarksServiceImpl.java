package com.divyamishra.RestApi.service;

import com.divyamishra.RestApi.dto.MarksDto;
import com.divyamishra.RestApi.entity.Marks;
import com.divyamishra.RestApi.entity.Student;
import com.divyamishra.RestApi.entity.Subject;
import com.divyamishra.RestApi.exception.ResourceNotFoundException;
import com.divyamishra.RestApi.repository.MarksRepository;
import com.divyamishra.RestApi.repository.StudentRepository;
import com.divyamishra.RestApi.repository.SubjectRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class MarksServiceImpl {

    private final MarksRepository marksRepository;
    private final StudentRepository studentRepository;
    private final SubjectRepository subjectRepository;
    private final com.divyamishra.RestApi.repository.UserRepository userRepository;

    public MarksServiceImpl(MarksRepository marksRepository, StudentRepository studentRepository,
            SubjectRepository subjectRepository, com.divyamishra.RestApi.repository.UserRepository userRepository) {
        this.marksRepository = marksRepository;
        this.studentRepository = studentRepository;
        this.subjectRepository = subjectRepository;
        this.userRepository = userRepository;
    }

    public MarksDto uploadMarks(Long studentId, Long subjectId, Integer internalMarks, Integer externalMarks,
            String username) {
        if (studentId == null || studentId <= 0) {
            throw new IllegalArgumentException("Invalid student ID");
        }

        if (subjectId == null || subjectId <= 0) {
            throw new IllegalArgumentException("Invalid subject ID");
        }

        if (internalMarks == null || internalMarks < 0 || internalMarks > 30) {
            throw new IllegalArgumentException("Internal marks must be between 0 and 30");
        }

        if (externalMarks == null || externalMarks < 0 || externalMarks > 70) {
            throw new IllegalArgumentException("External marks must be between 0 and 70");
        }

        Student student = studentRepository.findById(studentId)
                .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

        Subject subject = subjectRepository.findById(subjectId)
                .orElseThrow(() -> new ResourceNotFoundException("Subject not found"));

        if (username != null) {
            com.divyamishra.RestApi.entity.User user = userRepository.findByUsername(username)
                    .orElseThrow(() -> new ResourceNotFoundException("User not found"));

            // Authorization Check
            if (user.getRole() == com.divyamishra.RestApi.enums.Role.TEACHER) {
                String allowedSubject = user.getSubjectCode();
                // If allowedSubject is set, enforce it. If null/empty, maybe allow all? Or
                // strictly enforce?
                // Request said "teacher who teaches maths only give maths marks" -> implies
                // strictness.
                if (allowedSubject != null && !allowedSubject.isEmpty()) {
                    if (!allowedSubject.equalsIgnoreCase(subject.getCode())) {
                        throw new SecurityException("You are solely authorized to upload marks for: " + allowedSubject);
                    }
                }
            }
        }

        Marks mark = marksRepository.findByStudentIdAndSubjectId(studentId, subjectId)
                .orElse(new Marks());

        mark.setStudent(student);
        mark.setSubject(subject);
        mark.setInternalMarks(internalMarks);
        mark.setExternalMarks(externalMarks);
        mark.setMarks(internalMarks + externalMarks);

        Marks savedMarks = marksRepository.save(mark);
        return mapToDto(savedMarks);
    }

    public List<MarksDto> getMarksByStudent(Long studentId) {
        if (studentId == null || studentId <= 0) {
            throw new IllegalArgumentException("Invalid student ID");
        }

        try {
            List<Marks> marks = marksRepository.findByStudentId(studentId);
            return marks.stream()
                    .map(this::mapToDto)
                    .collect(Collectors.toList());
        } catch (Exception e) {
            throw new RuntimeException("Error fetching marks", e);
        }
    }

    private MarksDto mapToDto(Marks marks) {
        return new MarksDto(
                marks.getId(),
                marks.getStudent().getId(),
                marks.getStudent().getName(),
                marks.getStudent().getStudentNumber(), // Map student number
                marks.getSubject().getId(),
                marks.getSubject().getName(),
                marks.getSubject().getCode(),
                marks.getInternalMarks(),
                marks.getExternalMarks(),
                marks.getMarks());
    }
}
