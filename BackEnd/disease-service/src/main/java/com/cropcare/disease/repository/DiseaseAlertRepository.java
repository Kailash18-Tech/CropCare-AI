package com.cropcare.disease.repository;

import com.cropcare.disease.entity.DiseaseAlert;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DiseaseAlertRepository extends JpaRepository<DiseaseAlert, Long> {

    List<DiseaseAlert> findByActiveTrueOrderByCreatedAtDesc();

    List<DiseaseAlert> findByDistrictIgnoreCaseAndActiveTrueOrderByCreatedAtDesc(
            String district
    );
}