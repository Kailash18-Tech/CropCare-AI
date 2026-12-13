package com.cropcare.mandi.repository;

import com.cropcare.mandi.entity.MandiMarket;
import com.cropcare.mandi.entity.MandiPrice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface MandiPriceRepository extends JpaRepository<MandiPrice, Long> {
    List<MandiPrice> findByMarketAndPriceDate(MandiMarket market, LocalDate date);
    List<MandiPrice> findByMarketAndCropNameOrderByPriceDateDesc(MandiMarket market, String cropName);
}
