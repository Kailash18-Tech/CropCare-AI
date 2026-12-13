package com.cropcare.disease.repository;

import com.cropcare.disease.entity.DiseaseReport;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface DiseaseReportRepository extends JpaRepository<DiseaseReport, Long> {

    List<DiseaseReport> findByFarmerIdOrderByDetectedAtDesc(Long farmerId);

    List<DiseaseReport> findByDistrictIgnoreCaseOrderByDetectedAtDesc(String district);

    List<DiseaseReport> findByCropNameIgnoreCase(String cropName);

    List<DiseaseReport> findByDiseaseNameIgnoreCase(String diseaseName);
}