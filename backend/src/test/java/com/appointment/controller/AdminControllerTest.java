package com.appointment.controller;

import com.appointment.dto.*;
import com.appointment.entity.Role;
import com.appointment.service.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class AdminControllerTest {

    private UserService userService;
    private AdminDashboardService dashboardService;
    private ServiceManagementService serviceManagementService;
    private AdminAppointmentService appointmentService;
    private AdminController controller;

    private final UserDetails admin = User.withUsername("admin@test.com")
            .password("password")
            .authorities("ROLE_ADMIN")
            .build();

    @BeforeEach
    void setUp() {
        userService = mock(UserService.class);
        dashboardService = mock(AdminDashboardService.class);
        serviceManagementService = mock(ServiceManagementService.class);
        appointmentService = mock(AdminAppointmentService.class);

        controller = new AdminController(
                userService,
                dashboardService,
                serviceManagementService,
                appointmentService
        );
    }

    @Test
    void shouldReturnAdminDashboard() {
        ResponseEntity<ApiResponse<java.util.Map<String, Object>>> response =
                controller.getAdminDashboard(admin);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertEquals("ADMIN", response.getBody().getData().get("role"));
        assertEquals("admin@test.com", response.getBody().getData().get("email"));
    }

    @Test
    void shouldReturnDashboardStats() {
        AdminDashboardStatsDto stats = mock(AdminDashboardStatsDto.class);
        when(dashboardService.getDashboardStats()).thenReturn(stats);

        ResponseEntity<ApiResponse<AdminDashboardStatsDto>> response =
                controller.getDashboardStats();

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertSame(stats, response.getBody().getData());
    }

    @Test
    void shouldReturnReports() {
        ReportsDto reports = mock(ReportsDto.class);
        when(dashboardService.getReports()).thenReturn(reports);

        ResponseEntity<ApiResponse<ReportsDto>> response = controller.getReports();

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertSame(reports, response.getBody().getData());
    }

    @Test
    void shouldReturnFilteredUsers() {
        PageResponse<UserResponse> page = mock(PageResponse.class);
        when(userService.getUsers("john", Role.CUSTOMER, true, 0, 10, "createdAt", "desc"))
                .thenReturn(page);

        ResponseEntity<ApiResponse<PageResponse<UserResponse>>> response =
                controller.getUsers("john", Role.CUSTOMER, true, 0, 10, "createdAt", "desc");

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertSame(page, response.getBody().getData());
    }

    @Test
    void shouldReturnUserById() {
        UserResponse user = mock(UserResponse.class);
        when(userService.getUserById(5L)).thenReturn(user);

        ResponseEntity<ApiResponse<UserResponse>> response = controller.getUserById(5L);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertSame(user, response.getBody().getData());
    }

    @Test
    void shouldUpdateUserStatus() {
        UserStatusUpdateRequest request = mock(UserStatusUpdateRequest.class);
        UserResponse updated = mock(UserResponse.class);
        when(request.getEnabled()).thenReturn(false);
        when(userService.toggleUserStatus(5L, false, "admin@test.com")).thenReturn(updated);

        ResponseEntity<ApiResponse<UserResponse>> response =
                controller.updateUserStatus(5L, request, admin);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertSame(updated, response.getBody().getData());
        verify(userService).toggleUserStatus(5L, false, "admin@test.com");
    }

    @Test
    void shouldReturnServices() {
        PageResponse<ServiceDto> page = mock(PageResponse.class);
        when(serviceManagementService.getServices(null, null, true, 0, 10, "name", "asc"))
                .thenReturn(page);

        ResponseEntity<ApiResponse<PageResponse<ServiceDto>>> response =
                controller.getServices(null, null, true, 0, 10, "name", "asc");

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertSame(page, response.getBody().getData());
    }

    @Test
    void shouldReturnServiceById() {
        ServiceDto service = mock(ServiceDto.class);
        when(serviceManagementService.getServiceById(3L)).thenReturn(service);

        ResponseEntity<ApiResponse<ServiceDto>> response = controller.getServiceById(3L);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertSame(service, response.getBody().getData());
    }

    @Test
    void shouldCreateService() {
        ServiceRequest request = mock(ServiceRequest.class);
        ServiceDto created = mock(ServiceDto.class);
        when(serviceManagementService.createService(request)).thenReturn(created);

        ResponseEntity<ApiResponse<ServiceDto>> response = controller.createService(request);

        assertEquals(HttpStatus.CREATED, response.getStatusCode());
        assertSame(created, response.getBody().getData());
    }

    @Test
    void shouldDeleteService() {
        ResponseEntity<ApiResponse<Void>> response = controller.deleteService(3L);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        verify(serviceManagementService).deleteService(3L);
    }

    @Test
    void shouldToggleServiceStatus() {
        ServiceDto updated = mock(ServiceDto.class);
        when(serviceManagementService.toggleServiceStatus(3L, false)).thenReturn(updated);

        ResponseEntity<ApiResponse<ServiceDto>> response =
                controller.toggleServiceStatus(3L, false);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertSame(updated, response.getBody().getData());
    }

    @Test
    void shouldReturnCategories() {
        List<ServiceCategoryDto> categories = List.of(mock(ServiceCategoryDto.class));
        when(serviceManagementService.getAllCategories()).thenReturn(categories);

        ResponseEntity<ApiResponse<List<ServiceCategoryDto>>> response =
                controller.getCategories();

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertSame(categories, response.getBody().getData());
    }

    @Test
    void shouldCreateCategory() {
        CategoryRequest request = mock(CategoryRequest.class);
        ServiceCategoryDto created = mock(ServiceCategoryDto.class);
        when(serviceManagementService.createCategory(request)).thenReturn(created);

        ResponseEntity<ApiResponse<ServiceCategoryDto>> response =
                controller.createCategory(request);

        assertEquals(HttpStatus.CREATED, response.getStatusCode());
        assertSame(created, response.getBody().getData());
    }

    @Test
    void shouldReturnAppointments() {
        PageResponse<AppointmentResponse> page = mock(PageResponse.class);
        when(appointmentService.getAppointments(
                null, "PENDING", null, null, 0, 10, "appointmentTime", "desc"
        )).thenReturn(page);

        ResponseEntity<ApiResponse<PageResponse<AppointmentResponse>>> response =
                controller.getAppointments(
                        null, "PENDING", null, null, 0, 10, "appointmentTime", "desc"
                );

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertSame(page, response.getBody().getData());
    }

    @Test
    void shouldReturnAppointmentById() {
        AppointmentResponse appointment = mock(AppointmentResponse.class);
        when(appointmentService.getAppointmentById(8L)).thenReturn(appointment);

        ResponseEntity<ApiResponse<AppointmentResponse>> response =
                controller.getAppointmentById(8L);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertSame(appointment, response.getBody().getData());
    }

    @Test
    void shouldCancelAppointment() {
        CancelAppointmentRequest request = mock(CancelAppointmentRequest.class);
        AppointmentResponse cancelled = mock(AppointmentResponse.class);
        when(appointmentService.cancelAppointment(8L, request, "admin@test.com"))
                .thenReturn(cancelled);

        ResponseEntity<ApiResponse<AppointmentResponse>> response =
                controller.cancelAppointment(8L, request, admin);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertSame(cancelled, response.getBody().getData());
        verify(appointmentService).cancelAppointment(8L, request, "admin@test.com");
    }

    @Test
    void shouldUpdateService() {
        ServiceRequest request = mock(ServiceRequest.class);
        ServiceDto updated = mock(ServiceDto.class);
        when(serviceManagementService.updateService(3L, request)).thenReturn(updated);

        ResponseEntity<ApiResponse<ServiceDto>> response = controller.updateService(3L, request);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertSame(updated, response.getBody().getData());
    }}
