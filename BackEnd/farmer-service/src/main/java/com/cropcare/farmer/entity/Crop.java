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

import java.time.LocalDate;

@Entity
@Table(name = "CROP")
public class Crop {

    @Id
    @GeneratedValue(
        strategy = GenerationType.SEQUENCE,
        generator = "crop_seq_generator"
    )
    @SequenceGenerator(
        name = "crop_seq_generator",
        sequenceName = "CROP_SEQ",
        allocationSize = 1
    )
    @Column(name = "CROP_ID")
    private Long cropId;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "FARMER_ID", nullable = false)
    private Farmer farmer;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "LAND_ID", nullable = false)
    private Land land;

    @Column(name = "CROP_NAME", nullable = false, length = 100)
    private String cropName;

    @Column(name = "CROP_VARIETY", length = 100)
    private String cropVariety;

    @Column(name = "SOWING_DATE")
    private LocalDate sowingDate;

    @Column(name = "EXPECTED_HARVEST_DATE")
    private LocalDate expectedHarvestDate;

    @Column(name = "SEASON", length = 50)
    private String season;

    public Crop() {
    }

    public Long getCropId() {
        return cropId;
    }

    public void setCropId(Long cropId) {
        this.cropId = cropId;
    }

    public Farmer getFarmer() {
        return farmer;
    }

    public void setFarmer(Farmer farmer) {
        this.farmer = farmer;
    }

    public Land getLand() {
        return land;
    }

    public void setLand(Land land) {
        this.land = land;
    }

    public String getCropName() {
        return cropName;
    }

    public void setCropName(String cropName) {
        this.cropName = cropName;
    }

    public String getCropVariety() {
        return cropVariety;
    }

    public void setCropVariety(String cropVariety) {
        this.cropVariety = cropVariety;
    }

    public LocalDate getSowingDate() {
        return sowingDate;
    }

    public void setSowingDate(LocalDate sowingDate) {
        this.sowingDate = sowingDate;
    }

    public LocalDate getExpectedHarvestDate() {
        return expectedHarvestDate;
    }

    public void setExpectedHarvestDate(LocalDate expectedHarvestDate) {
        this.expectedHarvestDate = expectedHarvestDate;
    }

    public String getSeason() {
        return season;
    }

    public void setSeason(String season) {
        this.season = season;
    }
}