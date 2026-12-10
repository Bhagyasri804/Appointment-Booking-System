package com.appointment.controller;

import com.appointment.dto.ApiResponse;
import com.appointment.dto.AuthResponse;
import com.appointment.dto.LoginRequest;
import com.appointment.dto.RegisterRequest;
import com.appointment.dto.UserResponse;
import com.appointment.entity.Role;
import com.appointment.service.AuthService;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class AuthControllerTest {

    private AuthService authService;
    private AuthController authController;

    @BeforeEach
    void setUp() {
        authService = mock(AuthService.class);
        authController = new AuthController(authService);
    }

    @Test
    @DisplayName("POST /api/auth/register should return 201 CREATED")
    void registerShouldReturnCreated() {
        RegisterRequest request = RegisterRequest.builder()
                .fullName("Alice Customer")
                .email("alice@example.com")
                .password("Password123")
                .build();

        AuthResponse authResponse = AuthResponse.builder()
                .id(1L)
                .fullName("Alice Customer")
                .email("alice@example.com")
                .role(Role.CUSTOMER)
                .token("test-token")
                .build();

        when(authService.register(request)).thenReturn(authResponse);

        ResponseEntity<AuthResponse> response = authController.register(request);

        assertEquals(HttpStatus.CREATED, response.getStatusCode());
        assertNotNull(response.getBody());
        assertEquals("alice@example.com", response.getBody().getEmail());
        assertEquals("test-token", response.getBody().getToken());
        verify(authService).register(request);
    }

    @Test
    @DisplayName("POST /api/auth/login should return 200 OK")
    void loginShouldReturnOk() {
        LoginRequest request = LoginRequest.builder()
                .email("alice@example.com")
                .password("Password123")
                .build();

        AuthResponse authResponse = AuthResponse.builder()
                .email("alice@example.com")
                .token("login-token")
                .build();

        when(authService.login(request)).thenReturn(authResponse);

        ResponseEntity<AuthResponse> response = authController.login(request);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertNotNull(response.getBody());
        assertEquals("login-token", response.getBody().getToken());
        verify(authService).login(request);
    }

    @Test
    @DisplayName("POST /api/auth/logout should return 200 OK")
    void logoutShouldReturnOk() {
        String authorizationHeader = "Bearer test-token";
        ApiResponse<Void> apiResponse = new ApiResponse<>();
        when(authService.logout(authorizationHeader)).thenReturn(apiResponse);

        ResponseEntity<ApiResponse<Void>> response =
                authController.logout(authorizationHeader);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertNotNull(response.getBody());
        verify(authService).logout(authorizationHeader);
    }

    @Test
    @DisplayName("GET /api/auth/me should return current user")
    void getCurrentUserShouldReturnOk() {
        UserDetails userDetails = User.withUsername("alice@example.com")
                .password("encoded-password")
                .authorities("ROLE_CUSTOMER")
                .build();

        UserResponse userResponse = UserResponse.builder()
                .id(1L)
                .fullName("Alice Customer")
                .email("alice@example.com")
                .role(Role.CUSTOMER)
                .enabled(true)
                .build();

        when(authService.getCurrentUser("alice@example.com"))
                .thenReturn(userResponse);

        ResponseEntity<UserResponse> response =
                authController.getCurrentUser(userDetails);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertNotNull(response.getBody());
        assertEquals("alice@example.com", response.getBody().getEmail());
        verify(authService).getCurrentUser("alice@example.com");
    }

    @Test
    @DisplayName("GET /api/auth/me should return 401 when user is not authenticated")
    void getCurrentUserShouldReturnUnauthorized() {
        ResponseEntity<UserResponse> response =
                authController.getCurrentUser(null);

        assertEquals(HttpStatus.UNAUTHORIZED, response.getStatusCode());
        assertNull(response.getBody());
        verifyNoInteractions(authService);
    }
}
