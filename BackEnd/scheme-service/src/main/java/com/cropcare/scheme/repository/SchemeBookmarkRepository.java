package com.cropcare.scheme.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cropcare.scheme.entity.SchemeBookmark;

public interface SchemeBookmarkRepository
        extends JpaRepository<SchemeBookmark, Long> {

    List<SchemeBookmark> findByFarmerId(Long farmerId);

    Optional<SchemeBookmark> findByFarmerIdAndSchemeId(
            Long farmerId,
            Long schemeId
    );

    boolean existsByFarmerIdAndSchemeId(
            Long farmerId,
            Long schemeId
    );

    void deleteByFarmerIdAndSchemeId(
            Long farmerId,
            Long schemeId
    );
}