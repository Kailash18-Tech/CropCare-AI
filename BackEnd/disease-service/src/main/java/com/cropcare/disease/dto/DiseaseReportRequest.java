package com.cropcare.disease.dto;

import jakarta.validation.constraints.*;

public class DiseaseReportRequest {

    @NotNull(message = "Farmer ID is required")
    private Long farmerId;

    @NotBlank(message = "Crop name is required")
    private String cropName;

    @NotBlank(message = "Disease name is required")
    private String diseaseName;

    @NotBlank(message = "Severity is required")
    private String severity;

    @NotNull(message = "Confidence is required")
    @DecimalMin(value = "0.0", message = "Confidence cannot be less than 0")
    @DecimalMax(value = "100.0", message = "Confidence cannot be greater than 100")
    private Double confidence;

    private String imageName;

    public Long getFarmerId() {
        return farmerId;
    }

    public void setFarmerId(Long farmerId) {
        this.farmerId = farmerId;
    }

    public String getCropName() {
        return cropName;
    }

    public void setCropName(String cropName) {
        this.cropName = cropName;
    }

    public String getDiseaseName() {
        return diseaseName;
    }

    public void setDiseaseName(String diseaseName) {
        this.diseaseName = diseaseName;
    }

    public String getSeverity() {
        return severity;
    }

    public void setSeverity(String severity) {
        this.severity = severity;
    }

    public Double getConfidence() {
        return confidence;
    }

    public void setConfidence(Double confidence) {
        this.confidence = confidence;
    }

    public String getImageName() {
        return imageName;
    }

    public void setImageName(String imageName) {
        this.imageName = imageName;
    }
}