package com.cropcare.farmer.controller;

import com.cropcare.farmer.dto.CropRequest;
import com.cropcare.farmer.dto.CropResponse;
import com.cropcare.farmer.service.CropService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class CropController {

    private final CropService cropService;

    public CropController(CropService cropService) {
        this.cropService = cropService;
    }

    @PostMapping("/farmers/{farmerId}/lands/{landId}/crops")
    public ResponseEntity<CropResponse> createCrop(
            @PathVariable Long farmerId,
            @PathVariable Long landId,
            @Valid @RequestBody CropRequest request) {

        CropResponse response =
                cropService.createCrop(
                        farmerId,
                        landId,
                        request
                );

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }

    @GetMapping("/lands/{landId}/crops")
    public ResponseEntity<List<CropResponse>> getCropsByLand(
            @PathVariable Long landId) {

        return ResponseEntity.ok(
                cropService.getCropsByLand(landId)
        );
    }

    @GetMapping("/farmers/{farmerId}/crops")
    public ResponseEntity<List<CropResponse>> getCropsByFarmer(
            @PathVariable Long farmerId) {

        return ResponseEntity.ok(
                cropService.getCropsByFarmer(farmerId)
        );
    }

    @GetMapping("/crops/{cropId}")
    public ResponseEntity<CropResponse> getCropById(
            @PathVariable Long cropId) {

        return ResponseEntity.ok(
                cropService.getCropById(cropId)
        );
    }

    @PutMapping("/crops/{cropId}")
    public ResponseEntity<CropResponse> updateCrop(
            @PathVariable Long cropId,
            @Valid @RequestBody CropRequest request) {

        return ResponseEntity.ok(
                cropService.updateCrop(cropId, request)
        );
    }

    @DeleteMapping("/crops/{cropId}")
    public ResponseEntity<Void> deleteCrop(
            @PathVariable Long cropId) {

        cropService.deleteCrop(cropId);

        return ResponseEntity.noContent().build();
    }
}