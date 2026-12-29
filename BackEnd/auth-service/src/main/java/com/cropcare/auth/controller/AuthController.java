package com.cropcare.auth.controller;

import com.cropcare.auth.dto.LoginRequest;
import com.cropcare.auth.dto.LoginResponse;
import com.cropcare.auth.dto.RegisterRequest;

import com.cropcare.auth.entity.UserCredential;

import com.cropcare.auth.service.AuthService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.security.core.Authentication;

import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/auth")
public class AuthController {


    private final AuthService authService;


    public AuthController(
            AuthService authService) {

        this.authService =
                authService;
    }


    // ==========================================
    // TEST
    // ==========================================

    @GetMapping("/test")
    public ResponseEntity<String> test() {

        return ResponseEntity.ok(
                "Auth Service is working"
        );
    }


    // ==========================================
    // REGISTER
    // ==========================================

    @PostMapping("/register")
    public ResponseEntity<Map<String, Object>>
    register(
            @Valid
            @RequestBody
            RegisterRequest request) {


        UserCredential user =
                authService.register(
                        request
                );


        Map<String, Object> response =
                new HashMap<>();


        response.put(
                "message",
                "Registration successful"
        );

        response.put(
                "userId",
                user.getUserId()
        );


        return ResponseEntity

                .status(
                        HttpStatus.CREATED
                )

                .body(response);
    }


    // ==========================================
    // LOGIN
    // ==========================================

    @PostMapping("/login")
    public ResponseEntity<LoginResponse>
    login(
            @Valid
            @RequestBody
            LoginRequest request) {


        LoginResponse response =
                authService.login(
                        request
                );


        return ResponseEntity.ok(
                response
        );
    }


    // ==========================================
    // CURRENT USER
    // ==========================================

    @GetMapping("/me")
    public ResponseEntity<Map<String, Object>>
    currentUser(
            Authentication authentication) {


        UserCredential user =
                authService.getUserByEmail(
                        authentication.getName()
                );


        Map<String, Object> response =
                new HashMap<>();


        response.put(
                "userId",
                user.getUserId()
        );


        response.put(
                "email",
                user.getEmail()
        );


        response.put(
                "role",
                user.getRole()
        );


        response.put(
                "status",
                user.getStatus()
        );


        return ResponseEntity.ok(
                response
        );
    }

    // ==========================================
    // ADMIN ACTIONS
    // ==========================================

    @PostMapping("/admin/users")
    public ResponseEntity<Map<String, Object>> createPrivilegedUser(
            @Valid
            @RequestBody
            RegisterRequest request) {

        UserCredential user =
                authService.createPrivilegedUser(
                        request
                );

        Map<String, Object> response =
                new HashMap<>();

        response.put(
                "message",
                "Registration successful"
        );

        response.put(
                "userId",
                user.getUserId()
        );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @DeleteMapping("/admin/users/{userId}")
    public ResponseEntity<String> deleteUserCredential(@PathVariable Long userId) {
        authService.deleteUserCredential(userId);
        return ResponseEntity.ok("User credential deleted successfully");
    }
}