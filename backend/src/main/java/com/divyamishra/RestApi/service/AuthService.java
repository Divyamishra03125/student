package com.divyamishra.RestApi.service;

import com.divyamishra.RestApi.dto.LoginRequestDto;
import com.divyamishra.RestApi.dto.RegisterRequestDto;
import com.divyamishra.RestApi.dto.AuthResponseDto;

public interface AuthService {

    AuthResponseDto login(LoginRequestDto loginRequest);

    AuthResponseDto register(RegisterRequestDto registerRequest);

    AuthResponseDto validateToken(String token);

    void logout(String token);

    boolean hasTeachers();

    java.util.List<com.divyamishra.RestApi.dto.UserDto> getAllUsers();

    void resetPassword(com.divyamishra.RestApi.dto.ResetPasswordDto resetPasswordDto);
}
