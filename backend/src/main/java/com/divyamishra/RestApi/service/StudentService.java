package com.divyamishra.RestApi.service;

import com.divyamishra.RestApi.dto.AddStudentRequestDto;
import com.divyamishra.RestApi.dto.StudentDto;

import java.util.List;

public interface StudentService {

    List<StudentDto> getAllStudents();

    StudentDto getStudentById(Long id);

    StudentDto createNewStudent(AddStudentRequestDto addStudentRequestDto);

    StudentDto updateStudent(Long id, AddStudentRequestDto addStudentRequestDto);

    void deleteStudent(Long id);

    List<StudentDto> searchStudents(String query);

    StudentDto setStudentNumber(Long id, String studentNumber);

    StudentDto checkResult(String name, String rollNo);

    List<StudentDto> getStudentsByClass(String studentClass);

    List<StudentDto> getStudentsByClasses(List<String> studentClasses);
}
