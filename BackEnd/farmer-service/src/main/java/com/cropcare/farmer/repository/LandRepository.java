package com.cropcare.farmer.repository;

import com.cropcare.farmer.entity.Land;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface LandRepository extends JpaRepository<Land, Long> {

    List<Land> findByFarmerFarmerId(Long farmerId);
}