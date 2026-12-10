package com.appointment.security;

import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.DisplayName;
import org.junit.jupiter.api.Test;

import java.time.Instant;

import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

class TokenBlacklistServiceTest {

    private TokenBlacklistService tokenBlacklistService;

    @BeforeEach
    void setUp() {
        tokenBlacklistService = new TokenBlacklistService();
    }

    @Test
    @DisplayName("Should blacklist an active token")
    void shouldBlacklistActiveToken() {
        String token = "active-token";
        Instant expiry = Instant.now().plusSeconds(3600);

        tokenBlacklistService.blacklistToken(token, expiry);

        assertTrue(tokenBlacklistService.isBlacklisted(token));
    }

    @Test
    @DisplayName("Should remove an expired token from blacklist")
    void shouldRemoveExpiredToken() {
        String token = "expired-token";
        Instant expiry = Instant.now().minusSeconds(10);

        tokenBlacklistService.blacklistToken(token, expiry);

        assertFalse(tokenBlacklistService.isBlacklisted(token));
    }

    @Test
    @DisplayName("Should ignore null and blank tokens")
    void shouldIgnoreNullAndBlankTokens() {
        tokenBlacklistService.blacklistToken(null, Instant.now().plusSeconds(3600));
        tokenBlacklistService.blacklistToken(" ", Instant.now().plusSeconds(3600));

        assertFalse(tokenBlacklistService.isBlacklisted(null));
        assertFalse(tokenBlacklistService.isBlacklisted(""));
        assertFalse(tokenBlacklistService.isBlacklisted(" "));
    }

    @Test
    @DisplayName("Should use fallback expiry when expiry is null")
    void shouldUseFallbackExpiryWhenNull() {
        String token = "fallback-token";

        tokenBlacklistService.blacklistToken(token, null);

        assertTrue(tokenBlacklistService.isBlacklisted(token));
    }
}