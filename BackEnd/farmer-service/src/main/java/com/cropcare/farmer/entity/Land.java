package com.cropcare.farmer.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import jakarta.persistence.SequenceGenerator;
import jakarta.persistence.Table;

import java.time.LocalDateTime;

@Entity
@Table(name = "LAND")
public class Land {

    @Id
    @GeneratedValue(
        strategy = GenerationType.SEQUENCE,
        generator = "land_seq_generator"
    )
    @SequenceGenerator(
        name = "land_seq_generator",
        sequenceName = "LAND_SEQ",
        allocationSize = 1
    )
    @Column(name = "LAND_ID")
    private Long landId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "FARMER_ID", nullable = false)
    private Farmer farmer;

    @Column(name = "SURVEY_NUMBER", nullable = false, length = 50)
    private String surveyNumber;

    @Column(name = "AREA", nullable = false)
    private Double area;

    @Column(name = "AREA_UNIT", nullable = false, length = 20)
    private String areaUnit;

    @Column(name = "SOIL_TYPE", length = 100)
    private String soilType;

    @Column(name = "IRRIGATION_TYPE", length = 100)
    private String irrigationType;

    @Column(name = "LOCATION", length = 255)
    private String location;

    @Column(name = "CREATED_AT", nullable = false)
    private LocalDateTime createdAt;

    public Land() {
    }

    public Long getLandId() {
        return landId;
    }

    public void setLandId(Long landId) {
        this.landId = landId;
    }

    public Farmer getFarmer() {
        return farmer;
    }

    public void setFarmer(Farmer farmer) {
        this.farmer = farmer;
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

    public LocalDateTime getCreatedAt() {
        return createdAt;
    }

    public void setCreatedAt(LocalDateTime createdAt) {
        this.createdAt = createdAt;
    }
}