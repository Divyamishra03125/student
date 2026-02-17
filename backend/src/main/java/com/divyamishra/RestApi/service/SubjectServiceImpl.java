package com.divyamishra.RestApi.service;

import com.divyamishra.RestApi.dto.SubjectDto;
import com.divyamishra.RestApi.entity.Subject;
import com.divyamishra.RestApi.exception.ResourceNotFoundException;
import com.divyamishra.RestApi.repository.SubjectRepository;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class SubjectServiceImpl implements SubjectService {

    private final SubjectRepository subjectRepository;
    private final ModelMapper modelMapper;

    public SubjectServiceImpl(SubjectRepository subjectRepository, ModelMapper modelMapper) {
        this.subjectRepository = subjectRepository;
        this.modelMapper = modelMapper;
    }

    @Override
    public List<SubjectDto> getAllSubjects() {
        try {
            List<Subject> subjects = subjectRepository.findAll();
            return subjects.stream()
                    .map(subject -> modelMapper.map(subject, SubjectDto.class))
                    .collect(Collectors.toList());
        } catch (Exception e) {
            throw new RuntimeException("Error fetching subjects", e);
        }
    }

    @Override
    public SubjectDto getSubjectById(Long id) {
        if (id == null || id <= 0) {
            throw new IllegalArgumentException("Invalid subject ID");
        }

        try {
            Subject subject = subjectRepository.findById(id)
                    .orElseThrow(() -> new ResourceNotFoundException("Subject not found with ID: " + id));
            return modelMapper.map(subject, SubjectDto.class);
        } catch (Exception e) {
            throw new RuntimeException("Error fetching subject", e);
        }
    }

    @Override
    public SubjectDto createSubject(SubjectDto subjectDto) {
        if (subjectDto == null) {
            throw new IllegalArgumentException("Subject cannot be null");
        }

        if (subjectDto.getName() == null || subjectDto.getName().trim().isEmpty()) {
            throw new IllegalArgumentException("Subject name cannot be empty");
        }

        if (subjectDto.getCode() == null || subjectDto.getCode().trim().isEmpty()) {
            throw new IllegalArgumentException("Subject code cannot be empty");
        }

        try {
            Subject subject = modelMapper.map(subjectDto, Subject.class);
            Subject savedSubject = subjectRepository.save(subject);
            return modelMapper.map(savedSubject, SubjectDto.class);
        } catch (Exception e) {
            throw new RuntimeException("Error creating subject", e);
        }
    }

    @Override
    public SubjectDto updateSubject(Long id, SubjectDto subjectDto) {
        if (id == null || id <= 0) {
            throw new IllegalArgumentException("Invalid subject ID");
        }

        try {
            Subject subject = subjectRepository.findById(id)
                    .orElseThrow(() -> new ResourceNotFoundException("Subject not found with ID: " + id));

            if (subjectDto.getName() != null && !subjectDto.getName().trim().isEmpty()) {
                subject.setName(subjectDto.getName());
            }

            if (subjectDto.getCode() != null && !subjectDto.getCode().trim().isEmpty()) {
                subject.setCode(subjectDto.getCode());
            }

            Subject updatedSubject = subjectRepository.save(subject);
            return modelMapper.map(updatedSubject, SubjectDto.class);
        } catch (Exception e) {
            throw new RuntimeException("Error updating subject", e);
        }
    }

    @Override
    public void deleteSubject(Long id) {
        if (id == null || id <= 0) {
            throw new IllegalArgumentException("Invalid subject ID");
        }

        try {
            Subject subject = subjectRepository.findById(id)
                    .orElseThrow(() -> new ResourceNotFoundException("Subject not found with ID: " + id));
            subjectRepository.delete(subject);
        } catch (Exception e) {
            throw new RuntimeException("Error deleting subject", e);
        }
    }
}
