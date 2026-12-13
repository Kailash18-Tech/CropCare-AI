package com.cropcare.disease.dto;

public class DiseaseResponse {

    private Long id;
    private String name;
    private String cropName;
    private String description;
    private String symptoms;
    private String causes;
    private String prevention;
    private String treatment;
    private String recommendations;
    private String defaultSeverity;

    public DiseaseResponse() {
    }

    public DiseaseResponse(
            Long id,
            String name,
            String cropName,
            String description,
            String symptoms,
            String causes,
            String prevention,
            String treatment,
            String recommendations,
            String defaultSeverity) {

        this.id = id;
        this.name = name;
        this.cropName = cropName;
        this.description = description;
        this.symptoms = symptoms;
        this.causes = causes;
        this.prevention = prevention;
        this.treatment = treatment;
        this.recommendations = recommendations;
        this.defaultSeverity = defaultSeverity;
    }

    public Long getId() {
        return id;
    }

    public String getName() {
        return name;
    }

    public String getCropName() {
        return cropName;
    }

    public String getDescription() {
        return description;
    }

    public String getSymptoms() {
        return symptoms;
    }

    public String getCauses() {
        return causes;
    }

    public String getPrevention() {
        return prevention;
    }

    public String getTreatment() {
        return treatment;
    }

    public String getRecommendations() {
        return recommendations;
    }

    public String getDefaultSeverity() {
        return defaultSeverity;
    }
}