package com.cropcare.auth.config;

import com.cropcare.auth.entity.AccountStatus;
import com.cropcare.auth.entity.Role;
import com.cropcare.auth.entity.UserCredential;
import com.cropcare.auth.repository.UserCredentialRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private final UserCredentialRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    @Value("${cropcare.seed.admin-password:}")
    private String adminSeedPassword;

    @Value("${cropcare.seed.officer-password:}")
    private String officerSeedPassword;

    @Value("${cropcare.seed.farmer-password:}")
    private String farmerSeedPassword;

    public DataSeeder(UserCredentialRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) throws Exception {
        seedUser("admin@cropcare.com", adminSeedPassword, Role.ADMIN);
        seedUser("officer@cropcare.com", officerSeedPassword, Role.OFFICER);
        seedUser("farmer@cropcare.com", farmerSeedPassword, Role.FARMER);
    }

    private void seedUser(String email, String password, Role role) {
        if (password == null || password.isBlank()) {
            System.out.println("Skipping seed user " + email + ": seed password not configured.");
            return;
        }
        if (!userRepository.existsByEmail(email)) {
            UserCredential user = new UserCredential();
            user.setEmail(email);
            user.setPassword(passwordEncoder.encode(password));
            user.setRole(role);
            user.setStatus(AccountStatus.ACTIVE);
            userRepository.save(user);
            System.out.println("Seeded user: " + email + " with role: " + role);
        }
    }
}
