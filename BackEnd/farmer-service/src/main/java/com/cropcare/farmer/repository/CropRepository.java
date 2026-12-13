package com.cropcare.farmer.repository;

import com.cropcare.farmer.entity.Crop;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CropRepository extends JpaRepository<Crop, Long> {

    List<Crop> findByLandLandId(Long landId);

    List<Crop> findByFarmerFarmerId(Long farmerId);
}