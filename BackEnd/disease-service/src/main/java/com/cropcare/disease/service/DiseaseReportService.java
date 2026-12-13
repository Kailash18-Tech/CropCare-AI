package com.cropcare.disease.service;

import com.cropcare.disease.dto.DiseaseReportRequest;
import com.cropcare.disease.dto.DiseaseReportResponse;
import com.cropcare.disease.entity.DiseaseReport;
import com.cropcare.disease.repository.DiseaseReportRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DiseaseReportService {

    private final DiseaseReportRepository diseaseReportRepository;

    public DiseaseReportService(
            DiseaseReportRepository diseaseReportRepository) {

        this.diseaseReportRepository = diseaseReportRepository;
    }

    public DiseaseReportResponse createReport(
            DiseaseReportRequest request) {

        DiseaseReport report = new DiseaseReport();

        report.setFarmerId(request.getFarmerId());
        report.setCropName(request.getCropName());
        report.setDiseaseName(request.getDiseaseName());
        report.setSeverity(request.getSeverity());
        report.setConfidence(request.getConfidence());
        report.setImageName(request.getImageName());

        DiseaseReport saved =
                diseaseReportRepository.save(report);

        return mapToResponse(saved);
    }

    public List<DiseaseReportResponse> getAllReports(String district) {

        if (district != null && !district.isBlank()) {
            return diseaseReportRepository
                    .findByDistrictIgnoreCaseOrderByDetectedAtDesc(district.trim())
                    .stream()
                    .map(this::mapToResponse)
                    .toList();
        }

        return diseaseReportRepository
                .findAll()
                .stream()
                .sorted((a, b) -> b.getDetectedAt().compareTo(a.getDetectedAt()))
                .map(this::mapToResponse)
                .toList();
    }

    public List<DiseaseReportResponse> getReportsByFarmer(
            Long farmerId) {

        return diseaseReportRepository
                .findByFarmerIdOrderByDetectedAtDesc(farmerId)
                .stream()
                .map(this::mapToResponse)
                .toList();
    }

    public DiseaseReportResponse getReportById(Long id) {

        DiseaseReport report =
                diseaseReportRepository.findById(id)
                        .orElseThrow(() ->
                                new RuntimeException(
                                        "Disease report not found"
                                )
                        );

        return mapToResponse(report);
    }

    private DiseaseReportResponse mapToResponse(
            DiseaseReport report) {

        return new DiseaseReportResponse(
                report.getId(),
                report.getFarmerId(),
                report.getFarmerName(),
                report.getDistrict(),
                report.getCropName(),
                report.getDiseaseName(),
                report.getSeverity(),
                report.getConfidence(),
                report.getDetectedAt(),
                report.getImageName(),
                report.getStatus()
        );
    }
}