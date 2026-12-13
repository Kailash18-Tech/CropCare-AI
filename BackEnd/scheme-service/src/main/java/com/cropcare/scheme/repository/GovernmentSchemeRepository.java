package com.cropcare.scheme.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;

import com.cropcare.scheme.entity.GovernmentScheme;

public interface GovernmentSchemeRepository
        extends JpaRepository<GovernmentScheme, Long> {

    List<GovernmentScheme> findByStatusIgnoreCase(
            String status
    );

    List<GovernmentScheme> findByCategoryIgnoreCase(
            String category
    );

    List<GovernmentScheme> findByStateIgnoreCase(
            String state
    );

    List<GovernmentScheme> findByNameContainingIgnoreCase(
            String name
    );
}