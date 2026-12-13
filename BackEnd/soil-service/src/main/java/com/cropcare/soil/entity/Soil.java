package com.cropcare.soil.entity;

import java.time.LocalDateTime;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "SOIL")
public class Soil {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	@Column(name = "SOIL_ID")
	private Long soilId;

	@Column(name = "FARMER_ID", nullable = false)
	private Long farmerId;

	@Column(name = "LAND_ID")
	private Long landId;

	@Column(name = "SOIL_TYPE", nullable = false)
	private String soilType;

	@Column(name = "PH_VALUE")
	private Double phValue;

	@Column(name = "NITROGEN")
	private Double nitrogen;

	@Column(name = "PHOSPHORUS")
	private Double phosphorus;

	@Column(name = "POTASSIUM")
	private Double potassium;

	@Column(name = "ORGANIC_CARBON")
	private Double organicCarbon;

	@Column(name = "MOISTURE")
	private Double moisture;

	@Column(name = "CROP_NAME")
	private String cropName;

	@Column(name = "RECOMMENDATION", length = 1000)
	private String recommendation;

	@Column(name = "TEST_DATE")
	private LocalDateTime testDate;

	@Column(name = "CREATED_AT")
	private LocalDateTime createdAt;

	@Column(name = "UPDATED_AT")
	private LocalDateTime updatedAt;

	public Soil() {
	}

	public Long getSoilId() {
		return soilId;
	}

	public void setSoilId(Long soilId) {
		this.soilId = soilId;
	}

	public Long getFarmerId() {
		return farmerId;
	}

	public void setFarmerId(Long farmerId) {
		this.farmerId = farmerId;
	}

	public Long getLandId() {
		return landId;
	}

	public void setLandId(Long landId) {
		this.landId = landId;
	}

	public String getSoilType() {
		return soilType;
	}

	public void setSoilType(String soilType) {
		this.soilType = soilType;
	}

	public Double getPhValue() {
		return phValue;
	}

	public void setPhValue(Double phValue) {
		this.phValue = phValue;
	}

	public Double getNitrogen() {
		return nitrogen;
	}

	public void setNitrogen(Double nitrogen) {
		this.nitrogen = nitrogen;
	}

	public Double getPhosphorus() {
		return phosphorus;
	}

	public void setPhosphorus(Double phosphorus) {
		this.phosphorus = phosphorus;
	}

	public Double getPotassium() {
		return potassium;
	}

	public void setPotassium(Double potassium) {
		this.potassium = potassium;
	}

	public Double getOrganicCarbon() {
		return organicCarbon;
	}

	public void setOrganicCarbon(Double organicCarbon) {
		this.organicCarbon = organicCarbon;
	}

	public Double getMoisture() {
		return moisture;
	}

	public void setMoisture(Double moisture) {
		this.moisture = moisture;
	}

	public String getCropName() {
		return cropName;
	}

	public void setCropName(String cropName) {
		this.cropName = cropName;
	}

	public String getRecommendation() {
		return recommendation;
	}

	public void setRecommendation(String recommendation) {
		this.recommendation = recommendation;
	}

	public LocalDateTime getTestDate() {
		return testDate;
	}

	public void setTestDate(LocalDateTime testDate) {
		this.testDate = testDate;
	}

	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	public void setCreatedAt(LocalDateTime createdAt) {
		this.createdAt = createdAt;
	}

	public LocalDateTime getUpdatedAt() {
		return updatedAt;
	}

	public void setUpdatedAt(LocalDateTime updatedAt) {
		this.updatedAt = updatedAt;
	}
}