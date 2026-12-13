package com.cropcare.seedlab.repository;

import com.cropcare.seedlab.entity.SeedLab;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface SeedLabRepository extends JpaRepository<SeedLab, Long> {

    List<SeedLab> findByDistrictIgnoreCase(String district);

    List<SeedLab> findByStatusIgnoreCase(String status);

    List<SeedLab> findByDistrictIgnoreCaseAndStatusIgnoreCase(
            String district,
            String status
    );
}