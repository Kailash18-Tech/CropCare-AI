package com.cropcare.farmer;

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
    void dumpLands() {
        System.out.println("==================== DB SUMMARY START ====================");
        try {
            System.out.println("--- LANDS SUMMARY ---");
            List<Map<String, Object>> lands = jdbcTemplate.queryForList(
                    "SELECT LAND_ID, FARMER_ID, SOIL_TYPE, IRRIGATION_TYPE, AREA, AREA_UNIT FROM LAND");
            for (Map<String, Object> land : lands) {
                System.out.println(land);
            }
        } catch (Exception e) {
            System.out.println("Could not read LANDS: " + e.getMessage());
        }
        System.out.println("==================== DB SUMMARY END ====================");
    }
}
