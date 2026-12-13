package com.cropcare.soil.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.cropcare.soil.dto.CropRecommendationResponse;
import com.cropcare.soil.dto.SoilRequest;
import com.cropcare.soil.dto.SoilResponse;
import com.cropcare.soil.service.SoilService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/soil")
public class SoilController {

    private final SoilService soilService;

    public SoilController(SoilService soilService) {
        this.soilService = soilService;
    }

    // =========================================================
    // CREATE SOIL RECORD
    // =========================================================

    @PostMapping
    public ResponseEntity<SoilResponse> createSoil(
            @Valid @RequestBody SoilRequest request) {

        SoilResponse response = soilService.createSoilRecord(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    // =========================================================
    // GET ALL SOIL RECORDS
    // =========================================================

    @GetMapping
    public ResponseEntity<List<SoilResponse>> getAllSoil() {

        return ResponseEntity.ok(
                soilService.getAllSoilRecords()
        );
    }

    // =========================================================
    // GET SUITABLE CROPS BY SOIL TYPE
    // =========================================================

    @GetMapping("/crops/{soilType}")
    public ResponseEntity<CropRecommendationResponse> getSuitableCrops(
            @PathVariable String soilType) {

        return ResponseEntity.ok(
                soilService.getSuitableCrops(soilType)
        );
    }

    // =========================================================
    // GET SOIL BY ID
    // =========================================================

    @GetMapping("/{id}")
    public ResponseEntity<SoilResponse> getSoilById(
            @PathVariable Long id) {

        return ResponseEntity.ok(
                soilService.getSoilById(id)
        );
    }

    // =========================================================
    // GET SOIL BY FARMER ID
    // =========================================================

    @GetMapping("/farmer/{farmerId}")
    public ResponseEntity<List<SoilResponse>> getSoilByFarmerId(
            @PathVariable Long farmerId) {

        return ResponseEntity.ok(
                soilService.getSoilByFarmerId(farmerId)
        );
    }

    // =========================================================
    // GET SOIL BY LAND ID
    // =========================================================

    @GetMapping("/land/{landId}")
    public ResponseEntity<List<SoilResponse>> getSoilByLandId(
            @PathVariable Long landId) {

        return ResponseEntity.ok(
                soilService.getSoilByLandId(landId)
        );
    }

    // =========================================================
    // UPDATE SOIL
    // =========================================================

    @PutMapping("/{id}")
    public ResponseEntity<SoilResponse> updateSoil(
            @PathVariable Long id,
            @Valid @RequestBody SoilRequest request) {

        return ResponseEntity.ok(
                soilService.updateSoil(id, request)
        );
    }

    // =========================================================
    // DELETE SOIL
    // =========================================================

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSoil(
            @PathVariable Long id) {

        soilService.deleteSoil(id);

        return ResponseEntity.noContent().build();
    }
}