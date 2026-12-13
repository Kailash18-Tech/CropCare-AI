package com.cropcare.disease.repository;

import com.cropcare.disease.entity.Disease;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface DiseaseRepository extends JpaRepository<Disease, Long> {

    Optional<Disease> findFirstByNameIgnoreCase(String name);

    List<Disease> findByCropNameIgnoreCase(String cropName);
}