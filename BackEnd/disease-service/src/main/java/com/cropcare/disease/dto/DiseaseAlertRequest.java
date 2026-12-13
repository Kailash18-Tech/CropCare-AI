package com.cropcare.disease.dto;

import jakarta.validation.constraints.NotBlank;

public class DiseaseAlertRequest {

    @NotBlank(message = "Disease name is required")
    private String diseaseName;

    @NotBlank(message = "Crop name is required")
    private String cropName;

    @NotBlank(message = "District is required")
    private String district;

    @NotBlank(message = "Message is required")
    private String message;

    @NotBlank(message = "Severity is required")
    private String severity;

    public String getDiseaseName() {
        return diseaseName;
    }

    public void setDiseaseName(String diseaseName) {
        this.diseaseName = diseaseName;
    }

    public String getCropName() {
        return cropName;
    }

    public void setCropName(String cropName) {
        this.cropName = cropName;
    }

    public String getDistrict() {
        return district;
    }

    public void setDistrict(String district) {
        this.district = district;
    }

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

    public String getSeverity() {
        return severity;
    }

    public void setSeverity(String severity) {
        this.severity = severity;
    }
}