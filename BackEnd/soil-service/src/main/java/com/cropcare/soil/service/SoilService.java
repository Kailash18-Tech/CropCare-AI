package com.cropcare.soil.service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.cropcare.soil.dto.CropRecommendationResponse;
import com.cropcare.soil.dto.SoilRequest;
import com.cropcare.soil.dto.SoilResponse;
import com.cropcare.soil.entity.Soil;
import com.cropcare.soil.exception.SoilNotFoundException;
import com.cropcare.soil.repository.SoilRepository;

@Service
public class SoilService {

    private final SoilRepository soilRepository;

    public SoilService(SoilRepository soilRepository) {
        this.soilRepository = soilRepository;
    }

    // =========================================================
    // CREATE SOIL RECORD
    // =========================================================

    public SoilResponse createSoilRecord(SoilRequest request) {

        Soil soil = new Soil();

        soil.setFarmerId(request.getFarmerId());
        soil.setLandId(request.getLandId());
        soil.setSoilType(request.getSoilType());
        soil.setPhValue(request.getPhValue());
        soil.setNitrogen(request.getNitrogen());
        soil.setPhosphorus(request.getPhosphorus());
        soil.setPotassium(request.getPotassium());
        soil.setOrganicCarbon(request.getOrganicCarbon());
        soil.setMoisture(request.getMoisture());
        soil.setCropName(request.getCropName());
        soil.setRecommendation(request.getRecommendation());

        soil.setTestDate(LocalDateTime.now());
        soil.setCreatedAt(LocalDateTime.now());
        soil.setUpdatedAt(LocalDateTime.now());

        Soil savedSoil = soilRepository.save(soil);

        return convertToResponse(savedSoil);
    }

    // =========================================================
    // GET SOIL BY ID
    // =========================================================

    public SoilResponse getSoilById(Long id) {

        Soil soil = soilRepository.findById(id)
                .orElseThrow(() ->
                        new SoilNotFoundException(
                                "Soil record not found with ID: " + id
                        )
                );

        return convertToResponse(soil);
    }

    // =========================================================
    // GET ALL SOIL RECORDS
    // =========================================================

    public List<SoilResponse> getAllSoilRecords() {

        return soilRepository.findAll()
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // =========================================================
    // GET SOIL BY FARMER ID
    // =========================================================

    public List<SoilResponse> getSoilByFarmerId(Long farmerId) {

        return soilRepository.findByFarmerId(farmerId)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // =========================================================
    // GET SOIL BY LAND ID
    // =========================================================

    public List<SoilResponse> getSoilByLandId(Long landId) {

        return soilRepository.findByLandId(landId)
                .stream()
                .map(this::convertToResponse)
                .toList();
    }

    // =========================================================
    // UPDATE SOIL
    // =========================================================

    public SoilResponse updateSoil(Long id, SoilRequest request) {

        Soil soil = soilRepository.findById(id)
                .orElseThrow(() ->
                        new SoilNotFoundException(
                                "Soil record not found with ID: " + id
                        )
                );

        soil.setFarmerId(request.getFarmerId());
        soil.setLandId(request.getLandId());
        soil.setSoilType(request.getSoilType());
        soil.setPhValue(request.getPhValue());
        soil.setNitrogen(request.getNitrogen());
        soil.setPhosphorus(request.getPhosphorus());
        soil.setPotassium(request.getPotassium());
        soil.setOrganicCarbon(request.getOrganicCarbon());
        soil.setMoisture(request.getMoisture());
        soil.setCropName(request.getCropName());
        soil.setRecommendation(request.getRecommendation());
        soil.setUpdatedAt(LocalDateTime.now());

        Soil updatedSoil = soilRepository.save(soil);

        return convertToResponse(updatedSoil);
    }

    // =========================================================
    // DELETE SOIL
    // =========================================================

    public void deleteSoil(Long id) {

        Soil soil = soilRepository.findById(id)
                .orElseThrow(() ->
                        new SoilNotFoundException(
                                "Soil record not found with ID: " + id
                        )
                );

        soilRepository.delete(soil);
    }

    // =========================================================
    // GET SUITABLE CROPS BY SOIL TYPE
    // =========================================================

    public CropRecommendationResponse getSuitableCrops(String soilType) {

        if (soilType == null || soilType.isBlank()) {
            throw new IllegalArgumentException(
                    "Soil type is required"
            );
        }

        String normalizedSoilType = soilType.trim().toLowerCase();

        Map<String, List<String>> cropMap = Map.of(

                "loamy",
                List.of(
                        "Rice",
                        "Wheat",
                        "Maize",
                        "Tomato",
                        "Vegetables"
                ),

                "clay",
                List.of(
                        "Rice",
                        "Sugarcane",
                        "Wheat"
                ),

                "sandy",
                List.of(
                        "Groundnut",
                        "Watermelon",
                        "Potato",
                        "Carrot"
                ),

                "red",
                List.of(
                        "Groundnut",
                        "Millet",
                        "Pulses",
                        "Cotton"
                ),

                "black",
                List.of(
                        "Cotton",
                        "Soybean",
                        "Wheat",
                        "Sorghum"
                )
        );

        List<String> suitableCrops = cropMap.get(normalizedSoilType);

        if (suitableCrops == null) {
            throw new SoilNotFoundException(
                    "No crop recommendations found for soil type: "
                            + soilType
            );
        }

        return new CropRecommendationResponse(
                soilType,
                suitableCrops
        );
    }

    // =========================================================
    // CONVERT ENTITY TO RESPONSE DTO
    // =========================================================

    private SoilResponse convertToResponse(Soil soil) {

        SoilResponse response = new SoilResponse();

        response.setSoilId(soil.getSoilId());
        response.setFarmerId(soil.getFarmerId());
        response.setLandId(soil.getLandId());
        response.setSoilType(soil.getSoilType());
        response.setPhValue(soil.getPhValue());
        response.setNitrogen(soil.getNitrogen());
        response.setPhosphorus(soil.getPhosphorus());
        response.setPotassium(soil.getPotassium());
        response.setOrganicCarbon(soil.getOrganicCarbon());
        response.setMoisture(soil.getMoisture());
        response.setCropName(soil.getCropName());
        response.setRecommendation(soil.getRecommendation());
        response.setTestDate(soil.getTestDate());
        response.setCreatedAt(soil.getCreatedAt());
        response.setUpdatedAt(soil.getUpdatedAt());

        return response;
    }
}