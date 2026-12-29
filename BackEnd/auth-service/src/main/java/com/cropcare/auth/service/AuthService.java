package com.cropcare.auth.service;

import com.cropcare.auth.dto.LoginRequest;
import com.cropcare.auth.dto.LoginResponse;
import com.cropcare.auth.dto.RegisterRequest;

import com.cropcare.auth.entity.AccountStatus;
import com.cropcare.auth.entity.Role;
import com.cropcare.auth.entity.UserCredential;

import com.cropcare.auth.exception.AuthException;

import com.cropcare.auth.repository.UserCredentialRepository;

import com.cropcare.auth.security.JwtService;

import org.springframework.security.crypto.password.PasswordEncoder;

import org.springframework.stereotype.Service;

@Service
public class AuthService {


    private final UserCredentialRepository userRepository;

    private final PasswordEncoder passwordEncoder;

    private final JwtService jwtService;


    public AuthService(
            UserCredentialRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService) {

        this.userRepository =
                userRepository;

        this.passwordEncoder =
                passwordEncoder;

        this.jwtService =
                jwtService;
    }


    public UserCredential register(
            RegisterRequest request) {


        String email =
                request.getEmail()
                        .trim()
                        .toLowerCase();


        if (userRepository.existsByEmail(email)) {

            throw new AuthException(
                    "Email is already registered"
            );
        }


        UserCredential user =
                new UserCredential();


        user.setEmail(email);


        user.setPassword(
                passwordEncoder.encode(
                        request.getPassword()
                )
        );


        user.setRole(
                Role.FARMER
        );


        user.setStatus(
                AccountStatus.ACTIVE
        );


        return userRepository.save(user);
    }


    public UserCredential createPrivilegedUser(
            RegisterRequest request) {

        Role role = request.getRole();
        if (role != Role.ADMIN && role != Role.OFFICER) {
            throw new IllegalArgumentException(
                    "Only ADMIN or OFFICER roles are allowed for this endpoint"
            );
        }

        String email =
                request.getEmail()
                        .trim()
                        .toLowerCase();

        if (userRepository.existsByEmail(email)) {
            throw new AuthException(
                    "Email is already registered"
            );
        }

        UserCredential user =
                new UserCredential();

        user.setEmail(email);

        user.setPassword(
                passwordEncoder.encode(
                        request.getPassword()
                )
        );

        user.setRole(role);

        user.setStatus(
                AccountStatus.ACTIVE
        );

        return userRepository.save(user);
    }


    public LoginResponse login(
            LoginRequest request) {


        String email =
                request.getEmail()
                        .trim()
                        .toLowerCase();


        UserCredential user =
                userRepository

                        .findByEmail(email)

                        .orElseThrow(
                                () ->
                                        new AuthException(
                                                "Invalid email or password"
                                        )
                        );


        if (!passwordEncoder.matches(
                request.getPassword(),
                user.getPassword())) {

            throw new AuthException(
                    "Invalid email or password"
            );
        }


        if (user.getStatus()
                != AccountStatus.ACTIVE) {

            throw new AuthException(
                    "Your account is not active"
            );
        }


        String token =
                jwtService.generateToken(
                        user
                );


        return new LoginResponse(

                token,

                user.getUserId(),

                user.getEmail(),

                user.getRole()
        );
    }


    public UserCredential getUserByEmail(
            String email) {


        return userRepository

                .findByEmail(
                        email.toLowerCase()
                )

                .orElseThrow(
                        () ->
                                new AuthException(
                                        "User not found"
                                )
                );
    }

    public void deleteUserCredential(Long userId) {
        UserCredential user = userRepository.findByUserId(userId)
                .orElseThrow(() -> new AuthException("User credential not found for ID: " + userId));
        userRepository.delete(user);
    }
}