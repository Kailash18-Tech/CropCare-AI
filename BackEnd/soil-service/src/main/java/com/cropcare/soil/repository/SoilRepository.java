package com.cropcare.soil.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.cropcare.soil.entity.Soil;

@Repository
public interface SoilRepository extends JpaRepository<Soil, Long> {

	List<Soil> findByFarmerId(Long farmerId);

	List<Soil> findByLandId(Long landId);
}