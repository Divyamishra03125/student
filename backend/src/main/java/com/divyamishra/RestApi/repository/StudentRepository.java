package com.divyamishra.RestApi.repository;

import com.divyamishra.RestApi.entity.Student;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface StudentRepository extends JpaRepository<Student, Long> {

    List<Student> findAll();

    Optional<Student> findByEmail(String email);

    List<Student> findByNameContainingIgnoreCase(String name);

    Optional<Student> findByNameIgnoreCaseAndStudentNumber(String name, String studentNumber);

    List<Student> findByStudentClass(String studentClass);

    List<Student> findByStudentClassIn(List<String> studentClasses);
}
