package com.cropcare.user;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.jdbc.core.JdbcTemplate;
import java.util.List;
import java.util.Map;

@SpringBootTest
class DbDumpTest {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @Test
    void dumpUsers() {
        System.out.println("==================== DB SUMMARY START ====================");
        try {
            System.out.println("--- USERS SUMMARY (user-service, credentials/PII omitted) ---");
            List<Map<String, Object>> users = jdbcTemplate.queryForList(
                    "SELECT USER_ID, ROLE, DISTRICT, STATE FROM USERS");
            for (Map<String, Object> user : users) {
                System.out.println(user);
            }
        } catch (Exception e) {
            System.out.println("Could not read USERS: " + e.getMessage());
        }

        try {
            System.out.println("--- USER_CREDENTIALS SUMMARY (auth-service, passwords/emails omitted) ---");
            List<Map<String, Object>> creds = jdbcTemplate.queryForList(
                    "SELECT USER_ID, ROLE, STATUS, CREATED_AT FROM USER_CREDENTIALS");
            for (Map<String, Object> cred : creds) {
                System.out.println(cred);
            }
        } catch (Exception e) {
            System.out.println("Could not read USER_CREDENTIALS: " + e.getMessage());
        }
        System.out.println("==================== DB SUMMARY END ====================");
    }
}
