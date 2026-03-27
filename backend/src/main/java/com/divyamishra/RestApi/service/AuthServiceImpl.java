package com.divyamishra.RestApi.service;

import com.divyamishra.RestApi.dto.LoginRequestDto;
import com.divyamishra.RestApi.dto.RegisterRequestDto;
import com.divyamishra.RestApi.dto.AuthResponseDto;
import com.divyamishra.RestApi.entity.User;
import com.divyamishra.RestApi.enums.Role;
import com.divyamishra.RestApi.repository.UserRepository;
import com.divyamishra.RestApi.util.JwtUtil;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.Map;
import java.util.Optional;

@Service
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final JwtUtil jwtUtil;
    private final PasswordEncoder passwordEncoder;

    public AuthServiceImpl(UserRepository userRepository, JwtUtil jwtUtil, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.jwtUtil = jwtUtil;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public AuthResponseDto login(LoginRequestDto loginRequest) {
        if (loginRequest == null || loginRequest.getUsername() == null || loginRequest.getPassword() == null) {
            throw new IllegalArgumentException("Username and password are required");
        }

        try {
            Optional<User> userOptional = userRepository.findByUsername(loginRequest.getUsername());

            if (userOptional.isEmpty()) {
                throw new RuntimeException("Invalid credentials");
            }

            User user = userOptional.get();

            if (!user.isEnabled()) {
                throw new RuntimeException("User account is disabled");
            }

            if (!passwordEncoder.matches(loginRequest.getPassword(), user.getPassword())) {
                throw new RuntimeException("Invalid credentials");
            }

            // Generate token with additional claims
            Map<String, Object> claims = new HashMap<>();
            claims.put("role", user.getRole().name());
            claims.put("userId", user.getId());
            if (user.getSubjectCode() != null) {
                claims.put("subjectCode", user.getSubjectCode());
            }
            if (user.getClassTeacherOf() != null) {
                claims.put("classTeacherOf", user.getClassTeacherOf());
            }
            if (user.getAssignedClasses() != null) {
                claims.put("assignedClasses", user.getAssignedClasses());
            }

            String token = jwtUtil.generateToken(user.getUsername(), claims);

            return new AuthResponseDto(token, "Login successful", user.getUsername(), user.getRole().name());
        } catch (Exception e) {
            throw new RuntimeException("Login failed: " + e.getMessage());
        }
    }

    @Override
    public AuthResponseDto register(RegisterRequestDto registerRequest) {
        if (registerRequest == null) {
            throw new IllegalArgumentException("Registration request cannot be null");
        }

        if (!registerRequest.getPassword().equals(registerRequest.getConfirmPassword())) {
            throw new IllegalArgumentException("Passwords do not match");
        }

        if (userRepository.existsByUsername(registerRequest.getUsername())) {
            throw new RuntimeException("Username already exists");
        }

        if (userRepository.existsByEmail(registerRequest.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        try {
            User newUser = new User();
            newUser.setUsername(registerRequest.getUsername());
            newUser.setEmail(registerRequest.getEmail());
            newUser.setPassword(passwordEncoder.encode(registerRequest.getPassword()));

            // determine role: default USER, allow TEACHER or ADMIN if explicitly requested
            String requestedRole = registerRequest.getRole();
            if (requestedRole != null && requestedRole.equalsIgnoreCase("TEACHER")) {
                newUser.setRole(Role.TEACHER);
            } else if (requestedRole != null && requestedRole.equalsIgnoreCase("ADMIN")) {
                newUser.setRole(Role.ADMIN);
            } else {
                newUser.setRole(Role.USER);
            }

            newUser.setEnabled(true);

            if (registerRequest.getSubjectCode() != null && !registerRequest.getSubjectCode().isEmpty()) {
                newUser.setSubjectCode(registerRequest.getSubjectCode());
            }

            if (registerRequest.getClassTeacherOf() != null && !registerRequest.getClassTeacherOf().isEmpty()) {
                newUser.setClassTeacherOf(registerRequest.getClassTeacherOf());
            }

            if (registerRequest.getAssignedClasses() != null && !registerRequest.getAssignedClasses().isEmpty()) {
                newUser.setAssignedClasses(registerRequest.getAssignedClasses());
            }

            // Save after setting all properties
            User savedUser = userRepository.save(newUser);

            Map<String, Object> claims = new HashMap<>();
            claims.put("role", savedUser.getRole().name());
            claims.put("userId", savedUser.getId());
            if (savedUser.getSubjectCode() != null) {
                claims.put("subjectCode", savedUser.getSubjectCode());
            }
            if (savedUser.getClassTeacherOf() != null) {
                claims.put("classTeacherOf", savedUser.getClassTeacherOf());
            }
            if (savedUser.getAssignedClasses() != null) {
                claims.put("assignedClasses", savedUser.getAssignedClasses());
            }

            String token = jwtUtil.generateToken(savedUser.getUsername(), claims);

            return new AuthResponseDto(token, "Registration successful", savedUser.getUsername(),
                    savedUser.getRole().name());
        } catch (Exception e) {
            throw new RuntimeException("Registration failed: " + e.getMessage());
        }
    }

    @Override
    public AuthResponseDto validateToken(String token) {
        if (token == null || token.trim().isEmpty()) {
            throw new IllegalArgumentException("Token cannot be empty");
        }

        try {
            if (jwtUtil.validateToken(token)) {
                String username = jwtUtil.extractUsername(token);
                String role = jwtUtil.extractClaim(token, "role");
                return new AuthResponseDto(token, "Token is valid", username, role);
            } else {
                throw new RuntimeException("Invalid or expired token");
            }
        } catch (Exception e) {
            throw new RuntimeException("Token validation failed: " + e.getMessage());
        }
    }

    @Override
    public void logout(String token) {
        // Token-based logout (add token to blacklist if using Redis)
        // For stateless JWT, logout is handled on client side by removing token
    }

    @Override
    public boolean hasTeachers() {
        return userRepository.countByRole(Role.TEACHER) > 0;
    }

    @Override
    public java.util.List<com.divyamishra.RestApi.dto.UserDto> getAllUsers() {
        return userRepository.findAll().stream().map(user -> {
            com.divyamishra.RestApi.dto.UserDto dto = new com.divyamishra.RestApi.dto.UserDto();
            dto.setId(user.getId());
            dto.setUsername(user.getUsername());
            dto.setEmail(user.getEmail());
            dto.setRole(user.getRole() != null ? user.getRole().name() : "N/A");
            dto.setSubjectCode(user.getSubjectCode());
            dto.setClassTeacherOf(user.getClassTeacherOf());
            dto.setAssignedClasses(user.getAssignedClasses());
            return dto;
        }).collect(java.util.stream.Collectors.toList());
    }

    @Override
    public void resetPassword(com.divyamishra.RestApi.dto.ResetPasswordDto resetPasswordDto) {
        if (resetPasswordDto == null || resetPasswordDto.getUsername() == null || resetPasswordDto.getEmail() == null) {
            throw new IllegalArgumentException("Username and email are required");
        }

        Optional<User> userOptional = userRepository.findByUsername(resetPasswordDto.getUsername());

        if (userOptional.isEmpty()) {
            throw new RuntimeException("User not found");
        }

        User user = userOptional.get();

        if (!user.getEmail().equalsIgnoreCase(resetPasswordDto.getEmail())) {
            throw new RuntimeException("Invalid username or email combination");
        }

        user.setPassword(passwordEncoder.encode(resetPasswordDto.getNewPassword()));
        userRepository.save(user);
    }
}
