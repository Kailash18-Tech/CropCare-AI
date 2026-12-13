package com.cropcare.soil.dto;

import java.util.List;

public class CropRecommendationResponse {

    private String soilType;

    private List<String> suitableCrops;

    public CropRecommendationResponse() {
    }

    public CropRecommendationResponse(
            String soilType,
            List<String> suitableCrops) {

        this.soilType = soilType;
        this.suitableCrops = suitableCrops;
    }

    public String getSoilType() {
        return soilType;
    }

    public void setSoilType(String soilType) {
        this.soilType = soilType;
    }

    public List<String> getSuitableCrops() {
        return suitableCrops;
    }

    public void setSuitableCrops(List<String> suitableCrops) {
        this.suitableCrops = suitableCrops;
    }
}