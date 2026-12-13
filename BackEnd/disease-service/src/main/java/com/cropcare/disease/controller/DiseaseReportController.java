package com.cropcare.disease.controller;

import com.cropcare.disease.dto.DiseaseReportRequest;
import com.cropcare.disease.dto.DiseaseReportResponse;
import com.cropcare.disease.service.DiseaseReportService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/diseases/reports")
public class DiseaseReportController {

    private final DiseaseReportService diseaseReportService;

    public DiseaseReportController(
            DiseaseReportService diseaseReportService) {

        this.diseaseReportService =
                diseaseReportService;
    }

    @PostMapping
    public ResponseEntity<DiseaseReportResponse> createReport(
            @Valid @RequestBody DiseaseReportRequest request) {

        return ResponseEntity.ok(
                diseaseReportService.createReport(request)
        );
    }

    /**
     * Admin endpoint — returns all disease scan reports,
     * ordered by most recent first.
     * This will carry CNN prediction data when the real model is connected.
     */
    @GetMapping
    public ResponseEntity<List<DiseaseReportResponse>> getAllReports(
            @RequestParam(required = false) String district) {

        return ResponseEntity.ok(
                diseaseReportService.getAllReports(district)
        );
    }

    @GetMapping("/farmer/{farmerId}")
    public ResponseEntity<List<DiseaseReportResponse>>
    getReportsByFarmer(
            @PathVariable Long farmerId) {

        return ResponseEntity.ok(
                diseaseReportService
                        .getReportsByFarmer(farmerId)
        );
    }

    @GetMapping("/{id}")
    public ResponseEntity<DiseaseReportResponse> getReportById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                diseaseReportService.getReportById(id)
        );
    }
}