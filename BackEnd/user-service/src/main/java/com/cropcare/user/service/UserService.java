package com.cropcare.user.service;

import com.cropcare.user.dto.UpdateUserRequest;
import com.cropcare.user.dto.UserResponse;
import com.cropcare.user.entity.Role;
import com.cropcare.user.entity.User;
import com.cropcare.user.exception.UserNotFoundException;
import com.cropcare.user.repository.UserRepository;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    private final UserRepository userRepository;
    private final org.springframework.web.client.RestTemplate restTemplate;

    public UserService(UserRepository userRepository, org.springframework.web.client.RestTemplate restTemplate) {
        this.userRepository = userRepository;
        this.restTemplate = restTemplate;
    }

    public UserResponse getUserById(Long userId) {

        User user = userRepository.findByUserId(userId)
                .orElseThrow(() ->
                        new UserNotFoundException(
                                "User not found with ID: " + userId
                        )
                );

        return convertToResponse(user);
    }

    public UserResponse getUserByEmail(String email) {

        User user = userRepository.findByEmail(email)
                .orElseThrow(() ->
                        new UserNotFoundException(
                                "User not found with email: " + email
                        )
                );

        return convertToResponse(user);
    }

    public UserResponse createUser(User user) {

        if (userRepository.existsByUserId(user.getUserId())) {
            throw new IllegalArgumentException(
                    "User profile already exists with ID: "
                            + user.getUserId()
            );
        }

        if (userRepository.existsByEmail(user.getEmail())) {
            throw new IllegalArgumentException(
                    "User profile already exists with email: "
                            + user.getEmail()
            );
        }

        /*
         * If no role is provided, assign FARMER by default.
         */
        if (user.getRole() == null) {
            user.setRole(Role.FARMER);
        }

        User savedUser = userRepository.save(user);

        return convertToResponse(savedUser);
    }

    public UserResponse updateUser(
            Long userId,
            UpdateUserRequest request) {

        User user = userRepository.findByUserId(userId)
                .orElseThrow(() ->
                        new UserNotFoundException(
                                "User not found with ID: " + userId
                        )
                );

        user.setFullName(request.getFullName());
        user.setPhone(request.getPhone());
        user.setProfilePhoto(request.getProfilePhoto());
        user.setAddress(request.getAddress());
        user.setDistrict(request.getDistrict());
        user.setState(request.getState());

        /*
         * Role is intentionally NOT updated here.
         *
         * Normal profile update must not allow a user
         * to change FARMER/OFFICER/ADMIN.
         */
        User updatedUser = userRepository.save(user);

        return convertToResponse(updatedUser);
    }

    public void deleteUser(Long userId) {

        User user = userRepository.findByUserId(userId)
                .orElseThrow(() ->
                        new UserNotFoundException(
                                "User not found with ID: " + userId
                        )
                );

        // 1. Delete associated UserCredential in auth-service
        try {
            org.springframework.web.context.request.ServletRequestAttributes attributes =
                    (org.springframework.web.context.request.ServletRequestAttributes) org.springframework.web.context.request.RequestContextHolder.getRequestAttributes();

            org.springframework.http.HttpHeaders headers = new org.springframework.http.HttpHeaders();
            if (attributes != null) {
                String authorization = attributes.getRequest().getHeader("Authorization");
                if (authorization != null) {
                    headers.set("Authorization", authorization);
                }
            }
            org.springframework.http.HttpEntity<Void> requestEntity = new org.springframework.http.HttpEntity<>(headers);

            restTemplate.exchange(
                    "http://auth-service/api/auth/admin/users/" + userId,
                    org.springframework.http.HttpMethod.DELETE,
                    requestEntity,
                    Void.class
            );
        } catch (Exception e) {
            e.printStackTrace();
            throw new RuntimeException("Failed to delete associated authentication credential. User deletion aborted: " + e.getMessage(), e);
        }

        // 2. Delete User profile if credential deletion was successful
        userRepository.delete(user);
    }

    public long getTotalUsers() {
        return userRepository.count();
    }

    public long getOfficersCount() {
        return userRepository.countByRole(Role.OFFICER);
    }

    public java.util.List<UserResponse> getAllOfficers() {
        return userRepository.findByRole(Role.OFFICER)
                .stream()
                .map(this::convertToResponse)
                .collect(java.util.stream.Collectors.toList());
    }

    public java.util.List<UserResponse> getAllAdmins() {
        return userRepository.findByRole(Role.ADMIN)
                .stream()
                .map(this::convertToResponse)
                .collect(java.util.stream.Collectors.toList());
    }

    private UserResponse convertToResponse(User user) {

        return new UserResponse(
                user.getUserId(),
                user.getFullName(),
                user.getEmail(),
                user.getPhone(),
                user.getProfilePhoto(),
                user.getAddress(),
                user.getDistrict(),
                user.getState(),
                user.getRole()
        );
    }
}