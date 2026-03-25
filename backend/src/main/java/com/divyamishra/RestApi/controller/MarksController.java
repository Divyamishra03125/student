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
    public ResponseEntity<?> uploadMarks(@RequestBody Map<String, Object> body) {
        try {
            Long studentId = Long.parseLong(body.get("studentId").toString());
            Long subjectId = Long.parseLong(body.get("subjectId").toString());
            Integer internalMarks = Integer.parseInt(body.get("internalMarks").toString());
            Integer externalMarks = Integer.parseInt(body.get("externalMarks").toString());

            // Get authenticated user
            org.springframework.security.core.Authentication authentication = org.springframework.security.core.context.SecurityContextHolder
                    .getContext().getAuthentication();
            String username = authentication.getName();

            // We need to fetch the user to get their subject restriction
            // Since we don't have direct access to User repo here, we should ideally move
            // this logic to Service.
            // However, passing username to service is cleaner.

            MarksDto result = marksService.uploadMarks(studentId, subjectId, internalMarks, externalMarks, username);
            return ResponseEntity.status(HttpStatus.CREATED).body(result);
        } catch (SecurityException e) {
            return ResponseEntity.status(HttpStatus.FORBIDDEN).body(Map.of("message", e.getMessage()));
        } catch (NumberFormatException e) {
            return ResponseEntity.badRequest().body(Map.of("message", "Invalid number format"));
        } catch (Exception e) {
            e.printStackTrace(); // Log error
            String errorMessage = e.getMessage();
            if (e.getCause() != null) {
                errorMessage += " | Cause: " + e.getCause().getMessage();
            }
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body(Map.of("message", errorMessage));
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
