package com.appointment.controller;

import com.appointment.dto.*;
import com.appointment.service.*;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.userdetails.User;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;
import static org.mockito.Mockito.*;

class ProviderControllerTest {

    private ProviderDashboardService dashboardService;
    private ProviderProfileService profileService;
    private ProviderAvailabilityService availabilityService;
    private ProviderAppointmentService appointmentService;
    private ProviderCalendarService calendarService;
    private NotificationService notificationService;
    private ProviderController controller;

    private UserDetails provider;

    @BeforeEach
    void setUp() {
        dashboardService = mock(ProviderDashboardService.class);
        profileService = mock(ProviderProfileService.class);
        availabilityService = mock(ProviderAvailabilityService.class);
        appointmentService = mock(ProviderAppointmentService.class);
        calendarService = mock(ProviderCalendarService.class);
        notificationService = mock(NotificationService.class);

        controller = new ProviderController(
                dashboardService,
                profileService,
                availabilityService,
                appointmentService,
                calendarService,
                notificationService
        );

        provider = User.withUsername("provider@example.com")
                .password("encoded-password")
                .authorities("ROLE_SERVICE_PROVIDER")
                .build();
    }

    @Test
    @DisplayName("GET /api/provider/overview should return provider statistics")
    void getOverviewShouldReturnStatistics() {
        ProviderOverviewDto overview = ProviderOverviewDto.builder()
                .totalAppointments(10)
                .todayAppointments(2)
                .pendingAppointments(3)
                .completedAppointments(5)
                .build();

        when(dashboardService.getProviderOverview("provider@example.com"))
                .thenReturn(overview);

        ResponseEntity<ApiResponse<ProviderOverviewDto>> response =
                controller.getOverview(provider);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertNotNull(response.getBody());
        assertTrue(response.getBody().isSuccess());
        assertEquals(10, response.getBody().getData().getTotalAppointments());
        verify(dashboardService).getProviderOverview("provider@example.com");
    }

    @Test
    @DisplayName("GET /api/provider/profile should return provider profile")
    void getProfileShouldReturnProfile() {
        ProviderProfileDto profile = ProviderProfileDto.builder()
                .id(1L)
                .fullName("Dr. Robert Provider")
                .email("provider@example.com")
                .specialization("Cardiology")
                .role("SERVICE_PROVIDER")
                .enabled(true)
                .build();

        when(profileService.getProfile("provider@example.com"))
                .thenReturn(profile);

        ResponseEntity<ApiResponse<ProviderProfileDto>> response =
                controller.getProfile(provider);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertNotNull(response.getBody());
        assertEquals("Dr. Robert Provider",
                response.getBody().getData().getFullName());
        assertEquals("Cardiology",
                response.getBody().getData().getSpecialization());
        verify(profileService).getProfile("provider@example.com");
    }

    @Test
    @DisplayName("GET /api/provider/availability should return availability list")
    void getAvailabilitiesShouldReturnList() {
        when(availabilityService.getAvailabilities("provider@example.com"))
                .thenReturn(List.of());

        ResponseEntity<ApiResponse<List<AvailabilityDto>>> response =
                controller.getAvailabilities(provider);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertNotNull(response.getBody());
        assertTrue(response.getBody().isSuccess());
        assertTrue(response.getBody().getData().isEmpty());
        verify(availabilityService).getAvailabilities("provider@example.com");
    }

    @Test
    @DisplayName("GET /api/provider/notifications should return notification list")
    void getNotificationsShouldReturnList() {
        when(notificationService.getNotifications("provider@example.com"))
                .thenReturn(List.of());

        ResponseEntity<ApiResponse<List<NotificationDto>>> response =
                controller.getNotifications(provider);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertNotNull(response.getBody());
        assertTrue(response.getBody().getData().isEmpty());
        verify(notificationService).getNotifications("provider@example.com");
    }

    @Test
    @DisplayName("GET /api/provider/notifications/unread-count should return unread count")
    void getUnreadCountShouldReturnCount() {
        when(notificationService.getUnreadCount("provider@example.com"))
                .thenReturn(4L);

        ResponseEntity<ApiResponse<Long>> response =
                controller.getUnreadNotificationCount(provider);

        assertEquals(HttpStatus.OK, response.getStatusCode());
        assertNotNull(response.getBody());
        assertEquals(4L, response.getBody().getData());
        verify(notificationService).getUnreadCount("provider@example.com");
    }
}
