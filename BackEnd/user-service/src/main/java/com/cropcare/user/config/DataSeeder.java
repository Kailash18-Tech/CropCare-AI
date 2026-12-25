package com.cropcare.user.config;

import com.cropcare.user.entity.Role;
import com.cropcare.user.entity.User;
import com.cropcare.user.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Component;

@Component
public class DataSeeder implements CommandLineRunner {

    private final UserRepository userRepository;
    private final JdbcTemplate jdbcTemplate;

    public DataSeeder(UserRepository userRepository, JdbcTemplate jdbcTemplate) {
        this.userRepository = userRepository;
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public void run(String... args) throws Exception {
        seedUserProfile("admin@cropcare.com", "Admin User", "ADM-2026-001", Role.ADMIN);
        seedUserProfile("officer@cropcare.com", "Officer User", "OFC-2026-001", Role.OFFICER);
        seedUserProfile("farmer@cropcare.com", "Farmer User", null, Role.FARMER);
    }

    private void seedUserProfile(String email, String fullName, String employeeId, Role role) {
        try {
            if (!userRepository.existsByEmail(email)) {
                // Fetch userId from auth-service's USER_CREDENTIALS table
                String sql = "SELECT user_id FROM USER_CREDENTIALS WHERE email = ?";
                Long authUserId = jdbcTemplate.queryForObject(sql, Long.class, email);

                if (authUserId != null) {
                    User user = new User();
                    user.setUserId(authUserId);
                    user.setEmail(email);
                    user.setFullName(fullName);
                    user.setRole(role);

                    // We use District to store Employee ID for Admin/Officer
                    if (employeeId != null) {
                        user.setDistrict(employeeId);
                    }

                    userRepository.save(user);
                    System.out.println("Seeded user profile for: " + email + " with userId: " + authUserId);
                }
            }
        } catch (Exception e) {
            System.err.println("Could not seed profile for " + email + ": " + e.getMessage());
        }
    }
}
