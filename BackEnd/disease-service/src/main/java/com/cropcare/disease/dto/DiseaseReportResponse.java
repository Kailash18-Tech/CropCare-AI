package com.cropcare.disease.dto;

import java.time.LocalDateTime;

public class DiseaseReportResponse {

    private Long id;
    private Long farmerId;
    private String farmerName;
    private String district;
    private String cropName;
    private String diseaseName;
    private String severity;
    private Double confidence;
    private LocalDateTime detectedAt;
    private String imageName;
    private String status;

    public DiseaseReportResponse() {
    }

    public DiseaseReportResponse(
            Long id,
            Long farmerId,
            String farmerName,
            String district,
            String cropName,
            String diseaseName,
            String severity,
            Double confidence,
            LocalDateTime detectedAt,
            String imageName,
            String status) {

        this.id = id;
        this.farmerId = farmerId;
        this.farmerName = farmerName;
        this.district = district;
        this.cropName = cropName;
        this.diseaseName = diseaseName;
        this.severity = severity;
        this.confidence = confidence;
        this.detectedAt = detectedAt;
        this.imageName = imageName;
        this.status = status;
    }

    public Long getId() {
        return id;
    }

    public Long getFarmerId() {
        return farmerId;
    }

    public String getFarmerName() {
        return farmerName;
    }

    public String getDistrict() {
        return district;
    }

    public String getCropName() {
        return cropName;
    }

    public String getDiseaseName() {
        return diseaseName;
    }

    public String getSeverity() {
        return severity;
    }

    public Double getConfidence() {
        return confidence;
    }

    public LocalDateTime getDetectedAt() {
        return detectedAt;
    }

    public String getImageName() {
        return imageName;
    }

    public String getStatus() {
        return status;
    }
}