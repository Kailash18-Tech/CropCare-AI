package com.cropcare.report.service;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.YearMonth;
import java.util.ArrayList;
import java.util.List;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.cropcare.report.dto.ReportCreateRequest;
import com.cropcare.report.dto.ReportResponse;
import com.cropcare.report.dto.ReportStatisticsResponse;
import com.cropcare.report.entity.Report;
import com.cropcare.report.exception.ResourceNotFoundException;
import com.cropcare.report.repository.ReportRepository;

import jakarta.persistence.criteria.Predicate;

@Service
@Transactional
public class ReportService {

    private final ReportRepository reportRepository;

    public ReportService(ReportRepository reportRepository) {
        this.reportRepository = reportRepository;
    }

    /*
     * =====================================================
     * CREATE REPORT
     * =====================================================
     */

    public ReportResponse createReport(
            ReportCreateRequest request) {

        Report report = new Report();

        report.setReportTitle(request.getReportTitle());
        report.setReportType(request.getReportType());
        report.setFarmerId(request.getFarmerId());
        report.setFarmerName(request.getFarmerName());
        report.setDistrict(request.getDistrict());
        report.setCrop(request.getCrop());
        report.setDisease(request.getDisease());
        report.setConfidence(request.getConfidence());
        report.setStatus(request.getStatus());
        report.setSummary(request.getSummary());
        report.setDetails(request.getDetails());
        report.setImageUrl(request.getImageUrl());
        report.setSourceService(request.getSourceService());

        LocalDateTime reportDate =
                request.getReportDate() != null
                        ? request.getReportDate()
                        : LocalDateTime.now();

        report.setReportDate(reportDate);
        report.setCreatedAt(LocalDateTime.now());
        report.setUpdatedAt(LocalDateTime.now());
        report.setActive(true);

        Report savedReport =
                reportRepository.save(report);

        return mapToResponse(savedReport);
    }

    /*
     * =====================================================
     * GET REPORT BY ID
     * =====================================================
     */

    @Transactional(readOnly = true)
    public ReportResponse getReportById(Long id) {

        Report report = reportRepository
                .findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Report not found with id: " + id
                        )
                );

        if (!Boolean.TRUE.equals(report.getActive())) {
            throw new ResourceNotFoundException(
                    "Report not found with id: " + id
            );
        }

        return mapToResponse(report);
    }

    /*
     * =====================================================
     * GET REPORTS WITH FILTERS
     * =====================================================
     */

    @Transactional(readOnly = true)
    public Page<ReportResponse> getReports(
            Long farmerId,
            String reportType,
            String search,
            String district,
            String crop,
            String disease,
            String status,
            LocalDateTime from,
            LocalDateTime to,
            Pageable pageable) {

        Specification<Report> specification =
                buildSpecification(
                        farmerId,
                        reportType,
                        search,
                        district,
                        crop,
                        disease,
                        status,
                        from,
                        to
                );

        return reportRepository
                .findAll(specification, pageable)
                .map(this::mapToResponse);
    }

    /*
     * =====================================================
     * GET FARMER REPORTS
     * =====================================================
     */

    @Transactional(readOnly = true)
    public Page<ReportResponse> getFarmerReports(
            Long farmerId,
            String crop,
            String disease,
            Pageable pageable) {

        Specification<Report> specification =
                buildSpecification(
                        farmerId,
                        "Disease Detection",
                        null,
                        null,
                        crop,
                        disease,
                        null,
                        null,
                        null
                );

        return reportRepository
                .findAll(specification, pageable)
                .map(this::mapToResponse);
    }

    /*
     * =====================================================
     * DELETE / REMOVE REPORT
     * =====================================================
     */

    public void deleteReport(Long id) {

        Report report = reportRepository
                .findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Report not found with id: " + id
                        )
                );

        report.setActive(false);
        report.setUpdatedAt(LocalDateTime.now());

        reportRepository.save(report);
    }

    /*
     * =====================================================
     * REPORT STATISTICS
     * =====================================================
     */

    @Transactional(readOnly = true)
    public ReportStatisticsResponse getStatistics(
            String district) {

        String diseaseType = "Disease Detection";

        long totalScanReports;
        long cropsScanned;
        long thisMonthReports;

        /*
         * =================================================
         * ALL DISTRICTS
         * =================================================
         */

        if (district == null || district.isBlank()) {

            totalScanReports =
                    reportRepository
                            .countByReportTypeAndActiveTrue(
                                    diseaseType
                            );

            cropsScanned =
                    reportRepository
                            .countDistinctCrops(
                                    diseaseType
                            );

            LocalDate today =
                    LocalDate.now();

            YearMonth currentMonth =
                    YearMonth.from(today);

            LocalDateTime start =
                    currentMonth
                            .atDay(1)
                            .atStartOfDay();

            LocalDateTime end =
                    currentMonth
                            .atEndOfMonth()
                            .atTime(
                                    LocalTime.MAX
                            );

            thisMonthReports =
                    reportRepository
                            .countByReportTypeAndReportDateBetweenAndActiveTrue(
                                    diseaseType,
                                    start,
                                    end
                            );

        }

        /*
         * =================================================
         * SPECIFIC DISTRICT
         * =================================================
         */

        else {

            Specification<Report> specification =
                    buildSpecification(
                            null,
                            diseaseType,
                            null,
                            district,
                            null,
                            null,
                            null,
                            null,
                            null
                    );

            totalScanReports =
                    reportRepository
                            .count(specification);

            /*
             * ---------------------------------------------
             * COUNT UNIQUE CROPS
             * ---------------------------------------------
             */

            Specification<Report> cropSpecification =
                    buildSpecification(
                            null,
                            diseaseType,
                            null,
                            district,
                            null,
                            null,
                            null,
                            null,
                            null
                    );

            List<Report> reports =
                    reportRepository.findAll(
                            cropSpecification
                    );

            cropsScanned =
                    reports
                            .stream()
                            .map(Report::getCrop)
                            .filter(crop ->
                                    crop != null &&
                                    !crop.isBlank()
                            )
                            .distinct()
                            .count();

            /*
             * ---------------------------------------------
             * CURRENT MONTH REPORTS
             * ---------------------------------------------
             */

            LocalDate today =
                    LocalDate.now();

            YearMonth currentMonth =
                    YearMonth.from(today);

            LocalDateTime start =
                    currentMonth
                            .atDay(1)
                            .atStartOfDay();

            LocalDateTime end =
                    currentMonth
                            .atEndOfMonth()
                            .atTime(
                                    LocalTime.MAX
                            );

            Specification<Report> monthSpecification =
                    buildSpecification(
                            null,
                            diseaseType,
                            null,
                            district,
                            null,
                            null,
                            null,
                            start,
                            end
                    );

            thisMonthReports =
                    reportRepository
                            .count(monthSpecification);
        }

        return new ReportStatisticsResponse(
                totalScanReports,
                cropsScanned,
                thisMonthReports
        );
    }

    /*
     * =====================================================
     * BUILD FILTER SPECIFICATION
     * =====================================================
     */

    private Specification<Report> buildSpecification(
            Long farmerId,
            String reportType,
            String search,
            String district,
            String crop,
            String disease,
            String status,
            LocalDateTime from,
            LocalDateTime to) {

        return (root, query, criteriaBuilder) -> {

            List<Predicate> predicates =
                    new ArrayList<>();

            /*
             * ACTIVE REPORTS ONLY
             */

            predicates.add(
                    criteriaBuilder.equal(
                            root.get("active"),
                            true
                    )
            );

            /*
             * FARMER ID
             */

            if (farmerId != null) {

                predicates.add(
                        criteriaBuilder.equal(
                                root.get("farmerId"),
                                farmerId
                        )
                );
            }

            /*
             * REPORT TYPE
             */

            if (reportType != null &&
                    !reportType.isBlank()) {

                predicates.add(
                        criteriaBuilder.equal(
                                criteriaBuilder.lower(
                                        root.get("reportType")
                                ),
                                reportType.toLowerCase()
                        )
                );
            }

            /*
             * DISTRICT
             */

            if (district != null &&
                    !district.isBlank()) {

                predicates.add(
                        criteriaBuilder.equal(
                                criteriaBuilder.lower(
                                        root.get("district")
                                ),
                                district.toLowerCase()
                        )
                );
            }

            /*
             * CROP
             */

            if (crop != null &&
                    !crop.isBlank()) {

                predicates.add(
                        criteriaBuilder.equal(
                                criteriaBuilder.lower(
                                        root.get("crop")
                                ),
                                crop.toLowerCase()
                        )
                );
            }

            /*
             * DISEASE
             */

            if (disease != null &&
                    !disease.isBlank()) {

                predicates.add(
                        criteriaBuilder.equal(
                                criteriaBuilder.lower(
                                        root.get("disease")
                                ),
                                disease.toLowerCase()
                        )
                );
            }

            /*
             * STATUS
             */

            if (status != null &&
                    !status.isBlank()) {

                predicates.add(
                        criteriaBuilder.equal(
                                criteriaBuilder.lower(
                                        root.get("status")
                                ),
                                status.toLowerCase()
                        )
                );
            }

            /*
             * SEARCH
             */

            if (search != null &&
                    !search.isBlank()) {

                String searchValue =
                        "%" +
                        search.toLowerCase() +
                        "%";

                predicates.add(
                        criteriaBuilder.or(

                                criteriaBuilder.like(
                                        criteriaBuilder.lower(
                                                root.get(
                                                        "reportTitle"
                                                )
                                        ),
                                        searchValue
                                ),

                                criteriaBuilder.like(
                                        criteriaBuilder.lower(
                                                root.get(
                                                        "reportType"
                                                )
                                        ),
                                        searchValue
                                ),

                                criteriaBuilder.like(
                                        criteriaBuilder.lower(
                                                root.get(
                                                        "district"
                                                )
                                        ),
                                        searchValue
                                ),

                                criteriaBuilder.like(
                                        criteriaBuilder.lower(
                                                root.get(
                                                        "farmerName"
                                                )
                                        ),
                                        searchValue
                                ),

                                criteriaBuilder.like(
                                        criteriaBuilder.lower(
                                                root.get(
                                                        "crop"
                                                )
                                        ),
                                        searchValue
                                ),

                                criteriaBuilder.like(
                                        criteriaBuilder.lower(
                                                root.get(
                                                        "disease"
                                                )
                                        ),
                                        searchValue
                                )
                        )
                );
            }

            /*
             * FROM DATE
             */

            if (from != null) {

                predicates.add(
                        criteriaBuilder.greaterThanOrEqualTo(
                                root.get("reportDate"),
                                from
                        )
                );
            }

            /*
             * TO DATE
             */

            if (to != null) {

                predicates.add(
                        criteriaBuilder.lessThanOrEqualTo(
                                root.get("reportDate"),
                                to
                        )
                );
            }

            return criteriaBuilder.and(
                    predicates.toArray(
                            new Predicate[0]
                    )
            );
        };
    }

    /*
     * =====================================================
     * MAP ENTITY TO RESPONSE
     * =====================================================
     */

    private ReportResponse mapToResponse(
            Report report) {

        ReportResponse response =
                new ReportResponse();

        response.setId(report.getId());

        response.setReportTitle(
                report.getReportTitle()
        );

        response.setReportType(
                report.getReportType()
        );

        response.setFarmerId(
                report.getFarmerId()
        );

        response.setFarmerName(
                report.getFarmerName()
        );

        response.setDistrict(
                report.getDistrict()
        );

        response.setCrop(
                report.getCrop()
        );

        response.setDisease(
                report.getDisease()
        );

        response.setConfidence(
                report.getConfidence()
        );

        response.setStatus(
                report.getStatus()
        );

        response.setSummary(
                report.getSummary()
        );

        response.setDetails(
                report.getDetails()
        );

        response.setImageUrl(
                report.getImageUrl()
        );

        response.setSourceService(
                report.getSourceService()
        );

        response.setReportDate(
                report.getReportDate()
        );

        return response;
    }
}