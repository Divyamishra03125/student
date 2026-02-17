package com.divyamishra.RestApi.repository;

import com.divyamishra.RestApi.entity.Subject;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface SubjectRepository extends JpaRepository<Subject, Long> {

    List<Subject> findAll();

    Optional<Subject> findByCode(String code);
}
