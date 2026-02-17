package com.divyamishra.RestApi.controller;

import com.divyamishra.RestApi.dto.MarksDto;
import com.divyamishra.RestApi.service.MarksServiceImpl;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/api/marks")
public class MarksController {

    private final MarksServiceImpl marksService;

    public MarksController(MarksServiceImpl marksService) {
        this.marksService = marksService;
    }

    @PostMapping("/upload")
    @PreAuthorize("hasRole('TEACHER')")
    public ResponseEntity<MarksDto> uploadMarks(@RequestBody Map<String, Object> body) {
        try {
            Long studentId = Long.parseLong(body.get("studentId").toString());
            Long subjectId = Long.parseLong(body.get("subjectId").toString());
            Integer marks = Integer.parseInt(body.get("marks").toString());

            MarksDto result = marksService.uploadMarks(studentId, subjectId, marks);
            return ResponseEntity.status(HttpStatus.CREATED).body(result);
        } catch (NumberFormatException e) {
            return ResponseEntity.badRequest().build();
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build();
        }
    }

    @GetMapping("/{studentId}")
    public ResponseEntity<List<MarksDto>> getMarksByStudent(@PathVariable Long studentId) {
        try {
            if (studentId == null || studentId <= 0) {
                return ResponseEntity.badRequest().build();
            }
            List<MarksDto> marks = marksService.getMarksByStudent(studentId);
            return ResponseEntity.ok(marks);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.NOT_FOUND).build();
        }
    }
}
