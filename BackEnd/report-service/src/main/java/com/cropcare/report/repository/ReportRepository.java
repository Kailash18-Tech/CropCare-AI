package com.cropcare.report.repository;

import java.time.LocalDateTime;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.cropcare.report.entity.Report;

public interface ReportRepository
        extends JpaRepository<Report, Long>,
                JpaSpecificationExecutor<Report> {

    long countByFarmerIdAndActiveTrue(Long farmerId);

    long countByFarmerIdAndReportTypeAndActiveTrue(
            Long farmerId,
            String reportType
    );

    long countByReportTypeAndActiveTrue(
            String reportType
    );

    long countByReportTypeAndReportDateBetweenAndActiveTrue(
            String reportType,
            LocalDateTime start,
            LocalDateTime end
    );

    @Query("""
        SELECT COUNT(DISTINCT r.crop)
        FROM Report r
        WHERE r.active = true
          AND r.reportType = :reportType
          AND r.crop IS NOT NULL
        """)
    long countDistinctCrops(
            @Param("reportType")
            String reportType
    );
}