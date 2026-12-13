package com.cropcare.disease.dto;

import java.time.LocalDateTime;

public class DiseaseAlertResponse {

    private Long id;
    private String diseaseName;
    private String cropName;
    private String district;
    private String message;
    private String severity;
    private LocalDateTime createdAt;
    private Boolean active;

    public DiseaseAlertResponse() {
    }

    public DiseaseAlertResponse(
            Long id,
            String diseaseName,
            String cropName,
            String district,
            String message,
            String severity,
            LocalDateTime createdAt,
            Boolean active) {

        this.id = id;
        this.diseaseName = diseaseName;
        this.cropName = cropName;
        this.district = district;
        this.message = message;
        this.severity = severity;
        this.createdAt = createdAt;
        this.active = active;
    }

    public Long getId() {
        return id;
    }

    public String getDiseaseName() {
        return diseaseName;
    }

    public String getCropName() {
        return cropName;
    }

    public String getDistrict() {
        return district;
    }

    public String getMessage() {
        return message;
    }

    public String getSeverity() {
        return severity;
    }

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public Boolean getActive() {
        return active;
    }
}