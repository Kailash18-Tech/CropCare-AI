package com.cropcare.mandi.repository;

import com.cropcare.mandi.entity.MandiMarket;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface MandiMarketRepository extends JpaRepository<MandiMarket, Long> {
    List<MandiMarket> findByLocation(String location);
    Optional<MandiMarket> findByName(String name);
}
