package com.divyamishra.RestApi.loader;

import com.divyamishra.RestApi.entity.Marks;
import com.divyamishra.RestApi.entity.Student;
import com.divyamishra.RestApi.entity.Subject;
import com.divyamishra.RestApi.entity.User;
import com.divyamishra.RestApi.enums.Role;
import com.divyamishra.RestApi.repository.MarksRepository;
import com.divyamishra.RestApi.repository.StudentRepository;
import com.divyamishra.RestApi.repository.SubjectRepository;
import com.divyamishra.RestApi.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.util.Optional;

@Configuration
public class DataInitializer {

    @Bean
    CommandLineRunner initDatabase(UserRepository userRepository,
            StudentRepository studentRepository,
            SubjectRepository subjectRepository,
            MarksRepository marksRepository,
            PasswordEncoder passwordEncoder) {
        return args -> {
            // 1. Create Default Teacher
            String username = "admin";
            if (!userRepository.existsByUsername(username)) {
                User teacher = new User();
                teacher.setUsername(username);
                teacher.setEmail("admin@school.com");
                teacher.setPassword(passwordEncoder.encode("password"));
                // teacher.setRole(Role.TEACHER); // Assuming Role is Enum
                // If Role is String or different, check User entity. In previous views it was
                // Role enum.
                teacher.setRole(Role.TEACHER);
                teacher.setEnabled(true);
                userRepository.save(teacher);
                System.out.println("Default Teacher created: admin / password");
            }

            // 2. Create Sample Student
            String studentName = "Rahul Kumar";
            String studentNumber = "101";

            // Check if student exists
            Optional<Student> existingStudent = studentRepository.findByNameIgnoreCaseAndStudentNumber(studentName,
                    studentNumber);
            Student student;

            if (existingStudent.isEmpty()) {
                student = new Student();
                student.setName(studentName);
                student.setStudentNumber(studentNumber);
                student.setStudentClass("X");
                student.setEmail("rahul@student.com");
                student.setPhone("9876543210");
                student.setAddress("123 School Lane");
                student = studentRepository.save(student);
                System.out.println("Default Student created: Rahul Kumar (Roll: 101)");
            } else {
                student = existingStudent.get();
            }

            // 3. Create Sample Subjects
            String[][] defaultSubjects = {
                    { "English", "ENG" },
                    { "Hindi", "HINDI" },
                    { "Mathematics", "MATH" },
                    { "Science", "SCI" },
                    { "Social Science", "SST" },
                    { "History", "HIST" },
                    { "Geography", "GEOG" },
                    { "Civics", "CIV" },
                    { "Computer", "COMP" },
                    { "Sanskrit", "SANS" },
                    { "Art Education", "ART" },
                    { "Physical Education", "PE" },
                    { "Physics", "PHY" },
                    { "Chemistry", "CHEM" },
                    { "Biology", "BIO" },
                    { "Political Science", "POL" },
                    { "Economics", "ECO" },
                    { "Information Technology", "IT" }
            };

            Subject sampleSubject = null;

            for (String[] sub : defaultSubjects) {
                String name = sub[0];
                String code = sub[1];

                Optional<Subject> subjectOpt = subjectRepository.findByCode(code);
                if (subjectOpt.isEmpty()) {
                    Subject newSubject = new Subject();
                    newSubject.setName(name);
                    newSubject.setCode(code);
                    Subject saved = subjectRepository.save(newSubject);
                    System.out.println("Default Subject created: " + name + " (" + code + ")");
                    if (code.equals("MATH"))
                        sampleSubject = saved;
                } else {
                    if (code.equals("MATH"))
                        sampleSubject = subjectOpt.get();
                }
            }

            Subject subject = sampleSubject; // Fallback for marks creation

            // 4. Create Sample Marks
            if (subject != null
                    && marksRepository.findByStudentIdAndSubjectId(student.getId(), subject.getId()).isEmpty()) {
                Marks marks = new Marks();
                marks.setStudent(student);
                marks.setSubject(subject);
                marks.setInternalMarks(25);
                marks.setExternalMarks(60);
                marks.setMarks(25 + 60);
                marksRepository.save(marks);
                System.out.println("Default Marks uploaded for Rahul Kumar in Mathematics: 85");
            }
        };
    }
}
