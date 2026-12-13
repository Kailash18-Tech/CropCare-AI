package com.cropcare.user.controller;

import com.cropcare.user.dto.UpdateUserRequest;
import com.cropcare.user.dto.UserResponse;
import com.cropcare.user.entity.User;
import com.cropcare.user.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/{userId}")
    public ResponseEntity<UserResponse> getUserById(
            @PathVariable Long userId) {

        UserResponse response =
                userService.getUserById(userId);

        return ResponseEntity.ok(response);
    }

    @GetMapping("/email/{email}")
    public ResponseEntity<UserResponse> getUserByEmail(
            @PathVariable String email) {

        UserResponse response =
                userService.getUserByEmail(email);

        return ResponseEntity.ok(response);
    }

    @PostMapping
    public ResponseEntity<UserResponse> createUser(
            @RequestBody User user) {

        UserResponse response =
                userService.createUser(user);

        return new ResponseEntity<>(
                response,
                HttpStatus.CREATED
        );
    }

    @PutMapping("/{userId}")
    public ResponseEntity<UserResponse> updateUser(
            @PathVariable Long userId,
            @Valid @RequestBody UpdateUserRequest request) {

        UserResponse response =
                userService.updateUser(
                        userId,
                        request
                );

        return ResponseEntity.ok(response);
    }

    @DeleteMapping("/{userId}")
    public ResponseEntity<String> deleteUser(
            @PathVariable Long userId) {

        userService.deleteUser(userId);

        return ResponseEntity.ok(
                "User profile deleted successfully"
        );
    }

    @GetMapping("/count")
    public ResponseEntity<Long> getTotalUsersCount() {
        return ResponseEntity.ok(userService.getTotalUsers());
    }

    @GetMapping("/count/officers")
    public ResponseEntity<Long> getOfficersCount() {
        return ResponseEntity.ok(userService.getOfficersCount());
    }

    @GetMapping("/officers")
    public ResponseEntity<java.util.List<UserResponse>> getOfficers() {
        return ResponseEntity.ok(userService.getAllOfficers());
    }

    @GetMapping("/admins")
    public ResponseEntity<java.util.List<UserResponse>> getAllAdmins() {
        return ResponseEntity.ok(userService.getAllAdmins());
    }
}