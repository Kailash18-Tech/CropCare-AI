package com.cropcare.disease.prediction;

public class PredictionResult {

    private String diseaseName;
    private Double confidence;

    public PredictionResult() {
    }

    public PredictionResult(String diseaseName, Double confidence) {
        this.diseaseName = diseaseName;
        this.confidence = confidence;
    }

    public String getDiseaseName() {
        return diseaseName;
    }

    public void setDiseaseName(String diseaseName) {
        this.diseaseName = diseaseName;
    }

    public Double getConfidence() {
        return confidence;
    }

    public void setConfidence(Double confidence) {
        this.confidence = confidence;
    }
}