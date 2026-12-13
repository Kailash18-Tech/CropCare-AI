package com.cropcare.report.controller;

import java.time.LocalDateTime;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.annotation.Validated;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.cropcare.report.dto.ReportCreateRequest;
import com.cropcare.report.dto.ReportResponse;
import com.cropcare.report.dto.ReportStatisticsResponse;
import com.cropcare.report.service.ReportService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/reports")
@Validated
public class ReportController {

    private final ReportService reportService;

    public ReportController(
            ReportService reportService) {

        this.reportService = reportService;
    }

    /*
     * =====================================================
     * CREATE REPORT
     * =====================================================
     */

    @PostMapping
    public ResponseEntity<ReportResponse> createReport(
            @Valid @RequestBody
            ReportCreateRequest request) {

        ReportResponse response =
                reportService.createReport(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    /*
     * =====================================================
     * GET REPORT BY ID
     * =====================================================
     */

    @GetMapping("/{id}")
    public ResponseEntity<ReportResponse> getReportById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                reportService.getReportById(id)
        );
    }

    /*
     * =====================================================
     * GET ALL REPORTS / FILTER REPORTS
     * =====================================================
     */

    @GetMapping
    public ResponseEntity<Page<ReportResponse>> getReports(

            @RequestParam(required = false)
            Long farmerId,

            @RequestParam(required = false)
            String reportType,

            @RequestParam(required = false)
            String search,

            @RequestParam(required = false)
            String district,

            @RequestParam(required = false)
            String crop,

            @RequestParam(required = false)
            String disease,

            @RequestParam(required = false)
            String status,

            @RequestParam(required = false)
            LocalDateTime from,

            @RequestParam(required = false)
            LocalDateTime to,

            @RequestParam(defaultValue = "0")
            int page,

            @RequestParam(defaultValue = "10")
            int size,

            @RequestParam(defaultValue = "reportDate")
            String sortBy,

            @RequestParam(defaultValue = "desc")
            String sortDir) {

        String safeSortBy =
                getSafeSortField(sortBy);

        Sort.Direction direction =
                sortDir.equalsIgnoreCase("asc")
                        ? Sort.Direction.ASC
                        : Sort.Direction.DESC;

        Pageable pageable =
                PageRequest.of(
                        page,
                        size,
                        Sort.by(
                                direction,
                                safeSortBy
                        )
                );

        Page<ReportResponse> response =
                reportService.getReports(
                        farmerId,
                        reportType,
                        search,
                        district,
                        crop,
                        disease,
                        status,
                        from,
                        to,
                        pageable
                );

        return ResponseEntity.ok(response);
    }

    /*
     * =====================================================
     * FARMER REPORTS
     * =====================================================
     */

    @GetMapping("/farmer/{farmerId}")
    public ResponseEntity<Page<ReportResponse>>
    getFarmerReports(

            @PathVariable Long farmerId,

            @RequestParam(required = false)
            String crop,

            @RequestParam(required = false)
            String disease,

            @RequestParam(defaultValue = "0")
            int page,

            @RequestParam(defaultValue = "10")
            int size,

            @RequestParam(defaultValue = "reportDate")
            String sortBy,

            @RequestParam(defaultValue = "desc")
            String sortDir) {

        String safeSortBy =
                getSafeSortField(sortBy);

        Sort.Direction direction =
                sortDir.equalsIgnoreCase("asc")
                        ? Sort.Direction.ASC
                        : Sort.Direction.DESC;

        Pageable pageable =
                PageRequest.of(
                        page,
                        size,
                        Sort.by(
                                direction,
                                safeSortBy
                        )
                );

        Page<ReportResponse> response =
                reportService.getFarmerReports(
                        farmerId,
                        crop,
                        disease,
                        pageable
                );

        return ResponseEntity.ok(response);
    }

    /*
     * =====================================================
     * REPORT STATISTICS
     * =====================================================
     */

    @GetMapping("/statistics")
    public ResponseEntity<ReportStatisticsResponse>
    getStatistics(

            @RequestParam(required = false)
            String district) {

        return ResponseEntity.ok(
                reportService.getStatistics(
                        district
                )
        );
    }

    /*
     * =====================================================
     * DELETE / REMOVE REPORT
     * =====================================================
     */

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteReport(
            @PathVariable Long id) {

        reportService.deleteReport(id);

        return ResponseEntity
                .noContent()
                .build();
    }

    /*
     * =====================================================
     * SAFE SORT FIELD
     * =====================================================
     */

    private String getSafeSortField(
            String sortBy) {

        return switch (sortBy) {

            case "id" ->
                    "id";

            case "reportTitle" ->
                    "reportTitle";

            case "reportType" ->
                    "reportType";

            case "farmerName" ->
                    "farmerName";

            case "district" ->
                    "district";

            case "crop" ->
                    "crop";

            case "disease" ->
                    "disease";

            case "confidence" ->
                    "confidence";

            case "status" ->
                    "status";

            case "reportDate" ->
                    "reportDate";

            default ->
                    "reportDate";
        };
    }
}