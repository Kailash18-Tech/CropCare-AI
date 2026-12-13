package com.cropcare.farmer.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;

public class LandRequest {

    @NotBlank(message = "Survey number is required")
    @Size(max = 50, message = "Survey number must not exceed 50 characters")
    private String surveyNumber;

    @NotNull(message = "Area is required")
    @Positive(message = "Area must be greater than zero")
    private Double area;

    @NotBlank(message = "Area unit is required")
    @Size(max = 20, message = "Area unit must not exceed 20 characters")
    private String areaUnit;

    @Size(max = 100, message = "Soil type must not exceed 100 characters")
    private String soilType;

    @Size(max = 100, message = "Irrigation type must not exceed 100 characters")
    private String irrigationType;

    @Size(max = 255, message = "Location must not exceed 255 characters")
    private String location;

    public LandRequest() {
    }

    public String getSurveyNumber() {
        return surveyNumber;
    }

    public void setSurveyNumber(String surveyNumber) {
        this.surveyNumber = surveyNumber;
    }

    public Double getArea() {
        return area;
    }

    public void setArea(Double area) {
        this.area = area;
    }

    public String getAreaUnit() {
        return areaUnit;
    }

    public void setAreaUnit(String areaUnit) {
        this.areaUnit = areaUnit;
    }

    public String getSoilType() {
        return soilType;
    }

    public void setSoilType(String soilType) {
        this.soilType = soilType;
    }

    public String getIrrigationType() {
        return irrigationType;
    }

    public void setIrrigationType(String irrigationType) {
        this.irrigationType = irrigationType;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }
}