package com.cropcare.disease.service;

import com.cropcare.disease.dto.DiseaseDetectionResponse;
import com.cropcare.disease.entity.Disease;
import com.cropcare.disease.entity.DiseaseReport;
import com.cropcare.disease.prediction.PredictionProvider;
import com.cropcare.disease.prediction.PredictionResult;
import com.cropcare.disease.repository.DiseaseReportRepository;
import com.cropcare.disease.util.ImageValidationUtil;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

@Service
public class DiseaseDetectionService {

    private final PredictionProvider predictionProvider;
    private final DiseaseService diseaseService;
    private final DiseaseReportRepository diseaseReportRepository;
    private final org.springframework.web.client.RestTemplate restTemplate;

    public DiseaseDetectionService(
            PredictionProvider predictionProvider,
            DiseaseService diseaseService,
            DiseaseReportRepository diseaseReportRepository,
            org.springframework.web.client.RestTemplate restTemplate) {

        this.predictionProvider = predictionProvider;
        this.diseaseService = diseaseService;
        this.diseaseReportRepository = diseaseReportRepository;
        this.restTemplate = restTemplate;
    }

    public DiseaseDetectionResponse detectDisease(
            MultipartFile image,
            Long userId,
            String userRole,
            String authHeader,
            String cropName) {

        // Fetch actual farmerId using userId
        Long actualFarmerId = null;
        String farmerName = null;
        String district = null;

        if (userId != null) {
            org.springframework.http.HttpHeaders headers = new org.springframework.http.HttpHeaders();
            if (authHeader != null) headers.set("Authorization", authHeader);
            headers.set("X-User-Id", userId.toString());
            if (userRole != null) headers.set("X-User-Role", userRole);
            else headers.set("X-User-Role", "FARMER");
            org.springframework.http.HttpEntity<String> entity = new org.springframework.http.HttpEntity<>(headers);

            try {
                org.springframework.http.ResponseEntity<java.util.Map> res = restTemplate.exchange(
                    "http://localhost:8083/api/farmers/user/" + userId,
                    org.springframework.http.HttpMethod.GET,
                    entity,
                    java.util.Map.class
                );

                if (res.getBody() != null && res.getBody().get("farmerId") != null) {
                    actualFarmerId = ((Number) res.getBody().get("farmerId")).longValue();
                }
            } catch (Exception e) {
                System.err.println("Failed to fetch farmerId for userId: " + userId + " - " + e.getMessage());
                // Fallback to userId if fetch fails, just in case
                actualFarmerId = userId;
            }

            try {
                // Fetch user info for name and district
                org.springframework.http.ResponseEntity<java.util.Map> userRes = restTemplate.exchange(
                    "http://localhost:8082/api/users/" + userId,
                    org.springframework.http.HttpMethod.GET,
                    entity,
                    java.util.Map.class
                );

                if (userRes.getBody() != null) {
                    farmerName = (String) userRes.getBody().get("fullName");
                    district = (String) userRes.getBody().get("district");
                }
            } catch (Exception e) {
                System.err.println("Failed to fetch user details for userId: " + userId + " - " + e.getMessage());
            }
        }

        if (actualFarmerId == null) {
            throw new RuntimeException("Farmer identity missing or invalid.");
        }

        ImageValidationUtil.validate(image);

        PredictionResult prediction =
                predictionProvider.predict(image);

        Disease disease;
        try {
            disease = diseaseService.findByName(prediction.getDiseaseName());
        } catch (Exception e) {
            if ("Healthy".equalsIgnoreCase(prediction.getDiseaseName())) {
                disease = new Disease();
                disease.setName("Healthy");
                disease.setCropName("General");
                disease.setDescription("The crop appears healthy with no visible signs of disease.");
                disease.setSymptoms("None");
                disease.setCauses("None");
                disease.setPrevention("Continue regular maintenance, watering, and monitoring.");
                disease.setTreatment("None required.");
                disease.setRecommendations("Maintain good agricultural practices.");
                disease.setDefaultSeverity("LOW");
            } else {
                throw e;
            }
        }

        String severity =
                calculateSeverity(prediction.getConfidence());

        DiseaseReport report = new DiseaseReport();

        report.setFarmerId(actualFarmerId);
        report.setFarmerName(farmerName);
        report.setDistrict(district);
        report.setCropName(
                cropName != null && !cropName.isBlank()
                        ? cropName
                        : disease.getCropName()
        );
        report.setDiseaseName(disease.getName());
        report.setSeverity(severity);
        report.setConfidence(prediction.getConfidence());
        report.setImageName(image.getOriginalFilename());

        DiseaseReport savedReport =
                diseaseReportRepository.save(report);

        DiseaseDetectionResponse response =
                new DiseaseDetectionResponse();

        response.setReportId(savedReport.getId());
        response.setDiseaseName(disease.getName());
        response.setCropName(disease.getCropName());
        response.setSeverity(severity);
        response.setConfidence(prediction.getConfidence());

        response.setDescription(disease.getDescription());
        response.setSymptoms(disease.getSymptoms());
        response.setCauses(disease.getCauses());
        response.setPrevention(disease.getPrevention());
        response.setTreatment(disease.getTreatment());
        response.setRecommendations(
                disease.getRecommendations()
        );

        return response;
    }

    private String calculateSeverity(Double confidence) {

        if (confidence == null) {
            return "UNKNOWN";
        }

        if (confidence >= 90) {
            return "HIGH";
        }

        if (confidence >= 70) {
            return "MEDIUM";
        }

        return "LOW";
    }
}