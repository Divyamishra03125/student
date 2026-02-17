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

    public MarksServiceImpl(MarksRepository marksRepository, StudentRepository studentRepository, SubjectRepository subjectRepository) {
        this.marksRepository = marksRepository;
        this.studentRepository = studentRepository;
        this.subjectRepository = subjectRepository;
    }

    public MarksDto uploadMarks(Long studentId, Long subjectId, Integer marks) {
        if (studentId == null || studentId <= 0) {
            throw new IllegalArgumentException("Invalid student ID");
        }

        if (subjectId == null || subjectId <= 0) {
            throw new IllegalArgumentException("Invalid subject ID");
        }

        if (marks == null || marks < 0 || marks > 100) {
            throw new IllegalArgumentException("Marks must be between 0 and 100");
        }

        try {
            Student student = studentRepository.findById(studentId)
                    .orElseThrow(() -> new ResourceNotFoundException("Student not found"));

            Subject subject = subjectRepository.findById(subjectId)
                    .orElseThrow(() -> new ResourceNotFoundException("Subject not found"));

            Marks mark = marksRepository.findByStudentIdAndSubjectId(studentId, subjectId)
                    .orElse(new Marks());

            mark.setStudent(student);
            mark.setSubject(subject);
            mark.setMarks(marks);

            Marks savedMarks = marksRepository.save(mark);
            return mapToDto(savedMarks);
        } catch (Exception e) {
            throw new RuntimeException("Error uploading marks", e);
        }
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
                marks.getSubject().getId(),
                marks.getSubject().getName(),
                marks.getSubject().getCode(),
                marks.getMarks()
        );
    }
}
