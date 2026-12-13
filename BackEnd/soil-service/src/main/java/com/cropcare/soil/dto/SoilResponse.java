package com.cropcare.soil.dto;

import java.time.LocalDateTime;

public class SoilResponse {

	private Long soilId;
	private Long farmerId;
	private Long landId;
	private String soilType;
	private Double phValue;
	private Double nitrogen;
	private Double phosphorus;
	private Double potassium;
	private Double organicCarbon;
	private Double moisture;
	private String cropName;
	private String recommendation;
	private LocalDateTime testDate;
	private LocalDateTime createdAt;
	private LocalDateTime updatedAt;

	public SoilResponse() {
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