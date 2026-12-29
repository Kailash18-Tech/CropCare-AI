package com.cropcare.gateway;

import com.cropcare.gateway.filter.AuthenticationFilter;
import com.cropcare.gateway.util.JwtUtil;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.cloud.gateway.filter.GatewayFilterChain;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.mock.http.server.reactive.MockServerHttpRequest;
import org.springframework.mock.web.server.MockServerWebExchange;
import org.springframework.test.util.ReflectionTestUtils;
import reactor.core.publisher.Mono;

import java.util.concurrent.atomic.AtomicBoolean;
import java.util.concurrent.atomic.AtomicReference;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.when;

class AuthenticationFilterSecurityTest {

    private AuthenticationFilter filter;
    private JwtUtil jwtUtil;

    @BeforeEach
    void setUp() {
        filter = new AuthenticationFilter();
        jwtUtil = mock(JwtUtil.class);
        ReflectionTestUtils.setField(filter, "jwtUtil", jwtUtil);
    }

    private Claims mockClaims(String userId, String role) {
        return Jwts.claims().add("userId", userId).add("role", role).build();
    }

    @Test
    void unauthenticatedAdminUsersEndpointReturns401() {
        MockServerWebExchange exchange = MockServerWebExchange.from(
                MockServerHttpRequest.post("/api/auth/admin/users").build());
        AtomicBoolean called = new AtomicBoolean(false);
        GatewayFilterChain chain = ex -> {
            called.set(true);
            return Mono.empty();
        };

        filter.filter(exchange, chain).block();

        assertThat(called.get()).isFalse();
        assertThat(exchange.getResponse().getStatusCode()).isEqualTo(HttpStatus.UNAUTHORIZED);
    }

    @Test
    void farmerTokenOnAdminUsersEndpointReturns403() {
        when(jwtUtil.isTokenValid("farmer-token")).thenReturn(true);
        when(jwtUtil.getClaims("farmer-token")).thenReturn(mockClaims("10", "FARMER"));

        MockServerWebExchange exchange = MockServerWebExchange.from(
                MockServerHttpRequest.post("/api/auth/admin/users")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer farmer-token").build());
        AtomicBoolean called = new AtomicBoolean(false);
        GatewayFilterChain chain = ex -> {
            called.set(true);
            return Mono.empty();
        };

        filter.filter(exchange, chain).block();

        assertThat(called.get()).isFalse();
        assertThat(exchange.getResponse().getStatusCode()).isEqualTo(HttpStatus.FORBIDDEN);
    }

    @Test
    void officerTokenOnAdminUsersEndpointReturns403() {
        when(jwtUtil.isTokenValid("officer-token")).thenReturn(true);
        when(jwtUtil.getClaims("officer-token")).thenReturn(mockClaims("20", "OFFICER"));

        MockServerWebExchange exchange = MockServerWebExchange.from(
                MockServerHttpRequest.post("/api/auth/admin/users")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer officer-token").build());
        AtomicBoolean called = new AtomicBoolean(false);
        GatewayFilterChain chain = ex -> {
            called.set(true);
            return Mono.empty();
        };

        filter.filter(exchange, chain).block();

        assertThat(called.get()).isFalse();
        assertThat(exchange.getResponse().getStatusCode()).isEqualTo(HttpStatus.FORBIDDEN);
    }

    @Test
    void adminTokenOnAdminUsersEndpointIsForwardedWithHeaders() {
        when(jwtUtil.isTokenValid("admin-token")).thenReturn(true);
        when(jwtUtil.getClaims("admin-token")).thenReturn(mockClaims("141", "ADMIN"));

        MockServerWebExchange exchange = MockServerWebExchange.from(
                MockServerHttpRequest.post("/api/auth/admin/users")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer admin-token").build());
        AtomicReference<String> forwardedRole = new AtomicReference<>();
        AtomicReference<String> forwardedUserId = new AtomicReference<>();
        GatewayFilterChain chain = ex -> {
            forwardedUserId.set(ex.getRequest().getHeaders().getFirst("X-User-Id"));
            forwardedRole.set(ex.getRequest().getHeaders().getFirst("X-User-Role"));
            return Mono.empty();
        };

        filter.filter(exchange, chain).block();

        assertThat(forwardedUserId.get()).isEqualTo("141");
        assertThat(forwardedRole.get()).isEqualTo("ADMIN");
    }

    @Test
    void publicRegisterRemainsOpenAtGateway() {
        MockServerWebExchange exchange = MockServerWebExchange.from(
                MockServerHttpRequest.post("/api/auth/register").build());
        AtomicBoolean called = new AtomicBoolean(false);
        GatewayFilterChain chain = ex -> {
            called.set(true);
            return Mono.empty();
        };

        filter.filter(exchange, chain).block();

        assertThat(called.get()).isTrue();
    }
}
